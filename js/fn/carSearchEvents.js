import { t } from "../i18n/i18n.js";
import { DEFAULT_RESULT_COUNT, MIN_SEARCH_LENGTH } from "../config.js";
import { renderNotification } from "../layouts/notificationLayout.js";
import { renderCarTables } from "../components/carTables.js";
import { carName, carSearchText, local, originKey } from "./carInfo.js";

// Машинуудыг улсаар бүлэглэнэ: [{ key, label, cars: [{ car_id, name }] }]
export function buildOriginGroups(cars) {
  const groups = new Map();

  for (const car of cars) {
    const key = originKey(car);
    if (!groups.has(key)) groups.set(key, { key, label: local(car.origin), cars: [] });
    groups.get(key).cars.push({ car_id: car.car_id, name: carName(car) });
  }

  return [...groups.values()].sort((a, b) => a.label.localeCompare(b.label));
}

const getSelectedCategories = () =>
  [...document.querySelectorAll('input[name="category"]:checked')].map((input) => input.value);

const getSelectedCarIds = () =>
  [...document.querySelectorAll('input[name="carid"]:checked')].map((input) => input.value);

// Үр дүнд гаргах машинуудыг тодорхойлно.
// explicit = true бол "Хайх" товч дарсан үед (хоосон хайлтад анхааруулга өгнө).
function getMatchedCars(allCars, explicit) {
  const ids = getSelectedCarIds();
  if (ids.length) return { cars: allCars.filter((car) => ids.includes(car.car_id)) };

  const keyword = document.getElementById("searchTxt")?.value.trim().toLowerCase() ?? "";

  if (!keyword) {
    return explicit ? { message: t("search.enterName") } : { cars: allCars.slice(0, DEFAULT_RESULT_COUNT) };
  }
  if (keyword.length < MIN_SEARCH_LENGTH) return { message: t("search.tooShort") };

  return { cars: allCars.filter((car) => carSearchText(car).includes(keyword)) };
}

export function updateResults(allCars, explicit = false) {
  const box = document.getElementById("resultTbl");
  if (!box) return;

  const categories = getSelectedCategories();
  if (!categories.length) {
    box.innerHTML = renderNotification(t("search.selectCategory"));
    return;
  }

  const result = getMatchedCars(allCars, explicit);
  if (result.message) {
    box.innerHTML = renderNotification(result.message);
  } else if (!result.cars.length) {
    box.innerHTML = renderNotification(t("search.noMatch"));
  } else {
    box.innerHTML = renderCarTables({ cars: result.cars, categories });
  }
}

// Анхны харагдац: эхний DEFAULT_RESULT_COUNT машин, анхдагч ангилалаар
export function renderDefaultResults(allCars) {
  const categories = getSelectedCategories();
  return renderCarTables({ cars: allCars.slice(0, DEFAULT_RESULT_COUNT), categories });
}

export function bindSearchEvents(allCars) {
  document.getElementById("searchBtn")?.addEventListener("click", () => updateResults(allCars, true));

  document.getElementById("searchTxt")?.addEventListener("keydown", (event) => {
    if (event.key === "Enter") updateResults(allCars, true);
  });

  // Ангилал эсвэл машин сонгох бүрд үр дүнг шинэчилнэ
  document.querySelectorAll('input[name="category"], input[name="carid"]').forEach((input) => {
    input.addEventListener("change", () => updateResults(allCars, false));
  });
}
