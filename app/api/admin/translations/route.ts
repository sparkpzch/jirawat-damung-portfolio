import { NextResponse } from "next/server";
import { readFile, writeFile } from "fs/promises";
import path from "path";
import { checkAdminAuth } from "../auth";

const TRANSLATIONS_PATH = path.join(process.cwd(), "app/data/translations.ts");

// PUT /api/admin/translations — update translation keys directly in translations.ts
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

  try {
    let content = await readFile(TRANSLATIONS_PATH, "utf-8");

    for (const [key, value] of Object.entries(keys)) {
      if (!value.trim()) continue;

      // Escape special characters for the replacement value
      const escaped = value
        .replace(/\\/g, "\\\\")
        .replace(/"/g, '\\"')
        .replace(/\n/g, "\\n");

      // Match the key in the file and replace its value
      // Handles both single-line: "key": "value",
      // and multi-line:  "key":\n    "value",
      const singleLineRegex = new RegExp(
        `("${key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}":\\s*)"([^"]*)"`,
      );
      const multiLineRegex = new RegExp(
        `("${key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}":\\s*\\n\\s*)"([^"]*)"`,
      );

      if (multiLineRegex.test(content)) {
        content = content.replace(multiLineRegex, `$1"${escaped}"`);
      } else if (singleLineRegex.test(content)) {
        content = content.replace(singleLineRegex, `$1"${escaped}"`);
      }
      // If key not found, skip (don't add new keys via admin)
    }

    await writeFile(TRANSLATIONS_PATH, content, "utf-8");
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json(
      { error: `Failed to update translations: ${err}` },
      { status: 500 },
    );
  }
}
