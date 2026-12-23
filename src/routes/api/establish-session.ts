import { createFileRoute } from "@tanstack/react-router";
import { PI_UID_COOKIE, corsHeaders, jsonResponse } from "@/lib/http.server";

export const Route = createFileRoute("/api/establish-session")({
  server: {
    handlers: {
      OPTIONS: async ({ request }) => {
        return new Response(null, {
          status: 204,
          headers: corsHeaders(request.headers.get("origin")),
        });
      },
      POST: async ({ request }) => {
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

        const meRes = await fetch("https://api.minepi.com/v2/me", {
          headers: { Authorization: `Bearer ${accessToken}` },
        });
        if (!meRes.ok) {
          return json({ error: "Pi token verification failed" }, 401);
        }
        const me = (await meRes.json()) as { uid?: unknown; username?: unknown };
        if (typeof me.uid !== "string" || me.uid.length === 0) {
          return json({ error: "Pi token verification failed" }, 401);
        }

        // SameSite=None + Secure are required when the app runs inside the Pi
        // Browser on a different origin; plain http://localhost dev cannot set
        // Secure cookies, so fall back to Lax there.
        const isHttps =
          new URL(request.url).protocol === "https:" ||
          request.headers.get("x-forwarded-proto") === "https";
        const cookie = [
          `${PI_UID_COOKIE}=${encodeURIComponent(me.uid)}`,
          "Path=/",
          "HttpOnly",
          `SameSite=${isHttps ? "None" : "Lax"}`,
          ...(isHttps ? ["Secure"] : []),
          `Max-Age=${60 * 60 * 24 * 7}`,
        ].join("; ");

        return new Response(
          JSON.stringify({
            uid: me.uid,
            username: typeof me.username === "string" ? me.username : undefined,
          }),
          {
            status: 200,
            headers: {
              "Content-Type": "application/json",
              "Set-Cookie": cookie,
              ...cors,
            },
          },
        );
      },
    },
  },
});
