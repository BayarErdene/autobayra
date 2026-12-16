import { translations } from "./translations.js";

const DEFAULT_LANGUAGE = "mn";
const LANGUAGES = ["mn", "en", "ru"];

export function getCurrentLanguage() {
  const lang = localStorage.getItem("language") || DEFAULT_LANGUAGE;
  return LANGUAGES.includes(lang) ? lang : DEFAULT_LANGUAGE;
}

export function setLanguage(language) {
  localStorage.setItem("language", language);
}

// t("nav.order") -> translations[хэл].nav.order ; массив, объект ч буцаана
export function t(path) {
  const language = getCurrentLanguage();
  let value = translations[language];
  for (const key of path.split(".")) {
    value = value?.[key];
  }
  // fallback to English then Mongolian if missing in current language
  if (value === undefined || value === null) {
    let fb = translations.en;
    for (const key of path.split(".")) {
      fb = fb?.[key];
    }
    if (fb !== undefined && fb !== null) return fb;
    fb = translations.mn;
    for (const key of path.split(".")) {
      fb = fb?.[key];
    }
    return fb ?? path;
  }
  return value;
}

// tList("order.steps") -> заавал массив буцаана (олдохгүй бол хоосон массив)
export function tList(path) {
  const value = t(path);
  return Array.isArray(value) ? value : [];
}

// Cycle: mn → en → ru → mn
export function toggleLanguage() {
  const current = getCurrentLanguage();
  const idx = LANGUAGES.indexOf(current);
  const next = LANGUAGES[(idx + 1) % LANGUAGES.length];
  setLanguage(next);
  return next;
}

// { en, mn, ru } бүтэцтэй утгаас сонгосон хэлний утгыг авна.
export function getLocalizedValue(value, fallback = "") {
  if (value === null || value === undefined) return fallback;
  if (typeof value === "object" && !Array.isArray(value) && ("en" in value || "mn" in value || "ru" in value)) {
    const lang = getCurrentLanguage();
    return value[lang] || value.en || value.mn || value.ru || fallback;
  }
  return value;
}
