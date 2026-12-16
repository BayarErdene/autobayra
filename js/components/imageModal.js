import { t } from "../i18n/i18n.js";
import { getImagesByCarId } from "../services/imageService.js";

// ---- төлөв ----
let images = [];
let index = 0;
let zoom = 1;
let pan = { x: 0, y: 0 };
let dragging = false;
let dragStart = { x: 0, y: 0 };
let eventsBound = false;

const MIN_ZOOM = 1;
const MAX_ZOOM = 4;

const byId = (id) => document.getElementById(id);
const isOpen = () => byId("imageModal")?.classList.contains("is-active");

export function renderImageModal() {
  return `
    <div id="imageModal" class="modal app-image-modal">
      <div class="modal-background" data-close="1"></div>
      <div class="modal-card">
        <header class="modal-card-head">
          <p class="modal-card-title" id="modalImgTitle"></p>
          <button id="fullscreenBtn" class="button is-small" type="button" title="${t("images.fullscreen")}">
            <i class="fas fa-expand"></i>
          </button>
          <button class="delete" type="button" aria-label="${t("images.close")}" data-close="1"></button>
        </header>
        <section class="modal-card-body">
          <div id="imageStage" class="app-image-stage">
            <img id="slideshowImage" alt="" draggable="false" />
          </div>
          <p class="app-image-hint">${t("images.zoomHint")}</p>
        </section>
        <footer class="modal-card-foot">
          <button id="prevImageBtn" class="button is-primary" type="button" title="${t("images.prev")}"><i class="fas fa-arrow-left"></i></button>
          <span id="imageCounter" class="app-image-counter"></span>
          <button id="nextImageBtn" class="button is-primary" type="button" title="${t("images.next")}"><i class="fas fa-arrow-right"></i></button>
        </footer>
      </div>
    </div>
  `;
}

function applyTransform() {
  const img = byId("slideshowImage");
  if (!img) return;
  img.style.transform = `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`;
  img.style.cursor = zoom > 1 ? "grab" : "default";
}

function resetZoom() {
  zoom = 1;
  pan = { x: 0, y: 0 };
  applyTransform();
}

function showImage() {
  if (!images.length) return;
  byId("slideshowImage").src = images[index];
  byId("imageCounter").textContent = `${index + 1} / ${images.length}`;
  resetZoom();
}

function step(direction) {
  if (!images.length) return;
  index = (index + direction + images.length) % images.length; // эхнээс нь төгсгөл рүү, төгсгөлөөс эхлэл рүү эргэнэ
  showImage();
}

export function openImageModal(carId, carName) {
  images = getImagesByCarId(carId);
  if (!images.length) return;

  index = 0;
  byId("modalImgTitle").textContent = carName;
  byId("imageModal").classList.add("is-active");
  document.documentElement.classList.add("is-clipped");
  showImage();
}

export function closeImageModal() {
  if (document.fullscreenElement) document.exitFullscreen();
  byId("imageModal")?.classList.remove("is-active");
  document.documentElement.classList.remove("is-clipped");
}

function toggleFullscreen() {
  const stage = byId("imageStage");
  if (!document.fullscreenElement) stage?.requestFullscreen?.();
  else document.exitFullscreen();
}

// Бүх үйлдлийг document дээр нэг удаа (event delegation) бүртгэнэ.
export function bindImageModalEvents() {
  if (eventsBound) return;
  eventsBound = true;

  document.addEventListener("click", (event) => {
    const openBtn = event.target.closest(".open-image-btn");
    if (openBtn) return openImageModal(openBtn.dataset.carid, openBtn.dataset.carname);

    if (!isOpen()) return;
    if (event.target.closest("[data-close]")) closeImageModal();
    else if (event.target.closest("#prevImageBtn")) step(-1);
    else if (event.target.closest("#nextImageBtn")) step(1);
    else if (event.target.closest("#fullscreenBtn")) toggleFullscreen();
  });

  document.addEventListener("keydown", (event) => {
    if (!isOpen()) return;
    if (event.key === "Escape") closeImageModal();
    if (event.key === "ArrowLeft") step(-1);
    if (event.key === "ArrowRight") step(1);
  });

  // Хулганы дугуйгаар томруулах
  document.addEventListener(
    "wheel",
    (event) => {
      if (!isOpen() || !event.target.closest("#imageStage")) return;
      event.preventDefault();
      zoom = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, zoom + (event.deltaY < 0 ? 0.15 : -0.15)));
      if (zoom === MIN_ZOOM) pan = { x: 0, y: 0 };
      applyTransform();
    },
    { passive: false }
  );

  // Томруулсан зургийг чирж зөөх
  document.addEventListener("mousedown", (event) => {
    if (!isOpen() || zoom <= 1 || !event.target.closest("#slideshowImage")) return;
    dragging = true;
    dragStart = { x: event.clientX - pan.x, y: event.clientY - pan.y };
    event.preventDefault();
  });
  document.addEventListener("mousemove", (event) => {
    if (!dragging) return;
    pan = { x: event.clientX - dragStart.x, y: event.clientY - dragStart.y };
    applyTransform();
  });
  document.addEventListener("mouseup", () => {
    dragging = false;
  });

  // Давхар дарахад томруулалтыг арилгана
  document.addEventListener("dblclick", (event) => {
    if (isOpen() && event.target.closest("#slideshowImage")) resetZoom();
  });
}
