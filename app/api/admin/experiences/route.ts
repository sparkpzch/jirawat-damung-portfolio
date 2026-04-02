import { NextResponse } from "next/server";
import { readFile, writeFile } from "fs/promises";
import path from "path";
import { checkAdminAuth } from "../auth";

const DATA_PATH = path.join(process.cwd(), "app/data/portfolio-data.ts");

/** Extract the `experiences` array from the TypeScript source */
async function readExperiences() {
  const content = await readFile(DATA_PATH, "utf-8");
  const match = content.match(
    /export\s+const\s+experiences:\s*Experience\[\]\s*=\s*(\[[\s\S]*?\n\];)/,
  );
  if (!match)
    throw new Error("Could not parse experiences from portfolio-data.ts");
  return JSON.parse(
    match[1]
      .replace(/,(\s*[\]}])/g, "$1") // strip trailing commas
      .replace(/'/g, '"'), // normalise quotes
  );
}

/** Write the `experiences` array back into the TypeScript source */
async function writeExperiences(experiences: Record<string, unknown>[]) {
  let content = await readFile(DATA_PATH, "utf-8");
  const serialized = JSON.stringify(experiences, null, 2)
    .replace(/\n/g, "\n  ") // indent body
    .replace(/^/, "  ") // indent opening bracket
    .replace(/\n  \]$/, "\n]"); // un-indent closing bracket
  content = content.replace(
    /export\s+const\s+experiences:\s*Experience\[\]\s*=\s*\[[\s\S]*?\n\];/,
    `export const experiences: Experience[] = ${serialized.trimStart()};`,
  );
  await writeFile(DATA_PATH, content, "utf-8");
}

// GET /api/admin/experiences — list all experiences
export async function GET(request: Request) {
  const denied = checkAdminAuth(request);
  if (denied) return denied;

  const experiences = await readExperiences();
  return NextResponse.json(experiences);
}

// POST /api/admin/experiences — add a new experience
export async function POST(request: Request) {
  const denied = checkAdminAuth(request);
  if (denied) return denied;

  const body = await request.json();
  const experiences = await readExperiences();

  const newExperience = {
    id: `exp-${Date.now()}`,
    title: body.title || "",
    org: body.org || "",
    period: body.period || "",
    description: body.description || "",
    tags: body.tags || [],
    image: body.image || "/images/placeholder.png",
    award: body.award || undefined,
  };

  experiences.push(newExperience);
  await writeExperiences(experiences);

  return NextResponse.json(newExperience, { status: 201 });
}

// PUT /api/admin/experiences — update an existing experience
export async function PUT(request: Request) {
  const denied = checkAdminAuth(request);
  if (denied) return denied;

  const body = await request.json();
  const experiences = await readExperiences();
  const index = experiences.findIndex((e: { id: string }) => e.id === body.id);

  if (index === -1) {
    return NextResponse.json(
      { error: "Experience not found" },
      { status: 404 },
    );
  }

  experiences[index] = { ...experiences[index], ...body };
  await writeExperiences(experiences);

  return NextResponse.json(experiences[index]);
}

// DELETE /api/admin/experiences — delete an experience
export async function DELETE(request: Request) {
  const denied = checkAdminAuth(request);
  if (denied) return denied;

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  const experiences = await readExperiences();

  const filtered = experiences.filter((e: { id: string }) => e.id !== id);
  await writeExperiences(filtered);

  return NextResponse.json({ success: true });
}
