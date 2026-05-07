import { defineConfig, devices } from "@playwright/test";
import "dotenv/config";

const headed = ["1", "true", "yes"].includes((process.env.HEADED ?? "").toLowerCase());
const slowMo = process.env.SLOW_MO ? Number(process.env.SLOW_MO) : undefined;

export default defineConfig({
  testDir: "./tests",
  outputDir: "test-results",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,
  timeout: 30_000,
  expect: { timeout: 10_000 },

  reporter: [
    ["html", { open: "never" }],
    ["junit", { outputFile: "junit.xml" }],
    ["list"],
  ],

  use: {
    baseURL: process.env.BASE_URL ?? "https://playwright.dev",
    trace: "retain-on-failure",
    video: "retain-on-failure",
    screenshot: "only-on-failure",
    actionTimeout: 10_000,
    navigationTimeout: 15_000,
    headless: !headed,
    launchOptions: slowMo ? { slowMo } : undefined,
    viewport: { width: 1280, height: 800 },
    ignoreHTTPSErrors: true,
  },

  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
    { name: "firefox", use: { ...devices["Desktop Firefox"] } },
    { name: "webkit", use: { ...devices["Desktop Safari"] } },
    {
      name: "mobile-chrome",
      use: { ...devices["Pixel 7"] },
    },
  ],
});
