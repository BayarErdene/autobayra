import { DATA_MODE, DATA_URLS } from "../config.js";

// data/images.json: { "JP-0001": ["img/cars/JP-0001_001.jpg", ...], ... }
let imageMap = null;

export async function loadImages() {
  if (imageMap) return imageMap;

  try {
    const response = await fetch(DATA_URLS[DATA_MODE].images);
    imageMap = response.ok ? await response.json() : {};
  } catch {
    imageMap = {}; // зургийн мэдээлэл олдохгүй ч програм ажиллана
  }
  return imageMap;
}

export function getImagesByCarId(carId) {
  return imageMap?.[carId] ?? [];
}
