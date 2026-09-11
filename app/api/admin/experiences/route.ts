import { NextResponse } from "next/server";
import { checkAdminAuth } from "../auth";
import { readDataArray, writeDataArray } from "../data-file";

interface StoredExperience extends Record<string, unknown> {
  id: string;
}

const readExperiences = () => readDataArray<StoredExperience>("experiences");
const writeExperiences = (experiences: StoredExperience[]) =>
  writeDataArray("experiences", "Experience", experiences);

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
    groupId: body.groupId || "cosi",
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
  const index = experiences.findIndex((e) => e.id === body.id);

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

  const filtered = experiences.filter((e) => e.id !== id);
  await writeExperiences(filtered);

  return NextResponse.json({ success: true });
}
