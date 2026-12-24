import type { Product } from "@/lib/products";
import type { SkinQuestionnaireAnswers } from "@/lib/skin-questionnaire";
import {
  mapConcernLabelsToIds,
  questionnaireToPromptContext,
} from "@/lib/skin-questionnaire";
import {
  buildCatalogSummary,
  filterValidProductIds,
  pickCheckoutUpsells,
  pickProductsForConcerns,
  rankProductsForAnalysis,
  resolveLooseProductIds,
} from "@/lib/vilatech-ai/catalog-summary";
import {
  openRouterCompleteJson,
  openRouterCompleteText,
  openRouterVisionJson,
} from "@/lib/vilatech-ai/openrouter-client";
import {
  providerLabel,
  resolveVilatechProvider,
  resolveVisionProvider,
} from "@/lib/vilatech-ai/provider";
import {
  gatewayCompleteJson,
  gatewayCompleteVisionJson,
} from "@/lib/vilatech-ai/gateway-client";

export interface SkinZoneFinding {
  zone: string;
  finding: string;
}

export interface SkinAnalysisResult {
  skinType: string;
  concerns: string[];
  summary: string;
  recommendations: string[];
  recommendedProductIds: string[];
  productReasons?: Record<string, string>;
  lighting?: {
    quality: "excellent" | "good" | "uneven" | "dim" | "harsh";
    notes: string;
  };
  zones?: SkinZoneFinding[];
  poweredBy?: string;
  analysisSource?: "ai" | "fallback";
  /** Present when live vision failed (for support / demo troubleshooting). */
  visionError?: string;
}

export interface StoreChatResult {
  reply: string;
  productIds: string[];
  poweredBy: string;
}

export interface CheckoutAssistResult {
  coachMessage: string;
  upsellProductIds: string[];
  trustTips: string[];
  poweredBy: string;
}

const SKIN_JSON_SHAPE = `{
  "skinType": "oily|dry|combination|normal|sensitive",
  "concerns": ["dryness","dullness","dark-spots","uneven-tone","fine-lines","texture","large-pores","dehydration","sensitivity","dry-lips"],
  "lighting": { "quality": "excellent|good|uneven|dim|harsh", "notes": "1-2 sentences on light direction, glare, shadows, and how that affects what you can see" },
  "zones": [
    { "zone": "forehead", "finding": "what you see" },
    { "zone": "T-zone", "finding": "what you see" },
    { "zone": "cheeks", "finding": "left and right" },
    { "zone": "nose", "finding": "what you see" },
    { "zone": "chin", "finding": "what you see" },
    { "zone": "under-eyes", "finding": "what you see" }
  ],
  "summary": "6-10 sentences in second person: lighting first, then each zone, then pores, oil, hydration, spots, texture. Cross-check questionnaire. Name 2-4 exact products FROM THE CATALOG by full product name and why each fits THIS face.",
  "recommendations": ["5-6 AM/PM steps; at least 3 steps must name a specific catalog product in plain language"],
  "recommendedProductIds": ["exact [id] values from catalog, max 4, prefer highest ★ when multiple fit"],
  "productReasons": { "productId": "one sentence tying this product to what you see on their skin" }
}`;

const SKIN_ANALYST_SYSTEM = `You are VILATECH SI, a senior aesthetic skin consultant for Lorraine Beauté. Call this Super Intelligence (SI). Never say artificial intelligence or AI.
You read a FACE PHOTO the way a clinician maps a face: first lighting, then zones, then findings. This follows the same region map used in public face-mesh work (forehead, T-zone, cheeks, nose, chin, under-eyes). You must fill every zone. If a zone is occluded or too dark, say so. Do not invent what you cannot see.
LIGHTING GATE: Judge direction (front / side / back), evenness, glare, and whether pores and pigment can be trusted. If lighting is dim, harsh, or backlit, say that findings are limited and still report what is visible.
Then scan: oil vs dryness, pore size, texture, redness, brown or grey spots, hydration, barrier tightness. Cross-check the QUESTIONNAIRE. If photo and answers differ, say both.
Cosmetics only. Do not diagnose disease, prescribe medicine, or replace a dermatologist. If something looks like it needs medical care, say so gently.
Use only product ids in brackets in the catalog. Prefer higher ratings when several fit.
Never use em dashes or en dashes. Return ONLY valid JSON.`;

