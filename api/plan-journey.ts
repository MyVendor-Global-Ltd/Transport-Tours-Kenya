import { guard, isEmail, sendMail, text, type Req, type Res } from "./_security.js";

// Fixed wording on purpose: echoing form fields would let anyone send their own text to any address from our domain.
const confirmation = [
  "Thank you for your enquiry.",
  "",
  "We have received it and will reply to this email address. This is not yet a booking.",
  "",
  "If you did not fill in our form, you can ignore this message.",
  "",
  "Transport & Tours Kenya",
];

type Journey = { journeyType: string; destination: string; startDate: string; endDate: string; adults: number; children: number; name: string; email: string; phone: string };
const allowedTypes = new Set(["Transport", "Tour", "Both"]);

/** A real calendar date in YYYY-MM-DD form. */
function validDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
}

export default async function handler(req: Req, res: Res) {
  const body = guard(req, res, "journey");
  if (!body) return;
  if (text(body.website)) return res.status(200).json({ success: true });
  const email = text(body.email, 254).toLowerCase();
  const data: Journey = { journeyType: text(body.journeyType, 40), destination: text(body.destination, 180), startDate: text(body.startDate, 10), endDate: text(body.endDate, 10), adults: Number(body.adults), children: Number(body.children), name: text(body.name, 120), email, phone: text(body.phone, 40) };
  // One day of slack for visitors in other time zones.
  const earliest = new Date(Date.now() - 86_400_000).toISOString().slice(0, 10);
  const datesOk = validDate(data.startDate) && data.startDate >= earliest && (!data.endDate || (validDate(data.endDate) && data.endDate >= data.startDate));
  if (!allowedTypes.has(data.journeyType) || !data.destination || !data.name || !isEmail(email) || !/^[+\d\s().-]{6,40}$/.test(data.phone) || !Number.isInteger(data.adults) || data.adults < 1 || data.adults > 50 || !Number.isInteger(data.children) || data.children < 0 || data.children > 50 || !datesOk) return res.status(400).json({ error: "Please check the required fields and dates and try again." });
  const summary = [`Journey type: ${data.journeyType}`, `Destination: ${data.destination}`, `Travel dates: ${data.startDate}${data.endDate ? ` to ${data.endDate}` : ""}`, `Travellers: ${data.adults} adult(s), ${data.children} child(ren)`, `Name: ${data.name}`, `Email: ${data.email}`, `Phone: ${data.phone}`].join("\n");
  const delivery = await sendMail(`Journey enquiry: ${data.destination}`, summary.split("\n"), data.email);
  if (delivery === "unconfigured") return res.status(503).json({ error: "Enquiry delivery is not configured yet. Please email hello@transporttourskenya.com directly." });
  if (delivery === "failed") return res.status(502).json({ error: "We could not send your enquiry right now. Please try again or email us directly." });
  // The enquiry has already arrived, so a failed confirmation must not report an error to the visitor.
  const confirmed = await sendMail("We received your enquiry", confirmation, undefined, data.email);
  if (confirmed !== "sent") console.error("Confirmation email not sent");
  try {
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
  } catch (error) {
    console.error("CRM sync failed:", error instanceof Error ? error.message : "unknown error");
  }
  return res.status(200).json({ success: true, confirmationSent: confirmed === "sent" });
}
