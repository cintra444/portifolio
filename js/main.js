document.addEventListener("DOMContentLoaded", () => {
  const modules = window.PortfolioModules || {};
  const { prefersReducedMotion } = window.PortfolioUtils || {
    prefersReducedMotion: () => false
  };

  modules.initTheme?.();
  modules.initNavbar?.();

  const modalController = modules.createModalController?.();
  if (modalController) {
    modules.initProjects?.(modalController);
  }

  modules.initSkills?.();
  modules.initContact?.();

  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const revealTargets = document.querySelectorAll(
    ".hero-card, .section-header, .featured-project, .project-card, .skill-group-card, .about-story, .differentials-panel, .education-card, .contact-info-card, .contact-form-card"
  );

  if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
    revealTargets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  revealTargets.forEach((el) => el.classList.add("reveal"));

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.06, rootMargin: "0px 0px -4% 0px" }
  );

  revealTargets.forEach((el) => observer.observe(el));
});
