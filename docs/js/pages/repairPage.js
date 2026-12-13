import { t, tList } from "../i18n/i18n.js";
import { renderHero } from "../layouts/heroLayout.js";
import { renderPageLayout, renderSectionTitle } from "../layouts/pageLayout.js";
import { renderNotification } from "../layouts/notificationLayout.js";
import { renderInfoCard } from "../components/featureCard.js";
import { renderSteps } from "../components/stepList.js";
import { renderNote } from "../components/noteBox.js";
import { getShops } from "../services/dataService.js";
import { renderServiceChips, renderShopCards, bindShopFilter } from "../components/shopList.js";

export async function renderRepairPage() {
  const app = document.getElementById("app");

  const hero = renderHero({
    badge: t("repair.eyebrow"),
    title: t("repair.title"),
    subtitle: t("repair.subtitle"),
  });

  const typeCards = tList("repair.types")
    .map((item) => `<div class="column is-4">${renderInfoCard(item)}</div>`)
    .join("");

  const content = `
    ${renderSectionTitle(t("repair.typesTitle"))}
    <div class="columns is-multiline">${typeCards}</div>

    <div class="app-block">
      ${renderSectionTitle(t("repair.shopsTitle"), t("repair.shopsSubtitle"))}
      <div id="shopChips">${renderServiceChips("all")}</div>
      <div id="shopList">${renderNotification(t("search.loading"), "info")}</div>
    </div>

    <div class="app-block">
      ${renderSectionTitle(t("repair.stepsTitle"))}
      ${renderSteps(tList("repair.steps"))}
    </div>

    ${renderNote(t("repair.note"))}
  `;

  app.innerHTML = renderPageLayout({ id: "repair", header: hero, content });

  try {
    const shops = await getShops();
    const listBox = document.getElementById("shopList");
    if (!listBox) return;

    listBox.innerHTML = renderShopCards(shops, "all");
    bindShopFilter(shops);
  } catch (error) {
    console.error(error);
    const listBox = document.getElementById("shopList");
    if (listBox) listBox.innerHTML = renderNotification(t("search.loadError"), "danger");
  }
}
