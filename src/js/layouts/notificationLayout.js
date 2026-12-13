import { escapeHtml } from "../fn/format.js";

// type: "info" | "warning" | "danger" | "success"
export function renderNotification(message, type = "warning") {
  return `<div class="notification is-${type} is-light">${escapeHtml(message)}</div>`;
}
