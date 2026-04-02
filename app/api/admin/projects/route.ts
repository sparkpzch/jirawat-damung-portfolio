import { NextResponse } from "next/server";
import { readFile, writeFile } from "fs/promises";
import path from "path";
import { checkAdminAuth } from "../auth";

const DATA_PATH = path.join(process.cwd(), "app/data/portfolio-data.ts");

/** Extract the `projects` array from the TypeScript source */
async function readProjects() {
  const content = await readFile(DATA_PATH, "utf-8");
  const match = content.match(
    /export\s+const\s+projects:\s*Project\[\]\s*=\s*(\[[\s\S]*?\n\];)/,
  );
  if (!match)
    throw new Error("Could not parse projects from portfolio-data.ts");
  // Use Function constructor to evaluate the array literal safely
  return JSON.parse(
    match[1]
      .replace(/,(\s*[\]}])/g, "$1") // strip trailing commas
      .replace(/'/g, '"'), // normalise quotes
  );
}

/** Write the `projects` array back into the TypeScript source */
async function writeProjects(projects: Record<string, unknown>[]) {
  let content = await readFile(DATA_PATH, "utf-8");
  const serialized = JSON.stringify(projects, null, 2)
    .replace(/\n/g, "\n  ") // indent body to match file style
    .replace(/^/, "  ") // indent opening bracket
    .replace(/\n  \]$/, "\n]"); // un-indent closing bracket
  content = content.replace(
    /export\s+const\s+projects:\s*Project\[\]\s*=\s*\[[\s\S]*?\n\];/,
    `export const projects: Project[] = ${serialized.trimStart()};`,
  );
  await writeFile(DATA_PATH, content, "utf-8");
}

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
  const index = projects.findIndex((p: { id: string }) => p.id === body.id);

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

  const filtered = projects.filter((p: { id: string }) => p.id !== id);
  await writeProjects(filtered);

  return NextResponse.json({ success: true });
}
