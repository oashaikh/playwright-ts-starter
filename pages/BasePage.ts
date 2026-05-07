import type { Page } from "@playwright/test";
import { expect } from "@playwright/test";

/**
 * Shared base class. Every page object extends this.
 * Tests describe what to do; page objects describe how.
 */
export abstract class BasePage {
  static readonly URL: string = "/";

  constructor(public readonly page: Page) {}

  async open(path?: string): Promise<void> {
    await this.page.goto(path ?? (this.constructor as typeof BasePage).URL);
  }

  async waitUntilLoaded(): Promise<void> {
    await this.page.waitForLoadState("networkidle");
  }

  async expectTitle(contains: string): Promise<void> {
    await expect(this.page).toHaveTitle(new RegExp(contains, "i"));
  }
}
