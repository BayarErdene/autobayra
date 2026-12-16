let escHandler = null; // хуудсыг дахин зурах бүрд давхар бүртгэхгүйн тулд хадгална

// Sidebar-ыг нээх / хаах үйл явдлууд
export function bindSidebar() {
  const sidebar = document.getElementById("catalogSidebar");
  const overlay = document.getElementById("sidebarOverlay");

  function setOpen(isOpen) {
    sidebar?.classList.toggle("is-open", isOpen);
    overlay?.classList.toggle("is-open", isOpen);
    document.body.classList.toggle("is-clipped", isOpen);
  }

  document.getElementById("openSidebar")?.addEventListener("click", () => setOpen(true));
  document.getElementById("closeSidebar")?.addEventListener("click", () => setOpen(false));
  overlay?.addEventListener("click", () => setOpen(false));

  if (escHandler) document.removeEventListener("keydown", escHandler);
  escHandler = (event) => {
    if (event.key === "Escape") setOpen(false);
  };
  document.addEventListener("keydown", escHandler);

  window.addEventListener("resize", () => {
    if (window.innerWidth > 1023) setOpen(false);
  });
}

// Улсын нэр дээр дарахад дэд жагсаалтыг нээж / хаана
export function bindListToggle() {
  document.querySelectorAll(".app-group-toggle").forEach((button) => {
    button.addEventListener("click", () => {
      const list = document.querySelector(`[data-sublist="${CSS.escape(button.dataset.group)}"]`);
      list?.classList.toggle("is-hidden");
      button.classList.toggle("is-open");
    });
  });
}
