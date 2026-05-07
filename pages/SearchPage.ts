import type { Locator, Page } from "@playwright/test";
import { expect } from "@playwright/test";
import { BasePage } from "./BasePage";

export class SearchPage extends BasePage {
  readonly searchInput: Locator;
  readonly results: Locator;

  constructor(page: Page) {
    super(page);
    this.searchInput = page.getByRole("searchbox");
    this.results = page.locator("[class*='SearchResults']");
  }

  async searchFor(query: string): Promise<void> {
    await this.searchInput.fill(query);
  }

  async expectResultsVisible(): Promise<void> {
    await expect(this.results.first()).toBeVisible({ timeout: 10_000 });
  }
}
