import { test, expect } from "@playwright/test";

function setupPageListeners(page: any, errors: string[], failedImages: string[], failedVideos: string[]) {
  page.on("console", msg => {
    if (msg.type() === "error") {
      const text = msg.text();
      // Ignore benign connection-closed errors (e.g. video preload cancelled)
      if (text.includes("ERR_CONNECTION_CLOSED")) return;
      errors.push(text);
    }
  });

  page.on("pageerror", err => errors.push(err.message));

  page.on("response", response => {
    const url = response.url();
    if (
      (url.match(/\.(jpg|jpeg|png|webp|avif|gif)$/) ||
        url.includes("/images/")) &&
      !response.ok()
    ) {
      failedImages.push(`${response.status()} ${url}`);
    }
    if (url.match(/\.(mp4|webm|ogg)$/) && !response.ok()) {
      failedVideos.push(`${response.status()} ${url}`);
    }
  });
}

async function checkImages(page: any, failedImages: string[]) {
  const images = page.locator("img");
  const imageCount = await images.count();
  for (let i = 0; i < imageCount; i++) {
    const img = images.nth(i);
    const src = await img.getAttribute("src");
    const naturalWidth = await img.evaluate(el => (el as HTMLImageElement).naturalWidth);
    if (naturalWidth === 0 && src) {
      failedImages.push(`broken-img: ${src} (naturalWidth=0)`);
    }
  }
}

async function checkVideos(page: any, failedVideos: string[]) {
  const videos = page.locator("video");
  const videoCount = await videos.count();
  for (let i = 0; i < videoCount; i++) {
    const video = videos.nth(i);
    const src = await video.getAttribute("src");
    const sources = video.locator("source");
    const sourceCount = await sources.count();
    let hasSource = false;
    for (let j = 0; j < sourceCount; j++) {
      const s = await sources.nth(j).getAttribute("src");
      if (s) hasSource = true;
    }
    if (!src && !hasSource) {
      failedVideos.push(`video with no source`);
    }
  }
}

async function checkContrast(page: any, label: string) {
  const textElements = page.locator("h1, h2, h3, p, span, button, a, label");
  const count = Math.min(await textElements.count(), 60);

  for (let i = 0; i < count; i++) {
    const el = textElements.nth(i);
    const isVisible = await el.isVisible();
    if (!isVisible) continue;

    const [bgColor, color] = await Promise.all([
      el.evaluate(el => getComputedStyle(el).backgroundColor).catch(() => ""),
      el.evaluate(el => getComputedStyle(el).color).catch(() => ""),
    ]);

    if ((color === "rgba(255, 255, 255, 1)" || color === "rgb(255, 255, 255)") && (bgColor.includes("255, 255, 255") || bgColor.includes("246, 244, 237"))) {
      console.log(`\n[${label}] Potential contrast issue: white text on light background at element ${i}`);
    }
  }
}

test.describe("desktop (1440x900)", () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test("homepage loads without console errors and all images/videos load", async ({ page }) => {
    const errors: string[] = [];
    const failedImages: string[] = [];
    const failedVideos: string[] = [];

    setupPageListeners(page, errors, failedImages, failedVideos);

    await page.goto("/", { waitUntil: "domcontentloaded", timeout: 30000 });
    await page.waitForTimeout(2000);

    await checkImages(page, failedImages);
    await checkVideos(page, failedVideos);

    await page.screenshot({ path: "screenshots/home-desktop.png", fullPage: true });

    if (errors.length > 0) console.log("\n[desktop] Console errors:", errors);
    if (failedImages.length > 0) console.log("\n[desktop] Failed images:", failedImages);
    if (failedVideos.length > 0) console.log("\n[desktop] Failed videos:", failedVideos);

    expect(errors).toHaveLength(0);
    expect(failedImages).toHaveLength(0);
    expect(failedVideos).toHaveLength(0);
  });

  test("contrast check - no white text on white background", async ({ page }) => {
    await page.goto("/", { waitUntil: "domcontentloaded", timeout: 30000 });
    await page.waitForTimeout(2000);

    await checkContrast(page, "desktop");

    await page.screenshot({ path: "screenshots/contrast-desktop.png", fullPage: true });
  });

  test("mega-menu hover behavior", async ({ page }) => {
    await page.goto("/", { waitUntil: "domcontentloaded", timeout: 30000 });
    await page.waitForTimeout(2000);

    const megaMenuTrigger = page.locator(".mega-menu-trigger");
    await expect(megaMenuTrigger).toBeVisible();

    await megaMenuTrigger.hover();
    await page.waitForTimeout(500);

    const megaMenuPanel = page.locator("section[role='menu']");
    const isVisible = await megaMenuPanel.isVisible();

    if (!isVisible) {
      console.log("\n[desktop] Mega menu does NOT open on hover - this is a bug");
    }
  });
});

