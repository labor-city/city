import { expect, test } from "@playwright/test";

/**
 * Visual regression tests using Playwright's built-in screenshot comparison.
 *
 * Snapshots are stored in __snapshots__/ next to this file.
 * To update baselines: npm run test:update-snapshots
 *
 * Each project in playwright.config.ts maps to a viewport size, so we get
 * one baseline per breakpoint automatically.
 */

const LOCALES = ["/", "/en/"] as const;

for (const locale of LOCALES) {
  const label = locale === "/" ? "pt" : "en";

  test.describe(`Visual regression – ${label.toUpperCase()}`, () => {
    test("full page matches snapshot", async ({ page }, testInfo) => {
      await page.goto(locale);

      // Wait for city renderer canvas and any animations to settle
      await page.waitForLoadState("networkidle");
      await page.waitForTimeout(1_500);

      // Mask the canvas to avoid flakiness from animation frames
      const canvasMask = page.locator('[data-testid="city-preview"] canvas');

      await expect(page).toMatchAriaSnapshot();

      await expect(page).toHaveScreenshot(`full-page-${label}-${testInfo.project.name}.png`, {
        fullPage: true,
        mask: [canvasMask],
        animations: "disabled",
        maxDiffPixelRatio: 0.02,
      });
    });

    test("hero section matches snapshot", async ({ page }, testInfo) => {
      await page.goto(locale);
      await page.waitForLoadState("networkidle");

      const hero = page.locator('[data-testid="hero"]');
      await expect(hero).toBeVisible();

      await expect(hero).toHaveScreenshot(`hero-${label}-${testInfo.project.name}.png`, {
        mask: [page.locator('[data-testid="city-preview"] canvas')],
        animations: "disabled",
        maxDiffPixelRatio: 0.02,
      });
    });

    test("features section matches snapshot", async ({ page }, testInfo) => {
      await page.goto(locale);
      await page.waitForLoadState("networkidle");

      const features = page.locator('[data-testid="features"]');
      await expect(features).toBeVisible();

      await expect(features).toHaveScreenshot(`features-${label}-${testInfo.project.name}.png`, {
        animations: "disabled",
        maxDiffPixelRatio: 0.02,
      });
    });
  });
}
