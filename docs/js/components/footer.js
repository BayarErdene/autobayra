import { t } from "../i18n/i18n.js";

export function mountFooter(root) {
  if (!root) return;
  root.innerHTML = `
    <footer class="app-footer">
      <div class="container">
        <div class="columns">
          <div class="column is-6">
            <p class="app-footer-brand">Auto<span>Bayra</span></p>
            <p class="app-footer-text">${t("footer.about")}</p>
          </div>
          <div class="column is-3">
            <p class="app-footer-title">${t("footer.menu")}</p>
            <ul class="app-footer-links">
              <li><a href="#/order">${t("nav.order")}</a></li>
              <li><a href="#/repair">${t("nav.repair")}</a></li>
              <li><a href="#/rental">${t("nav.rental")}</a></li>
            </ul>
          </div>
          <div class="column is-3">
            <p class="app-footer-title">${t("tagline")}</p>
            <p class="app-footer-text">${t("footer.project")}</p>
          </div>
        </div>
        <p class="app-footer-copy">${t("footer.rights")}</p>
      </div>
    </footer>
  `;
}
