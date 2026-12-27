import { createFileRoute } from "@tanstack/react-router";
import { PI_UID_COOKIE, corsHeaders, jsonResponse } from "@/lib/http.server";
import { exchangePiAccessToken } from "@/lib/pi-auth.server";

export async function handleEstablishSession(request: Request): Promise<Response> {
  const cors = corsHeaders(request.headers.get("origin"));
  const json = (body: unknown, status = 200) => jsonResponse(body, status, cors);

  let accessToken: string | undefined;
  try {
    const body = (await request.json()) as { accessToken?: unknown };
    if (typeof body.accessToken === "string" && body.accessToken.length > 0) {
      accessToken = body.accessToken;
    }
  } catch {
    return json({ error: "Invalid JSON" }, 400);
  }
  if (!accessToken) return json({ error: "Missing accessToken" }, 400);

  try {
    const user = await exchangePiAccessToken(accessToken);
    // The app session is created only from App Studio's verified identity.
    const isHttps =
      new URL(request.url).protocol === "https:" ||
      request.headers.get("x-forwarded-proto") === "https";
    const cookie = [
      `${PI_UID_COOKIE}=${encodeURIComponent(user.uid)}`,
      "Path=/",
      "HttpOnly",
      `SameSite=${isHttps ? "None" : "Lax"}`,
      ...(isHttps ? ["Secure"] : []),
      `Max-Age=${60 * 60 * 24 * 7}`,
    ].join("; ");

    return new Response(JSON.stringify(user), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Set-Cookie": cookie,
        ...cors,
      },
    });
  } catch (error) {
    console.error("App Studio Pi token exchange failed:", error);
    return json({ error: "Pi token verification failed" }, 502);
  }
}

export const Route = createFileRoute("/api/establish-session")({
  server: {
    handlers: {
      OPTIONS: async ({ request }) =>
        new Response(null, {
          status: 204,
          headers: corsHeaders(request.headers.get("origin")),
        }),
      POST: async ({ request }) => handleEstablishSession(request),
    },
  },
});
