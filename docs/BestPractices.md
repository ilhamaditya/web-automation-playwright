# Best Practices

The habits that keep a suite trustworthy at enterprise scale. The theme
throughout: **determinism is the product** — a suite nobody trusts is worse
than no suite.

## Writing scenarios

- **Declarative, not imperative.** Gherkin describes business behavior;
  implementation detail belongs in steps/pages.

  ```gherkin
  # Good
  When I add "Sauce Labs Backpack" to the cart
  Then the cart badge should show 1

  # Bad — UI mechanics leaked into the spec
  When I click the "#add-to-cart-sauce-labs-backpack" button
  ```

- **One behavior per scenario.** If the title needs "and", split it.
- **Scenario Outline for data variation**, not copy-pasted scenarios.
- **Tag intentionally** from `src/constants/tags.ts`: one suite tag
  (`@smoke`/`@regression`) + one domain tag minimum. `@smoke` is a curated,
  minutes-fast set — adding to it is a team decision, not a default.

## Determinism

- **No hard waits.** `waitForTimeout` is banned; use web-first assertions
  (`await expect(locator).toHaveText(…)`) which retry until timeout. Sleeps
  are how flaky suites are born.
- **No ordering dependencies.** `fullyParallel` means any scenario can run
  first. If a test needs state, it creates it (UI, API, or storageState) —
  it never assumes a previous test left it behind.
- **Fresh data per scenario.** Factories/builders generate what each scenario
  needs; the `randomCheckoutInfo` fixture is scenario-scoped by design.
  Never share mutable module-level state between tests.
- **Deterministic assertions.** Assert on stable identifiers (`data-test`
  attributes, exact names), not on positions, counts of unrelated elements,
  or anything time/locale-dependent.

## Test data

- **Factory** = named intent (`UserFactory.lockedOut()`); **builder** =
  realistic defaults with targeted overrides
  (`new CheckoutInfoBuilder().withPostalCode('').build()`). Choose by what
  the scenario is about; never hand-roll object literals in steps.
- Static reference data lives in `src/test-data/`; environment-specific
  values in `src/test-data/environments/<env>.json`. Secrets never appear in
  datasets.

## Setup economics

- **Login once, reuse everywhere**: `global-setup.ts` persists
  `storageState`; suites that merely _require_ an authenticated user opt in
  instead of re-driving the login form. Only login-behavior tests exercise
  the form.
- Prefer **API-based setup** for state creation (fast, reliable) and UI for
  the behavior actually under test.

## Selectors

- Prefer stable test hooks (`data-test`), then semantic locators
  (`getByRole`). Never XPath by layout, positional CSS (`div:nth-child(3)`),
  or text that changes with copywriting.
- All selectors live in `locators/` files — a DOM change is a one-file diff.

## Assertions & failures

- Assertions only in steps — a failure must point at the Gherkin claim that
  broke.
- Assert **user-visible outcomes** (URL, text, badge count), not internals.
- When a failure isn't obvious from the message, improve the message —
  attachments, logs, and zod error details are cheap; re-runs are not.

## API testing

- Validate response **contracts with zod schemas** — a drifting field fails
  with a named path instead of an `undefined` three steps later.
- Assert status codes explicitly before touching the body.
- Correlation IDs are attached to every request — include them when filing
  backend bugs.

## Flakiness

Zero-tolerance loop: quarantine fast, fix fast.

1. A flaky test gets a ticket and an owner the day it flakes.
2. Reproduce with `RETRIES=0 TRACE=on --repeat-each=20`.
3. Fix the root cause (usually a race the auto-waiting can't see, shared
   state, or a real app bug). Never widen a timeout as a "fix" without
   understanding what was slow.

## Suite hygiene

- Delete tests that no longer earn their runtime — coverage theater is a
  cost, not an asset.
- Keep `@smoke` under ~5 minutes; it's the PR heartbeat.
- Watch the nightly matrix for browser-specific drift; a webkit-only failure
  is a real bug until proven otherwise.
