# Contributing

## Workflow

1. Branch from `main`: `feature/<short-desc>`, `fix/<short-desc>`, or
   `chore/<short-desc>`.
2. Commit in [Conventional Commits](https://www.conventionalcommits.org/)
   style: `feat(checkout): cover tax calculation for multi-item carts`.
3. Push and open a PR against `main`. CI must be green; at least one review
   required.

The pre-commit hook (husky + lint-staged) lints and formats staged files
automatically. Don't bypass it with `--no-verify` — CI runs the same checks
with `--max-warnings=0` and will fail anyway.

## Adding a new test — the vertical slice

For a new page/behavior, work top-down and keep the slice aligned by name:

1. **Feature** — `features/<domain>.feature`. Behavior language only, tagged
   per the taxonomy in `src/constants/tags.ts`.
2. **Steps** — `src/steps/<domain>.steps.ts`. Import `test`/`expect` from
   `@fixtures/index` only. Assertions live here.
3. **Locators** — `src/locators/<domain>.locators.ts` (`as const` map).
4. **Page object** — `src/pages/<domain>.page.ts` extending `BasePage`; no
   assertions, no raw selectors.
5. **Fixture wiring** — add one lazy fixture to
   `src/fixtures/pages.fixture.ts` and the type to `PageFixtures`.
6. **Test data** — if the flow needs data, add a type in `shared/types/`, a
   factory (named intent) and/or builder (field overrides).

For API coverage: feature under `features/api/`, service class in
`src/services/api/`, zod schema in `src/schemas/`.

Run the full local gate before pushing:

```bash
npm run lint && npm run typecheck && npm run format:check && npm test
```

## PR checklist

- [ ] Scenarios are declarative (behavior, not clicks) and tagged.
- [ ] No selectors outside `locators/`; no assertions outside `steps/`.
- [ ] No `process.env` reads outside `src/config/`; new knobs added to the
      zod schema **and** `.env.example`.
- [ ] New data shapes have factories/builders; nothing shares mutable state.
- [ ] Tests pass under parallelism: `npx bddgen && npx playwright test --workers=4`.
- [ ] New scenario passes 5× in a row (`--repeat-each=5`) — flaky-by-design
      doesn't merge.
- [ ] Docs updated if you changed architecture, config, or conventions.

## Review standards

Reviewers block on layer violations (see
[CodingStandards](CodingStandards.md) "review blockers"), non-deterministic
waits, and secrets in code. Style nits should be impossible — Prettier and
ESLint own style.

## Dependency changes

- Keep `@playwright/test` and the Docker base image version in lockstep
  (`ARG PLAYWRIGHT_VERSION` in the `Dockerfile`).
- Justify new runtime dependencies in the PR description — every dependency
  is a long-term maintenance contract.
- Never commit a non-npm lockfile.
