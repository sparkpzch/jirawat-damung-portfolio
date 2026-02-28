import { NextResponse } from "next/server";
import { readFile } from "fs/promises";
import path from "path";

const OVERRIDES_PATH = path.join(
  process.cwd(),
  "app/data/translations-overrides.json",
);

// Public (no auth needed) — returns translation overrides
export async function GET() {
  try {
    const raw = await readFile(OVERRIDES_PATH, "utf-8");
    return NextResponse.json(JSON.parse(raw));
  } catch {
    return NextResponse.json({ en: {}, th: {} });
  }
}