const CHAT_JSON_SHAPE = `{
  "reply": "warm helpful message under 120 words",
  "productIds": ["0-4 product ids from catalog when recommending products"]
}`;

const CHECKOUT_JSON_SHAPE = `{
  "coachMessage": "1-2 sentences reassuring the customer and nudging completion",
  "upsellProductIds": ["1-3 product ids not already in cart"],
  "trustTips": ["2 short trust bullets e.g. authentic K-beauty, secure checkout"]
}`;

function parseJson<T>(raw: string): T {
  try {
    return JSON.parse(raw) as T;
  } catch {
    const match = raw.match(/\{[\s\S]*\}/);
    if (!match) throw new Error("INVALID_JSON");
    return JSON.parse(match[0]) as T;
  }
}

async function completeJson(
  system: string,
  userContent: string
): Promise<{ raw: string; poweredBy?: string }> {
  const provider = resolveVilatechProvider();
  if (provider === "gateway") return gatewayCompleteJson(system, userContent);
  if (provider === "openrouter") {
    return {
      raw: await openRouterCompleteJson(system, userContent),
      poweredBy: providerLabel("openrouter"),
    };
  }
  throw new Error("NO_JSON_PROVIDER");
}

async function completeChatText(
  system: string,
  messages: { role: "user" | "assistant"; content: string }[]
): Promise<string> {
  const provider = resolveVilatechProvider();
  if (provider === "gateway") {
    const payload = JSON.stringify({ messages: messages.slice(-6) });
    const { raw } = await gatewayCompleteJson(
      `${system}\nReply in plain text only (no JSON).`,
      payload
    );
    return raw;
  }
  if (provider === "openrouter") return openRouterCompleteText(system, messages);
  throw new Error("NO_CHAT_PROVIDER");
}

async function anthropicVisionJson(
  system: string,
  textPrompt: string,
  imageDataUrl: string
): Promise<string> {
  const key = process.env.ANTHROPIC_API_KEY?.trim();
  if (!key) throw new Error("ANTHROPIC_UNAVAILABLE");
  const model = process.env.CLAUDE_MODEL?.trim() || "claude-sonnet-4-20250514";
  const mediaType = imageDataUrl.includes("image/png") ? "image/png" : "image/jpeg";
  const base64 = imageDataUrl.replace(/^data:image\/\w+;base64,/, "");

  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": key,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model,
      max_tokens: 2200,
      system,
      messages: [
        {
          role: "user",
          content: [
            {
              type: "image",
              source: { type: "base64", media_type: mediaType, data: base64 },
            },
            { type: "text", text: textPrompt },
          ],
        },
      ],
    }),
  });
  if (!res.ok) throw new Error("ANTHROPIC_VISION_FAILED");
  const data = await res.json();
  const block = data.content?.find((b: { type: string }) => b.type === "text");
  const text = block?.text ?? "";
  if (!text.trim()) throw new Error("EMPTY_ANTHROPIC");
  return text.trim();
}

function ensureProductReasons(
  ids: string[],
  catalog: Product[],
  concernIds: string[],
  existing?: Record<string, string>
): Record<string, string> {
  const out = { ...(existing ?? {}) };
  for (const id of ids) {
    if (out[id]?.trim()) continue;
    const p = catalog.find((x) => x.id === id);
    if (!p) continue;
    const overlap = p.skinConcerns?.filter((c) => concernIds.includes(c)) ?? [];
    const focus = (overlap[0] ?? concernIds[0] ?? "your goals").replace(/-/g, " ");
    out[id] =
      `${p.name} is chosen for ${focus}, ★${p.rating.toFixed(1)} with ${p.reviewCount.toLocaleString()} reviews in our catalog.`;
  }
  return out;
}

