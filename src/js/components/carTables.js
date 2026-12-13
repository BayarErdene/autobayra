import { t } from "../i18n/i18n.js";
import { renderTable } from "../layouts/tableLayout.js";
import { escapeHtml, formatMoney, formatNumber } from "../fn/format.js";
import { carName, local } from "../fn/carInfo.js";
import { estimateOrderPrice } from "../services/priceService.js";
import { getImagesByCarId } from "../services/imageService.js";

// Сонгосон ангилал бүрт нэг хүснэгт үүсгэнэ.
export function renderCarTables({ cars, categories }) {
  const blocks = [];

  if (categories.includes("specs")) blocks.push(renderSpecsTable(cars));
  if (categories.includes("price")) blocks.push(renderPriceTable(cars));
  if (categories.includes("images")) blocks.push(renderImagesTable(cars));

  return `<p class="app-result-count">${t("search.resultCount")}: <strong>${cars.length}</strong></p>${blocks.join("")}`;
}

function renderSpecsTable(cars) {
  const rows = cars.map((car) => ({
    name: carName(car),
    origin: local(car.origin),
    body: local(car.body_type),
    fuel: local(car.fuel),
    engine: formatNumber(car.engine_cc),
    transmission: local(car.transmission),
    mileage: formatNumber(car.mileage_km),
    year: car.year,
  }));

  return renderTable({
    title: t("search.categories.specs"),
    columns: [
      { key: "name", label: t("table.name") },
      { key: "origin", label: t("table.origin") },
      { key: "body", label: t("table.body") },
      { key: "fuel", label: t("table.fuel") },
      { key: "engine", label: t("table.engine"), numeric: true },
      { key: "transmission", label: t("table.transmission") },
      { key: "mileage", label: t("table.mileage"), numeric: true },
    ],
    rows,
  });
}

// Үнийн тооцоо: машины үнэ + тээвэр + гаалийн татвар + үйлчилгээний хураамж = нийт
function renderPriceTable(cars) {
  const rows = cars.map((car) => {
    const price = estimateOrderPrice(car);
    return {
      name: carName(car),
      carPrice: formatMoney(price.carPrice),
      shipping: formatMoney(price.shipping),
      customs: formatMoney(price.customs),
      serviceFee: formatMoney(price.serviceFee),
      total: formatMoney(price.total),
    };
  });

  return (
    renderTable({
      title: t("search.categories.price"),
      columns: [
        { key: "name", label: t("table.name") },
        { key: "carPrice", label: t("table.carPrice"), numeric: true },
        { key: "shipping", label: t("table.shipping"), numeric: true },
        { key: "customs", label: t("table.customs"), numeric: true },
        { key: "serviceFee", label: t("table.serviceFee"), numeric: true },
        { key: "total", label: t("table.total"), numeric: true, render: (row) => `<strong>${escapeHtml(row.total)}</strong>` },
      ],
      rows,
    }) + `<p class="app-demo-note"><i class="fas fa-circle-info"></i> ${t("search.demoNote")}</p>`
  );
}

// Зураг: зургийн тоо дээр дарахад modal (slideshow) нээгдэнэ.
function renderImagesTable(cars) {
  const rows = cars.map((car) => ({
    name: carName(car),
    carId: car.car_id,
    count: getImagesByCarId(car.car_id).length,
  }));

  return renderTable({
    title: t("search.categories.images"),
    columns: [
      { key: "name", label: t("table.name") },
      {
        key: "count",
        label: t("table.images"),
        render: (row) =>
          row.count
            ? `<button type="button" class="tag is-warning is-medium open-image-btn" data-carid="${escapeHtml(row.carId)}" data-carname="${escapeHtml(row.name)}">
                 <i class="fas fa-images"></i>&nbsp;${row.count}</button>`
            : "-",
      },
    ],
    rows,
  });
}
