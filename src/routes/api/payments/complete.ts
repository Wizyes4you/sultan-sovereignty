import { createFileRoute } from "@tanstack/react-router";
import { PI_UID_COOKIE, corsHeaders, jsonResponse, readCookie } from "@/lib/http.server";
import {
  PAYMENT_ID_RE,
  TXID_RE,
  completePiPayment,
  fetchPiPayment,
} from "@/lib/pi-payments.server";

export const Route = createFileRoute("/api/payments/complete")({
  server: {
    handlers: {
      OPTIONS: async ({ request }) =>
        new Response(null, { status: 204, headers: corsHeaders(request.headers.get("origin")) }),
      POST: async ({ request }) => {
        const cors = corsHeaders(request.headers.get("origin"));
        const json = (body: unknown, status = 200) => jsonResponse(body, status, cors);

        let paymentId: string | undefined;
        let txid: string | undefined;
        try {
          const body = (await request.json()) as { paymentId?: unknown; txid?: unknown };
          if (typeof body.paymentId === "string" && PAYMENT_ID_RE.test(body.paymentId)) {
            paymentId = body.paymentId;
          }
          if (typeof body.txid === "string" && TXID_RE.test(body.txid)) txid = body.txid;
        } catch {
          return json({ error: "Invalid JSON" }, 400);
        }
        if (!paymentId || !txid)
          return json({ error: "Missing or invalid paymentId or txid" }, 400);

        try {
          // Verify the completion against Pi's own record instead of trusting
          // the transaction id the browser sent.
          const payment = await fetchPiPayment(paymentId);

          const sessionUid = readCookie(request, PI_UID_COOKIE);
          if (!sessionUid || sessionUid !== payment.user_uid) {
            return json({ error: "Payment does not belong to the active Pi session" }, 403);
          }
          if (payment.transaction?.txid && payment.transaction.txid !== txid) {
            return json({ error: "txid does not match the payment transaction" }, 400);
          }

          const res = await completePiPayment(paymentId, txid);
          if (!res.ok) {
            const text = await res.text();
            return json({ error: `Pi complete failed (${res.status}): ${text}` }, 502);
          }
          const completed = await res.json();
          return json({ completed: true, paymentId, txid, payment: completed });
        } catch (e) {
          return json({ error: e instanceof Error ? e.message : String(e) }, 500);
        }
      },
    },
  },
});
