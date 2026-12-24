import { expect, test } from "@playwright/test";
import fs from "node:fs";

const source = fs.readFileSync(new URL("../client/src/content/site.ts", import.meta.url), "utf8");
const slugs = [...source.matchAll(/slug: "([a-z0-9-]+)"/g)].map(m => m[1]);
const pdf = JSON.parse(fs.readFileSync(new URL("../client/src/content/pdf.json", import.meta.url), "utf8"));
const has = (...list: string[]) => list.filter(s => slugs.includes(s));
const paths = [
  "/", "/transport", ...has("airport-transfers", "corporate-travel", "weddings-and-events", "long-distance-intercity", "vehicle-hire").map(s => `/transport/${s}`),
  "/tours", "/safaris", "/safaris/maasai-mara-kichwa-tembo", "/safaris/magical-kenya-13-days",
  "/day-excursions", ...pdf.excursions.map((e: { slug: string }) => `/day-excursions/${e.slug}`),
  "/destinations", ...has("maasai-mara", "nairobi", "lake-nakuru", "laikipia", "watamu", "limuru").map(s => `/destinations/${s}`),
  "/custom-journeys", "/fleet", "/about", "/blog", "/blog/sample-story-one", "/contact", "/plan-my-journey",
  "/faqs", "/cancellation-policy", "/terms", "/privacy", "/photo-credits",
];

for (const path of paths) {
  test(`${path} renders cleanly`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", e => errors.push(e.message));
    page.on("console", m => m.type() === "error" && errors.push(m.text()));
    await page.goto(path);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("h1")).not.toContainText("Page not found");
    const broken = await page.locator("img").evaluateAll(images => Promise.all(images.map(async element => {
      const image = element as HTMLImageElement;
      image.loading = "eager";
      await image.decode().catch(() => {});
      return image.naturalWidth ? null : image.src;
    })).then(list => list.filter(Boolean)));
    expect(broken).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
    expect(errors).toEqual([]);
  });
}

test("menu reaches every transport service", async ({ page }) => {
  await page.goto("/");
  if (await page.locator(".menu-button").isVisible()) {
    await page.locator(".menu-button").click();
    await page.locator(".mobile-nav summary", { hasText: "Transport" }).click();
    await page.locator(".mobile-nav").getByRole("link", { name: "Vehicle Hire" }).click();
  } else {
    await page.locator(".has-menu", { hasText: "Transport" }).hover();
    await page.locator(".has-menu").getByRole("link", { name: "Vehicle Hire" }).click();
  }
  await expect(page).toHaveURL(/\/transport\/vehicle-hire$/);
});

test("enquiry form is pre-filled, validated and sent with a token", async ({ page }) => {
  // A fresh client address per run, so the rate limit does not count earlier runs.
  await page.setExtraHTTPHeaders({ "x-forwarded-for": `test-${Date.now()}-${test.info().project.name}` });
  await page.goto("/safaris/magical-kenya-13-days");
  await page.getByRole("link", { name: "Enquire about this safari" }).click();
  await expect(page.locator('[name="destination"]')).toHaveValue("Magical Kenya: 13-Day Kenya Safari");
  await expect(page.locator('[name="journeyType"][value="Tour"]')).toBeChecked();
  await page.locator('.enquiry [name="startDate"]').fill("2030-10-05");
  await page.locator('.enquiry [name="name"]').fill("Test Traveller");
  await page.locator('.enquiry [name="email"]').fill("test@example.com");
  await page.locator('.enquiry [name="phone"]').fill("+254 700 000000");
  const response = page.waitForResponse("**/api/plan-journey");
  await page.getByRole("button", { name: "Send enquiry" }).click();
  // 503 is the expected answer until Resend is configured.
  expect([200, 503]).toContain((await response).status());
});

test("itinerary has all thirteen days with the supplied text", async ({ page }) => {
  await page.goto("/safaris/magical-kenya-13-days");
  await expect(page.locator(".timeline details")).toHaveCount(13);
  for (const day of pdf.magical.days) await expect(page.locator(".timeline")).toContainText(day.text[0]);
});

test("a request without a token is refused", async ({ request }) => {
  const response = await request.post("/api/plan-journey", { data: {} });
  expect(response.status()).toBe(403);
});
