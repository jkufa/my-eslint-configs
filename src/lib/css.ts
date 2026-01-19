import css from '@eslint/css';
import { defineConfig } from 'eslint/config';

export default defineConfig([
  {
    name: 'css',
    files: ['**/*.css'],
    plugins: { css },
    language: 'css/css',
    extends: ['css/recommended'],
  },
]);
