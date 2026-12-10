import { t } from "../i18n/i18n.js";
import { renderHero } from "../layouts/heroLayout.js";
import { renderPageLayout } from "../layouts/pageLayout.js";

export function renderNotFoundPage() {
  const app = document.getElementById("app");

  const hero = renderHero({
    badge: "404",
    title: t("notFound.title"),
    subtitle: t("notFound.text"),
    actions: `<a class="button is-primary" href="#/home"><span class="icon"><i class="fas fa-house"></i></span><span>${t("common.backHome")}</span></a>`,
  });

  app.innerHTML = renderPageLayout({ id: "notFound", header: hero, content: "" });
}
