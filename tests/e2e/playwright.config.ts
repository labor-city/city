import { defineConfig, devices } from "@playwright/test";

const BASE_URL = process.env["BASE_URL"] ?? "http://localhost:4321";

export default defineConfig({
  testDir: ".",
  testMatch: "**/*.spec.ts",
  fullyParallel: true,
  forbidOnly: !!process.env["CI"],
  retries: process.env["CI"] ? 2 : 0,
  workers: process.env["CI"] ? 1 : undefined,
  reporter: [
    ["html", { outputFolder: "playwright-report" }],
    process.env["CI"] ? ["github"] : ["list"],
  ],
  use: {
    baseURL: BASE_URL,
    trace: "on-first-retry",
    screenshot: "only-on-failure",
  },

  projects: [
    // Desktop breakpoints
    {
      name: "desktop-1440",
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 1440, height: 900 },
      },
    },
    {
      name: "desktop-1024",
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 1024, height: 768 },
      },
    },
    // Tablet
    {
      name: "tablet-768",
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 768, height: 1024 },
      },
    },
    // Mobile
    {
      name: "mobile-320",
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 320, height: 568 },
        isMobile: true,
      },
    },
    // Firefox for visual regression cross-browser
    {
      name: "firefox-desktop",
      use: {
        ...devices["Desktop Firefox"],
        viewport: { width: 1440, height: 900 },
      },
    },
  ],

  webServer: process.env["CI"]
    ? {
        command: "npm run build --workspace=apps/web && npm run preview --workspace=apps/web",
        url: BASE_URL,
        cwd: "../..",
        reuseExistingServer: false,
        timeout: 120_000,
      }
    : undefined,
});
