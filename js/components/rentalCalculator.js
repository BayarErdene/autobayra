import { t } from "../i18n/i18n.js";
import { escapeHtml, formatMoney } from "../fn/format.js";
import { estimateRentalPrice } from "../services/priceService.js";
import { openRentalRequest } from "./bookingModal.js";

const MAX_DAYS = 365;
const MAX_MONTHS = 24;

export function renderRentalCalculator(rentals) {
  const options = rentals
    .map((r) => `<option value="${escapeHtml(r.rental_id)}">${escapeHtml(`${r.brand} ${r.model}`)}</option>`)
    .join("");

  return `
    <div class="app-calc">
      <div class="columns">
        <div class="column is-6">
          <div class="field">
            <label class="label" for="rentCar">${t("rental.calc.car")}</label>
            <div class="select is-fullwidth"><select id="rentCar">${options}</select></div>
          </div>
          <div class="field">
            <label class="label">${t("rental.calc.plan")}</label>
            <div class="control">
              <label class="radio"><input type="radio" name="rentPlan" value="day" checked /> ${t("rental.calc.day")}</label>
              <label class="radio"><input type="radio" name="rentPlan" value="month" /> ${t("rental.calc.month")}</label>
            </div>
          </div>
          <div class="field">
            <label class="label" for="rentQty" id="rentQtyLabel">${t("rental.calc.days")}</label>
            <input id="rentQty" class="input" type="number" min="1" max="${MAX_DAYS}" step="1" value="3" />
          </div>
          <div class="field">
            <label class="checkbox"><input type="checkbox" id="rentInsurance" checked /> ${t("rental.calc.insurance")}</label>
          </div>
          <div class="field">
            <label class="checkbox"><input type="checkbox" id="rentDriver" /> ${t("rental.calc.driver")}</label>
          </div>
        </div>
        <div class="column is-6"><div id="rentResult" class="app-calc-result"></div></div>
      </div>
    </div>
  `;
}

function updateRentalResult(rentals) {
  const result = document.getElementById("rentResult");
  if (!result) return;

  const rental = rentals.find((r) => r.rental_id === document.getElementById("rentCar").value);
  const plan = document.querySelector('input[name="rentPlan"]:checked').value;
  const max = plan === "month" ? MAX_MONTHS : MAX_DAYS;

  const qtyInput = document.getElementById("rentQty");
  document.getElementById("rentQtyLabel").textContent = plan === "month" ? t("rental.calc.months") : t("rental.calc.days");
  qtyInput.max = max;

  const quantity = Math.floor(Number(qtyInput.value));
  if (!rental || !Number.isFinite(quantity) || quantity < 1 || quantity > max) {
    result.innerHTML = `<p class="app-calc-error"><i class="fas fa-triangle-exclamation"></i> ${t("rental.calc.invalid")} (1–${max})</p>`;
    return;
  }

  const price = estimateRentalPrice({
    rental,
    plan,
    quantity,
    insurance: document.getElementById("rentInsurance").checked,
    driver: document.getElementById("rentDriver").checked,
  });
  const unit = plan === "month" ? t("rental.calc.perMonth") : t("rental.calc.perDay");
  const carName = `${rental.brand} ${rental.model}`;
  const summary = `${price.quantity} ${unit} · ${formatMoney(price.total, "MNT")}`;

  result.innerHTML = `
    <p class="app-calc-title">${escapeHtml(carName)}</p>
    <table class="app-calc-table">
      <tr><td>${t("rental.calc.rate")}</td><td>${formatMoney(price.rate, "MNT")} / ${unit}</td></tr>
      <tr><td>${t("rental.calc.period")}</td><td>${price.quantity} ${unit}</td></tr>
      <tr><td>${t("rental.calc.base")}</td><td>${formatMoney(price.base, "MNT")}</td></tr>
      <tr><td>${t("rental.calc.insuranceFee")}</td><td>${formatMoney(price.insuranceFee, "MNT")}</td></tr>
      <tr><td>${t("rental.calc.driverFee")}</td><td>${formatMoney(price.driverFee, "MNT")}</td></tr>
    </table>
    <p class="app-calc-total"><span>${t("rental.calc.total")}</span><strong>${formatMoney(price.total, "MNT")}</strong></p>
    <button type="button" class="button is-primary is-fullwidth mt-3" id="rentRequestBtn">
      <span class="icon"><i class="fas fa-file-signature"></i></span>
      <span>${t("booking.submitRental")}</span>
    </button>
    <p class="app-demo-note"><i class="fas fa-circle-info"></i> ${t("rental.calc.demoNote")}</p>
  `;

  document.getElementById("rentRequestBtn")?.addEventListener("click", () => {
    openRentalRequest({
      rentalId: rental.rental_id,
      carName,
      plan,
      quantity: price.quantity,
      total: price.total,
      summary,
    });
  });
}

export function bindRentalCalculator(rentals) {
  const form = document.querySelector(".app-calc");
  if (!form) return;

  form.addEventListener("input", () => updateRentalResult(rentals));
  form.addEventListener("change", () => updateRentalResult(rentals));
  updateRentalResult(rentals);
}
