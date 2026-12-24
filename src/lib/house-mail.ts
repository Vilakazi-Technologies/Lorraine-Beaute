import { WELCOME15 } from "@/lib/promo-codes";
import { formatPrice, FREE_SHIPPING_THRESHOLD, STORE_NAME } from "@/lib/utils";

/**
 * Transactional mail for Lorraine Beauté.
 *
 * Provider: Resend (same account BookSmart uses, from noreply@vilatech.co).
 *
 * Inboxes:
 * - Subscriber / buyer: the address they typed.
 * - Lorraine order receipt: LORRAINE_ORDERS_EMAIL, or lorraine.beaute.26@gmail.com.
 *   That Gmail is the house mailbox named for Lorraine. It is not created here.
 * - VILATECH order notice: VILATECH_ORDERS_EMAIL, or vilatech17@gmail.com
 *   (src/app/quotation/page.tsx).
 */

const RESEND_URL = "https://api.resend.com/emails";
const STORE_URL = "https://lorraine-beauty-store.vercel.app";

const INK = "#141210";
const CREAM = "#f6f3ee";
const PAPER = "#faf7f2";
const GOLD = "#c9a56a";
const BAND = "#efe8dc";

export const LORRAINE_GMAIL_FALLBACK = "lorraine.beaute.26@gmail.com";
export const VILATECH_ORDERS_FALLBACK = "vilatech17@gmail.com";

type MailResult = { ok: boolean; id?: string; error?: string; to?: string };

export type PurchaseLine = {
  sku?: string;
  name?: string;
  quantity?: number;
  price?: number;
};

export type PurchaseAddress = {
  line1?: string;
  city?: string;
  state?: string;
  postalCode?: string;
  country?: string;
};

export type PurchaseMail = {
  orderId: string;
  customerEmail?: string;
  customerName?: string;
  items?: PurchaseLine[];
  subtotal?: number;
  discount?: number;
  shipping?: number;
  total?: number;
  promoCode?: string;
  skinConcerns?: string[];
  shippingAddress?: PurchaseAddress;
};

function mailEnv() {
  return {
    apiKey: process.env.RESEND_API_KEY?.trim() ?? "",
    from: process.env.EMAIL_FROM?.trim() || `${STORE_NAME} <noreply@vilatech.co>`,
    replyTo: process.env.EMAIL_REPLY_TO?.trim() || process.env.LORRAINE_ORDERS_EMAIL?.trim() || LORRAINE_GMAIL_FALLBACK,
    lorraine: process.env.LORRAINE_ORDERS_EMAIL?.trim() || LORRAINE_GMAIL_FALLBACK,
    vilatech: process.env.VILATECH_ORDERS_EMAIL?.trim() || VILATECH_ORDERS_FALLBACK,
  };
}

function esc(value: unknown) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function money(amount: number) {
  return esc(formatPrice(Number.isFinite(amount) ? amount : 0));
}

function discountLabel(code: string | undefined) {
  const trimmed = code?.trim() ?? "";
  if (!trimmed || trimmed.toUpperCase() === WELCOME15.code) return "First-order courtesy";
  return trimmed;
}

function addressLine(address: PurchaseAddress | undefined) {
  if (!address) return "";
  return [address.line1, address.city, address.state, address.postalCode, address.country]
    .map((part) => String(part ?? "").trim())
    .filter(Boolean)
    .join(", ");
}

