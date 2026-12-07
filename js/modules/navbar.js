window.PortfolioModules = window.PortfolioModules || {};

window.PortfolioModules.initNavbar = function initNavbar() {
  const siteHeader = document.querySelector(".site-header");
  const mobileMenuBtn = document.getElementById("mobile-menu");
  const navList = document.getElementById("nav-list");
  const navLinks = Array.from(document.querySelectorAll('.nav-list a[href^="#"]'));
  const anchorLinks = Array.from(document.querySelectorAll('a[href^="#"]'));
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const { prefersReducedMotion } = window.PortfolioUtils;
  let lastScrollY = window.scrollY;

  function setMenuOpen(isOpen) {
    if (!navList || !mobileMenuBtn) return;
    navList.classList.toggle("open", isOpen);
    document.body.classList.toggle("menu-open", isOpen);
    mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
    mobileMenuBtn.setAttribute(
      "aria-label",
      isOpen ? "Fechar menu de navegação" : "Abrir menu de navegação"
    );
    const icon = mobileMenuBtn.querySelector("i");
    if (icon) {
      icon.className = isOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars";
    }
  }

  if (mobileMenuBtn && navList) {
    mobileMenuBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      setMenuOpen(!navList.classList.contains("open"));
    });

    document.addEventListener("click", (event) => {
      if (
        navList.classList.contains("open") &&
        !navList.contains(event.target) &&
        !mobileMenuBtn.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navList.classList.contains("open")) {
        setMenuOpen(false);
        mobileMenuBtn.focus();
      }
    });
  }

  anchorLinks.forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const targetId = anchor.getAttribute("href");
      if (!targetId || targetId === "#") return;
      const target = document.querySelector(targetId);
      if (!target) return;

      event.preventDefault();
      const offsetTop = Math.max(0, target.offsetTop - 78);
      window.scrollTo({
        top: offsetTop,
        behavior: prefersReducedMotion() ? "auto" : "smooth"
      });

      if (window.innerWidth <= 768) {
        setMenuOpen(false);
      }
    });
  });

  function updateActiveLink() {
    if (!sections.length) return;
    const scrollPosition = window.scrollY + 130;
    let currentId = sections[0].id;

    sections.forEach((section) => {
      if (scrollPosition >= section.offsetTop) {
        currentId = section.id;
      }
    });

    navLinks.forEach((link) => {
      const isCurrent = link.getAttribute("href") === `#${currentId}`;
      link.classList.toggle("active", isCurrent);
      if (isCurrent) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function updateSmartSticky() {
    if (!siteHeader) return;
    const currentScrollY = window.scrollY;
    const isMenuOpen = navList?.classList.contains("open");

    if (currentScrollY <= 80 || isMenuOpen) {
      siteHeader.classList.remove("nav-hidden");
      lastScrollY = currentScrollY;
      return;
    }

    if (Math.abs(currentScrollY - lastScrollY) < 8) {
      return;
    }

    if (currentScrollY > lastScrollY && currentScrollY > 110) {
      siteHeader.classList.add("nav-hidden");
    } else if (currentScrollY < lastScrollY) {
      siteHeader.classList.remove("nav-hidden");
    }

    lastScrollY = currentScrollY;
  }

  function handleScroll() {
    updateActiveLink();
    updateSmartSticky();
  }

  updateActiveLink();
  window.addEventListener("scroll", handleScroll, { passive: true });
};
