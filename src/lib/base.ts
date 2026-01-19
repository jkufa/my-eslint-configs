import { defineConfig } from 'eslint/config';
import js from '@eslint/js';
import ts from 'typescript-eslint';

const tsStrictConfig = defineConfig(
  {
    name: 'ts/strict',
    files: ['**/*.{ts,cts,mts}'],
    extends: [
      ts.configs.strictTypeChecked,
      ts.configs.stylisticTypeChecked,
    ],
  },
  {
    name: 'ts/strict/parser',
    languageOptions: { parserOptions: { projectService: true } },
  },
);

export default defineConfig(
  js.configs.recommended,
  ...tsStrictConfig,
);