function shell(heading: string, bodyHtml: string) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${esc(heading)}</title>
</head>
<body style="margin:0;padding:0;background:${INK};">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${INK};padding:28px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:${PAPER};">
          <tr>
            <td style="background:${INK};padding:28px 32px 24px;text-align:center;border-bottom:2px solid ${GOLD};">
              <p style="margin:0 0 10px;font-family:Georgia,'Times New Roman',serif;font-size:11px;letter-spacing:0.28em;text-transform:uppercase;color:${GOLD};">${esc(STORE_NAME)}</p>
              <h1 style="margin:0;font-family:Georgia,'Times New Roman',serif;font-size:28px;line-height:1.25;font-weight:normal;color:${CREAM};">${esc(heading)}</h1>
            </td>
          </tr>
          <tr>
            <td style="padding:32px;font-family:Georgia,'Times New Roman',serif;font-size:16px;line-height:1.6;color:${INK};">
              ${bodyHtml}
            </td>
          </tr>
          <tr>
            <td style="background:${BAND};padding:18px 32px;text-align:center;border-top:1px solid ${GOLD};">
              <p style="margin:0;font-family:Georgia,'Times New Roman',serif;font-size:12px;letter-spacing:0.16em;text-transform:uppercase;color:${INK};">${esc(STORE_NAME)}</p>
              <p style="margin:8px 0 0;font-family:Georgia,'Times New Roman',serif;font-size:12px;color:#5c5348;">Complimentary shipping on orders over R${FREE_SHIPPING_THRESHOLD}.</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function lineRows(items: PurchaseLine[]) {
  if (items.length === 0) {
    return `<tr><td style="padding:10px 0;font-family:Georgia,'Times New Roman',serif;font-size:15px;color:${INK};">Items will be confirmed by the house.</td></tr>`;
  }
  return items
    .map((item) => {
      const qty = Math.max(1, Number(item.quantity) || 1);
      const price = Number(item.price) || 0;
      const name = item.name?.trim() || item.sku?.trim() || "Formula";
      const sku = item.sku?.trim();
      const meta = sku ? `${esc(sku)} · ${qty}` : String(qty);
      return `<tr>
        <td style="padding:10px 0;border-bottom:1px solid ${BAND};font-family:Georgia,'Times New Roman',serif;font-size:15px;color:${INK};">${esc(name)}<br /><span style="font-size:12px;letter-spacing:0.08em;color:#5c5348;">${meta}</span></td>
        <td align="right" style="padding:10px 0;border-bottom:1px solid ${BAND};font-family:Georgia,'Times New Roman',serif;font-size:15px;color:${INK};white-space:nowrap;">${money(price * qty)}</td>
      </tr>`;
    })
    .join("");
}

function totalsBlock(order: PurchaseMail) {
  const subtotal = Number(order.subtotal ?? 0);
  const discount = Number(order.discount ?? 0);
  const shipping = Number(order.shipping ?? 0);
  const total = Number(order.total ?? subtotal - discount + shipping);
  const rows = [
    `<tr><td style="padding:6px 0;font-family:Georgia,'Times New Roman',serif;font-size:14px;color:#5c5348;">Subtotal</td><td align="right" style="padding:6px 0;font-family:Georgia,'Times New Roman',serif;font-size:14px;color:${INK};">${money(subtotal)}</td></tr>`,
  ];
  if (discount > 0) {
    rows.push(
      `<tr><td style="padding:6px 0;font-family:Georgia,'Times New Roman',serif;font-size:14px;color:#5c5348;">${esc(discountLabel(order.promoCode))}</td><td align="right" style="padding:6px 0;font-family:Georgia,'Times New Roman',serif;font-size:14px;color:${INK};">-${money(discount)}</td></tr>`
    );
  }
  rows.push(
    `<tr><td style="padding:6px 0;font-family:Georgia,'Times New Roman',serif;font-size:14px;color:#5c5348;">Shipping</td><td align="right" style="padding:6px 0;font-family:Georgia,'Times New Roman',serif;font-size:14px;color:${INK};">${shipping === 0 ? "Complimentary" : money(shipping)}</td></tr>`,
    `<tr><td style="padding:10px 0 0;border-top:1px solid ${GOLD};font-family:Georgia,'Times New Roman',serif;font-size:16px;color:${INK};">Total</td><td align="right" style="padding:10px 0 0;border-top:1px solid ${GOLD};font-family:Georgia,'Times New Roman',serif;font-size:16px;color:${INK};">${money(total)}</td></tr>`
  );
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:8px;">${rows.join("")}</table>`;
}

export function welcomeHtml() {
  const body = `
    <p style="margin:0 0 16px;">You are on the house list.</p>
    <p style="margin:0 0 16px;">A first order from this list carries 15 percent off. Reply to this letter and the house places the courtesy on the order.</p>
    <p style="margin:0 0 24px;">Complimentary shipping on orders over R${FREE_SHIPPING_THRESHOLD}.</p>
    <p style="margin:0;"><a href="${STORE_URL}/shop" style="color:${INK};">Shop the house</a></p>
  `;
  return shell("You are with the house", body);
}

