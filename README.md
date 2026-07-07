# Web Automation Framework — Playwright · TypeScript · Cucumber BDD

Enterprise-grade end-to-end automation framework. Gherkin feature files drive
Playwright through [playwright-bdd](https://vitalets.github.io/playwright-bdd/),
so BDD scenarios get the full native Playwright runner: parallel workers,
sharding, traces, fixtures, and first-class reporting.

## Stack

| Concern        | Choice                                                  |
| -------------- | ------------------------------------------------------- |
| Browser driver | Playwright 1.61                                         |
| Language       | TypeScript (strict mode)                                |
| BDD            | Cucumber/Gherkin via playwright-bdd                     |
| Test data      | Builders + factories (`@faker-js/faker`)                |
| Config         | `.env` + zod-validated schema (fail fast)               |
| Logging        | winston, structured, correlation IDs                    |
| API validation | zod response schemas                                    |
| Reporting      | Allure (primary), Playwright HTML, JUnit, Cucumber HTML |
| CI/CD          | GitHub Actions (PR validation + nightly)                |
| Containers     | Docker multi-stage + docker-compose                     |

## Quick start

```bash
npm ci
npx playwright install --with-deps
cp .env.example .env
npm test
```

Run in Docker instead (no local browsers needed):

```bash
npm run docker:test
```

## Common commands

| Command                          | What it does                                 |
| -------------------------------- | -------------------------------------------- |
| `npm test`                       | Generate specs from features, run full suite |
| `npm run test:smoke`             | `@smoke`-tagged UI scenarios only            |
| `npm run test:regression`        | `@regression`-tagged scenarios               |
| `npm run test:api`               | API scenarios only                           |
| `npm run test:debug`             | Playwright inspector                         |
| `npm run report:allure:generate` | Build the Allure report from the last run    |
| `npm run report:allure:open`     | Serve the generated Allure report            |
| `npm run lint` / `typecheck`     | Static quality gates (same as CI)            |

## Documentation

| Doc                                          | Read it when…                              |
| -------------------------------------------- | ------------------------------------------ |
| [GettingStarted](docs/GettingStarted.md)     | you're new to the repo                     |
| [Architecture](docs/Architecture.md)         | you want to know _why_ it's built this way |
| [FolderStructure](docs/FolderStructure.md)   | you're looking for where something lives   |
| [CodingStandards](docs/CodingStandards.md)   | you're writing code                        |
| [ExecutionGuide](docs/ExecutionGuide.md)     | you need to run a specific slice           |
| [EnvironmentGuide](docs/EnvironmentGuide.md) | you're targeting another environment       |
| [DockerGuide](docs/DockerGuide.md)           | you're running in containers               |
| [DebuggingGuide](docs/DebuggingGuide.md)     | a test failed and you need to know why     |
| [CI-CD](docs/CI-CD.md)                       | you're touching the pipelines              |
| [BestPractices](docs/BestPractices.md)       | you're authoring scenarios                 |
| [Contributing](docs/Contributing.md)         | you're opening a PR                        |

## Demo targets

The framework itself is app-agnostic; the sample suites run against public
demo systems so the repo is executable out of the box:

- UI: [saucedemo.com](https://www.saucedemo.com) (login, inventory, cart, checkout)
- API: [jsonplaceholder.typicode.com](https://jsonplaceholder.typicode.com) (users endpoints, zod-validated)

Swap targets by editing `src/config/environments.ts` and the `.env` base URLs —
nothing in the framework layers is coupled to the demo apps.
