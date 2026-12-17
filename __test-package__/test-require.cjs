const { default: saf } = require('package');
const {
  testLegacyOptionThrows,
  testInlineModernSync,
  testInlineModernAsync
} = require('./functions');

testLegacyOptionThrows(saf);
testInlineModernSync(saf);
testInlineModernAsync(saf);