export function buyerOrderHtml(order: PurchaseMail) {
  const name = order.customerName?.trim() || "there";
  const shipped = addressLine(order.shippingAddress);
  const body = `
    <p style="margin:0 0 16px;">${esc(name)}, the house has your order.</p>
    <p style="margin:0 0 20px;letter-spacing:0.14em;text-transform:uppercase;font-size:12px;color:#5c5348;">${esc(order.orderId)}</p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${lineRows(order.items ?? [])}</table>
    ${totalsBlock(order)}
    ${shipped ? `<p style="margin:20px 0 0;font-size:14px;color:#5c5348;">Ships to ${esc(shipped)}.</p>` : ""}
    <p style="margin:20px 0 0;">We will write again when it leaves the house.</p>
  `;
  return shell("Your order", body);
}

export function houseReceiptHtml(order: PurchaseMail, audience: "lorraine" | "vilatech") {
  const heading = audience === "lorraine" ? "Order receipt" : "Order notice";
  const intro =
    audience === "lorraine"
      ? "A new order is in for Lorraine Beauté."
      : "VILATECH order notice for Lorraine Beauté.";
  const shipped = addressLine(order.shippingAddress);
  const concerns = (order.skinConcerns ?? []).map((item) => item.trim()).filter(Boolean);
  const body = `
    <p style="margin:0 0 16px;">${esc(intro)}</p>
    <p style="margin:0 0 8px;letter-spacing:0.14em;text-transform:uppercase;font-size:12px;color:#5c5348;">${esc(order.orderId)}</p>
    <p style="margin:0 0 4px;">${esc(order.customerName || "Customer")}</p>
    <p style="margin:0 0 16px;">${esc(order.customerEmail || "No email")}</p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${lineRows(order.items ?? [])}</table>
    ${totalsBlock(order)}
    ${shipped ? `<p style="margin:20px 0 0;">Address: ${esc(shipped)}</p>` : ""}
    ${concerns.length ? `<p style="margin:12px 0 0;">Skin concerns: ${esc(concerns.join(", "))}</p>` : ""}
  `;
  return shell(heading, body);
}

async function sendHtml(to: string, subject: string, html: string, replyTo?: string): Promise<MailResult> {
  const env = mailEnv();
  const address = to.trim();
  if (!address.includes("@")) return { ok: false, error: "Missing recipient", to: address };
  if (!env.apiKey) {
    console.warn("[house-mail] RESEND_API_KEY missing. Skipped", subject);
    return { ok: false, error: "RESEND_API_KEY missing", to: address };
  }

  try {
    const res = await fetch(RESEND_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: env.from,
        to: [address],
        subject,
        html,
        reply_to: replyTo || env.replyTo,
      }),
    });
    const data = (await res.json().catch(() => ({}))) as { id?: string; message?: string };
    if (!res.ok) {
      console.error("[house-mail]", res.status, data.message || subject);
      return { ok: false, error: data.message || `Resend ${res.status}`, to: address };
    }
    return { ok: true, id: data.id, to: address };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Send failed";
    console.error("[house-mail]", message);
    return { ok: false, error: message, to: address };
  }
}

export async function sendWelcomeEmail(email: string) {
  const env = mailEnv();
  return sendHtml(
    email,
    `Welcome to ${STORE_NAME}`,
    welcomeHtml(),
    env.replyTo
  );
}

export async function sendPurchaseEmails(order: PurchaseMail) {
  const env = mailEnv();
  const buyer = order.customerEmail?.trim() ?? "";
  const buyerReply = env.lorraine;
  const internalReply = buyer.includes("@") ? buyer : env.replyTo;

  const [customer, lorraine, vilatech] = await Promise.all([
    buyer
      ? sendHtml(
          buyer,
          `Your ${STORE_NAME} order ${order.orderId}`,
          buyerOrderHtml(order),
          buyerReply
        )
      : Promise.resolve({ ok: false, error: "No buyer email", to: "" } satisfies MailResult),
    sendHtml(
      env.lorraine,
      `Order ${order.orderId} for ${STORE_NAME}`,
      houseReceiptHtml(order, "lorraine"),
      internalReply
    ),
    sendHtml(
      env.vilatech,
      `VILATECH notice ${order.orderId} for ${STORE_NAME}`,
      houseReceiptHtml(order, "vilatech"),
      internalReply
    ),
  ]);

  return { customer, lorraine, vilatech };
}
