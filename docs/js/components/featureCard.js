// Үйлчилгээний карт (icon + гарчиг + текст + холбоос)
export function renderFeatureCard({ icon, title, text, href = "", linkText = "" }) {
  return `
    <div class="app-card">
      <span class="app-card-icon"><i class="fas ${icon}"></i></span>
      <h3 class="title is-5">${title}</h3>
      <p class="app-card-text">${text}</p>
      ${href ? `<a class="app-card-link" href="${href}">${linkText} <i class="fas fa-arrow-right"></i></a>` : ""}
    </div>
  `;
}

// Жижиг мэдээллийн карт (icon + гарчиг + текст), холбоосгүй
export function renderInfoCard({ icon, title, text }) {
  return `
    <div class="app-info-card">
      <span class="app-info-icon"><i class="fas ${icon}"></i></span>
      <div>
        <h4 class="app-info-title">${title}</h4>
        <p class="app-info-text">${text}</p>
      </div>
    </div>
  `;
}
