// cars.json -> carsEnMn.json : хэлний талбаруудыг { "en": "...", "mn": "..." } бүтэцтэй болгоно.
// Ажиллуулах: npm run convert:cars
const fs = require("fs");
const path = require("path");

const inputFile = path.join(__dirname, "../data/cars.json");
const outputFile = path.join(__dirname, "../data/carsEnMn.json");

// Орчуулгын толь бичиг (searchUniqueField.js-ээр утгуудыг нь олсон)
const brandMn = {
  Toyota: "Тоёота", Nissan: "Ниссан", Honda: "Хонда", Hyundai: "Хёндай", Kia: "Киа",
  BYD: "БАЙДИ", Chery: "Чери", Geely: "Жили", "Great Wall": "Грейт Уолл",
};
const originMn = { Japan: "Япон", "South Korea": "Өмнөд Солонгос", China: "Хятад" };
const bodyMn = { Sedan: "Седан", SUV: "Жийп (SUV)", Hatchback: "Хэчбэк", Pickup: "Пикап" };
const fuelMn = { Petrol: "Бензин", Diesel: "Дизель", Hybrid: "Гибрид", Electric: "Цахилгаан" };
const transmissionMn = { Automatic: "Автомат", CVT: "Вариатор (CVT)", Manual: "Механик" };
const colorMn = { White: "Цагаан", Black: "Хар", Silver: "Мөнгөлөг", Blue: "Цэнхэр", Gray: "Саарал", Red: "Улаан" };

const missing = new Set();

// Англи утгыг map-аар Монгол руу харгалзуулж { en, mn } объект үүсгэнэ.
function toLangObject(en, map, label) {
  const mn = map ? map[en] : en;
  if (mn === undefined) {
    missing.add(`${label}: ${en}`);
    return { en, mn: en }; // орчуулга олдохгүй бол Англи утгыг нь үлдээнэ
  }
  return { en, mn };
}

const cars = JSON.parse(fs.readFileSync(inputFile, "utf-8"));

const converted = cars.map((car) => ({
  car_id: car.car_id,
  brand: toLangObject(car.brand, brandMn, "brand"),
  model: toLangObject(car.model, null, "model"), // загварын нэр хоёр хэлэнд ижил
  year: car.year,
  origin: toLangObject(car.origin, originMn, "origin"),
  body_type: toLangObject(car.body_type, bodyMn, "body_type"),
  fuel: toLangObject(car.fuel, fuelMn, "fuel"),
  engine_cc: car.engine_cc,
  transmission: toLangObject(car.transmission, transmissionMn, "transmission"),
  drive: car.drive,
  mileage_km: car.mileage_km,
  color: toLangObject(car.color, colorMn, "color"),
  seats: car.seats,
  price_usd: car.price_usd,
}));

fs.writeFileSync(outputFile, JSON.stringify(converted, null, 2) + "\n", "utf-8");

console.log(`Амжилттай хөрвүүллээ! ${converted.length} машин -> ${outputFile}`);
if (missing.size) {
  console.warn("Орчуулга дутуу утгууд:");
  for (const item of missing) console.warn(" -", item);
}