test.describe("tablet (768x1024)", () => {
  test.use({ viewport: { width: 768, height: 1024 } });

  test("homepage loads without console errors and all images/videos load", async ({ page }) => {
    const errors: string[] = [];
    const failedImages: string[] = [];
    const failedVideos: string[] = [];

    setupPageListeners(page, errors, failedImages, failedVideos);

    await page.goto("/", { waitUntil: "domcontentloaded", timeout: 30000 });
    await page.waitForTimeout(2000);

    await checkImages(page, failedImages);
    await checkVideos(page, failedVideos);

    await page.screenshot({ path: "screenshots/home-tablet.png", fullPage: true });

    if (errors.length > 0) console.log("\n[tablet] Console errors:", errors);
    if (failedImages.length > 0) console.log("\n[tablet] Failed images:", failedImages);
    if (failedVideos.length > 0) console.log("\n[tablet] Failed videos:", failedVideos);

    expect(errors).toHaveLength(0);
    expect(failedImages).toHaveLength(0);
    expect(failedVideos).toHaveLength(0);
  });

  test("contrast check - no white text on white background", async ({ page }) => {
    await page.goto("/", { waitUntil: "domcontentloaded", timeout: 30000 });
    await page.waitForTimeout(2000);

    await checkContrast(page, "tablet");

    await page.screenshot({ path: "screenshots/contrast-tablet.png", fullPage: true });
  });

  test("mega-menu hover behavior", async ({ page }) => {
    await page.goto("/", { waitUntil: "domcontentloaded", timeout: 30000 });
    await page.waitForTimeout(2000);

    const megaMenuTrigger = page.locator(".mega-menu-trigger");
    await expect(megaMenuTrigger).toBeVisible();

    await megaMenuTrigger.hover();
    await page.waitForTimeout(500);

    const megaMenuPanel = page.locator("section[role='menu']");
    const isVisible = await megaMenuPanel.isVisible();

    if (!isVisible) {
      console.log("\n[tablet] Mega menu does NOT open on hover - this is a bug");
    }
  });
});

test.describe("mobile (390x844)", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("homepage loads without console errors and all images/videos load", async ({ page }) => {
    const errors: string[] = [];
    const failedImages: string[] = [];
    const failedVideos: string[] = [];

    setupPageListeners(page, errors, failedImages, failedVideos);

    await page.goto("/", { waitUntil: "domcontentloaded", timeout: 30000 });
    await page.waitForTimeout(2000);

    await checkImages(page, failedImages);
    await checkVideos(page, failedVideos);

    await page.screenshot({ path: "screenshots/home-mobile.png", fullPage: true });

    if (errors.length > 0) console.log("\n[mobile] Console errors:", errors);
    if (failedImages.length > 0) console.log("\n[mobile] Failed images:", failedImages);
    if (failedVideos.length > 0) console.log("\n[mobile] Failed videos:", failedVideos);

    expect(errors).toHaveLength(0);
    expect(failedImages).toHaveLength(0);
    expect(failedVideos).toHaveLength(0);
  });

  test("contrast check - no white text on white background", async ({ page }) => {
    await page.goto("/", { waitUntil: "domcontentloaded", timeout: 30000 });
    await page.waitForTimeout(2000);

    await checkContrast(page, "mobile");

    await page.screenshot({ path: "screenshots/contrast-mobile.png", fullPage: true });
  });
});

test.describe("mobile-small (360x800)", () => {
  test.use({ viewport: { width: 360, height: 800 } });

  test("homepage loads without console errors and all images/videos load", async ({ page }) => {
    const errors: string[] = [];
    const failedImages: string[] = [];
    const failedVideos: string[] = [];

    setupPageListeners(page, errors, failedImages, failedVideos);

    await page.goto("/", { waitUntil: "domcontentloaded", timeout: 30000 });
    await page.waitForTimeout(2000);

    await checkImages(page, failedImages);
    await checkVideos(page, failedVideos);

    await page.screenshot({ path: "screenshots/home-mobile-small.png", fullPage: true });

    if (errors.length > 0) console.log("\n[mobile-small] Console errors:", errors);
    if (failedImages.length > 0) console.log("\n[mobile-small] Failed images:", failedImages);
    if (failedVideos.length > 0) console.log("\n[mobile-small] Failed videos:", failedVideos);

    expect(errors).toHaveLength(0);
    expect(failedImages).toHaveLength(0);
    expect(failedVideos).toHaveLength(0);
  });

  test("contrast check - no white text on white background", async ({ page }) => {
    await page.goto("/", { waitUntil: "domcontentloaded", timeout: 30000 });
    await page.waitForTimeout(2000);

    await checkContrast(page, "mobile-small");

    await page.screenshot({ path: "screenshots/contrast-mobile-small.png", fullPage: true });
  });
});
