import { getLocalizedValue } from "../i18n/i18n.js";

// 2.9: өгөгдөл { en, mn } бүтэцтэй тул сонгосон хэлний утгыг авна.
export const local = (value) => getLocalizedValue(value);

// Хайлтыг хоёр хэлээр хийнэ (Англи, Монгол нэрийн аль алинаар нь олдоно)
export function carSearchText(car) {
  return [car.brand.en, car.brand.mn, car.model.en, car.model.mn].join(" ").toLowerCase();
}
export const originKey = (car) => car.origin.en;

// "Toyota Prius 2018"
export function carName(car) {
  return `${local(car.brand)} ${local(car.model)} ${car.year}`;
}
