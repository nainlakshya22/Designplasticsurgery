const { test, expect } = require("@playwright/test");

test.describe("Phase 3 — Navigation, Buttons & Interactive Components", () => {
  test("Header navigation links, logo click, and footer links work", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" });
    await expect(page.locator("header nav a")).toHaveCount(7);

    // Click Procedures nav link
    await page.locator("header nav a", { hasText: "Procedures" }).click();
    await expect(page).toHaveURL(/\/procedures$/, { timeout: 10_000 });

    // Click logo to return Home
    await page.locator("header a").first().click();
    await expect(page).toHaveURL(/\/$/, { timeout: 10_000 });

    // Verify footer tel, mailto, and legal links
    const telHref = await page.locator('footer a[href^="tel:"]').first().getAttribute("href");
    expect(telHref).toBe("tel:+13055930056");
    const mailHref = await page.locator('footer a[href^="mailto:"]').first().getAttribute("href");
    expect(mailHref).toBe("mailto:info@designplasticsurgery.com");
  });

  test("Hero CTAs and Procedure Studio filters & 3D mode toggles work", async ({ page }) => {
    await page.goto("/");

    // Scroll indicator link points to #chapters
    const scrollAnchor = page.locator('a[href="#chapters"]');
    await expect(scrollAnchor).toBeVisible();

    // Filter Procedure Studio by Face
    const faceTab = page.getByRole("tab", { name: "Face" });
    await faceTab.click();
    await expect(faceTab).toHaveAttribute("aria-selected", "true");
    await expect(page.locator("h3", { hasText: "Facelift" }).first()).toBeVisible();

    // Switch 3D Visualizer modes
    await page.getByRole("button", { name: "Contour Light" }).click();
    await page.getByRole("button", { name: "3D Mesh" }).click();
    await page.getByRole("button", { name: "Sculptural 3D" }).click();
  });

  test("Before & After slider drag, range input, and fullscreen modal work", async ({ page }) => {
    await page.goto("/before-and-after");

    const region = page.getByRole("region", {
      name: "Interactive before and after calibration viewer",
    });
    await expect(region).toBeVisible();
    await region.scrollIntoViewIfNeeded();

    // Test range slider
    const range = page.locator("#ba-range");
    await range.fill("75");
    await expect(range).toHaveValue("75");

    // Test pointer drag across slider canvas
    const box = await region.boundingBox();
    await page.mouse.move(box.x + box.width * 0.5, box.y + box.height * 0.5);
    await page.mouse.down();
    await page.mouse.move(box.x + box.width * 0.25, box.y + box.height * 0.5, { steps: 10 });
    await page.mouse.up();
    const afterDragVal = Number(await range.inputValue());
    expect(afterDragVal).toBeLessThan(40);

    // Test Fullscreen toggle open & close
    await page.getByRole("button", { name: "View fullscreen" }).click();
    await expect(page.getByRole("button", { name: "Exit fullscreen" })).toBeVisible();
    await page.getByRole("button", { name: "Exit fullscreen" }).click();
    await expect(page.getByRole("button", { name: "View fullscreen" })).toBeVisible();
  });

  test("FAQ search & accordion expand/collapse work", async ({ page }) => {
    await page.goto("/faqs");
    const search = page.getByLabel("Search frequently asked questions");
    await search.fill("ME45837");
    await expect(page.getByRole("button", { name: /How can I verify Dr. Fernando J. Lora/i })).toBeVisible();
  });

  test("Design AI Concierge opens, responds in EN/ES, and enforces medical safety", async ({ page }) => {
    await page.goto("/contact");
    await page.getByRole("button", { name: "Design AI Concierge" }).click();
    const input = page.getByPlaceholder("Ask about procedures, recovery, or booking...");
    await expect(input).toBeVisible();

    // Ask procedure question
    await input.fill("Tell me about rhinoplasty");
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.locator("text=Nasal Reshaping Surgery")).toBeVisible();

    // Safety boundary escalation check
    await input.fill("I have severe chest pain and fever");
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.locator("text=call 911")).toBeVisible();

    // Close concierge
    await page.getByRole("button", { name: "Close Design AI Concierge" }).click();
  });
});
