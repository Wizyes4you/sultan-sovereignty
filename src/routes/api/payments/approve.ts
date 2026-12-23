import { createFileRoute } from "@tanstack/react-router";
import { computeReconstructionSplit } from "@/lib/stellar.functions";
import { PI_UID_COOKIE, corsHeaders, jsonResponse, readCookie } from "@/lib/http.server";
import { PAYMENT_ID_RE, approvePiPayment, fetchPiPayment } from "@/lib/pi-payments.server";

export const Route = createFileRoute("/api/payments/approve")({
  server: {
    handlers: {
      OPTIONS: async ({ request }) =>
        new Response(null, { status: 204, headers: corsHeaders(request.headers.get("origin")) }),
      POST: async ({ request }) => {
        const cors = corsHeaders(request.headers.get("origin"));
        const json = (body: unknown, status = 200) => jsonResponse(body, status, cors);

        let paymentId: string | undefined;
        try {
          const body = (await request.json()) as { paymentId?: unknown };
          if (typeof body.paymentId === "string" && PAYMENT_ID_RE.test(body.paymentId)) {
            paymentId = body.paymentId;
          }
        } catch {
          return json({ error: "Invalid JSON" }, 400);
        }
        if (!paymentId) return json({ error: "Missing or invalid paymentId" }, 400);

        try {
          const payment = await fetchPiPayment(paymentId);

          // Only the Pi user whose verified session created this payment may approve it.
          const sessionUid = readCookie(request, PI_UID_COOKIE);
          if (!sessionUid || sessionUid !== payment.user_uid) {
            return json({ error: "Payment does not belong to the active Pi session" }, 403);
          }

          const split = computeReconstructionSplit(payment.amount);

          const res = await approvePiPayment(paymentId);
          if (!res.ok) {
            const text = await res.text();
            return json({ error: `Pi approve failed (${res.status}): ${text}` }, 502);
          }

          return json({ approved: true, paymentId, split });
        } catch (e) {
          return json({ error: e instanceof Error ? e.message : String(e) }, 500);
        }
      },
    },
  },
});
