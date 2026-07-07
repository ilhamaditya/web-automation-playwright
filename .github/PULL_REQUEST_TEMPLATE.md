# Summary

<!-- What does this PR change, and why? Link the ticket. -->

## Type of change

- [ ] New test coverage
- [ ] Framework / infrastructure
- [ ] Fix (test or framework defect)
- [ ] Docs / chore

## Checklist

- [ ] `npm run lint && npm run typecheck && npm run format:check` pass locally
- [ ] Full affected suite passes: `npm test` (or the relevant `test:*` slice)
- [ ] New/changed scenarios pass repeated runs: `--repeat-each=5`
- [ ] No selectors outside `locators/`, no assertions outside `steps/`
- [ ] New config knobs added to zod schema **and** `.env.example`
- [ ] Docs updated where behavior/conventions changed
