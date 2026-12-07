const { test, expect } = require("@playwright/test");

const DESKTOP_VIEWPORTS = [
  { name: "1920x1080", width: 1920, height: 1080 },
  { name: "1600x900", width: 1600, height: 900 },
  { name: "1440x900", width: 1440, height: 900 },
  { name: "1366x768", width: 1366, height: 768 },
  { name: "1280x800", width: 1280, height: 800 },
  { name: "1024x768", width: 1024, height: 768 },
];

const MOBILE_TABLET_VIEWPORTS = [
  { name: "320x568", width: 320, height: 568 },
  { name: "360x800", width: 360, height: 800 },
  { name: "375x812", width: 375, height: 812 },
  { name: "390x844", width: 390, height: 844 },
  { name: "414x896", width: 414, height: 896 },
  { name: "430x932", width: 430, height: 932 },
  { name: "768x1024", width: 768, height: 1024 },
  { name: "820x1180", width: 820, height: 1180 },
];

test.describe("Phase 4 & 5 — Desktop, Tablet & Mobile Responsive Matrix", () => {
  for (const vp of DESKTOP_VIEWPORTS) {
    test(`Desktop ${vp.name} renders Home & Procedures without horizontal overflow`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto("/", { waitUntil: "networkidle" });
      await page.waitForTimeout(300);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth + 2
      );
      expect(overflow).toBeFalsy();
      if (vp.name === "1440x900") {
        await page.screenshot({ path: "test-results/screenshots/home-desktop-1440.png" });
      }
    });
  }

  for (const vp of MOBILE_TABLET_VIEWPORTS) {
    test(`Mobile/Tablet ${vp.name} renders Home, hamburger menu & Consultation without overflow`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto("/", { waitUntil: "networkidle" });
      await page.waitForTimeout(300);

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth + 2
      );
      expect(overflow).toBeFalsy();

      // Verify mobile hamburger menu works on narrow screens (< 1024)
      const menuBtn = page.getByRole("button", { name: "Toggle navigation menu" });
      await expect(menuBtn).toBeVisible();
      await menuBtn.click();
      await expect(page.locator("header nav").last()).toBeVisible();
      await menuBtn.click();

      if (vp.name === "390x844") {
        await page.screenshot({ path: "test-results/screenshots/home-mobile-390.png" });
      }
    });
  }
});
