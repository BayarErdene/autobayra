// Дугаарлагдсан үе шатууд: [{ title, text }]
export function renderSteps(items = []) {
  return `
    <ol class="app-steps">
      ${items
        .map(
          (item, index) => `
        <li class="app-step">
          <span class="app-step-number">${index + 1}</span>
          <h4 class="app-step-title">${item.title}</h4>
          <p class="app-step-text">${item.text}</p>
        </li>`
        )
        .join("")}
    </ol>
  `;
}
