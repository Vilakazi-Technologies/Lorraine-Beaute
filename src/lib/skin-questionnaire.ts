export interface SkinQuestionnaireAnswers {
  primaryFrustration: string;
  afterWashFeel: string;
  routineLengthPref: string;
  ageRange: string;
  selfReportedSkinType: string;
  concerns: string[];
  routineLevel: string;
  sensitiveSkin: boolean;
  usesSpfDaily: boolean;
  primaryGoal: string;
}

export type SkinChoice = { value: string; title: string; body?: string };

export const SKIN_QUESTION_STEPS = [
  {
    id: "primaryFrustration",
    label: "What is your primary skin frustration?",
    type: "choice" as const,
    options: [
      {
        value: "dark-spots",
        title: "The Dark Spots",
        body: "I have stubborn hyperpigmentation or acne scars that refuse to fade.",
      },
      {
        value: "pores",
        title: "The Midday Shine",
        body: "My face looks like a frying pan by 2 PM and my pores look huge.",
      },
      {
        value: "breakouts",
        title: "The Breakout Cycle",
        body: "I constantly battle painful hormonal bumps along my jaw or forehead.",
      },
      {
        value: "combination",
        title: "The Great Divide",
        body: "My cheeks are flaky and dry, but my nose and forehead are super oily.",
      },
    ] satisfies SkinChoice[],
  },
  {
    id: "afterWashFeel",
    label: "How does your skin feel right after washing it?",
    type: "choice" as const,
    options: [
      {
        value: "barrier",
        title: "Tight, burning, or slightly red.",
        body: "Damaged Skin Barrier",
      },
      {
        value: "sebum",
        title: "Slick and oily within 30 minutes.",
        body: "Overactive Sebum",
      },
      {
        value: "combination",
        title: "Normal on the cheeks but shiny on the nose.",
        body: "Classic Combination",
      },
    ] satisfies SkinChoice[],
  },
  {
    id: "routineLengthPref",
    label: "What is your ideal routine length?",
    type: "choice" as const,
    options: [
      {
        value: "streaming",
        title: "Skin Streaming",
        body: "Give me 2 to 3 multi-tasking products maximum. I'm busy!",
      },
      {
        value: "glass",
        title: "The Glass Skin Experience",
        body: "I want the full, luxurious layering routine for maximum glow.",
      },
    ] satisfies SkinChoice[],
  },
  {
    id: "ageRange",
    label: "Your age range",
    type: "single" as const,
    options: ["18 to 24", "25 to 34", "35 to 44", "45 to 54", "55+"],
  },
  {
    id: "selfReportedSkinType",
    label: "How would you describe your skin?",
    type: "single" as const,
    options: ["Oily", "Dry", "Combination", "Normal", "Sensitive", "Not sure"],
  },
  {
    id: "concerns",
    label: "What would you like to improve?",
    type: "multi" as const,
    max: 3,
    options: [
      "Dullness",
      "Dehydration",
      "Dark spots",
      "Uneven tone",
      "Fine lines",
      "Texture",
      "Large pores",
      "Redness",
      "Dry lips",
      "Breakouts",
    ],
  },
  {
    id: "routineLevel",
    label: "Your current skincare routine",
    type: "single" as const,
    options: ["Minimal (cleanser only)", "Basic (cleanse + moisturise)", "Full (serums + SPF)", "Just starting out"],
  },
  {
    id: "usesSpfDaily",
    label: "Do you wear SPF most days?",
    type: "boolean" as const,
  },
  {
    id: "sensitiveSkin",
    label: "Is your skin easily irritated?",
    type: "boolean" as const,
  },
  {
    id: "primaryGoal",
    label: "Your main goal right now",
    type: "single" as const,
    options: [
      "Glass skin / glow",
      "Deep hydration",
      "Calm redness",
      "Anti-ageing",
      "Sun protection",
      "Simple routine I can stick to",
    ],
  },
] as const;

export function applyQuizChoice(
  prev: SkinQuestionnaireAnswers,
  id: "primaryFrustration" | "afterWashFeel" | "routineLengthPref",
  value: string
): SkinQuestionnaireAnswers {
  const next = { ...prev, [id]: value };
  if (id === "primaryFrustration") {
    const concernMap: Record<string, string[]> = {
      "dark-spots": ["Dark spots"],
      pores: ["Large pores"],
      breakouts: ["Breakouts"],
      combination: ["Dehydration", "Large pores"],
    };
    next.concerns = concernMap[value] ?? next.concerns;
  }
  if (id === "afterWashFeel") {
    if (value === "barrier") {
      next.selfReportedSkinType = "Sensitive";
      next.sensitiveSkin = true;
    } else if (value === "sebum") {
      next.selfReportedSkinType = "Oily";
      next.sensitiveSkin = false;
    } else if (value === "combination") {
      next.selfReportedSkinType = "Combination";
      next.sensitiveSkin = false;
    }
  }
  if (id === "routineLengthPref") {
    if (value === "streaming") {
      next.routineLevel = "Minimal (cleanser only)";
      next.primaryGoal = "Simple routine I can stick to";
    } else if (value === "glass") {
      next.routineLevel = "Full (serums + SPF)";
      next.primaryGoal = "Glass skin / glow";
    }
  }
  return next;
}

export function questionnaireToPromptContext(answers: SkinQuestionnaireAnswers): string {
  return [
    `Primary frustration: ${answers.primaryFrustration}`,
    `After washing: ${answers.afterWashFeel}`,
    `Ideal routine length: ${answers.routineLengthPref}`,
    `Age range: ${answers.ageRange}`,
    `Self-reported skin type: ${answers.selfReportedSkinType}`,
    `Concerns: ${answers.concerns.join(", ") || "none specified"}`,
    `Routine level: ${answers.routineLevel}`,
    `Sensitive skin: ${answers.sensitiveSkin ? "yes" : "no"}`,
    `Uses SPF daily: ${answers.usesSpfDaily ? "yes" : "no"}`,
    `Primary goal: ${answers.primaryGoal}`,
  ].join("\n");
}

export function mapConcernLabelsToIds(labels: string[]): string[] {
  const map: Record<string, string> = {
    dullness: "dullness",
    dehydration: "dehydration",
    "dark spots": "dark-spots",
    "uneven tone": "uneven-tone",
    "fine lines": "fine-lines",
    texture: "texture",
    "large pores": "large-pores",
    redness: "sensitivity",
    "dry lips": "dry-lips",
    breakouts: "texture",
  };
  return labels
    .map((l) => map[l.toLowerCase()] ?? l.toLowerCase().replace(/\s+/g, "-"))
    .filter(Boolean);
}

export function emptyQuestionnaire(): SkinQuestionnaireAnswers {
  return {
    primaryFrustration: "",
    afterWashFeel: "",
    routineLengthPref: "",
    ageRange: "",
    selfReportedSkinType: "",
    concerns: [],
    routineLevel: "",
    sensitiveSkin: false,
    usesSpfDaily: false,
    primaryGoal: "",
  };
}

export function isQuestionnaireComplete(a: SkinQuestionnaireAnswers): boolean {
  return Boolean(
    a.primaryFrustration &&
      a.afterWashFeel &&
      a.routineLengthPref &&
      a.ageRange &&
      a.selfReportedSkinType &&
      a.concerns.length > 0 &&
      a.routineLevel &&
      a.primaryGoal
  );
}
