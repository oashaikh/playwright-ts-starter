import { test as base, type Page } from "@playwright/test";
import { HomePage } from "../pages/HomePage";
import { SearchPage } from "../pages/SearchPage";

/**
 * Extend the base `test` with page-object factories so tests can request
 * pages directly:
 *
 *   test("home loads", async ({ home }) => { await home.open(); });
 */
type Pages = {
  home: HomePage;
  search: SearchPage;
};

export const test = base.extend<Pages>({
  home: async ({ page }: { page: Page }, use) => {
    await use(new HomePage(page));
  },
  search: async ({ page }: { page: Page }, use) => {
    await use(new SearchPage(page));
  },
});

export { expect } from "@playwright/test";
