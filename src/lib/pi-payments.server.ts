// Server-only helpers for talking to the Pi Platform API.

const PI_API_BASE = "https://api.minepi.com";

export const PAYMENT_ID_RE = /^[A-Za-z0-9_-]{1,128}$/;
export const TXID_RE = /^[A-Za-z0-9]{16,128}$/;

export function requirePiKey(): string {
  const k = process.env.PI_API_KEY;
  if (!k) throw new Error("PI_API_KEY is not configured");
  return k;
}

export interface PiPaymentRecord {
  identifier: string;
  user_uid?: string;
  amount: number;
  memo?: string;
  metadata?: Record<string, unknown>;
  to_address?: string;
  transaction?: { txid: string; verified: boolean } | null;
}

export async function fetchPiPayment(paymentId: string): Promise<PiPaymentRecord> {
  const res = await fetch(`${PI_API_BASE}/v2/payments/${paymentId}`, {
    headers: { Authorization: `Key ${requirePiKey()}` },
  });
  if (!res.ok) throw new Error(`Pi payment lookup failed: ${res.status}`);
  return (await res.json()) as PiPaymentRecord;
}

export async function approvePiPayment(paymentId: string): Promise<Response> {
  return fetch(`${PI_API_BASE}/v2/payments/${paymentId}/approve`, {
    method: "POST",
    headers: { Authorization: `Key ${requirePiKey()}` },
  });
}

export async function completePiPayment(paymentId: string, txid: string): Promise<Response> {
  return fetch(`${PI_API_BASE}/v2/payments/${paymentId}/complete`, {
    method: "POST",
    headers: {
      Authorization: `Key ${requirePiKey()}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ txid }),
  });
}
