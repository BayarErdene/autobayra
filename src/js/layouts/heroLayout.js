// Дэвсгэр зурагтай (машины зурагтай) hero хэсэг.
// size: "large" (нүүр хуудас) | "small" (дотоод хуудас)
export function renderHero({ badge = "", title = "", subtitle = "", actions = "", size = "small" }) {
  return `
    <section class="app-hero is-${size}">
      <div class="container">
        <div class="app-hero-content">
          ${badge ? `<span class="app-badge">${badge}</span>` : ""}
          <h1 class="app-hero-title">${title}</h1>
          ${subtitle ? `<p class="app-hero-subtitle">${subtitle}</p>` : ""}
          ${actions ? `<div class="app-hero-actions">${actions}</div>` : ""}
        </div>
      </div>
    </section>
  `;
}