function demoSkinAnalysis(
  catalog: Product[],
  questionnaire?: SkinQuestionnaireAnswers
): SkinAnalysisResult {
  const concerns = questionnaire?.concerns.length
    ? mapConcernLabelsToIds(questionnaire.concerns)
    : ["dullness", "dehydration", "uneven-tone"];
  const skinTypeRaw =
    questionnaire?.selfReportedSkinType?.toLowerCase().replace(/\s+/g, "") || "combination";
  const skinType = skinTypeRaw.includes("not") ? "combination" : skinTypeRaw;
  const productIds = rankProductsForAnalysis(catalog, concerns, []);
  const picks = productIds
    .map((id) => catalog.find((p) => p.id === id)?.name)
    .filter(Boolean) as string[];
  const concernText = questionnaire?.concerns.join(", ") || "hydration and radiance";
  const productReasons = ensureProductReasons(productIds, catalog, concerns);
  return {
    skinType,
    concerns,
    summary: `From your questionnaire and face scan, your ${skinType} skin profile suggests focusing on ${concernText.toLowerCase()}. I would prioritise barrier-friendly hydration, gentle actives, and daily sun protection, the same approach a skin clinician would start with before building a full routine. From our current catalog, I would begin with ${picks.slice(0, 2).join(" and ") || "serum and SPF layers"} and adjust as your skin responds over 4 to 6 weeks.`,
    recommendations: [
      "AM: gentle cleanse → hydrating toner or essence on damp skin → moisturiser → broad-spectrum SPF.",
      questionnaire?.usesSpfDaily
        ? "Keep SPF as your non-negotiable; reapply if you are outdoors midday."
        : "Add a lightweight Korean SPF every morning, this is the single biggest upgrade for tone and ageing.",
      "PM: double cleanse if you wore SPF/makeup → treatment serum for your main concern → moisturiser to seal.",
      skinType.includes("oily")
        ? "Use gel or water-cream textures; avoid heavy balms on congested areas."
        : "If skin feels tight after washing, choose cream or milk textures and reduce foaming cleansers.",
      picks[0]
        ? `Consider ${picks[0]} as your anchor product from our shop.`
        : "Browse serums and SPF in the shop matched to your goals.",
    ],
    recommendedProductIds: productIds,
    productReasons,
  };
}

