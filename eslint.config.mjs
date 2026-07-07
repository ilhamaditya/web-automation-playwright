// @ts-check
import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import playwright from 'eslint-plugin-playwright';
import prettier from 'eslint-config-prettier';

export default tseslint.config(
  {
    ignores: [
      'node_modules',
      'dist',
      '.features-gen',
      'reports',
      'test-results',
      'playwright-report',
      'allure-results',
      'allure-report',
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['**/*.ts'],
    languageOptions: {
      parserOptions: {
        project: './tsconfig.json',
      },
    },
    rules: {
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
      '@typescript-eslint/explicit-function-return-type': 'off',
      '@typescript-eslint/no-explicit-any': 'warn',
      'no-console': ['warn', { allow: ['warn', 'error'] }],
    },
  },
  {
    // eslint-plugin-playwright assumes plain Playwright test()/expect() blocks;
    // playwright-bdd step files call expect() inside Given/When/Then callbacks
    // instead, which the plugin's static analysis can't recognize.
    files: ['src/steps/**/*.ts', 'src/hooks/**/*.ts'],
    plugins: { playwright },
    rules: {
      ...playwright.configs['flat/recommended'].rules,
      'playwright/expect-expect': 'off',
      'playwright/no-standalone-expect': 'off',
    },
  },
  {
    // `async ({}, use) => {...}` is Playwright's own documented fixture
    // signature - the empty destructure means "depend on no other fixtures".
    files: ['src/fixtures/**/*.ts', 'src/hooks/**/*.ts'],
    rules: {
      'no-empty-pattern': 'off',
    },
  },
  prettier,
);
