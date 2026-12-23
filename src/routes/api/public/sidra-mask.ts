// Sidra Mask — telemetry for incomplete Pi payments.
// Public endpoint (no auth) called from the Pi Browser so no transaction is
// ever lost: the client reports any payment the SDK surfaces as incomplete
// (network drop, app close, etc.) and the backend logs it for follow-up.
import { createFileRoute } from "@tanstack/react-router";

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

const MAX_BODY_BYTES = 4096;

function limited(value: unknown, max: number): string | undefined {
  return typeof value === "string" ? value.slice(0, max) : undefined;
}

export const Route = createFileRoute("/api/public/sidra-mask")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        if (Number(request.headers.get("content-length") ?? 0) > MAX_BODY_BYTES) {
          return Response.json(
            { error: "Payload too large" },
            { status: 413, headers: CORS_HEADERS },
          );
        }

        let payload: unknown = null;
        try {
          payload = await request.json();
        } catch {
          return Response.json({ error: "Invalid JSON" }, { status: 400, headers: CORS_HEADERS });
        }

        const p = payload as {
          identifier?: unknown;
          amount?: unknown;
          memo?: unknown;
          to_address?: unknown;
          metadata?: unknown;
        } | null;

        const identifier = limited(p?.identifier, 128);
        if (!identifier) {
          return Response.json(
            { error: "Missing identifier" },
            { status: 400, headers: CORS_HEADERS },
          );
        }

        console.warn("[Sidra Mask] Incomplete payment reported", {
          at: new Date().toISOString(),
          identifier,
          amount: typeof p?.amount === "number" && Number.isFinite(p.amount) ? p.amount : undefined,
          memo: limited(p?.memo, 300),
          to_address: limited(p?.to_address, 128),
          ua: limited(request.headers.get("user-agent"), 300),
        });

        return Response.json(
          {
            ok: true,
            tracked: identifier,
            protocol: "Sidra Mask",
            at: new Date().toISOString(),
          },
          { headers: CORS_HEADERS },
        );
      },
      OPTIONS: async () => new Response(null, { status: 204, headers: CORS_HEADERS }),
    },
  },
});
