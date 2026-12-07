const { test, expect } = require("@playwright/test");

const PUBLIC_ROUTES = [
  "/",
  "/about",
  "/doctor",
  "/procedures",
  "/procedures/brazilian-butt-lift",
  "/procedures/tummy-tuck",
  "/procedures/mommy-makeover",
  "/procedures/breast-augmentation",
  "/procedures/liposuction",
  "/procedures/facelift",
  "/procedures/rhinoplasty",
  "/procedures/body-sculpting",
  "/before-and-after",
  "/gallery",
  "/patient-journey",
  "/faqs",
  "/contact",
  "/consultation",
  "/privacy-policy",
  "/terms-of-use",
  "/admin",
];

test.describe("Phase 2 — Complete Page-by-Page Audit", () => {
  for (const route of PUBLIC_ROUTES) {
    test(`Route ${route} loads cleanly with all images and zero console/network errors`, async ({ page }) => {
      const consoleErrors = [];
      const failedRequests = [];

      page.on("console", (msg) => {
        if (msg.type() === "error") consoleErrors.push(msg.text());
      });
      page.on("pageerror", (err) => {
        consoleErrors.push(err.message);
      });
      page.on("response", (res) => {
        if (res.status() >= 400 && !res.url().includes("fonts.googleapis")) {
          failedRequests.push(`${res.status()} ${res.url()}`);
        }
      });

      const response = await page.goto(route, { waitUntil: "load" });
      expect(response.status()).toBe(200);

      // Wait briefly for client hydration & images
      await page.waitForTimeout(300);

      // Verify non-empty visible body
      const textLen = await page.evaluate(() => document.body.innerText.trim().length);
      expect(textLen).toBeGreaterThan(80);

      // Verify no horizontal overflow at default desktop width
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth + 2
      );
      expect(overflow).toBeFalsy();

      // Verify all visible <img> elements loaded properly
      const brokenImages = await page.evaluate(() => {
        return Array.from(document.querySelectorAll("img"))
          .filter((img) => {
            const style = window.getComputedStyle(img);
            return style.display !== "none" && style.visibility !== "hidden";
          })
          .filter((img) => !img.complete || img.naturalWidth === 0)
          .map((img) => img.getAttribute("src"));
      });
      expect(brokenImages).toEqual([]);

      expect(failedRequests).toEqual([]);
      expect(consoleErrors).toEqual([]);
    });
  }

  test("Invalid route returns proper 404 status", async ({ page }) => {
    const res = await page.goto("/this-page-does-not-exist-qa");
    expect(res.status()).toBe(404);
  });
});
