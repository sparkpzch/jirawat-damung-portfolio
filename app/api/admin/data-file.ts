import { readFile, writeFile } from "fs/promises";
import path from "path";

const DATA_PATH = path.join(process.cwd(), "app/data/portfolio-data.ts");

/**
 * Reads a top-level `export const <exportName>: <Type>[] = [...]` array
 * literal out of portfolio-data.ts and parses it as JSON. Shared by every
 * admin CRUD route so the (fragile, dev-only) source-parsing logic lives
 * in exactly one place.
 */
export async function readDataArray<T>(exportName: string): Promise<T[]> {
  const content = await readFile(DATA_PATH, "utf-8");
  const pattern = new RegExp(
    `export\\s+const\\s+${exportName}:\\s*\\w+\\[\\]\\s*=\\s*(\\[[\\s\\S]*?\\n\\];)`,
  );
  const match = content.match(pattern);
  if (!match) {
    throw new Error(`Could not find "${exportName}" in portfolio-data.ts`);
  }
  return JSON.parse(
    match[1]
      .replace(/,(\s*[\]}])/g, "$1") // strip trailing commas
      .replace(/'/g, '"'), // normalise quotes
  );
}

/** Serializes `data` and writes it back over the matching array literal. */
export async function writeDataArray(
  exportName: string,
  typeName: string,
  data: Record<string, unknown>[],
): Promise<void> {
  const content = await readFile(DATA_PATH, "utf-8");
  const serialized = JSON.stringify(data, null, 2)
    .replace(/\n/g, "\n  ") // indent body to match file style
    .replace(/^/, "  ") // indent opening bracket
    .replace(/\n  \]$/, "\n]"); // un-indent closing bracket

  const pattern = new RegExp(
    `export\\s+const\\s+${exportName}:\\s*${typeName}\\[\\]\\s*=\\s*\\[[\\s\\S]*?\\n\\];`,
  );
  const updated = content.replace(
    pattern,
    `export const ${exportName}: ${typeName}[] = ${serialized.trimStart()};`,
  );
  await writeFile(DATA_PATH, updated, "utf-8");
}
