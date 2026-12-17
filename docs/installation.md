# Installation

## Requirements

- Node.js >= 22
- sass@2+ — version 8 of this package targets the modern Sass JavaScript API only; dart-sass removed the legacy `render` API in 2.0.0 (see [api-modes.md](api-modes.md) for alternatives and migration guidance)

## Install

```sh
npm install @localnerve/sass-asset-functions
```

The package is ESM-first (`"type": "module"`) but ships a Babel-transpiled CJS build, so both `import` and `require` work:

| `exports` condition | Served file |
| --- | --- |
| `import` | `./index.js` (ESM source) |
| `require` | `./cjs/index.cjs` (transpiled CJS) |

## Wiring it in

The default export is a factory: `sassFunctions(options)` returns the `functions` object you pass to the Sass compiler. All options are optional — see [options.md](options.md).

### ESM

Note that sass@2 no longer provides a default export in ESM — use a namespace import:

```js
import * as sass from 'sass';
import assetFunctions from '@localnerve/sass-asset-functions';

const result = sass.compile(scssFilename, {
  functions: assetFunctions(/* options */)
});
```

### CommonJS

```js
const sass = require('sass');
const { default: assetFunctions } = require('@localnerve/sass-asset-functions');

const result = sass.compile(scssFilename, {
  functions: assetFunctions(/* options */)
});
```

## Minimal Sass usage

```scss
.hero {
  background-image: image-url('hero.webp');
}
```

With default options this compiles to `background-image: url('/images/hero.webp')`. The file does **not** need to exist for URL functions — only `image-width`, `image-height`, and `inline-image` read from disk.
