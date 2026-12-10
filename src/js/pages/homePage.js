import { t, tList } from "../i18n/i18n.js";
import { renderHero } from "../layouts/heroLayout.js";
import { renderPageLayout, renderSectionTitle } from "../layouts/pageLayout.js";
import { renderFeatureCard } from "../components/featureCard.js";
import { renderSteps } from "../components/stepList.js";

export function renderHomePage() {
  const app = document.getElementById("app");

  const hero = renderHero({
    size: "large",
    badge: t("home.badge"),
    title: t("home.heroTitle"),
    subtitle: t("home.heroSubtitle"),
    actions: `
      <a class="button is-primary is-medium" href="#/order">
        <span class="icon"><i class="fas fa-car-side"></i></span><span>${t("home.ctaOrder")}</span>
      </a>
      <a class="button is-light is-medium" href="#/rental">
        <span class="icon"><i class="fas fa-key"></i></span><span>${t("home.ctaRental")}</span>
      </a>`,
  });

  const content = `
    ${renderSectionTitle(t("home.servicesTitle"), t("home.servicesSubtitle"))}
    <div class="columns is-multiline app-cards">
      <div class="column is-4">${renderFeatureCard({ icon: "fa-car-side", title: t("home.orderTitle"), text: t("home.orderText"), href: "#/order", linkText: t("common.more") })}</div>
      <div class="column is-4">${renderFeatureCard({ icon: "fa-screwdriver-wrench", title: t("home.repairTitle"), text: t("home.repairText"), href: "#/repair", linkText: t("common.more") })}</div>
      <div class="column is-4">${renderFeatureCard({ icon: "fa-key", title: t("home.rentalTitle"), text: t("home.rentalText"), href: "#/rental", linkText: t("common.more") })}</div>
    </div>

    <div class="app-block">
      ${renderSectionTitle(t("home.howTitle"))}
      ${renderSteps(tList("home.how"))}
    </div>
  `;

  app.innerHTML = renderPageLayout({ id: "home", header: hero, content });
}
