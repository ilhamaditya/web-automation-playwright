/**
 * Route fragments relative to the environment's uiBaseUrl. Page objects
 * navigate through these instead of hardcoding paths so a base-URL change
 * (dev/staging/prod) never requires touching page classes.
 */
export const ROUTES = {
  LOGIN: '/',
  INVENTORY: '/inventory.html',
  CART: '/cart.html',
  CHECKOUT_STEP_ONE: '/checkout-step-one.html',
  CHECKOUT_STEP_TWO: '/checkout-step-two.html',
  CHECKOUT_COMPLETE: '/checkout-complete.html',
} as const;
