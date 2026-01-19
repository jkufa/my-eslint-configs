# @jkufa/eslint

A collection of ESLint configurations for TypeScript, Svelte, and various file formats with opinionated stylistic rules. Built for ESLint's modern flat config format.

## Installation

Install the package and its peer dependencies:

```bash
bun add -D @jkufa/eslint eslint typescript typescript-eslint @eslint/js
```

For specific presets, you'll also need:

**Stylistic:**

```bash
bun add -D @stylistic/eslint-plugin
```

**Svelte:**

```bash
bun add -D eslint-plugin-svelte globals
```

**Markdown:**

```bash
bun add -D @eslint/markdown
```

**CSS:**

```bash
bun add -D @eslint/css
```

**JSON:**

```bash
bun add -D @eslint/json
```

## Example Usage

```javascript
import { defineConfig } from 'eslint/config';
import base from '@jkufa/eslint/base';
import stylistic from '@jkufa/eslint/stylistic';

export default defineConfig([
  ...base,
  ...stylistic,
  // Add other presets as needed:
  // ...svelte,
  // ...md,
  // ...css,
  // ...json,
  {
    // Your custom rules here
    rules: {
      '@typescript-eslint/no-unused-vars': 'warn',
    },
  },
]);
```

## Versioning

This package follows [Epoch Semantic Versioning](https://antfu.me/posts/epoch-semver).
