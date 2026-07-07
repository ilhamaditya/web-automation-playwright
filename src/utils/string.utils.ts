/**
 * Parses a Playwright/SauceDemo-style price string ("$29.99") into a number.
 * Centralized here so every page/step that reads a price parses it identically.
 */
export function parsePrice(rawPrice: string): number {
  const numeric = rawPrice.replace(/[^0-9.]/g, '');
  const value = Number.parseFloat(numeric);
  if (Number.isNaN(value)) {
    throw new Error(`Unable to parse price from "${rawPrice}"`);
  }
  return value;
}

export function slugify(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}
