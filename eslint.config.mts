import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import { defineConfig } from 'eslint/config';
import eslintConfigPrettier from 'eslint-config-prettier';
import playwright from 'eslint-plugin-playwright';

export default defineConfig([
  {
    files: ['**/*.{js,mjs,cjs,ts,mts,cts}'],
    plugins: { js, playwright },
    extends: ['js/recommended', 'plugin:playwright/recommended'],
    languageOptions: {
      globals: globals.node,
      project: './tsconfig.json',
    },
    rules: {
      'no-console': 'off',
      'no-debugger': 'error',
      '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
      'playwright/no-wait-for-timeout': 'warn',
      'playwright/no-force-option': 'warn',
      'playwright/no-focused-test': 'error',
    },
  },
  tseslint.configs.recommended,
  eslintConfigPrettier,
]);