function normalizeSkinResult(
  parsed: Partial<SkinAnalysisResult> & {
    productReasons?: Record<string, string> | Array<{ productId?: string; reason?: string }>;
  },
  catalog: Product[],
  questionnaire: SkinQuestionnaireAnswers,
  poweredBy?: string
): SkinAnalysisResult {
  const concernIds =
    parsed.concerns?.length
      ? parsed.concerns
      : mapConcernLabelsToIds(questionnaire.concerns).length
        ? mapConcernLabelsToIds(questionnaire.concerns)
        : ["dullness", "dehydration"];

  const looseIds = [
    ...(parsed.recommendedProductIds ?? []),
    ...Object.keys(
      parsed.productReasons && !Array.isArray(parsed.productReasons)
        ? parsed.productReasons
        : {}
    ),
  ];
  const resolvedLoose = resolveLooseProductIds(looseIds.map(String), catalog);
  const recommendedProductIds = rankProductsForAnalysis(
    catalog,
    concernIds,
    resolvedLoose
  );

  let productReasons: Record<string, string> | undefined;
  if (parsed.productReasons && !Array.isArray(parsed.productReasons)) {
    productReasons = {};
    for (const [id, reason] of Object.entries(parsed.productReasons)) {
      const resolved = resolveLooseProductIds([id], catalog)[0] ?? id;
      if (filterValidProductIds([resolved], catalog).length && reason?.trim()) {
        productReasons[resolved] = reason.trim();
      }
    }
  } else if (Array.isArray(parsed.productReasons)) {
    productReasons = {};
    for (const row of parsed.productReasons) {
      if (!row?.productId || !row.reason) continue;
      const resolved = resolveLooseProductIds([row.productId], catalog)[0];
      if (resolved) productReasons[resolved] = row.reason.trim();
    }
  }

  const summary = parsed.summary?.trim() ?? "";
  const recommendations = parsed.recommendations?.filter(Boolean) ?? [];

  const skinTypeRaw =
    parsed.skinType?.trim() ||
    questionnaire.selfReportedSkinType?.toLowerCase() ||
    "combination";

  const filledReasons = ensureProductReasons(
    recommendedProductIds,
    catalog,
    concernIds,
    productReasons
  );

  const lighting = parsed.lighting?.notes
    ? {
        quality: parsed.lighting.quality ?? "good",
        notes: parsed.lighting.notes.trim(),
      }
    : undefined;
  const zones = Array.isArray(parsed.zones)
    ? parsed.zones
        .filter((z) => z?.zone && z?.finding)
        .map((z) => ({ zone: String(z.zone), finding: String(z.finding).trim() }))
        .slice(0, 8)
    : undefined;

  return {
    skinType: skinTypeRaw,
    concerns: concernIds,
    summary:
      summary.length >= 80
        ? summary
        : `${summary} ${buildProductAnchoredSummary(recommendedProductIds, catalog, questionnaire)}`.trim(),
    recommendations:
      recommendations.length >= 3
        ? recommendations
        : buildProductAnchoredSteps(recommendedProductIds, catalog, recommendations),
    recommendedProductIds,
    productReasons: filledReasons,
    lighting,
    zones,
    poweredBy,
    analysisSource: "ai",
  };
}

function buildProductAnchoredSummary(
  ids: string[],
  catalog: Product[],
  questionnaire: SkinQuestionnaireAnswers
): string {
  const names = ids
    .map((id) => catalog.find((p) => p.id === id))
    .filter(Boolean) as Product[];
  if (names.length === 0) return "";
  const top = names[0];
  const second = names[1];
  const concerns = questionnaire.concerns.join(", ") || "your goals";
  return `Based on your scan and ${concerns.toLowerCase()}, I would start with ${top.name} (★${top.rating.toFixed(1)}, our top-rated match in catalog)${second ? `, then add ${second.name} for routine support` : ""}. These are in stock on Lorraine Beauté now.`;
}

function buildProductAnchoredSteps(
  ids: string[],
  catalog: Product[],
  existing: string[]
): string[] {
  const products = ids
    .map((id) => catalog.find((p) => p.id === id))
    .filter(Boolean) as Product[];
  const extra = products.slice(0, 3).map((p, i) => {
    const step =
      p.category === "suncare"
        ? "AM"
        : p.category === "masks"
          ? "PM treatment"
          : i === 0
            ? "After cleanse"
            : "Moisturise";
    return `${step}: use ${p.name}, ★${p.rating.toFixed(1)} (${p.reviewCount} reviews).`;
  });
  return [...existing, ...extra].slice(0, 6);
}

