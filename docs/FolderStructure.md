# Folder Structure

```
.
├── features/                     # Gherkin feature files (business-facing)
│   ├── api/                      #   API scenarios (run in the `api` project)
│   │   └── users-api.feature
│   ├── login.feature
│   ├── inventory-cart.feature
│   └── checkout.feature
│
├── src/
│   ├── steps/                    # Step definitions — the ONLY layer with assertions
│   ├── hooks/                    # Before/After lifecycle (logging, failure screenshots)
│   ├── fixtures/                 # DI composition root; steps import `test` from here
│   │   ├── index.ts              #   mergeTests() of all fixture modules
│   │   ├── pages.fixture.ts      #   one lazy fixture per page object
│   │   ├── api.fixture.ts        #   ApiClient + service objects
│   │   ├── logger.fixture.ts     #   per-scenario scoped logger
│   │   └── test-data.fixture.ts  #   per-scenario generated data
│   │
│   ├── pages/                    # Page objects (behavior, no assertions)
│   ├── components/               # Widgets reused across pages (header, error banner)
│   ├── locators/                 # Selector maps — the only place selectors live
│   │
│   ├── services/api/             # ApiClient wrapper + per-API service classes
│   ├── schemas/                  # zod response contracts for API tests
│   ├── validators/               # schema-validation helper (typed failures)
│   │
│   ├── factories/                # Named, intention-revealing data creators
│   ├── builders/                 # Fluent builders for field-level overrides
│   ├── test-data/                # Static datasets + per-environment JSON
│   │
│   ├── config/                   # env.ts (zod contract) + environments.ts (defaults)
│   ├── constants/                # timeouts, routes, tag taxonomy
│   ├── logging/                  # winston logger + correlation-id helpers
│   ├── shared/types/             # cross-layer TypeScript types
│   └── utils/                    # small pure helpers (random, string, wait)
│
├── docs/                         # you are here
├── .github/workflows/            # ci.yml (PR validation) + nightly.yml
├── .husky/                       # pre-commit → lint-staged
│
├── playwright.config.ts          # runner config: projects, reporters, timeouts
├── global-setup.ts               # run-once auth: persists storageState
├── Dockerfile                    # multi-stage, pinned Playwright base image
├── docker-compose.yml            # tests service + opt-in Allure report server
├── .env.example                  # documented template — copy to .env
│
├── .features-gen/                # GENERATED specs from bddgen (git-ignored)
├── reports/                      # GENERATED reports/logs (git-ignored)
└── .auth/                        # GENERATED storage state (git-ignored)
```

## Rules of thumb

- **Where does X go?** If it's a selector → `locators/`. If it asserts →
  `steps/`. If it's page behavior → `pages/` or `components/`. If it creates
  data → `factories/` (named intent) or `builders/` (field overrides). If two
  layers need the same type → `shared/types/`.
- **Path aliases** mirror the folders 1:1 (`@pages/*`, `@fixtures/*`, …) —
  see `tsconfig.json`. Never use `../../` imports across layers.
- **Generated directories** (`.features-gen/`, `reports/`, `.auth/`,
  `test-results/`) are disposable. `npm run clean` removes them; never edit
  or commit them.
- **One file, one responsibility**: `login.page.ts`, `login.locators.ts`,
  `login.steps.ts`, `login.feature` line up by name so a vertical slice is
  discoverable by filename alone.
