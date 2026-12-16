import { t } from "../i18n/i18n.js";
import { escapeHtml } from "../fn/format.js";
import { saveRepairBooking, saveOrderRequest, saveRentalRequest } from "../services/bookingService.js";
import { SERVICE_TYPES } from "./shopList.js";

let bound = false;

export function renderBookingModalShell() {
  return `
    <div id="bookingModal" class="modal app-booking-modal">
      <div class="modal-background" data-booking-close="1"></div>
      <div class="modal-card">
        <header class="modal-card-head">
          <p class="modal-card-title" id="bookingModalTitle"></p>
          <button class="delete" type="button" aria-label="close" data-booking-close="1"></button>
        </header>
        <section class="modal-card-body" id="bookingModalBody"></section>
        <footer class="modal-card-foot" id="bookingModalFoot"></footer>
      </div>
    </div>
  `;
}

function openModal() {
  document.getElementById("bookingModal")?.classList.add("is-active");
  document.documentElement.classList.add("is-clipped");
}

function closeModal() {
  document.getElementById("bookingModal")?.classList.remove("is-active");
  document.documentElement.classList.remove("is-clipped");
}

function setModal({ title, body, foot }) {
  document.getElementById("bookingModalTitle").textContent = title;
  document.getElementById("bookingModalBody").innerHTML = body;
  document.getElementById("bookingModalFoot").innerHTML = foot;
  openModal();
}

function successView(message, detail) {
  setModal({
    title: t("booking.successTitle"),
    body: `
      <div class="notification is-success is-light">
        <p><strong>${escapeHtml(message)}</strong></p>
        ${detail ? `<p class="mt-2">${escapeHtml(detail)}</p>` : ""}
      </div>`,
    foot: `<button type="button" class="button is-primary" data-booking-close="1">${t("booking.close")}</button>`,
  });
}

function field(label, inputHtml) {
  return `<div class="field"><label class="label">${label}</label><div class="control">${inputHtml}</div></div>`;
}

// ---- Засварын цаг товлох ----
export function openRepairBooking(shop) {
  const serviceOptions = (shop.services || SERVICE_TYPES)
    .map((s) => `<option value="${escapeHtml(s)}">${escapeHtml(t(`services.${s}`))}</option>`)
    .join("");

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().slice(0, 10);

  setModal({
    title: `${t("repair.book")} — ${shop.name}`,
    body: `
      <p class="mb-3 has-text-grey">${escapeHtml(shop.address || "")} · ${escapeHtml(shop.phone || "")}</p>
      <form id="repairBookingForm">
        <input type="hidden" name="shopId" value="${escapeHtml(shop.shop_id)}" />
        <input type="hidden" name="shopName" value="${escapeHtml(shop.name)}" />
        ${field(t("booking.name"), `<input class="input" name="customerName" required minlength="2" placeholder="${t("booking.namePlaceholder")}" />`)}
        ${field(t("booking.phone"), `<input class="input" name="phone" required pattern="[0-9+\\-\\s]{6,20}" placeholder="9911-0000" />`)}
        ${field(t("booking.carInfo"), `<input class="input" name="carInfo" required placeholder="${t("booking.carInfoPlaceholder")}" />`)}
        ${field(t("booking.service"), `<div class="select is-fullwidth"><select name="service" required>${serviceOptions}</select></div>`)}
        <div class="columns is-mobile">
          <div class="column">${field(t("booking.date"), `<input class="input" type="date" name="date" required min="${minDate}" />`)}</div>
          <div class="column">${field(t("booking.time"), `<input class="input" type="time" name="time" required value="10:00" min="08:00" max="20:00" />`)}</div>
        </div>
        ${field(t("booking.note"), `<textarea class="textarea" name="note" rows="2" placeholder="${t("booking.notePlaceholder")}"></textarea>`)}
      </form>`,
    foot: `
      <button type="button" class="button" data-booking-close="1">${t("booking.cancel")}</button>
      <button type="submit" form="repairBookingForm" class="button is-primary">${t("booking.confirm")}</button>`,
  });

  document.getElementById("repairBookingForm").onsubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const entry = saveRepairBooking({
      shopId: fd.get("shopId"),
      shopName: fd.get("shopName"),
      customerName: fd.get("customerName").trim(),
      phone: fd.get("phone").trim(),
      carInfo: fd.get("carInfo").trim(),
      service: fd.get("service"),
      date: fd.get("date"),
      time: fd.get("time"),
      note: (fd.get("note") || "").trim(),
    });
    successView(
      t("booking.repairSuccess"),
      `${t("booking.ref")}: ${entry.id} · ${entry.date} ${entry.time} · ${entry.shopName}`
    );
  };
}

