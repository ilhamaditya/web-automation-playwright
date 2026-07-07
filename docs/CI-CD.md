# CI/CD

Two GitHub Actions workflows, deliberately split by purpose:

| Workflow      | Trigger                            | Scope                                    | Goal                                      |
| ------------- | ---------------------------------- | ---------------------------------------- | ----------------------------------------- |
| `ci.yml`      | PRs, pushes to `main`, manual      | quality gate + chromium/api, 2 shards    | fast merge signal                         |
| `nightly.yml` | cron 19:00 UTC (02:00 WIB), manual | full suite × chromium/firefox/webkit/api | deep regression + published Allure report |

PRs don't pay the full-matrix cost; browser-specific regressions are caught
nightly instead of blocking every merge.

## `ci.yml` — pull request validation

```
quality ──▶ test (shard 1/2) ──▶ report (merge)
        └─▶ test (shard 2/2) ──┘
```

1. **Code Quality** — `lint`, `typecheck`, `format:check`, then `npx bddgen`.
   The bddgen step is the BDD-specific fail-fast: undefined or ambiguous
   Gherkin steps fail here in ~1 minute, before any browser starts.
2. **E2E Tests** — matrix of 2 shards running `--project=chromium
--project=api`. Each shard uploads a **blob report** and its
   **allure-results** as artifacts.
3. **Merge Reports** — `playwright merge-reports` stitches the blobs into one
   HTML + JUnit report; allure-results from all shards are merged and a
   single Allure report is generated. Runs on `!cancelled()` so you get
   reports for failed runs too — that's when you need them.

### Caching

- **npm**: `actions/setup-node` with `cache: npm` (keyed on the lockfile).
- **Browsers**: `~/.cache/ms-playwright` keyed on OS + exact Playwright
  version. On cache hit only the OS packages are (re)installed
  (`install-deps`); on miss, `install --with-deps`.

### Concurrency

`ci-${{ github.ref }}` with `cancel-in-progress` — a force-push cancels the
now-stale run instead of queueing behind it.

## `nightly.yml` — full regression

Matrix of the four Playwright projects. Chromium is installed for **every**
matrix leg because `global-setup.ts` pre-authenticates through chromium
regardless of the project under test.

The `publish-report` job merges all projects' allure-results and deploys the
report to **GitHub Pages** using only first-party actions
(`configure-pages` / `upload-pages-artifact` / `deploy-pages`).

One-time repo setup: **Settings → Pages → Source: GitHub Actions**.

## Branch protection (recommended settings)

Require these checks on `main`:

- `Code Quality`
- `E2E Tests (1)` and `E2E Tests (2)`

Plus: require branches up to date, require ≥1 review, no direct pushes.
`forbidOnly` in `playwright.config.ts` already rejects committed `.only` on
CI, and retried-but-passed tests surface as _flaky_ rather than silently
green.

## Secrets

None required for the demo targets. When real credentials arrive: store as
GitHub Actions secrets, expose in the workflow `env` block, and add matching
required fields to the zod schema (see
[EnvironmentGuide](EnvironmentGuide.md)) so a missing secret fails in
seconds with a named field instead of a timeout an hour in.

## Scaling the pipeline

- **More parallelism**: raise the shard matrix (`[1, 2]` → `[1..N]`) and the
  `/2` in the test command; report merging already handles N shards.
- **Preview environments**: pass the ephemeral URL as `UI_BASE_URL` — no
  workflow changes needed.
- **Other CI systems**: the container is the portable execution contract —
  `docker compose run --rm tests` reproduces the CI run on any runner that
  has Docker.
