import type { Locator, Page } from "@playwright/test";
import { expect } from "@playwright/test";
import { BasePage } from "./BasePage";

export class HomePage extends BasePage {
  static override readonly URL = "/";

  readonly getStartedLink: Locator;
  readonly searchButton: Locator;

  constructor(page: Page) {
    super(page);
    this.getStartedLink = page.getByRole("link", { name: "Get started" });
    this.searchButton = page.getByRole("button", { name: "Search" });
  }

  async clickGetStarted(): Promise<void> {
    await this.getStartedLink.click();
  }

  async expectLoaded(): Promise<void> {
    await expect(this.getStartedLink).toBeVisible();
  }

  async openSearch(): Promise<void> {
    await this.searchButton.click();
  }
}
