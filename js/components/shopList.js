import { t } from "../i18n/i18n.js";
import { escapeHtml } from "../fn/format.js";

export const SERVICE_TYPES = ["diagnostics", "engine", "tires", "body", "electrical", "oil"];

// Засварын төрлөөр шүүх товчнууд (chip)
export function renderServiceChips(active = "all") {
  const chips = ["all", ...SERVICE_TYPES]
    .map(
      (key) => `<button type="button" class="app-chip ${key === active ? "is-active" : ""}" data-service="${key}">
        ${key === "all" ? t("repair.allServices") : t(`services.${key}`)}</button>`
    )
    .join("");
  return `<div class="app-chips">${chips}</div>`;
}

// Засварын газруудын жагсаалт. service — сонгосон төрөл ("all" бол бүгд)
export function renderShopCards(shops, service = "all") {
  const list = service === "all" ? shops : shops.filter((s) => s.services.includes(service));
  if (!list.length) {
    return `<div class="notification is-warning is-light">${t("repair.noShops")}</div>`;
  }

  return `<div class="columns is-multiline">${list
    .map(
      (shop) => `
    <div class="column is-4">
      <div class="app-card app-shop-card">
        <h3 class="title is-5">${escapeHtml(shop.name)}</h3>
        <p class="app-shop-meta"><i class="fas fa-location-dot"></i> ${t(`districts.${shop.district}`)}</p>
        <p class="app-shop-meta"><i class="fas fa-clock"></i> ${t("repair.hours")}: ${escapeHtml(shop.hours)}</p>
        <div class="tags app-shop-tags">
          ${shop.services.map((s) => `<span class="tag ${s === service ? "is-primary" : "is-light"}">${t(`services.${s}`)}</span>`).join("")}
        </div>
        <button class="button is-primary is-small" disabled title="${t("common.soon")}">${t("repair.book")}</button>
      </div>
    </div>`
    )
    .join("")}</div>`;
}

export function bindShopFilter(shops) {
  const chipsBox = document.getElementById("shopChips");
  const listBox = document.getElementById("shopList");
  if (!chipsBox || !listBox) return;

  chipsBox.addEventListener("click", (event) => {
    const chip = event.target.closest(".app-chip");
    if (!chip) return;
    const service = chip.dataset.service;
    chipsBox.innerHTML = renderServiceChips(service);
    listBox.innerHTML = renderShopCards(shops, service);
  });
}
