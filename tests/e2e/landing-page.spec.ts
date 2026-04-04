import { expect, test } from "@playwright/test";

// Portuguese (default locale, no prefix)
const PT_URL = "/";
// English locale
const EN_URL = "/en/";

test.describe("Landing page – PT (default locale)", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(PT_URL);
  });

  test("renders page title and meta", async ({ page }) => {
    await expect(page).toHaveTitle(/labor\.city/i);
    const description = page.locator('meta[name="description"]');
    await expect(description).toHaveAttribute("content", /.+/);
  });

  test("hero section is visible", async ({ page }) => {
    const hero = page.locator('[data-testid="hero"]');
    await expect(hero).toBeVisible();
  });

  test("hero contains a headline", async ({ page }) => {
    const heading = page.locator('[data-testid="hero"] h1');
    await expect(heading).toBeVisible();
    await expect(heading).not.toBeEmpty();
  });

  test("hero CTA button is visible and has accessible label", async ({ page }) => {
    const cta = page.locator('[data-testid="hero-cta"]');
    await expect(cta).toBeVisible();
    // Must have text or aria-label
    const text = await cta.textContent();
    const ariaLabel = await cta.getAttribute("aria-label");
    expect(text || ariaLabel).toBeTruthy();
  });

  test("features section is present", async ({ page }) => {
    const features = page.locator('[data-testid="features"]');
    await expect(features).toBeVisible();
  });

  test("CTA / sign-up section is present", async ({ page }) => {
    const ctaSection = page.locator('[data-testid="cta-section"]');
    await expect(ctaSection).toBeVisible();
  });

  test("language switcher is visible", async ({ page }) => {
    const switcher = page.locator('[data-testid="lang-switcher"]').first();
    await expect(switcher).toBeVisible();
  });

  test("switching to EN navigates to /en/", async ({ page }) => {
    const enLink = page
      .locator('[data-testid="lang-switcher"] a[hreflang="en"], [data-testid="lang-switcher-en"]')
      .first();
    await enLink.click();
    await expect(page).toHaveURL(/\/en\//);
  });

  test("OG meta tags are present", async ({ page }) => {
    await expect(page.locator('meta[property="og:title"]')).toHaveCount(1);
    await expect(page.locator('meta[property="og:description"]')).toHaveCount(1);
    await expect(page.locator('meta[property="og:image"]')).toHaveCount(1);
  });
});

test.describe("Landing page – EN locale", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(EN_URL);
  });

  test("renders page title in English", async ({ page }) => {
    await expect(page).toHaveTitle(/labor\.city/i);
  });

  test("hero section renders in English", async ({ page }) => {
    const hero = page.locator('[data-testid="hero"]');
    await expect(hero).toBeVisible();
    // EN heading should differ from PT; we check it is non-empty
    const heading = page.locator('[data-testid="hero"] h1');
    await expect(heading).not.toBeEmpty();
  });

  test('lang attribute on <html> is "en"', async ({ page }) => {
    const htmlLang = await page.locator("html").getAttribute("lang");
    expect(htmlLang).toBe("en");
  });

  test("language switcher links back to PT", async ({ page }) => {
    const ptLink = page
      .locator('[data-testid="lang-switcher"] a[hreflang="pt"], [data-testid="lang-switcher-pt"]')
      .first();
    await ptLink.click();
    await expect(page).toHaveURL("/");
  });
});

test.describe("i18n – content parity", () => {
  test("PT and EN pages have the same number of feature cards", async ({ page }) => {
    await page.goto(PT_URL);
    const ptCards = await page.locator('[data-testid="feature-card"]').count();

    await page.goto(EN_URL);
    const enCards = await page.locator('[data-testid="feature-card"]').count();

    expect(ptCards).toBeGreaterThan(0);
    expect(ptCards).toBe(enCards);
  });
});

test.describe("City preview renderer", () => {
  // PixiJS WebGL canvas may not render in headless CI environments
  test.skip(!!process.env["CI"], "WebGL canvas requires GPU; skipped in headless CI");

  test("canvas element is present in hero", async ({ page }) => {
    await page.goto(PT_URL);
    const canvas = page.locator('[data-testid="city-preview"] canvas');
    await expect(canvas).toBeVisible({ timeout: 10_000 });
  });

  test("city renderer does not throw JS errors", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));
    await page.goto(PT_URL);
    // Wait for renderer to initialise
    await page.waitForTimeout(2_000);
    expect(errors).toHaveLength(0);
  });

  test("city renderer canvas has non-zero dimensions", async ({ page }) => {
    await page.goto(PT_URL);
    const canvas = page.locator('[data-testid="city-preview"] canvas');
    await expect(canvas).toBeVisible({ timeout: 10_000 });
    const box = await canvas.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.width).toBeGreaterThan(0);
    expect(box!.height).toBeGreaterThan(0);
  });
});

test.describe("Navigation and links", () => {
  test("no broken internal links on PT page", async ({ page }) => {
    await page.goto(PT_URL);
    const links = page.locator('a[href^="/"]');
    const hrefs = await links.evaluateAll((els) =>
      (els as HTMLAnchorElement[]).map((el) => el.href),
    );

    for (const href of hrefs) {
      const response = await page.request.get(href);
      expect(response.status(), `Broken link: ${href}`).toBeLessThan(400);
    }
  });
});
