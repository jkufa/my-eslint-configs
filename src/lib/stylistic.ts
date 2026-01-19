import { defineConfig } from 'eslint/config';
import stylistic from '@stylistic/eslint-plugin';

const stylisticConfig = defineConfig(
  {
    name: 'stylistic',
    plugins: { '@stylistic': stylistic },
    extends: [
      stylistic.configs.customize({
        semi: true,
        jsx: false,
      }),
    ],
    rules: {
      '@stylistic/array-bracket-newline': ['error', { multiline: true }],
      '@stylistic/array-element-newline': ['error', { consistent: true, multiline: true }],
      '@stylistic/object-curly-newline': ['error', { multiline: true }],
      '@stylistic/function-paren-newline': ['error', 'multiline-arguments'],
    },
  },
);

export default stylisticConfig;
