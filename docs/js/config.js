// Өгөгдлийн эх сурвалж.
// "local" — src/data/*.json файлаас, "api" — дараа нь жинхэнэ сервер (API)-ээс авна.
export const DATA_MODE = "local";

export const DATA_URLS = {
  local: {
    cars: "./data/carsEnMn.json", // 2.9: { en, mn } бүтэцтэй машины өгөгдөл
    shops: "./data/shops.json",
    rentals: "./data/rentals.json",
    images: "./data/images.json",
  },
  api: {
    cars: "/api/cars",
    shops: "/api/shops",
    rentals: "/api/rentals",
    images: "/api/images",
  },
};

// Хайлтын тохиргоо
export const DEFAULT_RESULT_COUNT = 4; // анхны харагдацад гаргах машины тоо
export const MIN_SEARCH_LENGTH = 2; // хайх үгийн хамгийн бага урт
