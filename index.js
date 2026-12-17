/**
 * Sass asset function suite.
 * 
 * Copyright (c) 2023-2025 Alex Grant (@localnerve), LocalNerve LLC
 * Licensed under the MIT license.
 */
import * as defaultSass from 'sass';
import Processor from './lib/processor.js';
import modernSync from './lib/modernAPISync.js';
import modernAsync from './lib/modernAPIAsync.js'

export default function sassFunctions (options = {}) {
  const { sass = defaultSass, async = false } = options;

  if (options.legacyAPI !== undefined) {
    throw new Error(
      '@localnerve/sass-asset-functions@8 dropped the legacy Sass JS API support ' +
      '(sass.render was removed in sass@2). Remove the `legacyAPI` option and use the modern ' +
      '`compile()`/`compileAsync()` APIs. If you still need the legacy API, use ' +
      '@localnerve/sass-asset-functions@7, which is maintained against sass 1.x.'
    );
  }

  const processor = new Processor(options);
  const modern = async ? modernAsync : modernSync;

  return modern(sass, processor);
}
