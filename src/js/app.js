import { mountNavbar } from "./components/navbar.js";
import { mountFooter } from "./components/footer.js";
import { initRouter } from "./router.js";
import { routes } from "./routes.js";
import { getCurrentLanguage } from "./i18n/i18n.js";

document.documentElement.lang = getCurrentLanguage();

mountNavbar(document.getElementById("navbar"));
mountFooter(document.getElementById("footer"));
initRouter(routes);
