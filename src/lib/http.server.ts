// Shared helpers for API route handlers: CORS allowlist, JSON responses and
// the Pi session cookie set by /api/establish-session.

export const PI_UID_COOKIE = "pi_uid";

const ALLOWED_ORIGINS = new Set([
  "https://sultanfacf5238.pinet.com",
  "https://sultan-sovereignty.vercel.app",
  "http://localhost:3000",
  "http://localhost:5173",
  "http://localhost:8080",
]);

const PREVIEW_ORIGIN_RE = /^https:\/\/sultan-sovereignty[a-z0-9-]*\.vercel\.app$/;

function isAllowedOrigin(origin: string | null): origin is string {
  if (!origin) return false;
  return ALLOWED_ORIGINS.has(origin) || PREVIEW_ORIGIN_RE.test(origin);
}

// Only echoes an allowlisted origin. Same-origin requests need no CORS headers,
// so an unknown origin simply gets no Access-Control-Allow-Origin.
export function corsHeaders(origin: string | null): Record<string, string> {
  const headers: Record<string, string> = {
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Access-Control-Allow-Credentials": "true",
    Vary: "Origin",
  };
  if (isAllowedOrigin(origin)) headers["Access-Control-Allow-Origin"] = origin;
  return headers;
}

export function jsonResponse(
  body: unknown,
  status: number,
  cors: Record<string, string>,
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", ...cors },
  });
}

export function readCookie(request: Request, name: string): string | undefined {
  const header = request.headers.get("cookie");
  if (!header) return undefined;
  for (const part of header.split(";")) {
    const [key, ...rest] = part.trim().split("=");
    if (key !== name) continue;
    try {
      return decodeURIComponent(rest.join("="));
    } catch {
      return undefined;
    }
  }
  return undefined;
}
