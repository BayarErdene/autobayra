import { t, tList } from "../i18n/i18n.js";
import { renderHero } from "../layouts/heroLayout.js";
import { renderPageLayout, renderSectionTitle } from "../layouts/pageLayout.js";
import { renderInfoCard } from "../components/featureCard.js";
import { renderSteps } from "../components/stepList.js";
import { renderNote } from "../components/noteBox.js";

export function renderOrderPage() {
  const app = document.getElementById("app");

  const hero = renderHero({
    badge: t("order.eyebrow"),
    title: t("order.title"),
    subtitle: t("order.subtitle"),
  });

  const costCards = tList("order.costs")
    .map((item) => `<div class="column is-6">${renderInfoCard(item)}</div>`)
    .join("");

  const countries = tList("order.countries")
    .map((name) => `<span class="tag is-medium app-tag"><span class="icon"><i class="fas fa-location-dot"></i></span><span>${name}</span></span>`)
    .join("");

  const content = `
    ${renderSectionTitle(t("order.stepsTitle"))}
    ${renderSteps(tList("order.steps"))}

    <div class="app-block">
      ${renderSectionTitle(t("order.costTitle"))}
      <div class="columns is-multiline">${costCards}</div>
    </div>

    <div class="app-block">
      ${renderSectionTitle(t("order.countriesTitle"))}
      <div class="tags">${countries}</div>
    </div>

    ${renderNote(t("order.note"))}
  `;

  app.innerHTML = renderPageLayout({ id: "order", header: hero, content });
}
