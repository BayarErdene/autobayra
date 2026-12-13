// 2.7–2.8: өгөгдөл энгийн текст
export const local = (value) => value;

export function carSearchText(car) {
  return `${car.brand} ${car.model}`.toLowerCase();
}
export const originKey = (car) => car.origin;

// "Toyota Prius 2018"
export function carName(car) {
  return `${local(car.brand)} ${local(car.model)} ${car.year}`;
}
