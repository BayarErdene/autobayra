// "Дараагийн шатанд нэмэгдэнэ" гэх мэт мэдэгдлийн хайрцаг
export function renderNote(text) {
  return `
    <div class="app-note">
      <span class="icon"><i class="fas fa-circle-info"></i></span>
      <span>${text}</span>
    </div>
  `;
}
