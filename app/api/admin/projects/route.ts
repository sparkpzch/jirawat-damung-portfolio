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

// GET /api/admin/projects — list all projects
export async function GET() {
  const data = await readData();
  return NextResponse.json(data.projects);
}

// POST /api/admin/projects — add a new project
export async function POST(request: Request) {
  const denied = checkAdminAuth(request);
  if (denied) return denied;

  const body = await request.json();
  const data = await readData();

  const newProject = {
    id: `proj-${Date.now()}`,
    title: body.title || "",
    description: body.description || "",
    image: body.image || "/images/placeholder.png",
    tags: body.tags || [],
    github: body.github || undefined,
    info: body.info || undefined,
  };

  data.projects.push(newProject);
  await writeData(data);

  return NextResponse.json(newProject, { status: 201 });
}

// PUT /api/admin/projects — update an existing project
export async function PUT(request: Request) {
  const denied = checkAdminAuth(request);
  if (denied) return denied;

  const body = await request.json();
  const data = await readData();
  const index = data.projects.findIndex(
    (p: { id: string }) => p.id === body.id,
  );

  if (index === -1) {
    return NextResponse.json({ error: "Project not found" }, { status: 404 });
  }

  data.projects[index] = { ...data.projects[index], ...body };
  await writeData(data);

  return NextResponse.json(data.projects[index]);
}

// DELETE /api/admin/projects — delete a project
export async function DELETE(request: Request) {
  const denied = checkAdminAuth(request);
  if (denied) return denied;

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  const data = await readData();

  data.projects = data.projects.filter((p: { id: string }) => p.id !== id);
  await writeData(data);

  return NextResponse.json({ success: true });
}
