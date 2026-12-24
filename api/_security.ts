// Shared protections for the public form endpoints (files starting with "_" are not routed by Vercel).
export type Req = { method?: string; body?: unknown; headers: Record<string, string | string[] | undefined> };
export type Res = { status(code: number): Res; json(payload: unknown): void; setHeader(name: string, value: string): void };

const header = (req: Req, name: string) => {
  const value = req.headers[name];
  return (Array.isArray(value) ? value[0] : value) || "";
};

/** Trimmed, length-limited text with control characters (including newlines) removed. */
export const text = (value: unknown, max = 250) =>
  typeof value === "string" ? value.replace(/[\u0000-\u001f\u007f]+/g, " ").trim().slice(0, max) : "";

export const isEmail = (value: string) => /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[^\s@<>"',;]+$/.test(value);

// Secondary best-effort backstop. Production enforcement is also handled by the Vercel WAF before requests reach these functions.
const hits = new Map<string, { count: number; expires: number }>();
function limited(key: string) {
  const now = Date.now();
  if (hits.size > 5000) hits.clear();
  const record = hits.get(key);
  if (!record || record.expires <= now) { hits.set(key, { count: 1, expires: now + 15 * 60 * 1000 }); return false; }
  record.count += 1;
  return record.count > 5;
}

/** Returns the parsed body, or null after having answered with an error. */
export function guard(req: Req, res: Res, scope: string): Record<string, unknown> | null {
  res.setHeader("Cache-Control", "no-store");
  const reject = (code: number, error: string) => { res.status(code).json({ error }); return null; };
  if (req.method !== "POST") return reject(405, "Method not allowed");
  if (!header(req, "content-type").startsWith("application/json")) return reject(415, "Unsupported content type");

  const origin = header(req, "origin");
  let originHost = "";
  try { originHost = new URL(origin).host; } catch { /* missing or malformed */ }
  if (!originHost || originHost !== header(req, "host")) return reject(403, "Request blocked. Please reload the page and try again.");

  // Double-submit token: the header must match the SameSite=Strict cookie set by /api/csrf.
  const cookie = header(req, "cookie").match(/(?:^|;\s*)csrf=([a-f0-9]{64})(?:;|$)/)?.[1];
  if (!cookie || cookie !== header(req, "x-csrf-token")) return reject(403, "Request blocked. Please reload the page and try again.");

  const body = req.body;
  if (!body || typeof body !== "object" || Array.isArray(body) || JSON.stringify(body).length > 5000) return reject(400, "Invalid request.");
  const ip = header(req, "x-forwarded-for").split(",")[0].trim() || "unknown";
  if (limited(`${scope}:${ip}`)) return reject(429, "Too many requests. Please wait a little before trying again.");
  return body as Record<string, unknown>;
}

/** Sends to the business inbox, or to `recipient` with replies going back to that inbox. */
export async function sendMail(subject: string, lines: string[], replyTo?: string, recipient?: string) {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  if (!key || !from) return "unconfigured" as const;
  const inbox = process.env.JOURNEY_ENQUIRY_TO || "hello@transporttourskenya.com";
  try {
    const mail = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [recipient || inbox], reply_to: replyTo || inbox, subject, text: lines.join("\n") }),
    });
    if (!mail.ok) { console.error("Email provider returned", mail.status); return "failed" as const; }
    return "sent" as const;
  } catch {
    console.error("Email provider unreachable");
    return "failed" as const;
  }
}
