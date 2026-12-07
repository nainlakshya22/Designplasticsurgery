const { test, expect } = require("@playwright/test");

test.describe("Phase 7 — Smart 6-Step Booking & Contact Form UI Flows", () => {
  test("6-step Smart Booking Flow validates fields, navigates back/next, and renders confirmation", async ({ page }) => {
    // Intercept POST /api/bookings with safe staged mock response so no real clinic emails are triggered
    await page.route("**/api/bookings", async (route) => {
      await route.fulfill({
        status: 201,
        contentType: "application/json",
        body: JSON.stringify({
          ok: true,
          booking: {
            reference_code: "DPS-QATEST",
            preferred_date: "2026-12-20",
            preferred_time_window: "Morning Preference (9:00 AM – 12:00 PM EST)",
          },
        }),
      });
    });

    await page.goto("/consultation");
    await expect(page.locator("text=Step 01 — Choose Consultation Type")).toBeVisible();

    // Step 1 -> Step 2
    await page.getByRole("button", { name: "Continue" }).click();
    await expect(page.locator("text=Step 02 — Select Preferred Date")).toBeVisible();

    // Continue disabled until date chosen
    await expect(page.getByRole("button", { name: "Continue" })).toBeDisabled();
    await page.locator("#preferred-date").fill("2026-12-20");
    await page.getByRole("button", { name: "Continue" }).click();

    // Step 3 -> Back -> Forward
    await expect(page.locator("text=Step 03 — Select Preferred Time Window")).toBeVisible();
    await page.getByRole("button", { name: "Back" }).click();
    await expect(page.locator("text=Step 02 — Select Preferred Date")).toBeVisible();
    await page.getByRole("button", { name: "Continue" }).click();
    await page.getByRole("button", { name: "Continue" }).click();

    // Step 4 — Contact Details & Consent
    await expect(page.locator("text=Step 04 — Contact Information")).toBeVisible();
    await expect(page.getByRole("button", { name: "Continue" })).toBeDisabled();
    await page.locator("#bk-name").fill("QA Synthetic Tester");
    await page.locator("#bk-email").fill("qa-test@example.com");
    await page.locator("#bk-phone").fill("(305) 555-0100");
    const checkboxes = page.locator('input[type="checkbox"]');
    await checkboxes.nth(0).check();
    await checkboxes.nth(1).check();
    await page.getByRole("button", { name: "Continue" }).click();

    // Step 5 — Review & Submit
    await expect(page.locator("text=Step 05 — Review & Submit Request")).toBeVisible();
    await page.getByRole("button", { name: "Submit Consultation Request" }).click();

    // Step 6 — Confirmation
    await expect(page.locator("text=Step 06 — Consultation Request Received")).toBeVisible();
    await expect(page.locator("text=DPS-QATEST")).toBeVisible();
  });

  test("Contact Form submits cleanly with staged mock response", async ({ page }) => {
    await page.route("**/api/contact", async (route) => {
      await route.fulfill({
        status: 201,
        contentType: "application/json",
        body: JSON.stringify({ ok: true, id: "qa-contact-id" }),
      });
    });

    await page.goto("/contact", { waitUntil: "networkidle" });
    await page.locator("#cf-name").fill("QA Synthetic Tester");
    await page.locator("#cf-email").fill("qa-test@example.com");
    await page.locator("#cf-subject").fill("QA Verification Inquiry");
    await page.locator("#cf-msg").fill("Automated QA verification message.");
    await expect(page.locator("#cf-name")).toHaveValue("QA Synthetic Tester");
    await page.getByRole("button", { name: "Submit Inquiry" }).click();
    await expect(page.locator("text=Inquiry Delivered")).toBeVisible();
  });
});
