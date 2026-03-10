import { NextResponse } from "next/server";

/**
 * Security checks for admin API routes.
 * - ADMIN_MODE env var must be "true"
 * - NODE_ENV must be "development"
 * - Request must originate from localhost
 *
 * Returns null if authorized, or a NextResponse 403 if denied.
 */
export function checkAdminAuth(request: Request): NextResponse | null {
  const adminMode = process.env.ADMIN_MODE;
  const isDev = process.env.NODE_ENV === "development";

  if (adminMode !== "true" || !isDev) {
    return NextResponse.json(
      { error: "Forbidden — admin mode is disabled" },
      { status: 403 },
    );
  }

  // Additional check: ensure request comes from localhost
  const host = request.headers.get("host") || "";
  const isLocalhost =
    host.startsWith("localhost") ||
    host.startsWith("127.0.0.1") ||
    host.startsWith("[::1]");

  if (!isLocalhost) {
    return NextResponse.json(
      { error: "Forbidden — admin only available on localhost" },
      { status: 403 },
    );
  }

  return null; // Authorized
}
