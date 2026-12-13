import { t, tList } from "../i18n/i18n.js";
import { renderHero } from "../layouts/heroLayout.js";
import { renderPageLayout, renderSectionTitle } from "../layouts/pageLayout.js";
import { renderNotification } from "../layouts/notificationLayout.js";
import { renderSteps } from "../components/stepList.js";
import { renderNote } from "../components/noteBox.js";
import { getCars } from "../services/dataService.js";
import { renderSidebarLayout } from "../layouts/sidebarLayout.js";
import { renderNameSidebar } from "../components/searchNameSidebar.js";
import { renderSettingsSidebar } from "../components/searchSettingsSidebar.js";
import { renderOriginListSidebar } from "../components/searchOriginListSidebar.js";
import { bindSidebar, bindListToggle } from "../fn/sidebarEvents.js";
import { buildOriginGroups, bindSearchEvents, renderDefaultResults } from "../fn/carSearchEvents.js";
import { loadImages } from "../services/imageService.js";
import { renderImageModal, bindImageModalEvents } from "../components/imageModal.js";

export async function renderOrderPage() {
  const app = document.getElementById("app");

  const hero = renderHero({
    badge: t("order.eyebrow"),
    title: t("order.title"),
    subtitle: t("order.subtitle"),
  });

  const stepsBlock = `
    <div class="app-block">
      ${renderSectionTitle(t("order.stepsTitle"))}
      ${renderSteps(tList("order.steps"))}
    </div>
    ${renderNote(t("order.note"))}
  `;

  // Эхлээд "ачаалж байна" харуулж, өгөгдөл ирсний дараа каталогийг зурна.
  app.innerHTML = renderPageLayout({
    id: "order",
    header: hero,
    content: `
      ${renderSectionTitle(t("search.catalogTitle"), t("search.catalogSubtitle"))}
      <div id="catalogRoot">${renderNotification(t("search.loading"), "info")}</div>
      ${stepsBlock}
    `,
  });

  try {
    const cars = await getCars();
    await loadImages();
    const root = document.getElementById("catalogRoot");
    if (!root) return; // өгөгдөл ирэхэд хэрэглэгч өөр хуудас руу шилжсэн байж болно

    root.innerHTML =
      renderSidebarLayout({
        sidebar: renderNameSidebar() + renderSettingsSidebar() + renderOriginListSidebar(buildOriginGroups(cars)),
        content: "",
      })
      + renderImageModal()
      ;
    document.getElementById("resultTbl").innerHTML = renderDefaultResults(cars);

    bindSidebar();
    bindListToggle();
    bindSearchEvents(cars);
    bindImageModalEvents();
  } catch (error) {
    console.error(error);
    const root = document.getElementById("catalogRoot");
    if (root) root.innerHTML = renderNotification(t("search.loadError"), "danger");
  }
}
