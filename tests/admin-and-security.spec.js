const { test, expect } = require("@playwright/test");

test.describe("Phase 7, 8 & 9 — Forms, APIs, Admin Auth & Security", () => {
  test("Admin endpoints & dashboard block unauthenticated access", async ({ page, request }) => {
    const snapRes = await request.get("/api/admin/snapshot");
    expect(snapRes.status()).toBe(401);

    const cmsRes = await request.patch("/api/admin/cms", {
      data: { heroHeadline: "HIJACKED" },
    });
    expect(cmsRes.status()).toBe(401);

    await page.goto("/admin");
    await expect(page.getByRole("button", { name: /Sign In to Command Center/i })).toBeVisible();
  });

  test("Admin login rejects invalid password and accepts valid credentials", async ({ page }) => {
    await page.goto("/admin", { waitUntil: "networkidle" });
    await page.locator("#adm-pass").fill("WrongPassword123!");
    await expect(page.locator("#adm-pass")).toHaveValue("WrongPassword123!");
    await page.getByRole("button", { name: /Sign In to Command Center/i }).click();
    await expect(page.locator("text=Invalid staff credentials")).toBeVisible();

    // Login with dev credentials
    await page.locator("#adm-pass").fill("DesignMiami2026!");
    await page.getByRole("button", { name: /Sign In to Command Center/i }).click();
    await expect(page.locator("text=Admin Command Center")).toBeVisible();

    // Verify all 7 admin modules render
    for (const tabLabel of [
      "Overview",
      "CRM & Leads",
      "Appointments",
      "Content & Compliance",
      "AI Intelligence",
      "Analytics",
      "Security & Audit",
    ]) {
      await page.getByRole("button", { name: tabLabel }).click();
    }

    // Sign out
    await page.getByRole("button", { name: "Sign Out" }).click();
    await expect(page.getByRole("button", { name: /Sign In to Command Center/i })).toBeVisible();
  });

  test("Server-side validation rejects malformed and past-date booking payloads", async ({ request }) => {
    const badBooking = await request.post("/api/bookings", {
      data: { full_name: "X", email: "not-an-email" },
    });
    expect(badBooking.status()).toBe(400);

    const pastBooking = await request.post("/api/bookings", {
      data: {
        consultation_type: "In-Person Miami Consultation",
        procedure_interest: "Rhinoplasty",
        preferred_date: "2020-01-01",
        preferred_time_window: "Morning Preference (9:00 AM – 12:00 PM EST)",
        full_name: "QA Tester",
        email: "qa@example.com",
        phone: "3055550100",
        preferred_language: "en",
        consent_privacy: true,
        consent_medical_notice: true,
      },
    });
    expect(pastBooking.status()).toBe(400);

    const badContact = await request.post("/api/contact", {
      data: { full_name: "X", email: "bad" },
    });
    expect(badContact.status()).toBe(400);
  });

  test("Security headers (X-Frame-Options, nosniff, Referrer-Policy) are present", async ({ request }) => {
    const res = await request.get("/");
    const headers = res.headers();
    expect(headers["x-frame-options"]).toBe("DENY");
    expect(headers["x-content-type-options"]).toBe("nosniff");
    expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
  });

  test("Client bundle & public HTML do not expose server secrets", async ({ page }) => {
    await page.goto("/");
    const html = await page.content();
    expect(html).not.toContain("SUPABASE_SERVICE_ROLE_KEY");
    expect(html).not.toContain("ADMIN_SESSION_SECRET");
    expect(html).not.toContain("DesignMiami2026!");
  });
});
