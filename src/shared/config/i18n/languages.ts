/**
 * Поддерживаемые языки
 */
export type Language = 'en' | 'ru';

/**
 * Информация о языке
 */
export interface LanguageInfo {
  code: Language;
  name: string;
  nativeName: string;
  flag: string;
}

/**
 * Список доступных языков
 */
export const LANGUAGES: LanguageInfo[] = [
  {
    code: 'en',
    name: 'English',
    nativeName: 'English',
    flag: '🇬🇧',
  },
  {
    code: 'ru',
    name: 'Russian',
    nativeName: 'Русский',
    flag: '🇷🇺',
  },
];

/**
 * Получить информацию о языке по коду
 */
export function getLanguageInfo(code: Language): LanguageInfo | undefined {
  return LANGUAGES.find(lang => lang.code === code);
}
