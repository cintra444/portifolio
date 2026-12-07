window.PortfolioModules = window.PortfolioModules || {};

window.PortfolioModules.initTheme = function initTheme() {
  const toggleBtn = document.getElementById("theme-toggle");
  const icon = toggleBtn?.querySelector("i");
  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

  function applyTheme(isDark) {
    document.body.classList.toggle("dark-mode", isDark);
    if (toggleBtn) {
      toggleBtn.setAttribute("aria-pressed", String(isDark));
      toggleBtn.setAttribute(
        "aria-label",
        isDark ? "Ativar tema claro" : "Ativar tema escuro"
      );
      toggleBtn.setAttribute(
        "title",
        isDark ? "Ativar tema claro" : "Ativar tema escuro"
      );
    }
    if (icon) {
      icon.className = isDark ? "fa-solid fa-sun" : "fa-solid fa-moon";
    }
  }

  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark" || savedTheme === "light") {
    applyTheme(savedTheme === "dark");
  } else {
    applyTheme(mediaQuery.matches);
  }

  // Acompanha alterações do sistema apenas enquanto não houver preferência salva
  if (mediaQuery.addEventListener) {
    mediaQuery.addEventListener("change", (event) => {
      if (!localStorage.getItem("theme")) {
        applyTheme(event.matches);
      }
    });
  }

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const nextDark = !document.body.classList.contains("dark-mode");
      applyTheme(nextDark);
      localStorage.setItem("theme", nextDark ? "dark" : "light");
    });
  }
};
