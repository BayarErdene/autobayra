import { t } from "../i18n/i18n.js";

// Зүүн талд sidebar (шүүлтүүр), баруун талд үр дүн.
// Mobile дээр sidebar нуугдаж "Шүүлтүүр" товчоор гулсаж гарна.
export function renderSidebarLayout({ sidebar = "", content = "" }) {
  return `
    <div class="app-shell">
      <div id="sidebarOverlay" class="app-sidebar-overlay"></div>
      <aside id="catalogSidebar" class="app-sidebar">
        <div class="app-sidebar-head">
          <strong>${t("search.filters")}</strong>
          <button id="closeSidebar" class="delete" aria-label="close"></button>
        </div>
        ${sidebar}
      </aside>
      <section class="app-results">
        <button id="openSidebar" class="button is-primary is-light app-open-sidebar">
          <span class="icon"><i class="fas fa-filter"></i></span><span>${t("search.filters")}</span>
        </button>
        <div id="resultTbl">${content}</div>
      </section>
    </div>
  `;
}
