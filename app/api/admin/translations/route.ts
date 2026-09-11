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

      // Escape the value as a JSON string literal (handles quotes, backslashes,
      // newlines, and control characters), then strip the surrounding quotes
      // JSON.stringify adds since the regex below supplies its own.
      const escaped = JSON.stringify(value).slice(1, -1);
      // Also escape "$" so it can't be misread as a replacement pattern
      // (e.g. "$&", "$1") by String.prototype.replace.
      const escapedForReplacement = escaped.replace(/\$/g, "$$$$");

      // Match the key in the file and replace its value
      // Handles both single-line: "key": "value",
      // and multi-line:  "key":\n    "value",
      const keyPattern = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const singleLineRegex = new RegExp(`("${keyPattern}":\\s*)"([^"]*)"`);
      const multiLineRegex = new RegExp(
        `("${keyPattern}":\\s*\\n\\s*)"([^"]*)"`,
      );

      if (multiLineRegex.test(content)) {
        content = content.replace(multiLineRegex, `$1"${escapedForReplacement}"`);
      } else if (singleLineRegex.test(content)) {
        content = content.replace(singleLineRegex, `$1"${escapedForReplacement}"`);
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