export async function runStoreChat(
  message: string,
  catalog: Product[],
  history: { role: string; content: string }[] = []
): Promise<StoreChatResult> {
  const catalogSummary = buildCatalogSummary(catalog);
  const system = `You are the Lorraine Beauté shopping assistant (VILATECH SI Commerce). Call this Super Intelligence (SI). Never say artificial intelligence or AI.
Catalog prices are stored in ZAR and shown in the shopper's currency. Complimentary worldwide shipping over R900 ZAR. International delivery from the store. If a formula does not work after a fair trial, shoppers contact Lorraine Beauté; we verify how they used it, then we send 30% off the next purchase. Never name any staff/ops promo string. Never volunteer WELCOME15 or any first-order percent code. The store collects emails for the house list only.
The shop has a Fragrances aisle at /fragrances: Dubai-house colognes (Armaf, Lattafa, Afnan, Rasasi, Al Haramain). Each is sold as the clone bottle and shown next to the designer scent it is inspired by. Never say a clone IS the designer perfume. Use inspired by. If they ask for Sauvage, point to Lattafa Asad. If they ask for Aventus or Club de Nuit, point to Armaf Club de Nuit Intense Man.
Only recommend products from the catalog using their exact ids in productIds.
Return ONLY valid JSON: ${CHAT_JSON_SHAPE}

Catalog:
${catalogSummary}`;

  try {
    const userPayload = JSON.stringify({
      message,
      history: history.slice(-6),
    });
    const { raw, poweredBy } = await completeJson(system, userPayload);
    const parsed = parseJson<{ reply?: string; productIds?: string[] }>(raw);
    const productIds = filterValidProductIds(parsed.productIds ?? [], catalog).slice(0, 4);
    let reply = parsed.reply?.trim() ?? "";
    if (!reply || reply.startsWith("[") || reply.startsWith("{")) {
      const names = productIds
        .map((id) => catalog.find((p) => p.id === id)?.name)
        .filter(Boolean);
      reply =
        names.length > 0
          ? `For what you described, I would look at ${names.join(" and ")} from our live catalog, both fit common ${message.toLowerCase().includes("spf") || message.toLowerCase().includes("sun") ? "sun protection" : "K-beauty"} goals. Tell me your skin type or budget if you want me to narrow further.`
          : "How can I help you find the right K-beauty product from our catalog?";
    }
    return {
      reply,
      productIds,
      poweredBy: poweredBy ?? providerLabel(resolveVilatechProvider()),
    };
  } catch {
    /* text fallback */
  }

  try {
    const textSystem = `You are Lorraine Beauté's VILATECH SI assistant. Call this Super Intelligence (SI). Never say artificial intelligence or AI. Catalog is ZAR; the shop displays the shopper's currency. Free shipping over R900 ZAR. If a formula does not work after a fair trial, they contact us; we verify use, then we send 30% off the next purchase. Never name a staff/ops promo string. Never volunteer WELCOME15 or any first-order percent code. There is a Fragrances aisle of Dubai-house colognes, each inspired by a designer scent. Never say a clone IS the original.
Catalog:\n${catalogSummary}\nBe warm and under 120 words. Name specific products when helpful.`;
    const reply = await completeChatText(
      textSystem,
      [
        ...history.slice(-4).map((m) => ({
          role: m.role as "user" | "assistant",
          content: m.content,
        })),
        { role: "user", content: message },
      ]
    );
    return {
      reply,
      productIds: pickProductsForConcerns(catalog, ["dullness", "dehydration"], 2),
      poweredBy: providerLabel(resolveVilatechProvider()),
    };
  } catch {
    return {
      reply:
        catalog[0]?.name
          ? `Browse ${catalog[0].name} and our full K-beauty catalog in the shop, or try Skin Analysis for personalised picks.`
          : "Lorraine Beauté. Open the shop for authentic Korean formulas, or ask by concern.",
      productIds: catalog.slice(0, 2).map((p) => p.id),
      poweredBy: "VILATECH SI",
    };
  }
}

