type Req = { method?: string; body?: unknown; headers: Record<string, string | string[] | undefined> };
type Res = { status(code: number): Res; json(payload: unknown): void };
type Journey = { journeyType: string; destination: string; startDate: string; endDate?: string; adults: number; children: number; name: string; email: string; phone: string; website?: string };
const hits = new Map<string, { count: number; expires: number }>();
const allowedTypes = new Set(["Transport", "Tour", "Transport and tour"]);
const text = (value: unknown, max = 250) => typeof value === "string" ? value.trim().slice(0, max) : "";
function validDate(value: string) { return !value || /^\d{4}-\d{2}-\d{2}$/.test(value); }
export default async function handler(req: Req, res: Res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const body = req.body && typeof req.body === "object" ? req.body as Record<string, unknown> : {};
  if (text(body.website)) return res.status(200).json({ success: true });
  const email = text(body.email, 254).toLowerCase();
  const data: Journey = { journeyType: text(body.journeyType, 40), destination: text(body.destination, 180), startDate: text(body.startDate, 10), endDate: text(body.endDate, 10), adults: Number(body.adults), children: Number(body.children), name: text(body.name, 120), email, phone: text(body.phone, 40) };
  if (!allowedTypes.has(data.journeyType) || !data.destination || !data.name || !/^\S+@\S+\.\S+$/.test(email) || !data.phone || !Number.isInteger(data.adults) || data.adults < 1 || data.adults > 50 || !Number.isInteger(data.children) || data.children < 0 || data.children > 50 || !validDate(data.startDate) || !validDate(data.endDate || "") || !data.startDate) return res.status(400).json({ error: "Please check the required fields and try again." });
  const ipHeader = req.headers["x-forwarded-for"];
  const ip = Array.isArray(ipHeader) ? ipHeader[0] : (ipHeader || "unknown").split(",")[0].trim();
  const now = Date.now(); const record = hits.get(ip);
  if (record && record.expires > now && record.count >= 5) return res.status(429).json({ error: "Too many enquiries. Please wait a little before trying again." });
  hits.set(ip, record && record.expires > now ? { count: record.count + 1, expires: record.expires } : { count: 1, expires: now + 15 * 60 * 1000 });
  const resendKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const to = process.env.JOURNEY_ENQUIRY_TO || "hello@transporttourskenya.com";
  if (!resendKey || !from) return res.status(503).json({ error: "Enquiry delivery is not configured yet. Please email hello@transporttourskenya.com directly." });
  const summary = [`Journey type: ${data.journeyType}`, `Destination: ${data.destination}`, `Travel dates: ${data.startDate}${data.endDate ? ` to ${data.endDate}` : ""}`, `Travellers: ${data.adults} adult(s), ${data.children} child(ren)`, `Name: ${data.name}`, `Email: ${data.email}`, `Phone: ${data.phone}`].join("\n");
  try {
    const mail = await fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" }, body: JSON.stringify({ from, to: [to], reply_to: data.email, subject: `Journey enquiry: ${data.destination}`, text: summary }) });
    if (!mail.ok) { console.error("Journey email provider returned", mail.status); return res.status(502).json({ error: "We could not send your enquiry right now. Please try again or email us directly." }); }
    const hubspotToken = process.env.HUBSPOT_ACCESS_TOKEN;
    if (hubspotToken) {
      const headers = { Authorization: `Bearer ${hubspotToken}`, "Content-Type": "application/json" };
      const search = await fetch("https://api.hubapi.com/crm/v3/objects/contacts/search", { method: "POST", headers, body: JSON.stringify({ filterGroups: [{ filters: [{ propertyName: "email", operator: "EQ", value: data.email }] }], properties: ["email"], limit: 1 }) });
      if (!search.ok) throw new Error(`HubSpot contact lookup failed (${search.status})`);
      const found = await search.json() as { results?: Array<{ id: string }> };
      const properties = { email: data.email, firstname: data.name.split(/\s+/)[0], lastname: data.name.split(/\s+/).slice(1).join(" ") || "—", phone: data.phone, lifecyclestage: "lead" };
      let contactId = found.results?.[0]?.id;
      if (contactId) {
        const update = await fetch(`https://api.hubapi.com/crm/v3/objects/contacts/${contactId}`, { method: "PATCH", headers, body: JSON.stringify({ properties }) });
        if (!update.ok) throw new Error(`HubSpot contact update failed (${update.status})`);
      } else {
        const create = await fetch("https://api.hubapi.com/crm/v3/objects/contacts", { method: "POST", headers, body: JSON.stringify({ properties }) });
        if (!create.ok) throw new Error(`HubSpot contact create failed (${create.status})`);
        contactId = (await create.json() as { id: string }).id;
      }
      const note = await fetch("https://api.hubapi.com/crm/v3/objects/notes", { method: "POST", headers, body: JSON.stringify({ properties: { hs_timestamp: new Date().toISOString(), hs_note_body: summary }, associations: [{ to: { id: contactId }, types: [{ associationCategory: "HUBSPOT_DEFINED", associationTypeId: 202 }] }] }) });
      if (!note.ok) throw new Error(`HubSpot enquiry note failed (${note.status})`);
    }
    return res.status(200).json({ success: true });
  } catch (error) {
    console.error("Journey enquiry integration failed:", error instanceof Error ? error.message : "unknown error");
    return res.status(502).json({ error: "We received a problem while recording your enquiry. Please try again or email us directly." });
  }
}
