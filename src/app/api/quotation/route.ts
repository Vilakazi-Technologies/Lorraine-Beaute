import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    const parsed = await request.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return NextResponse.json({ ok: false }, { status: 400 });
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const fullName = String(body.full_name || "").trim();
  const email = String(body.email || "").trim();
  if (!fullName || !email) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  console.log(
    "[form-submission] lorraine-quotation",
    JSON.stringify({ receivedAt: new Date().toISOString(), ...body }),
  );

  return NextResponse.json({ ok: true, success: true });
}
