import { guard, isEmail, sendMail, text, type Req, type Res } from "./_security.js";

// Newsletter sign-up: forwards the request to the business until a mailing-list provider is chosen.
export default async function handler(req: Req, res: Res) {
  const body = guard(req, res, "subscribe");
  if (!body) return;
  if (text(body.website)) return res.status(200).json({ success: true });
  const email = text(body.email, 254).toLowerCase();
  if (!isEmail(email) || body.consent !== "on") return res.status(400).json({ error: "Enter a valid email and tick the consent box." });
  const result = await sendMail("Newsletter sign-up", [`Email: ${email}`, "Consent: yes", `Date: ${new Date().toISOString()}`], email);
  if (result !== "sent") return res.status(result === "unconfigured" ? 503 : 502).json({ error: "Sign-up is not available right now. Please try again later." });
  return res.status(200).json({ success: true });
}
