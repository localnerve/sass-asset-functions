import saf from 'package';
import {
  testLegacyOptionThrows,
  testInlineModernSync,
  testInlineModernAsync
} from './functions.js';

testLegacyOptionThrows(saf);
testInlineModernSync(saf);
testInlineModernAsync(saf);