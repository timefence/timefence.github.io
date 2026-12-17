export type LanguageCode =
  | 'en'
  | 'ch'
  | 'zh-TW'
  | 'zh-HK'
  | 'es'
  | 'fr'
  | 'ge'
  | 'jp'
  | 'pt'
  | 'ru';

export interface LanguageOption {
  code: LanguageCode;
  shortLabel: string;
  nativeName: string;
  bcp47: string;
}

export const LANGUAGES: readonly LanguageOption[] = [
  { code: 'en', shortLabel: 'EN', nativeName: 'English', bcp47: 'en' },
  { code: 'ch', shortLabel: '简中', nativeName: '简体中文', bcp47: 'zh-CN' },
  {
    code: 'zh-TW',
    shortLabel: '繁中 (台灣)',
    nativeName: '繁體中文（台灣）',
    bcp47: 'zh-TW',
  },
  {
    code: 'zh-HK',
    shortLabel: '繁中 (香港)',
    nativeName: '繁體中文（香港）',
    bcp47: 'zh-HK',
  },
  { code: 'es', shortLabel: 'ES', nativeName: 'Español', bcp47: 'es' },
  { code: 'fr', shortLabel: 'FR', nativeName: 'Français', bcp47: 'fr' },
  { code: 'ge', shortLabel: 'DE', nativeName: 'Deutsch', bcp47: 'de' },
  { code: 'jp', shortLabel: '日本語', nativeName: '日本語', bcp47: 'ja' },
  { code: 'pt', shortLabel: 'PT', nativeName: 'Português', bcp47: 'pt' },
  { code: 'ru', shortLabel: 'RU', nativeName: 'Русский', bcp47: 'ru' },
] as const;

export function isValidLanguageCode(value: string): value is LanguageCode {
  return LANGUAGES.some((lang) => lang.code === value);
}

export function getLanguageOption(code: LanguageCode): LanguageOption {
  return LANGUAGES.find((lang) => lang.code === code) ?? LANGUAGES[0];
}

export function detectPreferredLanguage(
  navigatorLanguages?: readonly string[]
): LanguageCode {
  if (!navigatorLanguages || navigatorLanguages.length === 0) {
    return 'en';
  }

  for (const raw of navigatorLanguages) {
    const lower = raw.toLowerCase();
    if (
      lower === 'zh-hk' ||
      lower.startsWith('zh-hk-') ||
      lower.startsWith('zh-hant-hk') ||
      lower === 'zh-mo' ||
      lower.startsWith('zh-mo-') ||
      lower.startsWith('zh-hant-mo') ||
      lower === 'yue' ||
      lower.startsWith('yue-')
    ) {
      return 'zh-HK';
    }
    if (
      lower === 'zh-tw' ||
      lower.startsWith('zh-tw-') ||
      lower.startsWith('zh-hant')
    ) {
      return 'zh-TW';
    }
    if (lower.startsWith('zh')) return 'ch';
    if (lower.startsWith('de')) return 'ge';
    if (lower.startsWith('ja')) return 'jp';
    if (lower.startsWith('es')) return 'es';
    if (lower.startsWith('fr')) return 'fr';
    if (lower.startsWith('pt')) return 'pt';
    if (lower.startsWith('ru')) return 'ru';
    if (lower.startsWith('en')) return 'en';
  }

  return 'en';
}
