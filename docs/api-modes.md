# API modes

`sassFunctions(options)` selects one of two adapters based on the `async` option:

| `async` | Adapter | Sass entry point | Callback behavior |
| --- | --- | --- | --- |
| falsy | modern sync | `sass.compile()` | synchronous, return value |
| truthy | modern async | `sass.compileAsync()` | callbacks may be asynchronous |

Both adapters register the **same seven Sass signatures** — you can write stylesheets identically regardless of mode:

```
image-url($filename, $only_path: false)
image-width($filename)
image-height($filename)
font-url($filename, $only-path: false)
font-files($filenames...)
inline-image($filename, $mime_type: null)
lookup($keys...)
```

## Choosing a mode

### Modern sync (default) — recommended

```js
const result = sass.compile(scssFilename, {
  functions: assetFunctions({
    images_path: 'public/images',
    http_images_path: '/images'
  })
});
```

Use this whenever your `asset_cache_buster` and `asset_host` callbacks are **synchronous**. It is the fastest path and works with any modern Sass compiler.

### Modern async — required for asynchronous callbacks

If your `asset_cache_buster` or `asset_host` performs I/O (reading files, hashing, network), set `async: true` and compile with `sass.compileAsync`:

```js
const result = await sass.compileAsync(scssFilename, {
  functions: assetFunctions({
    async: true,
    asset_cache_buster: (http_path, real_path, done) => {
      fs.readFile(real_path, (err, buf) => {
        if (err) return done(); // leave URL unmodified
        done('v=' + crypto.createHash('sha1').update(buf).digest('hex').slice(0, 8));
      });
    }
  })
});
```

**Warning:** forgetting `async: true` with an asynchronous callback does not throw — it produces broken output silently (the sync adapter returns before the callback has completed). Always pair async callbacks with `async: true`.

### Legacy API — removed in 8.0.0

Version 8 drops support for the legacy Sass JS API (`sass.render`), which sass@2 itself no longer provides. Supplying the old option is now an explicit error:

```js
assetFunctions({ legacyAPI: true }) // throws
// Error: @localnerve/sass-asset-functions@8 dropped the legacy Sass JS API support (sass.render was removed in sass@2).
// Remove the `legacyAPI` option and use the modern `compile()`/`compileAsync()` APIs. If you still need the legacy API,
// use @localnerve/sass-asset-functions@7, which is maintained against sass 1.x.
```

If your build tooling still requires `sass.render`, stay on (or pin) **sass-asset-functions@7**, which will be maintained for a period against sass 1.x. See the [2.0.0 release notes](https://github.com/sass/dart-sass/releases/tag/2.0.0) and the legacy-js-api migration guide at <https://sass-lang.com/d/legacy-js-api>.

## Using a non-dart-sass compiler

Pass the compiler module via the `sass` option — it is used for constructing return values (it must expose the modern type constructors, e.g. `SassString`, `SassNumber`, `SassList`, `SassMap`):

```js
const mySass = require('some-sass-compiler');

const result = sass.compile(scssFilename, {
  functions: assetFunctions({ sass: mySass })
});
```

Node-Sass integration is **no longer supported**: node-sass used the legacy `render` API, which was dropped in this release (and in sass@2). See the note above about staying on version 7 if you still need it.
