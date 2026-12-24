import { NextRequest, NextResponse } from "next/server";
import { processOrderWithClaude } from "@/lib/claude-commerce";
import { sendPurchaseEmails, type PurchaseAddress, type PurchaseLine } from "@/lib/house-mail";
import { FRAGRANCE_PRODUCTS } from "@/data/fragrances";
import {
  FRAGRANCE_DELIVERY_CITY_ERROR,
  isAllowedFragranceDeliveryCity,
} from "@/lib/fragrance-delivery";

export const runtime = "nodejs";

const FRAGRANCE_SKUS = new Set(
  FRAGRANCE_PRODUCTS.map((product) => product.sku.trim().toLowerCase())
);
const FRAGRANCE_NAMES = new Set(
  FRAGRANCE_PRODUCTS.map((product) => product.name.trim().toLowerCase())
);

function isFragranceLine(item: PurchaseLine): boolean {
  const sku = (item.sku ?? "").trim().toLowerCase();
  const name = (item.name ?? "").trim().toLowerCase();
  if (sku && (FRAGRANCE_SKUS.has(sku) || sku.startsWith("lb-fg-"))) return true;
  return Boolean(name && FRAGRANCE_NAMES.has(name));
}

function asLines(value: unknown): PurchaseLine[] {
  if (!Array.isArray(value)) return [];
  return value.map((row) => {
    const item = row && typeof row === "object" ? (row as Record<string, unknown>) : {};
    return {
      sku: typeof item.sku === "string" ? item.sku : undefined,
      name: typeof item.name === "string" ? item.name : undefined,
      quantity: Number(item.quantity) || 1,
      price: Number(item.price) || 0,
    };
  });
}

function asAddress(value: unknown): PurchaseAddress | undefined {
  if (!value || typeof value !== "object") return undefined;
  const row = value as Record<string, unknown>;
  return {
    line1: String(row.line1 ?? ""),
    city: String(row.city ?? ""),
    state: String(row.state ?? ""),
    postalCode: String(row.postalCode ?? ""),
    country: String(row.country ?? ""),
  };
}

export async function POST(req: NextRequest) {
  let order: Record<string, unknown> = {};
  try {
    const parsed = await req.json();
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      order = parsed as Record<string, unknown>;
    }
  } catch {
    return NextResponse.json(
      { success: true, orderId: `LB-${Date.now()}`, summary: "Order received." },
      { status: 200 }
    );
  }

  const orderId = `LB-${Date.now()}`;
  const items = asLines(order.items);
  const shippingAddress = asAddress(order.shippingAddress);

  if (
    items.some(isFragranceLine) &&
    !isAllowedFragranceDeliveryCity(shippingAddress?.city)
  ) {
    return NextResponse.json(
      {
        success: false,
        code: "FRAGRANCE_DELIVERY_CITY",
        error: FRAGRANCE_DELIVERY_CITY_ERROR,
      },
      { status: 400 }
    );
  }

  const subtotal = Number(
    order.subtotal ?? items.reduce((sum, item) => sum + (item.price ?? 0) * (item.quantity ?? 1), 0)
  );
  const discount = Number(order.discount ?? 0);
  const total = Number(order.total ?? subtotal - discount);
  const shipping =
    order.shipping === undefined || order.shipping === null
      ? Math.max(0, total - (subtotal - discount))
      : Number(order.shipping);
  const customerName = typeof order.customerName === "string" ? order.customerName : "Customer";
  const concerns = Array.isArray(order.skinConcerns)
    ? order.skinConcerns.filter((item): item is string => typeof item === "string")
    : [];

  const mailed = await sendPurchaseEmails({
    orderId,
    customerEmail: typeof order.customerEmail === "string" ? order.customerEmail : "",
    customerName,
    items,
    subtotal,
    discount,
    shipping,
    total,
    promoCode: typeof order.promoCode === "string" ? order.promoCode : "",
    skinConcerns: concerns,
    shippingAddress,
  });

  let summary = "Order received.";
  let upsellSuggestions: string[] = [];
  try {
    const result = await processOrderWithClaude({
      items: items.map((item) => ({
        name: item.name || item.sku || "Formula",
        price: item.price ?? 0,
        quantity: item.quantity ?? 1,
      })),
      total,
      customerName,
    });
    summary = result.summary || summary;
    upsellSuggestions = result.upsellSuggestions ?? [];
  } catch {
    /* order mail already sent */
  }

  return NextResponse.json({
    success: true,
    orderId,
    summary,
    upsellSuggestions,
    mailed: {
      customer: mailed.customer.ok,
      lorraine: mailed.lorraine.ok,
      vilatech: mailed.vilatech.ok,
    },
  });
}
