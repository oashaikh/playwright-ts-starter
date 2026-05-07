import { test, expect } from "../../fixtures/test";

test.describe("home page", () => {
  test("@smoke loads", async ({ home }) => {
    await home.open();
    await home.expectLoaded();
  });

  test("@smoke title contains Playwright", async ({ home }) => {
    await home.open();
    await expect(home.page).toHaveTitle(/Playwright/i);
  });

  test("get started navigates to docs", async ({ home }) => {
    await home.open();
    await home.clickGetStarted();
    await expect(home.page).toHaveURL(/(intro|docs)/);
  });
});
