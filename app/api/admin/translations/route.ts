import { NextResponse } from "next/server";
import { readFile, writeFile } from "fs/promises";
import path from "path";
import { checkAdminAuth } from "../auth";

const TRANSLATIONS_PATH = path.join(
  process.cwd(),
  "app/data/translations-overrides.json",
);

async function readOverrides(): Promise<
  Record<string, Record<string, string>>
> {
  try {
    const raw = await readFile(TRANSLATIONS_PATH, "utf-8");
    return JSON.parse(raw);
  } catch {
    return { en: {}, th: {} };
  }
}

async function writeOverrides(data: Record<string, Record<string, string>>) {
  await writeFile(
    TRANSLATIONS_PATH,
    JSON.stringify(data, null, 2) + "\n",
    "utf-8",
  );
}

// GET /api/admin/translations — get all overrides
export async function GET() {
  const overrides = await readOverrides();
  return NextResponse.json(overrides);
}

// PUT /api/admin/translations — update translation keys for a given locale
// Body: { locale: "th", keys: { "exp-1.title": "...", "exp-1.description": "..." } }
export async function PUT(request: Request) {
  const denied = checkAdminAuth(request);
  if (denied) return denied;

  const body = await request.json();
  const { locale, keys } = body as {
    locale: string;
    keys: Record<string, string>;
  };

  if (!locale || !keys) {
    return NextResponse.json(
      { error: "locale and keys are required" },
      { status: 400 },
    );
  }

  const overrides = await readOverrides();
  if (!overrides[locale]) overrides[locale] = {};

  for (const [key, value] of Object.entries(keys)) {
    if (value.trim()) {
      overrides[locale][key] = value;
    } else {
      delete overrides[locale][key];
    }
  }

  await writeOverrides(overrides);
  return NextResponse.json({ success: true });
}
