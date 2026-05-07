import { test, expect } from "@playwright/test";

/**
 * Pure HTTP tests via Playwright's request fixture — no browser launched.
 */
test.describe("api smoke", () => {
  test("@smoke GET returns 200", async ({ request }) => {
    const resp = await request.get("https://httpbin.org/get");
    expect(resp.ok()).toBeTruthy();
    const body = await resp.json();
    expect(body.url).toContain("/get");
  });

  test("@smoke POST echoes body", async ({ request }) => {
    const resp = await request.post("https://httpbin.org/post", {
      form: { hello: "world" },
    });
    expect(resp.ok()).toBeTruthy();
    expect((await resp.json()).form).toEqual({ hello: "world" });
  });
});
