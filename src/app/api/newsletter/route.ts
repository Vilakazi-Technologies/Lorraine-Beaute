import { NextResponse } from "next/server";
import { appendFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "fs";
import path from "path";
import { sendWelcomeEmail } from "@/lib/house-mail";

export const runtime = "nodejs";

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(req: Request) {
  let body: { email?: string; source?: string } = {};
  try {
    body = (await req.json()) as { email?: string; source?: string };
  } catch {
    return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  }

  const email = body.email?.trim().toLowerCase() ?? "";
  if (!isEmail(email)) {
    return NextResponse.json({ error: "A valid email is required" }, { status: 400 });
  }

  const dir = path.join(process.cwd(), "src", "data");
  const file = path.join(dir, "newsletter-signups.json");
  const entry = {
    email,
    source: body.source ?? "store",
    at: new Date().toISOString(),
  };

  try {
    if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
    let list: typeof entry[] = [];
    if (existsSync(file)) {
      list = JSON.parse(readFileSync(file, "utf-8")) as typeof entry[];
      if (!Array.isArray(list)) list = [];
    }
    if (!list.some((row) => row.email === email)) {
      list.push(entry);
      writeFileSync(file, JSON.stringify(list, null, 2), "utf-8");
    }
  } catch {
    try {
      appendFileSync(
        path.join(process.cwd(), "src", "data", "newsletter-signups.log"),
        `${entry.at}\t${entry.source}\t${entry.email}\n`
      );
    } catch {
      /* read-only host */
    }
  }

  const mailed = await sendWelcomeEmail(email);
  return NextResponse.json({ ok: true, mailed: mailed.ok });
}
