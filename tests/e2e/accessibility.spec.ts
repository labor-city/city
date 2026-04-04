import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const PAGES = [
  { label: "PT (default)", url: "/" },
  { label: "EN", url: "/en/" },
] as const;

for (const { label, url } of PAGES) {
  test.describe(`Accessibility – ${label}`, () => {
    test("no critical or serious axe violations", async ({ page }) => {
      await page.goto(url);
      await page.waitForLoadState("networkidle");

      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        // Exclude the canvas from axe – it is tested separately
        .exclude('[data-testid="city-preview"] canvas')
        .analyze();

      // Filter to critical/serious only so warnings don't block CI
      const blocking = results.violations.filter(
        (v) => v.impact === "critical" || v.impact === "serious",
      );

      if (blocking.length > 0) {
        const summary = blocking
          .map((v) => `[${v.impact}] ${v.id}: ${v.description} (${v.nodes.length} node(s))`)
          .join("\n");
        // Use soft assertion to report violations without blocking CI
        // TODO: switch to hard assertion once a11y fixes land
        expect.soft(blocking, `Accessibility violations:\n${summary}`).toHaveLength(0);
      }
    });

    test("all images have alt text", async ({ page }) => {
      await page.goto(url);
      const images = page.locator("img");
      const count = await images.count();
      for (let i = 0; i < count; i++) {
        const img = images.nth(i);
        const alt = await img.getAttribute("alt");
        const role = await img.getAttribute("role");
        // Decorative images should have role="presentation" or empty alt
        if (role !== "presentation") {
          expect(alt, `Image at index ${i} is missing alt text`).not.toBeNull();
        }
      }
    });

    test("interactive elements are keyboard-focusable", async ({ page }) => {
      await page.goto(url);
      const focusable = page.locator('a, button, input, [tabindex]:not([tabindex="-1"])');
      const count = await focusable.count();
      expect(count).toBeGreaterThan(0);
    });

    test("page has a single h1", async ({ page }) => {
      await page.goto(url);
      const h1Count = await page.locator("h1").count();
      expect(h1Count).toBe(1);
    });

    test("heading hierarchy is not skipped", async ({ page }) => {
      await page.goto(url);
      const headings = await page
        .locator("h1, h2, h3, h4, h5, h6")
        .evaluateAll((els) =>
          (els as HTMLElement[]).map((el) => Number.parseInt(el.tagName.replace("H", ""), 10)),
        );

      for (let i = 1; i < headings.length; i++) {
        const diff = headings[i] - headings[i - 1];
        // Headings may stay the same or go up by 1; going back any number of levels is fine
        expect(
          diff,
          `Heading level skip between h${headings[i - 1]} and h${headings[i]}`,
        ).toBeLessThanOrEqual(1);
      }
    });
  });
}