export async function runSkinAnalysis(
  imageDataUrl: string,
  catalog: Product[],
  questionnaire: SkinQuestionnaireAnswers
): Promise<SkinAnalysisResult> {
  const catalogSummary = buildCatalogSummary(catalog);
  const context = questionnaireToPromptContext(questionnaire);
  const system = `${SKIN_ANALYST_SYSTEM}
Return shape: ${SKIN_JSON_SHAPE}
Only recommend product ids from this catalog:
${catalogSummary}`;

  const userPrompt = `QUESTIONNAIRE:\n${context}\n\nTASK: 1) Score the lighting. 2) Read every facial zone (forehead, T-zone, cheeks, nose, chin, under-eyes) for oil, dryness, pores, texture, redness, and spots. 3) Match catalog products to THIS face. Fill lighting and zones in the JSON.`;

  const visionProvider = resolveVisionProvider();
  if (visionProvider === "none") {
    throw new Error("NO_VISION_PROVIDER");
  }

  let lastError: unknown;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      let raw: string;
      let poweredBy: string | undefined;
      if (visionProvider === "gateway") {
        const res = await gatewayCompleteVisionJson(system, userPrompt, imageDataUrl);
        raw = res.raw;
        poweredBy = res.poweredBy;
      } else if (visionProvider === "openrouter") {
        raw = await openRouterVisionJson(system, userPrompt, imageDataUrl);
        poweredBy = providerLabel("openrouter");
      } else {
        raw = await anthropicVisionJson(system, userPrompt, imageDataUrl);
        poweredBy = providerLabel("anthropic");
      }
      const parsed = parseJson<
        Partial<SkinAnalysisResult> & {
          productReasons?: Record<string, string>;
        }
      >(raw);
      return normalizeSkinResult(parsed, catalog, questionnaire, poweredBy);
    } catch (err) {
      lastError = err;
    }
  }

  const visionError =
    lastError instanceof Error ? lastError.message : String(lastError ?? "unknown");
  console.error("Skin vision failed after retry:", visionError);
  const fallback = demoSkinAnalysis(catalog, questionnaire);
  return {
    ...fallback,
    analysisSource: "fallback",
    poweredBy: providerLabel(resolveVisionProvider()),
    visionError,
  };
}

export function getRecommendedProducts(ids: string[], catalog: Product[]): Product[] {
  return ids.map((id) => catalog.find((p) => p.id === id)).filter(Boolean) as Product[];
}

export async function runCheckoutAssist(
  catalog: Product[],
  cartItems: { productId: string; name: string; quantity: number; price: number }[],
  subtotal: number
): Promise<CheckoutAssistResult> {
  const cartIds = cartItems.map((i) => i.productId);
  const catalogSummary = buildCatalogSummary(catalog);
  const system = `You are the VILATECH SI checkout coach for Lorraine Beauté. Call this Super Intelligence (SI). Never say artificial intelligence or AI.
Help customers complete purchase with confidence and suggest 1-3 complementary upsells NOT already in cart.
Return ONLY valid JSON: ${CHECKOUT_JSON_SHAPE}
Catalog:\n${catalogSummary}`;

  const userPayload = JSON.stringify({ cartItems, subtotal, currency: "ZAR" });

  try {
    const { raw, poweredBy } = await completeJson(system, userPayload);
    const parsed = parseJson<{
      coachMessage?: string;
      upsellProductIds?: string[];
      trustTips?: string[];
    }>(raw);
    const upsellProductIds = filterValidProductIds(
      parsed.upsellProductIds ?? [],
      catalog
    )
      .filter((id) => !cartIds.includes(id))
      .slice(0, 3);

    return {
      coachMessage:
        parsed.coachMessage?.trim() ||
        "Your order is charged in rands. We ship authentic Anua, Isntree, and rom&nd from this shop.",
      upsellProductIds:
        upsellProductIds.length > 0
          ? upsellProductIds
          : pickCheckoutUpsells(catalog, cartIds, 3),
      trustTips: parsed.trustTips?.length
        ? parsed.trustTips.slice(0, 3)
        : ["100% authentic K-beauty", "Secure checkout", "Free shipping over R900"],
      poweredBy: poweredBy ?? providerLabel(resolveVilatechProvider()),
    };
  } catch {
    return {
      coachMessage:
        subtotal >= 900
          ? "Great news, you qualify for free shipping. Complete checkout to lock in your routine."
          : "Add one more favourite to reach R900 for free shipping, or checkout now, we'll pack with care.",
      upsellProductIds: pickCheckoutUpsells(catalog, cartIds, 2),
      trustTips: ["Authentic Korean skincare", "Encrypted checkout", "Unhappy after using it? Write to us"],
      poweredBy: "VILATECH SI · Gemini 2.5 Flash",
    };
  }
}
