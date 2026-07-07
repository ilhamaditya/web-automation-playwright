# Docker Guide

## Why Docker-first

The container is the **execution contract**: the same image runs on a laptop,
in CI, and in any orchestrator, eliminating "works on my machine" for an
entire test org. Browsers, OS deps, and Node version are pinned by the image.

## Quick reference

```bash
npm run docker:build                      # build the image
npm run docker:test                       # full suite in a container
docker compose run --rm tests test:smoke  # any npm script by name
npm run docker:report                     # Allure server on :5050 (opt-in)
```

Reports land in `./reports` on the host (volume mount), so
`npm run report:html` works after a containerized run exactly like a local
one.

## Image design (`Dockerfile`)

- **Base pinned to the library version**:
  `mcr.microsoft.com/playwright:v1.61.1-noble`. The tag **must** equal the
  `@playwright/test` version in `package.json` — the image ships the browser
  builds that library version expects. Upgrading Playwright = bump both
  (single `ARG PLAYWRIGHT_VERSION` at the top).
- **Multi-stage**: a `deps` stage runs `npm ci` in isolation, so editing
  source never invalidates the dependency layer; a BuildKit cache mount
  (`/root/.npm`) makes dependency rebuilds near-instant.
- **No duplicate browser download**: `PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1`
  during install — browsers are already in the base image; downloading them
  again would add hundreds of MB.
- **Non-root**: runs as the image's `pwuser`.
- **No secrets in the image**: `.env` is dockerignored; configuration enters
  at runtime only.

## Compose services

| Service  | Purpose                              | Notes                                                                                                                                                   |
| -------- | ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `tests`  | test runner, CI parity (`CI=true`)   | `ipc: host` — Chromium crashes with the default 64 MB `/dev/shm`; host IPC is Playwright's documented fix. `init: true` reaps zombie browser processes. |
| `allure` | live Allure report server on `:5050` | opt-in via `--profile report`; watches `reports/allure-results` and regenerates automatically. No local Java needed.                                    |

## Volume strategy

- **Out**: `./reports:/app/reports` — the only host mount in the default
  service. Test artifacts must survive the container; source must not leak in
  (the image is the immutable system under test-execution).
- **Not mounted**: source code. If you want live-edit iteration in a
  container, add a local `docker-compose.override.yml` (git-ignored) mounting
  `./src` and `./features` — but prefer running natively for development;
  the container is for reproducibility, not DX.

## Passing configuration

```bash
# .env is picked up automatically if present (env_file, optional)
TEST_ENV=staging docker compose run --rm -e TEST_ENV tests test:regression
docker compose run --rm -e UI_BASE_URL=https://pr-123.preview.example.com tests test:smoke
```

## Troubleshooting

| Symptom                                        | Cause / fix                                                                                         |
| ---------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| Chromium crashes / `SIGBUS`                    | Missing `ipc: host` (plain `docker run`): add `--ipc=host`.                                         |
| Browser/library version mismatch               | `ARG PLAYWRIGHT_VERSION` ≠ `@playwright/test` version — keep them locked together.                  |
| Permission errors writing `reports/`           | Host dir owned by another uid (Linux). `chmod -R a+rwX reports` or pre-create it owned by uid 1001. |
| Stale dependencies after `package.json` change | Rebuild: `npm run docker:build` (the lockfile layer invalidates automatically).                     |
| `.env` values ignored                          | `.env` must sit next to `docker-compose.yml`; inline `-e VAR` overrides it.                         |
