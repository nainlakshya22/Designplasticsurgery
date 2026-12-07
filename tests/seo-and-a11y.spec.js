const { test, expect } = require("@playwright/test");

test.describe("Phase 11 — SEO, Metadata & Accessibility", () => {
  test("SEO endpoints (robots.txt, sitemap.xml) and structured metadata are valid", async ({ page, request }) => {
    const robots = await request.get("/robots.txt");
    expect(robots.status()).toBe(200);
    const robotsTxt = await robots.text();
    expect(robotsTxt).toContain("Disallow: /admin");

    const sitemap = await request.get("/sitemap.xml");
    expect(sitemap.status()).toBe(200);
    const xml = await sitemap.text();
    expect(xml).toContain("/procedures/brazilian-butt-lift");
    expect(xml).toContain("/doctor");

    await page.goto("/");
    await expect(page).toHaveTitle(/Design Plastic Surgery/);
    const metaDesc = await page.locator('meta[name="description"]').getAttribute("content");
    expect(metaDesc.length).toBeGreaterThan(40);

    // Single H1 and skip-link check
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator('a[href="#main-content"]')).toHaveCount(1);

    // Every visible img has non-empty alt text
    const missingAlt = await page.evaluate(() =>
      Array.from(document.querySelectorAll("img"))
        .filter((img) => !img.getAttribute("alt") || img.getAttribute("alt").trim() === "")
        .map((img) => img.getAttribute("src"))
    );
    expect(missingAlt).toEqual([]);
  });
});
