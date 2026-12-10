import { t, tList } from "../i18n/i18n.js";
import { renderHero } from "../layouts/heroLayout.js";
import { renderPageLayout, renderSectionTitle } from "../layouts/pageLayout.js";
import { renderSteps } from "../components/stepList.js";
import { renderNote } from "../components/noteBox.js";

export function renderRentalPage() {
  const app = document.getElementById("app");

  const hero = renderHero({
    badge: t("rental.eyebrow"),
    title: t("rental.title"),
    subtitle: t("rental.subtitle"),
  });

  const planCards = tList("rental.plans")
    .map(
      (plan) => `
      <div class="column is-6">
        <div class="app-card">
          <span class="app-card-icon"><i class="fas ${plan.icon}"></i></span>
          <h3 class="title is-5">${plan.title}</h3>
          <p class="app-card-text">${plan.text}</p>
          <ul class="app-check-list">
            ${plan.points.map((p) => `<li><i class="fas fa-check"></i> ${p}</li>`).join("")}
          </ul>
        </div>
      </div>`
    )
    .join("");

  const content = `
    ${renderSectionTitle(t("rental.plansTitle"))}
    <div class="columns app-cards">${planCards}</div>

    <div class="app-block">
      ${renderSectionTitle(t("rental.formulaTitle"))}
      <div class="app-formula">
        <p class="app-formula-main">${t("rental.formula")}</p>
        <p class="app-formula-text">${t("rental.formulaText")}</p>
      </div>
    </div>

    <div class="app-block">
      ${renderSectionTitle(t("rental.stepsTitle"))}
      ${renderSteps(tList("rental.steps"))}
    </div>

    ${renderNote(t("rental.note"))}
  `;

  app.innerHTML = renderPageLayout({ id: "rental", header: hero, content });
}
