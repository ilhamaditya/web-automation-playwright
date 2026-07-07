# Coding Standards

Enforced automatically where possible (ESLint, Prettier, TypeScript strict,
pre-commit hook). Everything below that tooling can't enforce is reviewed.

## Naming

| Thing            | Convention                             | Example                                                                    |
| ---------------- | -------------------------------------- | -------------------------------------------------------------------------- |
| Folders          | kebab-case, plural for collections     | `test-data/`, `pages/`                                                     |
| Files            | kebab-case + role suffix               | `checkout.page.ts`, `login.steps.ts`, `cart.locators.ts`, `api.fixture.ts` |
| Classes          | PascalCase + role suffix               | `CheckoutPage`, `ApiClient`, `CheckoutInfoBuilder`                         |
| Interfaces/types | PascalCase, **no `I` prefix**          | `EnvironmentConfig`, `Credentials`                                         |
| Functions/vars   | camelCase, verb-first for functions    | `resolveUser`, `getEnvironmentConfig`                                      |
| Constants        | SCREAMING_SNAKE inside `as const` maps | `TIMEOUTS.ACTION`, `TAGS.SMOKE`                                            |
| Gherkin steps    | first person, present tense            | `When I log in as the "standard" user`                                     |
| Feature files    | kebab-case matching the domain         | `inventory-cart.feature`                                                   |

A vertical slice lines up by name: `login.feature` → `login.steps.ts` →
`login.page.ts` → `login.locators.ts`.

## Imports

- Always use the `@layer/*` path aliases from `tsconfig.json`. Relative
  imports only within the same folder. Never `../../..` across layers.
- Steps and hooks import `test`/`expect` **only** from `@fixtures/index` —
  importing `@playwright/test` directly in a step file bypasses the fixture
  pool and is a review blocker.
- `import type { … }` for type-only imports.

## Typing

- `strict: true` plus `noUncheckedIndexedAccess` and `noImplicitOverride`
  are non-negotiable; don't weaken `tsconfig.json`.
- `any` is a lint warning and a review flag — use `unknown` + narrowing or a
  zod schema at the boundary.
- Public methods on pages/services declare explicit return types
  (`Promise<void>`, `Promise<APIResponse>`); local helpers may infer.
- Data shapes shared across layers live in `src/shared/types/`, never inline.

## Layer rules (review blockers)

1. **Selectors only in `locators/`** — no selector strings in pages, steps,
   or hooks.
2. **Assertions only in `steps/`** — page objects and components expose
   state/behavior; they never `expect`.
3. **No `process.env` outside `src/config/`** — consume the validated `env`
   object.
4. **No `console.log`** — use the structured logger (`logger` or the
   `log`/scoped child on pages and services).
5. **No hard waits** — `waitForTimeout`/sleeps are banned; rely on web-first
   assertions and Playwright auto-waiting. `wait.utils.ts` exists for the
   rare condition polling that auto-waiting can't express.
6. **Composition over inheritance** — the only permitted base class is
   `BasePage`. Shared UI goes in `components/`, injected into pages.

## Constants

Magic numbers and repeated strings get a named home: timeouts in
`constants/timeouts.ts`, app routes in `constants/routes.ts`, tags in
`constants/tags.ts`. If you type the same literal twice, extract it.

## Comments & documentation

- Comment **why**, never what — the codebase's JSDoc blocks explain intent
  and trade-offs (see `hooks.ts`, `base.page.ts` for tone).
- Every exported class/function with non-obvious behavior gets a short JSDoc.
- No commented-out code in main. Delete it; git remembers.

## Gherkin style

- Scenarios describe **behavior, not clicks**: `When I add "Sauce Labs Backpack"
to the cart`, never `When I click the button with id add-to-cart`.
- One behavior per scenario; use `Scenario Outline` + `Examples` for data
  variations.
- Tag every scenario with at least a suite tag (`@smoke`/`@regression`) and
  a domain tag (`@login`, `@cart`, …) from the taxonomy in
  `constants/tags.ts`. New tags require adding them there first.

## Formatting & linting

Prettier owns formatting (don't hand-format); ESLint owns correctness rules.
Both run on staged files at commit time via husky + lint-staged, and again in
CI with `--max-warnings=0`. If you need a rule exception, disable the single
line with a justification comment — never a whole file.
