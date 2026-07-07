# Execution Guide

Every run is two phases: `bddgen` (Gherkin → specs in `.features-gen/`) then
`playwright test`. The npm scripts chain both; if you invoke `playwright test`
directly, run `npx bddgen` first or you'll execute stale specs.

## Suites

```bash
npm test                  # full suite, all projects
npm run test:smoke        # @smoke-tagged UI scenarios
npm run test:regression   # @regression-tagged scenarios
npm run test:api          # API project only (browserless)
```

Tag filtering happens at **generation time** (`bddgen --tags "@smoke"`), so
non-matching scenarios don't even exist in the generated specs — that's what
keeps filtered runs fast.

## Browsers / projects

```bash
npm run test:chromium | test:firefox | test:webkit
npx bddgen && npx playwright test --project=chromium --project=api
```

Projects are defined in `playwright.config.ts`: three desktop browsers for
UI features (each ignoring `features/api/`), plus an `api` project bound to
`API_BASE_URL`.

## Ad-hoc filtering

```bash
npx bddgen --tags "@checkout and not @negative" && npx playwright test
npx bddgen && npx playwright test --grep "locked out"
npx bddgen && npx playwright test .features-gen/features/login.feature.spec.js
```

Tag expressions support `and` / `or` / `not` (Cucumber tag-expression
syntax). The taxonomy lives in `src/constants/tags.ts`.

## Interactive modes

```bash
npm run test:headed       # watch the browser
npm run test:debug        # Playwright Inspector, step through actions
npx bddgen && npx playwright test --ui    # Playwright UI mode (best DX)
```

## Parallelism & sharding

- Local: Playwright defaults to half your cores; override with `WORKERS` in
  `.env` (applies on CI) or `--workers=N` on the CLI.
- The suite is `fullyParallel` — every scenario must stay order-independent
  and data-isolated (see [BestPractices](BestPractices.md)).
- Sharding across machines (what CI does):

```bash
npx bddgen && npx playwright test --shard=1/2   # machine 1
npx bddgen && npx playwright test --shard=2/2   # machine 2
```

## Runtime knobs (via `.env` or inline)

```bash
HEADLESS=false npm run test:smoke
RETRIES=0 TRACE=on npm test
TEST_ENV=staging npm run test:regression
```

The full knob list with types and defaults is the zod schema in
[`src/config/env.ts`](../src/config/env.ts) — that file is the source of
truth, not this doc.

## Reports

| Report          | Command / location                            |
| --------------- | --------------------------------------------- |
| Playwright HTML | `npm run report:html` (local runs)            |
| Allure          | `npm run report:allure:generate` then `:open` |
| Cucumber HTML   | `reports/cucumber-report.html`                |
| JUnit XML       | `reports/junit/results.xml` (CI ingestion)    |
| Logs            | `reports/logs/test-run.log`                   |

## Exit codes & retries

Failures exit non-zero (CI-friendly). `RETRIES` defaults to 1; a pass-on-
retry is reported as **flaky**, not passed — treat flaky as a defect to fix,
not a state to live with.
