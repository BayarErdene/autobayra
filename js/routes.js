import { renderHomePage } from "./pages/homePage.js";
import { renderOrderPage } from "./pages/orderPage.js";
import { renderRepairPage } from "./pages/repairPage.js";
import { renderRentalPage } from "./pages/rentalPage.js";
import { renderNotFoundPage } from "./pages/notFoundPage.js";

export const routes = {
  "#/home": { render: renderHomePage, title: "nav.home" },
  "#/order": { render: renderOrderPage, title: "nav.order" },
  "#/repair": { render: renderRepairPage, title: "nav.repair" },
  "#/rental": { render: renderRentalPage, title: "nav.rental" },
  "#/404": { render: renderNotFoundPage, title: "notFound.title" },
};
