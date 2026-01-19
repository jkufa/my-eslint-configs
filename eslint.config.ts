import { defineConfig } from 'eslint/config';
import base from './src/lib/base';
import stylistic from './src/lib/stylistic';
import svelte from './src/lib/svelte';
import md from './src/lib/md';
import css from './src/lib/css';
import json from './src/lib/json';

export default defineConfig([
  base,
  stylistic,
  svelte,
  md,
  css,
  json,
]);
