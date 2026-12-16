import { t, toggleLanguage } from "../i18n/i18n.js";

export function renderNavbar() {
  return `
    <header class="app-sticky app-shadow">
      <nav class="navbar app-navbar" role="navigation" aria-label="main navigation">
        <div class="container">
          <div class="navbar-brand">
            <a class="navbar-item app-logo" href="#/home">
              <img src="./img/logo.svg" alt="AutoBayra logo" width="40" height="40" />
              <span class="app-logo-text">Auto<span>Bayra</span></span>
            </a>
            <a class="navbar-burger" role="button" aria-label="menu" aria-expanded="false" data-target="topNavbar">
              <span aria-hidden="true"></span>
              <span aria-hidden="true"></span>
              <span aria-hidden="true"></span>
              <span aria-hidden="true"></span>
            </a>
          </div>

          <div class="navbar-menu" id="topNavbar">
            <div class="navbar-start app-top-navbar-right">
              <a class="navbar-item" href="#/home">
                <span class="icon"><i class="fas fa-house"></i></span><span>${t("nav.home")}</span>
              </a>
              <a class="navbar-item" href="#/order">
                <span class="icon"><i class="fas fa-car-side"></i></span><span>${t("nav.order")}</span>
              </a>
              <a class="navbar-item" href="#/repair">
                <span class="icon"><i class="fas fa-screwdriver-wrench"></i></span><span>${t("nav.repair")}</span>
              </a>
              <a class="navbar-item" href="#/rental">
                <span class="icon"><i class="fas fa-key"></i></span><span>${t("nav.rental")}</span>
              </a>
            </div>
            <div class="navbar-end">
              <a class="navbar-item app-lang" href="#" id="langToggle">
                <span class="icon"><i class="fas fa-globe"></i></span><span>${t("nav.language")}</span>
              </a>
            </div>
          </div>
        </div>
      </nav>
    </header>
  `;
}

export function initNavbar() {
  const burger = document.querySelector(".navbar-burger");
  const languageToggle = document.getElementById("langToggle");
  if (!burger) return;

  const menu = document.getElementById(burger.dataset.target);

  function setMenu(open) {
    burger.classList.toggle("is-active", open);
    menu?.classList.toggle("is-active", open);
    burger.setAttribute("aria-expanded", String(open));
  }

  burger.addEventListener("click", () => setMenu(!burger.classList.contains("is-active")));

  // Mobile дээр цэс дарахад цэсийг хаана
  menu?.querySelectorAll(".navbar-item[href^='#/']").forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth <= 1023) setMenu(false);
    });
  });

  // Хэл солих: localStorage-д хадгалаад хуудсыг дахин ачаална
  languageToggle?.addEventListener("click", (event) => {
    event.preventDefault();
    toggleLanguage();
    window.location.reload();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 1023) setMenu(false);
  });
}

export function mountNavbar(root) {
  if (!root) return;
  root.innerHTML = renderNavbar();
  initNavbar();
}
