import { t } from "../i18n/i18n.js";

// Ямар мэдээллийг хүснэгтээр харуулахыг сонгох ангилалууд
export const categoryGroups = [
  { key: "specs", labelKey: "search.categories.specs", checked: true },
  { key: "price", labelKey: "search.categories.price", checked: true },
  { key: "images", labelKey: "search.categories.images", checked: false },
];

export function renderSettingsSidebar() {
  return `
    <div class="app-side-block">
      <p class="app-side-title"><i class="fas fa-sliders"></i> ${t("search.settings")}</p>
      <ul class="app-check-group">
        ${categoryGroups
          .map(
            (group) => `
          <li>
            <label class="checkbox app-sublist-item">
              <input type="checkbox" name="category" value="${group.key}" ${group.checked ? "checked" : ""} />
              <span>${t(group.labelKey)}</span>
            </label>
          </li>`
          )
          .join("")}
      </ul>
    </div>
  `;
}
