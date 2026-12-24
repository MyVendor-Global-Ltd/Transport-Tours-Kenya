import { afterEach, describe, expect, it, vi } from "vitest";
import handler from "../api/plan-journey";

const token = "a".repeat(64);

async function submit(mailOk: boolean[], ip: string) {
  vi.stubEnv("RESEND_API_KEY", "test-key");
  vi.stubEnv("RESEND_FROM_EMAIL", "site@example.com");
  vi.stubEnv("JOURNEY_ENQUIRY_TO", "inbox@example.com");
  vi.stubEnv("HUBSPOT_ACCESS_TOKEN", "");
  const sent: Array<{ to: string[]; reply_to: string; text: string }> = [];
  vi.stubGlobal("fetch", vi.fn(async (_url: string, init: { body: string }) => ({ ok: mailOk[sent.push(JSON.parse(init.body)) - 1] })));
  const result = { status: 0, body: {} as Record<string, unknown> };
  const res = { setHeader() {}, status(code: number) { result.status = code; return res; }, json(payload: unknown) { result.body = payload as Record<string, unknown>; } };
  await handler({
    method: "POST",
    headers: { "content-type": "application/json", origin: "https://site.test", host: "site.test", cookie: `csrf=${token}`, "x-csrf-token": token, "x-forwarded-for": ip },
    body: { journeyType: "Tour", destination: "SPAM-TEXT", startDate: "2099-01-10", adults: "2", children: "0", name: "SPAM-NAME", email: "visitor@example.com", phone: "+254 700 000000" },
  }, res);
  return { ...result, sent };
}

describe("plan journey confirmation email", () => {
  afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); });

  it("confirms to the visitor without repeating what they typed", async () => {
    const { status, body, sent } = await submit([true, true], "1.1.1.1");
    expect(status).toBe(200);
    expect(body.confirmationSent).toBe(true);
    expect(sent.map(m => m.to[0])).toEqual(["inbox@example.com", "visitor@example.com"]);
    expect(sent[1].reply_to).toBe("inbox@example.com");
    expect(sent[1].text).not.toContain("SPAM");
  });

  it("still succeeds when only the confirmation fails", async () => {
    const { status, body } = await submit([true, false], "2.2.2.2");
    expect(status).toBe(200);
    expect(body.confirmationSent).toBe(false);
  });

  it("sends no confirmation when the enquiry itself fails", async () => {
    const { status, sent } = await submit([false], "3.3.3.3");
    expect(status).toBe(502);
    expect(sent).toHaveLength(1);
  });
});
