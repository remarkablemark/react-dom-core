import { defineConfig } from 'eslint/config';
import { includeIgnoreFile } from '@eslint/compat';
import tseslint from 'typescript-eslint';
import prettier from 'eslint-plugin-prettier';
import globals from 'globals';
import js from '@eslint/js';

const gitignorePath = new URL('.gitignore', import.meta.url).pathname;

export default defineConfig([
  includeIgnoreFile(gitignorePath),

  {
    files: ['**/*.{cjs,cts,js,jsx,mjs,mts,ts,tsx}'],

    plugins: {
      prettier
    },

    extends: [js.configs.recommended, tseslint.configs.recommended],

    languageOptions: {
      globals: {
        ...globals.jest,
        ...globals.node
      },
      parser: tseslint.parser
    },

    rules: {
      'no-console': 'error',
      'prettier/prettier': 'error',
      '@typescript-eslint/no-require-imports': 'off'
    }
  }
]);
