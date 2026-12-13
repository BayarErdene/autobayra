import { t } from "../i18n/i18n.js";

// Машины нэрээр хайх талбар
export function renderNameSidebar() {
  return `
    <div class="app-side-block">
      <p class="app-side-title"><i class="fas fa-magnifying-glass"></i> ${t("search.byName")}</p>
      <div class="control has-icons-left app-side-input">
        <input id="searchTxt" class="input" type="text" autocomplete="off" placeholder="${t("search.namePlaceholder")}" />
        <span class="icon is-left"><i class="fas fa-car-side"></i></span>
      </div>
      <button id="searchBtn" class="button is-primary is-fullwidth">${t("search.searchButton")}</button>
    </div>
  `;
}
