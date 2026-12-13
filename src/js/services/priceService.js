// ЖИШЭЭ (demo) коэффициентууд — бодит татвар, тарифын мэдээлэл биш.

// ---- Машин захиалгын үнийн тооцоо ----
export const SHIPPING_USD = { Japan: 900, "South Korea": 1100, China: 1500 };
export const DEFAULT_SHIPPING_USD = 1200;
export const CUSTOMS_RATE = 0.15; // гаалийн татвар = машины үнийн 15% (demo)
export const SERVICE_FEE_RATE = 0.05; // үйлчилгээний хураамж = машины үнийн 5%

export function estimateOrderPrice(car) {
  const originKey = typeof car.origin === "object" ? car.origin.en : car.origin; // 2.9-д { en, mn }
  const carPrice = car.price_usd;
  const shipping = SHIPPING_USD[originKey] ?? DEFAULT_SHIPPING_USD;
  const customs = Math.round(carPrice * CUSTOMS_RATE);
  const serviceFee = Math.round(carPrice * SERVICE_FEE_RATE);

  return { carPrice, shipping, customs, serviceFee, total: carPrice + shipping + customs + serviceFee };
}

// ---- Түрээсийн үнийн тооцоо ----
// үнэ = тариф × хугацаа + нэмэлт үйлчилгээ
export const INSURANCE_RATE = 0.1; // даатгал = үндсэн үнийн 10% (demo)
export const DRIVER_PER_DAY = 60000; // ₮ (demo)
export const DRIVER_PER_MONTH = 1200000; // ₮ (demo)

export function estimateRentalPrice({ rental, plan, quantity, insurance, driver }) {
  const rate = plan === "month" ? rental.monthly_price_mnt : rental.daily_price_mnt;
  const base = rate * quantity;
  const insuranceFee = insurance ? Math.round(base * INSURANCE_RATE) : 0;
  const driverFee = driver ? (plan === "month" ? DRIVER_PER_MONTH : DRIVER_PER_DAY) * quantity : 0;

  return { rate, quantity, base, insuranceFee, driverFee, total: base + insuranceFee + driverFee };
}
