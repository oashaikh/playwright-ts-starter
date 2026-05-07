# playwright-ts-starter

A drop-in Playwright + TypeScript scaffold with the page-object model.

## What this repo does

- Wires up `@playwright/test` with sensible defaults: trace + video +
  screenshot retained only on failure, HTML + JUnit reports.
- Page-object model in `pages/` so selectors live in one place.
- Custom `test` fixture in `fixtures/test.ts` so specs request page
  objects directly: `test("...", async ({ home }) => ...)`.
- Reads `BASE_URL`, `HEADED`, `SLOW_MO` from `.env`.
- Browser projects: Chromium, Firefox, WebKit, plus a mobile Chrome project.
- CI matrix runs each browser independently.

## Project layout

- `pages/` - page objects (`BasePage`, `HomePage`, `SearchPage`).
- `fixtures/test.ts` - custom test fixture wiring up page-object factories.
- `fixtures/auth.ts` - storage_state pattern for authenticated tests.
- `tests/e2e/` - browser-driven specs.
- `tests/api/` - HTTP-only specs using Playwright's request fixture.
- `tests/local.spec.ts` - network-free smoke tests.
- `playwright.config.ts` - reporters, projects, retention policy, env wiring.

## Quick start

```bash
npm install
npx playwright install            # download browser binaries
cp .env.example .env              # adjust BASE_URL if needed
npm test
```

Or with Docker (uses Microsoft's official Playwright image):

```bash
docker compose run --rm test
```

## Common commands

| Command | Description |
|---|---|
| `npm test` | Run all tests, all projects. |
| `npm run test:smoke` | Smoke subset only (`@smoke` tag). |
| `npm run test:headed` | Show the browser. |
| `npm run test:debug` | Step through with the Playwright Inspector. |
| `npm run test:ui` | Open the time-travel UI. |
| `npm run test:chromium` | Single-project run. |
| `npm run report` | Open the most recent HTML report. |
| `npm run codegen` | Record a flow into source code. |

## Adding a new page object

1. Create `pages/MyPage.ts` extending `BasePage`.
2. Add it to the fixture map in `fixtures/test.ts`:
   ```ts
   type Pages = { home: HomePage; search: SearchPage; mine: MyPage };
   export const test = base.extend<Pages>({
     // ...existing...
     mine: async ({ page }, use) => use(new MyPage(page)),
   });
   ```
3. Use it: `test("...", async ({ mine }) => { await mine.open(); })`.

## Authenticated tests

`fixtures/auth.ts` shows the storage-state pattern. Either call
`ensureLoggedIn` from a global setup file, or use Playwright's project-level
`storageState` config to apply the saved state to authenticated suites.

## Tagging strategy

Tags go in the test name (`@smoke`, `@regression`) and are filtered with
`--grep @tag`. Keep `@smoke` to ~10 tests max so it stays fast and runs on
every PR; everything else can be `@regression` and run nightly.
