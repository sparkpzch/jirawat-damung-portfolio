import { NextResponse } from "next/server";
import { readFile, writeFile } from "fs/promises";
import path from "path";
import { checkAdminAuth } from "../auth";

const DATA_PATH = path.join(process.cwd(), "app/data/portfolio-data.json");

async function readData() {
  const raw = await readFile(DATA_PATH, "utf-8");
  return JSON.parse(raw);
}

async function writeData(data: Record<string, unknown>) {
  await writeFile(DATA_PATH, JSON.stringify(data, null, 2) + "\n", "utf-8");
}

// GET /api/admin/experiences — list all experiences
export async function GET() {
  const data = await readData();
  return NextResponse.json(data.experiences);
}

// POST /api/admin/experiences — add a new experience
export async function POST(request: Request) {
  const denied = checkAdminAuth(request);
  if (denied) return denied;

  const body = await request.json();
  const data = await readData();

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

  data.experiences.push(newExperience);
  await writeData(data);

  return NextResponse.json(newExperience, { status: 201 });
}

// PUT /api/admin/experiences — update an existing experience
export async function PUT(request: Request) {
  const denied = checkAdminAuth(request);
  if (denied) return denied;

  const body = await request.json();
  const data = await readData();
  const index = data.experiences.findIndex(
    (e: { id: string }) => e.id === body.id,
  );

  if (index === -1) {
    return NextResponse.json(
      { error: "Experience not found" },
      { status: 404 },
    );
  }

  data.experiences[index] = { ...data.experiences[index], ...body };
  await writeData(data);

  return NextResponse.json(data.experiences[index]);
}

// DELETE /api/admin/experiences — delete an experience
export async function DELETE(request: Request) {
  const denied = checkAdminAuth(request);
  if (denied) return denied;

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  const data = await readData();

  data.experiences = data.experiences.filter(
    (e: { id: string }) => e.id !== id,
  );
  await writeData(data);

  return NextResponse.json({ success: true });
}
