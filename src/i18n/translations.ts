import ch from './locales/ch.json';
import en from './locales/en.json';
import es from './locales/es.json';
import fr from './locales/fr.json';
import ge from './locales/ge.json';
import jp from './locales/jp.json';
import pt from './locales/pt.json';
import ru from './locales/ru.json';
import zhHK from './locales/zh-HK.json';
import zhTW from './locales/zh-TW.json';
import type { LanguageCode } from '../utils/i18n';
import type { SiteTranslations } from './types';

export const TRANSLATIONS: Record<LanguageCode, SiteTranslations> = {
  ch,
  en,
  es,
  fr,
  ge,
  jp,
  pt,
  ru,
  'zh-HK': zhHK,
  'zh-TW': zhTW,
};