// ---- Машин захиалгын хүсэлт ----
export function openOrderRequest(car, price) {
  setModal({
    title: t("booking.orderTitle"),
    body: `
      <p class="mb-3"><strong>${escapeHtml(car.name || "")}</strong>
        ${price ? ` · ${t("table.total")}: <strong>${escapeHtml(price.totalLabel || "")}</strong>` : ""}</p>
      <form id="orderRequestForm">
        <input type="hidden" name="carId" value="${escapeHtml(car.carId || "")}" />
        <input type="hidden" name="carName" value="${escapeHtml(car.name || "")}" />
        <input type="hidden" name="totalUsd" value="${escapeHtml(String(price?.total ?? ""))}" />
        ${field(t("booking.name"), `<input class="input" name="customerName" required minlength="2" />`)}
        ${field(t("booking.phone"), `<input class="input" name="phone" required pattern="[0-9+\\-\\s]{6,20}" placeholder="9911-0000" />`)}
        ${field(t("booking.email"), `<input class="input" type="email" name="email" placeholder="name@email.com" />`)}
        ${field(t("booking.note"), `<textarea class="textarea" name="note" rows="2" placeholder="${t("booking.orderNotePlaceholder")}"></textarea>`)}
      </form>`,
    foot: `
      <button type="button" class="button" data-booking-close="1">${t("booking.cancel")}</button>
      <button type="submit" form="orderRequestForm" class="button is-primary">${t("booking.submitOrder")}</button>`,
  });

  document.getElementById("orderRequestForm").onsubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const entry = saveOrderRequest({
      carId: fd.get("carId"),
      carName: fd.get("carName"),
      totalUsd: Number(fd.get("totalUsd")) || null,
      customerName: fd.get("customerName").trim(),
      phone: fd.get("phone").trim(),
      email: (fd.get("email") || "").trim(),
      note: (fd.get("note") || "").trim(),
    });
    successView(t("booking.orderSuccess"), `${t("booking.ref")}: ${entry.id} · ${entry.carName}`);
  };
}

// ---- Түрээсийн хүсэлт ----
export function openRentalRequest(payload) {
  setModal({
    title: t("booking.rentalTitle"),
    body: `
      <p class="mb-3"><strong>${escapeHtml(payload.carName)}</strong>
        · ${escapeHtml(payload.summary)}</p>
      <form id="rentalRequestForm">
        <input type="hidden" name="rentalId" value="${escapeHtml(payload.rentalId)}" />
        <input type="hidden" name="carName" value="${escapeHtml(payload.carName)}" />
        <input type="hidden" name="plan" value="${escapeHtml(payload.plan)}" />
        <input type="hidden" name="quantity" value="${escapeHtml(String(payload.quantity))}" />
        <input type="hidden" name="totalMnt" value="${escapeHtml(String(payload.total))}" />
        ${field(t("booking.name"), `<input class="input" name="customerName" required minlength="2" />`)}
        ${field(t("booking.phone"), `<input class="input" name="phone" required pattern="[0-9+\\-\\s]{6,20}" placeholder="9911-0000" />`)}
        ${field(t("booking.startDate"), `<input class="input" type="date" name="startDate" required />`)}
        ${field(t("booking.note"), `<textarea class="textarea" name="note" rows="2"></textarea>`)}
      </form>`,
    foot: `
      <button type="button" class="button" data-booking-close="1">${t("booking.cancel")}</button>
      <button type="submit" form="rentalRequestForm" class="button is-primary">${t("booking.submitRental")}</button>`,
  });

  const start = document.querySelector('#rentalRequestForm input[name="startDate"]');
  if (start) {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    start.min = d.toISOString().slice(0, 10);
    start.value = start.min;
  }

  document.getElementById("rentalRequestForm").onsubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const entry = saveRentalRequest({
      rentalId: fd.get("rentalId"),
      carName: fd.get("carName"),
      plan: fd.get("plan"),
      quantity: Number(fd.get("quantity")),
      totalMnt: Number(fd.get("totalMnt")),
      startDate: fd.get("startDate"),
      customerName: fd.get("customerName").trim(),
      phone: fd.get("phone").trim(),
      note: (fd.get("note") || "").trim(),
    });
    successView(t("booking.rentalSuccess"), `${t("booking.ref")}: ${entry.id} · ${entry.carName}`);
  };
}

export function bindBookingModal() {
  if (bound) return;
  bound = true;
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-booking-close]")) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && document.getElementById("bookingModal")?.classList.contains("is-active")) {
      closeModal();
    }
  });
}
