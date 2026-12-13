import { t } from "../i18n/i18n.js";
import { escapeHtml } from "../fn/format.js";

// groups: [{ key, label, cars: [{ car_id, name }] }]  (fn/carSearchEvents.js-ийн buildOriginGroups)
// Улс (group) бүр дээр дарахад тухайн улсын машинуудын жагсаалт нээгдэнэ.
export function renderOriginListSidebar(groups) {
  return `
    <div class="app-side-block">
      <p class="app-side-title"><i class="fas fa-earth-asia"></i> ${t("search.byOrigin")}</p>
      <ul class="app-group-list">
        ${groups
          .map(
            (group) => `
          <li>
            <button type="button" class="app-group-toggle" data-group="${escapeHtml(group.key)}">
              <span>${escapeHtml(group.label)} <small>(${group.cars.length})</small></span>
              <i class="fas fa-chevron-down"></i>
            </button>
            <ul class="app-sublist is-hidden" data-sublist="${escapeHtml(group.key)}">
              ${group.cars
                .map(
                  (car) => `
                <li>
                  <label class="checkbox app-sublist-item">
                    <input type="checkbox" name="carid" value="${escapeHtml(car.car_id)}" />
                    <span>${escapeHtml(car.name)}</span>
                  </label>
                </li>`
                )
                .join("")}
            </ul>
          </li>`
          )
          .join("")}
      </ul>
    </div>
  `;
}
