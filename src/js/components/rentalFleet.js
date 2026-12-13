import { t } from "../i18n/i18n.js";
import { renderTable } from "../layouts/tableLayout.js";
import { formatMoney } from "../fn/format.js";

// Түрээсийн машинуудын хүснэгт (кодууд нь translations-ээр орчуулагдана)
export function renderRentalFleet(rentals) {
  const rows = rentals.map((r) => ({
    name: `${r.brand} ${r.model}`,
    cls: t(`rental.classes.${r.class}`),
    seats: r.seats,
    transmission: t(`rental.transmissions.${r.transmission}`),
    fuel: t(`rental.fuels.${r.fuel}`),
    daily: formatMoney(r.daily_price_mnt, "MNT"),
    monthly: formatMoney(r.monthly_price_mnt, "MNT"),
  }));

  return renderTable({
    columns: [
      { key: "name", label: t("rental.table.car") },
      { key: "cls", label: t("rental.table.class") },
      { key: "seats", label: t("rental.table.seats"), numeric: true },
      { key: "transmission", label: t("rental.table.transmission") },
      { key: "fuel", label: t("rental.table.fuel") },
      { key: "daily", label: t("rental.table.daily"), numeric: true },
      { key: "monthly", label: t("rental.table.monthly"), numeric: true },
    ],
    rows,
  });
}
