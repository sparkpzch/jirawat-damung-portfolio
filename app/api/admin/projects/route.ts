import { NextResponse } from "next/server";
import { checkAdminAuth } from "../auth";
import { readDataArray, writeDataArray } from "../data-file";

interface StoredProject extends Record<string, unknown> {
  id: string;
}

const readProjects = () => readDataArray<StoredProject>("projects");
const writeProjects = (projects: StoredProject[]) =>
  writeDataArray("projects", "Project", projects);

// GET /api/admin/projects — list all projects
export async function GET(request: Request) {
  const denied = checkAdminAuth(request);
  if (denied) return denied;

  const projects = await readProjects();
  return NextResponse.json(projects);
}

// POST /api/admin/projects — add a new project
export async function POST(request: Request) {
  const denied = checkAdminAuth(request);
  if (denied) return denied;

  const body = await request.json();
  const projects = await readProjects();

  const newProject = {
    id: `proj-${Date.now()}`,
    title: body.title || "",
    description: body.description || "",
    image: body.image || "/images/placeholder.png",
    tags: body.tags || [],
    github: body.github || undefined,
    info: body.info || undefined,
  };

  projects.push(newProject);
  await writeProjects(projects);

  return NextResponse.json(newProject, { status: 201 });
}

// PUT /api/admin/projects — update an existing project
export async function PUT(request: Request) {
  const denied = checkAdminAuth(request);
  if (denied) return denied;

  const body = await request.json();
  const projects = await readProjects();
  const index = projects.findIndex((p) => p.id === body.id);

  if (index === -1) {
    return NextResponse.json({ error: "Project not found" }, { status: 404 });
  }

  projects[index] = { ...projects[index], ...body };
  await writeProjects(projects);

  return NextResponse.json(projects[index]);
}

// DELETE /api/admin/projects — delete a project
export async function DELETE(request: Request) {
  const denied = checkAdminAuth(request);
  if (denied) return denied;

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  const projects = await readProjects();

  const filtered = projects.filter((p) => p.id !== id);
  await writeProjects(filtered);

  return NextResponse.json({ success: true });
}
