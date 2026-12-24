import { readFile } from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function GET() {
  const file = path.join(process.cwd(), "public", "campaign", "lorraine-beaute-proofs.zip");
  try {
    const buf = await readFile(file);
    return new NextResponse(buf, {
      headers: {
        "Content-Type": "application/zip",
        "Content-Disposition": 'attachment; filename="lorraine-beaute-proofs.zip"',
        "Cache-Control": "public, max-age=3600",
      },
    });
  } catch {
    return NextResponse.json({ error: "Proofs zip not found" }, { status: 404 });
  }
}
