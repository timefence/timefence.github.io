import test from 'node:test';
import assert from 'node:assert/strict';
import {
  detectPreferredLanguage,
  isValidLanguageCode,
  LANGUAGES,
} from './i18n';
import { TRANSLATIONS } from '../i18n/translations';

function collectNonEmptyStrings(obj: unknown, path = ''): string[] {
  const issues: string[] = [];
  if (typeof obj === 'string') {
    if (obj.trim().length === 0) {
      issues.push(`Empty string at ${path}`);
    }
    return issues;
  }
  if (Array.isArray(obj)) {
    obj.forEach((item, idx) => {
      issues.push(...collectNonEmptyStrings(item, `${path}[${idx}]`));
    });
    return issues;
  }
  if (obj && typeof obj === 'object') {
    for (const [key, val] of Object.entries(obj)) {
      issues.push(...collectNonEmptyStrings(val, path ? `${path}.${key}` : key));
    }
  }
  return issues;
}

test('LANGUAGES lists all 10 required language codes', () => {
  const codes = LANGUAGES.map((l) => l.code).sort();
  assert.deepEqual(codes, [
    'ch',
    'en',
    'es',
    'fr',
    'ge',
    'jp',
    'pt',
    'ru',
    'zh-HK',
    'zh-TW',
  ]);
  assert.equal(isValidLanguageCode('ch'), true);
  assert.equal(isValidLanguageCode('zh-TW'), true);
  assert.equal(isValidLanguageCode('zh-HK'), true);
  assert.equal(isValidLanguageCode('ge'), true);
  assert.equal(isValidLanguageCode('jp'), true);
  assert.equal(isValidLanguageCode('xx'), false);
});

test('detectPreferredLanguage maps browser locales accurately', () => {
  assert.equal(detectPreferredLanguage(['zh-CN', 'en-US']), 'ch');
  assert.equal(detectPreferredLanguage(['zh-TW', 'en-US']), 'zh-TW');
  assert.equal(detectPreferredLanguage(['zh-Hant']), 'zh-TW');
  assert.equal(detectPreferredLanguage(['zh-HK', 'en-US']), 'zh-HK');
  assert.equal(detectPreferredLanguage(['zh-Hant-HK']), 'zh-HK');
  assert.equal(detectPreferredLanguage(['zh-MO']), 'zh-HK');
  assert.equal(detectPreferredLanguage(['de-DE']), 'ge');
  assert.equal(detectPreferredLanguage(['ja-JP']), 'jp');
  assert.equal(detectPreferredLanguage(['pt-BR']), 'pt');
  assert.equal(detectPreferredLanguage(['es-ES']), 'es');
  assert.equal(detectPreferredLanguage(['fr-FR']), 'fr');
  assert.equal(detectPreferredLanguage(['ru-RU']), 'ru');
  assert.equal(detectPreferredLanguage(['ko-KR']), 'en');
  assert.equal(detectPreferredLanguage([]), 'en');
});

test('every language dictionary is complete with non-empty translations', () => {
  for (const lang of LANGUAGES) {
    const dict = TRANSLATIONS[lang.code];
    assert.ok(dict, `Missing translations for ${lang.code}`);
    for (const targetLang of LANGUAGES) {
      assert.ok(
        dict.languageNames[targetLang.code]?.trim().length > 0,
        `Missing languageNames.${targetLang.code} in ${lang.code}`
      );
    }
    assert.equal(dict.features.pillars.length, 4);
    assert.equal(dict.features.statCategories.length, 5);
    assert.equal(dict.features.protectionItems.length, 4);
    assert.equal(dict.privacy.items.length, 5);
    const issues = collectNonEmptyStrings(dict, lang.code);
    assert.deepEqual(issues, []);
  }
});
