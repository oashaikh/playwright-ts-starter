import { existsSync, mkdirSync } from "fs";
import { join } from "path";
import type { BrowserContext, Page } from "@playwright/test";

/**
 * Storage-state pattern. Log in once, save cookies/localStorage, reuse.
 * Replace `performLogin` with your real login flow.
 */
const AUTH_DIR = ".auth";
export const STATE_FILE = join(AUTH_DIR, "state.json");

async function performLogin(page: Page, baseURL: string): Promise<void> {
  const email = process.env.TEST_USER_EMAIL ?? "";
  const password = process.env.TEST_USER_PASSWORD ?? "";
  if (!email || !password) {
    throw new Error("Set TEST_USER_EMAIL and TEST_USER_PASSWORD");
  }
  await page.goto(`${baseURL}/login`);
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password").fill(password);
  await page.getByRole("button", { name: "Sign in" }).click();
  await page.waitForURL(`${baseURL}/`);
}

export async function ensureLoggedIn(
  context: BrowserContext,
  baseURL: string,
): Promise<string> {
  if (!existsSync(AUTH_DIR)) mkdirSync(AUTH_DIR, { recursive: true });
  const page = await context.newPage();
  await performLogin(page, baseURL);
  await context.storageState({ path: STATE_FILE });
  await page.close();
  return STATE_FILE;
}
