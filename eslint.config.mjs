import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import { defineConfig } from 'eslint/config';
import eslintConfigPrettier from 'eslint-config-prettier/flat';

import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig([
  {
    files: ['src/**/*.{js,mjs,cjs,ts,mts,cts}', '*.{js,mjs,cjs,ts,mts,cts}'],
    ignores: [
      'node_modules/**',
      'dist/**',
      'build/**',
      'coverage/**',
      '.git/**',
      '*.min.js',
      'esbuild.mjs',
      'eslint.config.mjs',
    ],
    plugins: { js },
    extends: ['js/recommended'],
    languageOptions: {
      globals: globals.node,
      parserOptions: {
        project: './tsconfig.eslint.json',
        tsconfigRootDir: __dirname,
      },
    },
  },
  tseslint.configs.recommended.map((config) => ({
    ...config,
    files: ['src/**/*.{js,mjs,cjs,ts,mts,cts}', '*.{js,mjs,cjs,ts,mts,cts}'],
    ignores: [
      'node_modules/**',
      'dist/**',
      'cdktf.out/**',
      '.gen/**',
      'src/generatedProviders/**',
      '**/*.d.ts',
      'esbuild.mjs',
      'eslint.config.mjs',
    ],
  })),
  eslintConfigPrettier,
]);
