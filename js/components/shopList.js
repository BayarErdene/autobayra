import { t } from "../i18n/i18n.js";
import { escapeHtml } from "../fn/format.js";
import { openRepairBooking } from "./bookingModal.js";

export const SERVICE_TYPES = ["diagnostics", "engine", "tires", "body", "electrical", "oil"];

export function renderServiceChips(active = "all") {
  const chips = ["all", ...SERVICE_TYPES]
    .map(
      (key) => `<button type="button" class="app-chip ${key === active ? "is-active" : ""}" data-service="${key}">
        ${key === "all" ? t("repair.allServices") : t(`services.${key}`)}</button>`
    )
    .join("");
  return `<div class="app-chips">${chips}</div>`;
}

function mapEmbed(shop) {
  if (shop.lat == null || shop.lng == null) return "";
  const delta = 0.012;
  const bbox = `${shop.lng - delta}%2C${shop.lat - delta}%2C${shop.lng + delta}%2C${shop.lat + delta}`;
  const marker = `${shop.lat}%2C${shop.lng}`;
  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${marker}`;
  const link = `https://www.openstreetmap.org/?mlat=${shop.lat}&mlon=${shop.lng}#map=15/${shop.lat}/${shop.lng}`;
  return `
    <div class="app-shop-map">
      <iframe title="map-${escapeHtml(shop.shop_id)}" src="${src}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
      <a class="app-map-link" href="${link}" target="_blank" rel="noopener noreferrer">
        <i class="fas fa-map-location-dot"></i> ${t("repair.openMap")}
      </a>
    </div>`;
}

export function renderShopCards(shops, service = "all") {
  const list = service === "all" ? shops : shops.filter((s) => s.services.includes(service));
  if (!list.length) {
    return `<div class="notification is-warning is-light">${t("repair.noShops")}</div>`;
  }

  return `<div class="columns is-multiline">${list
    .map(
      (shop) => `
    <div class="column is-6-tablet is-4-desktop">
      <div class="app-card app-shop-card" data-shop-id="${escapeHtml(shop.shop_id)}">
        <h3 class="title is-5">${escapeHtml(shop.name)}</h3>
        <p class="app-shop-meta"><i class="fas fa-location-dot"></i> ${t(`districts.${shop.district}`)}</p>
        ${shop.address ? `<p class="app-shop-meta"><i class="fas fa-map"></i> ${escapeHtml(shop.address)}</p>` : ""}
        ${shop.phone ? `<p class="app-shop-meta"><i class="fas fa-phone"></i> <a href="tel:${escapeHtml(shop.phone)}">${escapeHtml(shop.phone)}</a></p>` : ""}
        <p class="app-shop-meta"><i class="fas fa-clock"></i> ${t("repair.hours")}: ${escapeHtml(shop.hours)}</p>
        <div class="tags app-shop-tags">
          ${shop.services.map((s) => `<span class="tag ${s === service ? "is-primary" : "is-light"}">${t(`services.${s}`)}</span>`).join("")}
        </div>
        ${mapEmbed(shop)}
        <button type="button" class="button is-primary is-small book-shop-btn" data-shop-id="${escapeHtml(shop.shop_id)}">
          <span class="icon"><i class="fas fa-calendar-check"></i></span>
          <span>${t("repair.book")}</span>
        </button>
      </div>
    </div>`
    )
    .join("")}</div>`;
}

export function bindShopFilter(shops) {
  const chipsBox = document.getElementById("shopChips");
  const listBox = document.getElementById("shopList");
  if (!chipsBox || !listBox) return;

  const wireBookButtons = () => {
    listBox.querySelectorAll(".book-shop-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const shop = shops.find((s) => s.shop_id === btn.dataset.shopId);
        if (shop) openRepairBooking(shop);
      });
    });
  };

  chipsBox.addEventListener("click", (event) => {
    const chip = event.target.closest(".app-chip");
    if (!chip) return;
    const service = chip.dataset.service;
    chipsBox.innerHTML = renderServiceChips(service);
    listBox.innerHTML = renderShopCards(shops, service);
    wireBookButtons();
  });

  wireBookButtons();
}
