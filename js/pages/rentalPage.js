import { t, tList } from "../i18n/i18n.js";
import { renderHero } from "../layouts/heroLayout.js";
import { renderPageLayout, renderSectionTitle } from "../layouts/pageLayout.js";
import { renderNotification } from "../layouts/notificationLayout.js";
import { renderSteps } from "../components/stepList.js";
import { renderNote } from "../components/noteBox.js";
import { renderRentalFleet } from "../components/rentalFleet.js";
import { getRentals } from "../services/dataService.js";
import { renderRentalCalculator, bindRentalCalculator } from "../components/rentalCalculator.js";

export async function renderRentalPage() {
  const app = document.getElementById("app");

  const hero = renderHero({
    badge: t("rental.eyebrow"),
    title: t("rental.title"),
    subtitle: t("rental.subtitle"),
  });

  const content = `
    ${renderSectionTitle(t("rental.fleetTitle"), t("rental.fleetSubtitle"))}
    <div id="rentalFleet">${renderNotification(t("search.loading"), "info")}</div>

    <div class="app-block">
      ${renderSectionTitle(t("rental.calcTitle"), t("rental.formula"))}
      <div id="rentalCalc">${renderNotification(t("search.loading"), "info")}</div>
    </div>

    <div class="app-block">
      ${renderSectionTitle(t("rental.stepsTitle"))}
      ${renderSteps(tList("rental.steps"))}
    </div>

    ${renderNote(t("rental.note"))}
  `;

  app.innerHTML = renderPageLayout({ id: "rental", header: hero, content });

  try {
    const rentals = await getRentals();
    const fleetBox = document.getElementById("rentalFleet");
    if (!fleetBox) return;

    fleetBox.innerHTML = renderRentalFleet(rentals);
    document.getElementById("rentalCalc").innerHTML = renderRentalCalculator(rentals);
    bindRentalCalculator(rentals);
  } catch (error) {
    console.error(error);
    const fleetBox = document.getElementById("rentalFleet");
    if (fleetBox) fleetBox.innerHTML = renderNotification(t("search.loadError"), "danger");
  }
}
