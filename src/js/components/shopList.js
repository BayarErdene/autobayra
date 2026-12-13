import { t } from "../i18n/i18n.js";
import { escapeHtml } from "../fn/format.js";

export const SERVICE_TYPES = ["diagnostics", "engine", "tires", "body", "electrical", "oil"];

// Засварын газруудын жагсаалт. service — сонгосон төрөл ("all" бол бүгд)
export function renderShopCards(shops, service = "all") {
  const list = service === "all" ? shops : shops.filter((s) => s.services.includes(service));
  if (!list.length) {
    return `<div class="notification is-warning is-light">${t("repair.noShops")}</div>`;
  }

  return `<ul class="app-simple-list">${list
    .map((shop) => `<li><strong>${escapeHtml(shop.name)}</strong> — ${t(`districts.${shop.district}`)}, ${escapeHtml(shop.hours)}</li>`)
    .join("")}</ul>`;
}

