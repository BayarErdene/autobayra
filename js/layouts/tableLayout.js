import { escapeHtml, safeValue } from "../fn/format.js";

// columns: [{ key, label, numeric?, render?(row) }]
// rows:    [{ ... }]
// column.render байвал тэр функцийн буцаасан HTML-ийг, үгүй бол row[key]-г аюулгүйгээр харуулна.
export function renderTable({ title = "", columns = [], rows = [] }) {
  const head = columns
    .map((col) => `<th class="${col.numeric ? "has-text-right" : ""}">${escapeHtml(col.label)}</th>`)
    .join("");

  const body = rows
    .map(
      (row) => `<tr>${columns
        .map((col) => `<td class="${col.numeric ? "has-text-right" : ""}">${col.render ? col.render(row) : safeValue(row[col.key])}</td>`)
        .join("")}</tr>`
    )
    .join("");

  return `
    <div class="app-table-block">
      ${title ? `<h3 class="app-table-title">${escapeHtml(title)}</h3>` : ""}
      <div class="app-table-wrap">
        <table class="table is-fullwidth is-striped is-hoverable">
          <thead><tr>${head}</tr></thead>
          <tbody>${body}</tbody>
        </table>
      </div>
    </div>
  `;
}
