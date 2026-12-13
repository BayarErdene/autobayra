import { getCurrentLanguage } from "../i18n/i18n.js";

// HTML-д аюултай тэмдэгтүүдийг энгийн текст болгож XSS халдлагаас хамгаална.
export function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

// Хоосон утгыг "-" болгоно
export function safeValue(value) {
  return value === null || value === undefined || value === "" ? "-" : escapeHtml(value);
}

// Тоог мянгатын таслалтай болгоно: 62000 -> 62,000
export function formatNumber(value) {
  if (value === null || value === undefined || value === "") return "-";
  const locale = getCurrentLanguage() === "mn" ? "mn-MN" : "en-US"; // хэлээр форматлана
  return Number(value).toLocaleString(locale);
}

// Мөнгөн дүн: USD -> $9,800 ; MNT -> 110,000 ₮
export function formatMoney(amount, currency = "USD") {
  const number = formatNumber(Math.round(amount));
  return currency === "MNT" ? `${number} ₮` : `$${number}`;
}
