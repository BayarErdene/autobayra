// <section id="...">
//   hero (header)
//   <div class="section"><div class="container"> content </div></div>
// </section>
export function renderPageLayout({ id = "", header = "", content = "", sectionClass = "section" }) {
  return `
    <section ${id ? `id="${id}"` : ""} class="app-page">
      ${header}
      <div class="${sectionClass}">
        <div class="container">
          ${content}
        </div>
      </div>
    </section>
  `;
}

// Хуудас доторх хэсгийн гарчиг
export function renderSectionTitle(title, subtitle = "") {
  return `
    <div class="app-section-title">
      <h2 class="title is-4">${title}</h2>
      ${subtitle ? `<p class="subtitle is-6">${subtitle}</p>` : ""}
    </div>
  `;
}
