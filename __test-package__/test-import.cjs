const {
  testLegacyOptionThrows,
  testInlineModernSync,
  testInlineModernAsync
} = require('./functions');

import('package').then(({ default: saf }) => {
  testLegacyOptionThrows(saf);
  testInlineModernSync(saf);
  testInlineModernAsync(saf);
});