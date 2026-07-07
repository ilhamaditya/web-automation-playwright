# Debugging Guide

Failure triage, fastest first.

## 1. Read the failure where it happened

- **Locally**: the terminal + `npm run report:html`. The HTML report has the
  failing step, error, and (on retry/failure per config) the **trace**.
- **CI**: download the `html-report` artifact from the run (merged across
  shards), or the `allure-report` artifact for the suite-level view.
- Every failed UI scenario also attaches a **full-page screenshot**
  (`failure-screenshot`) via the After hook, visible in both reports.

## 2. Traces — the time machine

Config records traces `on-first-retry` (override with `TRACE=on`).

```bash
npx playwright show-trace path/to/trace.zip
```

You get DOM snapshots per action, console, network, and source — usually
enough to diagnose without re-running anything. This is the primary tool for
CI-only failures.

## 3. Re-run interactively

```bash
npx bddgen && npx playwright test --ui            # UI mode: watch, time-travel, rerun
npm run test:debug                                # Inspector: step through actions
HEADLESS=false npx bddgen && npx playwright test --grep "checkout"
```

Narrow to the failing scenario with `--grep "<scenario name>"` or a tag
expression at generation time (`npx bddgen --tags "@checkout"`).

## 4. Structured logs

`reports/logs/test-run.log` (and stdout; JSON format on CI) carries scoped,
leveled entries. Turn up verbosity with `LOG_LEVEL=debug`.

- Page objects log navigation/actions with their class name as scope
  (`[LoginPage]`).
- Every API request logs method, path, status, and a **correlation ID** that
  is also sent as an `x-correlation-id` header — grep the ID to join client
  logs with backend logs when chasing API failures.

## 5. API test failures

Schema-validation failures print the exact zod issues (field, expected,
received) — that's contract drift, not a flaky test. Reproduce a request
outside the suite with the logged method/path/body, or run
`npm run test:api` with `LOG_LEVEL=debug`.

## 6. Debugging in VS Code

With the Playwright extension: run `npx bddgen`, then set breakpoints in
**step definitions or page objects** (not in `.features-gen/` specs) and use
"Debug test" from the gutter of the generated spec. Breakpoints in your
TypeScript bind normally via source maps.

## Common failure patterns

| Pattern                                | Likely cause                                                                     |
| -------------------------------------- | -------------------------------------------------------------------------------- |
| Passes locally, fails on CI            | Timing under load — check the trace; never "fix" with sleeps.                    |
| Passes alone, fails in the full run    | Data/state leakage between scenarios — see [BestPractices](BestPractices.md).    |
| `Missing step definition`              | Feature text drifted from the step pattern; re-run `npx bddgen` and diff.        |
| Fails only in one browser              | Real browser incompatibility — check nightly matrix history for when it started. |
| Every scenario fails at startup        | `.env`/config problem — the zod fail-fast message names the field.               |
| Auth-dependent suites fail immediately | `global-setup.ts` login failed — its log lines are first in the run output.      |

## Flakiness policy

A pass-on-retry shows as **flaky** in reports — treat it as a defect with an
owner, not background noise. Diagnose with `RETRIES=0 TRACE=on` and stress it:

```bash
npx bddgen && npx playwright test --grep "<scenario>" --repeat-each=20 --workers=4
```
