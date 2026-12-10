import { translations } from "./translations.js";

const DEFAULT_LANGUAGE = "mn";

export function getCurrentLanguage() {
  return localStorage.getItem("language") || DEFAULT_LANGUAGE;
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
  return value ?? path;
}

// tList("order.steps") -> заавал массив буцаана (олдохгүй бол хоосон массив)
export function tList(path) {
  const value = t(path);
  return Array.isArray(value) ? value : [];
}

export function toggleLanguage() {
  const next = getCurrentLanguage() === "mn" ? "en" : "mn";
  setLanguage(next);
  return next;
}
