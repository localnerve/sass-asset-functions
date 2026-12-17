/**
 * Package test functions
 * 
 * Copyright (c) 2023-2025 Alex Grant (@localnerve), LocalNerve LLC
 * Licensed under the MIT license.
 */
const assert = require('node:assert');
const fs = require('node:fs');
const util = require('node:util');
const sass = require('sass');
const constants = require('./constants');

function testLegacyOptionThrows (saf) {
  try {
    assert.throws(() => saf({ legacyAPI: true }), /sass-asset-functions@7/);
    assert.throws(() => saf({ legacyAPI: false }), /sass-asset-functions@7/);
    console.log('OK');
  }
  catch(e) {
    console.error(e);
    throw e;
  }
}

function testInlineModernSync (saf) {
  try {
    const res = saf();
    const vals = Object.values(res);
    const inlineImage = vals[1];
  
    const fixture = fs.readFileSync(`./${constants.fixtureModernInlineBasename}`);

    const data = inlineImage([
      new sass.SassString(`./${constants.fixturePngBasename}`),
      sass.sassNull
    ]);

    const result = util.inspect(data);
    assert.equal(result, fixture,
      `Expected ${
        constants.fixturePngBasename
      } to equal ${
        constants.fixtureModernInlineBasename
      }`
    );
    console.log('OK');
  }
  catch(e) {
    console.error(e);
    throw e;
  }
}

function testInlineModernAsync (saf) {
  try {
    const res = saf({ async: true });
    const vals = Object.values(res);
    const inlineImage = vals[1];
  
    const fixture = fs.readFileSync(`./${constants.fixtureModernInlineBasename}`);

    inlineImage([
      new sass.SassString(`./${constants.fixturePngBasename}`),
      sass.sassNull
    ]).then(data => {
      const result = util.inspect(data);
      assert.equal(result, fixture,
        `Expected ${
          constants.fixturePngBasename
        } to equal ${
          constants.fixtureModernInlineBasename
        }`
      );
      console.log('OK');
    }).catch(err => {
      throw err;
    });
  }
  catch(e) {
    console.error(e);
    throw e;
  }
}

module.exports = {
  testLegacyOptionThrows,
  testInlineModernSync,
  testInlineModernAsync
};
