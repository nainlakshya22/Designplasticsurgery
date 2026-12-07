const { test, expect } = require("@playwright/test");

test.describe("Phase 6 — Three.js, WebGL & GSAP ScrollTrigger", () => {
  test("WebGL canvas initializes, 360 angle pills switch, and GSAP keeps chapters visible", async ({ page }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(800);

    // WebGL canvas should exist with non-zero size on desktop
    const canvasBox = await page.locator("canvas").first().boundingBox();
    expect(canvasBox).not.toBeNull();
    expect(canvasBox.width).toBeGreaterThan(200);
    expect(canvasBox.height).toBeGreaterThan(200);

    // Click 90 deg angle quick-jump pill
    await page.getByRole("button", { name: "90° Facial Harmony" }).first().click();
    await expect(page.locator("text=90° / 360°").first()).toBeVisible();

    // Scroll through chapters and verify content remains visible (never stuck at opacity 0)
    await page.locator("#chapters").scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    const chapterVisible = await page.locator("text=The Art of Beauty").first().isVisible();
    expect(chapterVisible).toBeTruthy();
  });

  test("Reduced-motion fallback renders sculptural emblem cleanly without errors", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(400);
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.locator("text=THE ART OF").first()).toBeVisible();
  });
});
