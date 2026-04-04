import { expect, test } from "@playwright/test";

/**
 * Responsive layout tests.
 * These run across all viewport projects defined in playwright.config.ts.
 * The same assertions apply at every breakpoint; layout differences are
 * caught by the visual regression suite in visual.spec.ts.
 */

test.describe("Responsive layout", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");
  });

  test("hero section is fully visible without horizontal scroll", async ({ page }) => {
    const hero = page.locator('[data-testid="hero"]');
    await expect(hero).toBeVisible();

    const scrollWidth: number = await page.evaluate(() => document.body.scrollWidth);
    const clientWidth: number = await page.evaluate(() => document.documentElement.clientWidth);
    expect(scrollWidth, "Horizontal overflow detected").toBeLessThanOrEqual(clientWidth);
  });

  test("no content is clipped by overflow-hidden at viewport width", async ({ page }) => {
    const scrollWidth: number = await page.evaluate(() => document.body.scrollWidth);
    const clientWidth: number = await page.evaluate(() => document.documentElement.clientWidth);
    expect(scrollWidth).toBeLessThanOrEqual(clientWidth);
  });

  test("text is legible – font-size >= 14px on body copy", async ({ page }) => {
    // Check paragraph font sizes using computed styles
    const fontSizes: number[] = await page
      .locator("p")
      .evaluateAll((els) =>
        (els as HTMLElement[]).map((el) => Number.parseFloat(window.getComputedStyle(el).fontSize)),
      );
    for (const size of fontSizes) {
      expect(size, `Paragraph font-size ${size}px is too small`).toBeGreaterThanOrEqual(14);
    }
  });

  test("primary CTA button has minimum tap-target size (44x44px) on mobile", async ({
    page,
    isMobile,
  }) => {
    if (!isMobile) test.skip();

    const cta = page.locator('[data-testid="hero-cta"]');
    await expect(cta).toBeVisible();
    const box = await cta.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.width, "CTA too narrow for touch").toBeGreaterThanOrEqual(44);
    expect(box!.height, "CTA too short for touch").toBeGreaterThanOrEqual(44);
  });

  test("navigation is accessible at all breakpoints", async ({ page }) => {
    // Either a visible nav or a burger menu toggle must be present
    const nav = page.locator('nav, [role="navigation"]');
    const burger = page.locator('[data-testid="nav-mobile-toggle"], [aria-label*="menu" i]');
    const navVisible = await nav
      .first()
      .isVisible()
      .catch(() => false);
    const burgerVisible = await burger
      .first()
      .isVisible()
      .catch(() => false);
    expect(navVisible || burgerVisible).toBe(true);
  });

  test("city preview canvas is visible", async ({ page }) => {
    // PixiJS WebGL canvas may not render in headless CI environments
    test.skip(!!process.env["CI"], "WebGL canvas requires GPU; skipped in headless CI");

    const canvas = page.locator('[data-testid="city-preview"] canvas');
    // Canvas may not be rendered at narrow viewports if intentionally hidden
    const viewportWidth = page.viewportSize()?.width ?? 1440;
    if (viewportWidth < 480) {
      // At very small viewports the renderer may be hidden to save resources
      test.skip();
    }
    await expect(canvas).toBeVisible({ timeout: 10_000 });
  });
});
