import { t } from "./i18n/i18n.js";

// Hash дээр суурилсан router.
// routes[hash] = { render: функц, title: "nav.xxx" (хуудасны гарчгийн орчуулгын түлхүүр) }
export function initRouter(routes) {
  function renderRoute() {
    const hash = window.location.hash || "#/home";
    const route = routes[hash] || routes["#/404"];

    route.render();
    document.title = `${t(route.title)} | AutoBayra`;
    highlightActiveLink(routes[hash] ? hash : "");
    window.scrollTo({ top: 0, behavior: "instant" }); // шинэ хуудас дээд талаасаа эхэлнэ
  }

  // Идэвхтэй цэсийг тодруулах
  function highlightActiveLink(hash) {
    document.querySelectorAll("#topNavbar .navbar-item[href^='#/']").forEach((a) => {
      a.classList.toggle("is-active", a.getAttribute("href") === hash);
    });
  }

  window.addEventListener("load", renderRoute);
  window.addEventListener("hashchange", renderRoute);
}
