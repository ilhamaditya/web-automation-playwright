# Getting Started

## Prerequisites

- **Node.js ≥ 18** (CI and Docker use Node 20 — match it locally, e.g. via
  `nvm use 20`)
- **npm** (lockfile is npm; don't introduce yarn/pnpm lockfiles)
- **Docker** (optional — only for containerized runs)
- **Java 8+** (optional — only for generating Allure reports locally)

## Setup (5 minutes)

```bash
git clone <repo-url> && cd web-automation-playwright
npm ci                                # exact lockfile install + git hooks
npx playwright install --with-deps    # browser binaries
cp .env.example .env                  # local config (git-ignored)
```

`npm ci` also installs the husky pre-commit hook (lint + format on staged
files) via the `prepare` script.

## First run

```bash
npm test                 # everything: bddgen → playwright test
npm run test:smoke       # fastest meaningful slice
```

`npm test` triggers `pretest` → `bddgen`, which compiles `features/*.feature`
into runnable specs under `.features-gen/`. You never edit those files.

After a run:

```bash
npm run report:html            # Playwright HTML report (local runs)
npm run report:allure:generate # build Allure report (needs Java)
npm run report:allure:open
```

No Java? Use the containerized Allure server instead: `npm run docker:report`
(see [DockerGuide](DockerGuide.md)).

## Verify your environment

```bash
npm run typecheck && npm run lint && npx bddgen
```

All three green = your machine matches the CI quality gate.

## IDE setup (VS Code)

Recommended extensions:

- **Playwright Test for VSCode** (`ms-playwright.playwright`) — run/debug
  generated specs from the gutter
- **Cucumber (Gherkin) Full Support** — syntax + step navigation
- **ESLint** + **Prettier** — enable "format on save"

Because specs are generated, the Playwright extension runs tests from
`.features-gen/`; run `npx bddgen` (or any `npm test` script) after editing
feature files so the generated specs are current.

## Your first contribution

Walk one vertical slice to learn the shape of the codebase, in this order:

1. [`features/login.feature`](../features/login.feature) — the behavior
2. [`src/steps/login.steps.ts`](../src/steps/login.steps.ts) — the glue + assertions
3. [`src/pages/login.page.ts`](../src/pages/login.page.ts) — the behavior implementation
4. [`src/locators/login.locators.ts`](../src/locators/login.locators.ts) — the selectors
5. [`src/fixtures/index.ts`](../src/fixtures/index.ts) — how it's all wired

Then read [CodingStandards](CodingStandards.md) and
[Contributing](Contributing.md) before opening a PR.

## Troubleshooting first-run issues

| Symptom                                | Fix                                                                                       |
| -------------------------------------- | ----------------------------------------------------------------------------------------- |
| `Invalid environment configuration: …` | Your `.env` violates the schema in `src/config/env.ts` — the error names the exact field. |
| `Missing step definition` from bddgen  | Step text in `.feature` doesn't match any `Given/When/Then` — check quotes/parameters.    |
| Browsers fail to launch                | Re-run `npx playwright install --with-deps`.                                              |
| Stale/weird test behavior              | `npm run clean && npm test` — regenerates all build output.                               |
