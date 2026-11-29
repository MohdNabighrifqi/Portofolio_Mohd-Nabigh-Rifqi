// Bilingual copy. Every piece of UI text is stored in both languages and rendered side by side;
// CSS in Layout.astro hides whichever one doesn't match <html lang>, so switching needs no reload.
export type Lang = 'en' | 'id';
export type L = { en: string; id: string };

export const LANGS: Lang[] = ['en', 'id'];
export const DEFAULT_LANG: Lang = 'en';
export const LANG_STORAGE_KEY = 'lang';

/** Same text in both languages (names, numbers, technical terms). */
export const same = (text: string): L => ({ en: text, id: text });
