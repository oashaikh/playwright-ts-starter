import { test, expect } from "@playwright/test";

/**
 * Network-free tests — useful for verifying the scaffold even without internet.
 */
test("@smoke setContent renders DOM", async ({ page }) => {
  await page.setContent("<h1>hello</h1><p>world</p>");
  await expect(page.locator("h1")).toHaveText("hello");
  await expect(page.locator("p")).toHaveText("world");
});

test("@smoke locator queries", async ({ page }) => {
  await page.setContent(`
    <ul>
      <li>apple</li>
      <li>banana</li>
      <li>cherry</li>
    </ul>
  `);
  const items = page.locator("li");
  await expect(items).toHaveCount(3);
  await expect(items.nth(1)).toHaveText("banana");
});
