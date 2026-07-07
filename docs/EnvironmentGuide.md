# Environment Guide

## Model

Configuration is a **validated contract**, not scattered `process.env` reads:

1. `.env` (git-ignored, copied from `.env.example`) is loaded by dotenv.
2. `src/config/env.ts` parses the whole environment through a zod schema —
   wrong types or values **fail the run immediately** with a field-by-field
   message, before any test starts.
3. `src/config/environments.ts` supplies per-`TEST_ENV` base-URL defaults;
   explicit `UI_BASE_URL`/`API_BASE_URL` env vars always win over defaults.

Nothing outside `src/config/` may read `process.env`.

## Selecting an environment

```bash
TEST_ENV=dev npm test        # local development profile (default)
TEST_ENV=staging npm test
TEST_ENV=prod npm run test:smoke
```

`dev` is the local profile; `staging`/`prod` map to the corresponding
deployed systems. The same feature files run unmodified against all three —
only the base URLs (and credentials, via env vars) change.

## Precedence (highest wins)

```
inline shell var  >  .env file  >  per-TEST_ENV default  >  schema default
```

Example: `UI_BASE_URL=https://pr-123.preview.example.com npm run test:smoke`
targets an ephemeral preview environment without touching any file.

## Adding a new environment

1. Extend the `TEST_ENV` enum in `src/config/env.ts`.
2. Add its entry to the `ENVIRONMENTS` map in `src/config/environments.ts`.
3. If it needs environment-specific datasets, add
   `src/test-data/environments/<name>.json`.
4. Document any new required variables in `.env.example`.

The compiler enforces step 2: the `ENVIRONMENTS` map is typed
`Record<TestEnvName, …>`, so a missing entry is a type error, not a runtime
surprise.

## Secrets policy

- **Never commit secrets.** `.env` is git-ignored; `.env.example` contains
  only documented placeholders and public demo-app fixtures.
- CI injects secrets as GitHub Actions secrets → env vars; Docker injects
  them at runtime via `env_file`/`environment` (the image never contains
  `.env` — it's in `.dockerignore`).
- Adding a secret = add the field to the zod schema (no default → required,
  fail-fast if missing), reference `env.MY_SECRET`, document it in
  `.env.example`, add it to the CI workflow's `env` from
  `${{ secrets.MY_SECRET }}`.

## Environment-specific test data

`src/test-data/environments/*.json` holds per-environment datasets (seeded
users, known inventory, etc.). Keep them small and reference them through
fixtures/factories rather than importing JSON deep inside steps.

## Adding a new config knob — checklist

1. Field in the zod schema (`env.ts`) with type, default, and constraint.
2. Entry in `.env.example` with a comment.
3. Consume via `env.MY_KNOB` — never `process.env.MY_KNOB`.
4. If CI needs a different value, set it in the workflow `env` block.
