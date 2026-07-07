/**
 * Canonical Gherkin tag taxonomy. Feature files are the source of truth for
 * which tags are applied where; this module documents the meaning of each so
 * new scenarios stay consistent and CI filters (npm run test:smoke, etc.) map
 * to something intentional rather than ad-hoc strings.
 */
export const TAGS = {
  SMOKE: '@smoke',
  REGRESSION: '@regression',
  API: '@api',
  UI: '@ui',
  LOGIN: '@login',
  CART: '@cart',
  CHECKOUT: '@checkout',
  NEGATIVE: '@negative',
} as const;
