# Architecture

## The one decision everything else follows from

We run Gherkin through **playwright-bdd** instead of the legacy
`@cucumber/cucumber` runner. `bddgen` compiles `.feature` files into ordinary
Playwright spec files (`.features-gen/`), which means BDD scenarios inherit the
entire native Playwright runner for free: worker parallelism, sharding,
retries, traces, videos, fixtures, and every reporter. With cucumber-js we
would re-implement half of that ourselves and maintain a second runner.

Trade-off: a generation step (`npx bddgen`) must run before `playwright test`.
We hide it behind `pretest` and treat `.features-gen/` as disposable build
output (git-ignored, regenerated on every run).

## Layers

```
features/*.feature            Gherkin — business-readable, no implementation detail
        │
src/steps/ + src/hooks/       Step definitions — glue + assertions live HERE
        │
src/fixtures/                 Composition root — DI container for everything below
        │
├── src/pages/                Page objects — behavior of a page, no assertions
│   └── src/components/       Reusable widgets shared across pages (header, banner)
│       └── src/locators/     Selector maps — the only place selectors exist
├── src/services/api/         ApiClient + service objects per API
│   └── src/schemas/          zod response contracts
└── src/factories|builders/   Test data — deterministic, parallel-safe
        │
src/config/                   zod-validated env + per-environment defaults
src/logging/                  winston structured logger + correlation IDs
src/constants/                Timeouts, routes, tag taxonomy
src/shared/types/             Cross-layer TypeScript contracts
```

**Dependencies point downward only.** A page object never imports a step; a
locator file imports nothing. That keeps every layer independently testable
and lets teams own vertical slices (feature + steps + page) without touching
shared infrastructure.

## Key design decisions

### Fixtures as the dependency-injection mechanism

`src/fixtures/index.ts` is the single composition root: independent fixture
modules (pages, API client, logger, test data) are merged with `mergeTests`
and every step file imports `test` from there. Consequences:

- Steps declare what they need (`async ({ loginPage, cartPage }) => …`) and
  never construct anything — constructor churn in a page object touches one
  fixture, not fifty steps.
- Fixtures are lazy: an API-only scenario never instantiates page objects or
  launches a browser.
- Adding a capability = adding one fixture module + one line in the merge.

### Assertions live in steps, not page objects

`BasePage` deliberately has no `assert*` helpers. A failed expectation should
point at the Gherkin step that made the claim, not at a method buried three
calls deep. Pages expose _state and behavior_; steps decide what "correct"
means.

### Locators are data, separated from behavior

Selector strings live in `src/locators/*.locators.ts` as `as const` maps.
When the app's DOM changes, the diff is confined to one file per page, and
selector reuse between a page object and global-setup (login) is explicit
rather than copy-pasted.

### Config is a validated contract, not `process.env` reads

`src/config/env.ts` parses the environment through a zod schema at import
time and **fails fast** with a field-by-field error message. No test ever
reads `process.env` directly; `src/config/environments.ts` layers per-
environment defaults under explicit env-var overrides. See
[EnvironmentGuide](EnvironmentGuide.md).

### Two-tier authentication strategy

`global-setup.ts` logs in once per run through the real UI and persists
`storageState`, so suites that need an authenticated session opt in via
`use: { storageState }` instead of repeating the login form per scenario.
Login-behavior tests still exercise the form explicitly.

### API testing is a first-class project

The `api` Playwright project (`features/api/`) runs browserless against
`API_BASE_URL`. `ApiClient` wraps `APIRequestContext` with correlation-ID
headers and structured logging; responses are validated against zod schemas
so contract drift fails loudly with a typed error, not a mysterious
`undefined` downstream.

## Extension points

| You want to…              | Touch                                               |
| ------------------------- | --------------------------------------------------- |
| Automate a new page       | `locators/` → `pages/` → `pages.fixture.ts` → steps |
| Add a reusable widget     | `components/` + expose from owning pages            |
| Call a new API            | service class in `services/api/` + zod schema       |
| Add test data shapes      | type in `shared/types/` + factory/builder           |
| Support a new environment | one entry in `config/environments.ts` + env schema  |
| Add a browser/device      | one `projects` entry in `playwright.config.ts`      |
| Add a reporter            | one line in `playwright.config.ts` `reporter` array |

## What we deliberately did NOT build

- **No custom runner/CLI wrapper** — npm scripts + Playwright CLI are enough;
  wrappers rot and hide flags people need.
- **No inheritance-based page hierarchy beyond `BasePage`** — composition
  (components injected into pages) scales; deep inheritance trees don't.
- **No shared mutable test state** — every scenario builds its own data via
  factories/builders; that's what makes `fullyParallel: true` safe.
