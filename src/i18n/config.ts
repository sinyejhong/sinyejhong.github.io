// i18n configuration — single source of truth for languages.
// Strategy: same-URL client-side toggle (no /zh routes). English is the
// server-rendered default to protect existing SEO; Chinese is shown by
// flipping html[data-lang] via CSS + a small client script.

export type Lang = "en" | "zh";

// NOTE: STORAGE_KEY and HTML_LANG are duplicated as literals in the is:inline
// FOUC script in BaseLayout.astro (inline scripts cannot import). If you change
// either value here, update that script too.

// localStorage key holding the user's language preference.
export const STORAGE_KEY = "site-lang";

// Value written to <html lang>. Chinese uses Traditional (Taiwan).
export const HTML_LANG: Record<Lang, string> = {
  en: "en",
  zh: "zh-Hant-TW",
};

// The three attributes of a bilingual aria-label, to spread on an element:
// <nav {...aria("Main navigation", "主要導覽")}> (i18n.ts swaps the label).
export const aria = (en: string, zh: string) => ({ "aria-label": en, "data-i18n-aria-en": en, "data-i18n-aria-zh": zh });
