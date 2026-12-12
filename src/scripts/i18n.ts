import { STORAGE_KEY, HTML_LANG, type Lang } from "../i18n/config";

function currentLang(): Lang {
  return document.documentElement.dataset.lang === "zh" ? "zh" : "en";
}

function readLang(): Lang {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "zh" || stored === "en") return stored;
  } catch {}
  // Fallback to whatever the no-FOUC head script already set on <html>, so the
  // toggle still flips correctly even when localStorage is unavailable.
  return currentLang();
}

// Localized attributes: an element with data-i18n-<key>-en / -zh gets <attribute>.
const I18N_ATTRS = [
  ["aria", "aria-label"],
  ["ph", "placeholder"],
  ["title", "title"],
  ["alt", "alt"],
  ["href", "href"],
] as const;

// After a switch, blocks below the screen skip layout (data-cv) until the Chinese
// font is in, then come back one per idle moment (or frame), or all for a click,
// key or Back. A page left still may get no idle moment: a 0.5 s timeout.
const ric = window.requestIdleCallback;
const idle = (fn: () => void) => (ric ? ric(fn, { timeout: 500 }) : requestAnimationFrame(() => setTimeout(fn)));

function restore(all?: boolean): void {
  for (const el of document.querySelectorAll("[data-cv]")) {
    el.removeAttribute("data-cv");
    if (!all) return void idle(() => restore());
  }
}

// Apply a language across the document: data-lang (drives CSS), html lang,
// data-driven aria-labels/placeholders/titles/alts/hrefs, and notify the
// scripts that re-render their JS-generated text ("langchange", onLangChange).
function applyLanguage(lang: Lang): void {
  // The Chinese font's file asked for before the page needs it: Firefox would
  // otherwise fetch Google's files for the text meanwhile (README)
  const back = () => idle(() => restore());
  if (lang === "zh") document.fonts.load('1em "Noto Serif TC Site"').then(back, back);
  else back();
  const html = document.documentElement;
  html.dataset.lang = lang;
  html.lang = HTML_LANG[lang];

  for (const [key, attr] of I18N_ATTRS) {
    document.querySelectorAll(`[data-i18n-${key}-en]`).forEach((el) => {
      const val = el.getAttribute(`data-i18n-${key}-${lang}`);
      if (val != null) el.setAttribute(attr, val);
    });
  }

  document.dispatchEvent(new Event("langchange"));
}

function toggleLanguage(): void {
  const next: Lang = currentLang() === "zh" ? "en" : "zh";
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {}
  // read all, then write: one layout
  const els = document.querySelectorAll("main section:not(.filter-bar, [data-carousel-id]), .year-group, .carousel-page");
  const below = [...els].map((el) => el.getBoundingClientRect().top >= innerHeight);
  els.forEach((el, i) => el.toggleAttribute("data-cv", below[i]));
  applyLanguage(next);
}

let initialized = false;

export function initLanguage(): void {
  if (initialized) return;
  initialized = true;
  // The head is:inline script already set html[data-lang] before paint (no
  // FOUC). Here we sync the rest (aria, listeners, islands) on load.
  document.addEventListener("click", (e) => {
    if (e.target instanceof Element && e.target.closest("[data-lang-toggle]")) {
      e.preventDefault();
      toggleLanguage();
    }
  });
  window.addEventListener("storage", (e) => {
    const lang = e.newValue;
    if (
      e.key === STORAGE_KEY &&
      (lang === "zh" || lang === "en") &&
      lang !== currentLang()
    ) {
      applyLanguage(lang);
    }
  });
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) applyLanguage(readLang());
  });
  // not on the toggle: what is still skipped stays so
  for (const type of ["click", "keydown", "input", "popstate", "hashchange"])
    addEventListener(type, (e) => (e.target as Element).closest?.("[data-lang-toggle]") || restore(true), true);
  applyLanguage(readLang());
}

// Run fn now and on every language switch. For islands whose text is generated
// by JS (counts, search results, filter labels) where CSS node-swapping alone
// can't localize.
export function onLangChange(fn: (lang: Lang) => void): void {
  fn(currentLang());
  document.addEventListener("langchange", () => fn(currentLang()));
}

// Count + noun, handling English plural and Chinese measure words.
// countUnit(3, "publication", "publications", "項") -> "3 publications" / "3 項"
export function countUnit(
  n: number,
  enOne: string,
  enMany: string,
  zhUnit: string,
): string {
  return currentLang() === "zh"
    ? `${n} ${zhUnit}`
    : `${n} ${n === 1 ? enOne : enMany}`;
}
