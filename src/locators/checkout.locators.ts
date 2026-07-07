export const CHECKOUT_STEP_ONE_LOCATORS = {
  firstNameInput: '#first-name',
  lastNameInput: '#last-name',
  postalCodeInput: '#postal-code',
  continueButton: '[data-test="continue"]',
  cancelButton: '[data-test="cancel"]',
} as const;

export const CHECKOUT_STEP_TWO_LOCATORS = {
  summaryItem: '.cart_item',
  subtotalLabel: '.summary_subtotal_label',
  taxLabel: '.summary_tax_label',
  totalLabel: '.summary_total_label',
  finishButton: '[data-test="finish"]',
  cancelButton: '[data-test="cancel"]',
} as const;

export const CHECKOUT_COMPLETE_LOCATORS = {
  completeHeader: '.complete-header',
  completeText: '.complete-text',
  backHomeButton: '[data-test="back-to-products"]',
} as const;
