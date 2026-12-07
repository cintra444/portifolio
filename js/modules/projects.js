window.PortfolioModules = window.PortfolioModules || {};

window.PortfolioModules.initProjects = function initProjects(modalController) {
  const projects = window.PortfolioData?.projects || [];
  const { escapeHtml } = window.PortfolioUtils;

  const categoryContainer = document.getElementById("category-filters");
  const statusContainer = document.getElementById("status-filters");
  const resultsCountEl = document.getElementById("projects-count");
  const featuredContainer = document.getElementById("featured-project-container");
  const gridContainer = document.getElementById("projects-grid");
  const emptyStateEl = document.getElementById("projects-empty");
  const resetBtn = document.getElementById("reset-filters-btn");

  if (!gridContainer || !featuredContainer) return;

  const categories = ["Todos", "Full Stack", "Backend", "Frontend", "Mobile"];
  const allStatuses = ["Finalizado", "Em desenvolvimento", "Projeto em grupo"];
  const statuses = [
    "Todos",
    ...allStatuses.filter((status) => projects.some((p) => p.status === status))
  ];

  let selectedCategory = "Todos";
  let selectedStatus = "Todos";

  function buildFilterButtons(container, items, activeValue, onSelect) {
    if (!container) return;
    container.innerHTML = items
      .map(
        (item) => `
          <button
            type="button"
            class="filter-btn${item === activeValue ? " active" : ""}"
            data-filter="${escapeHtml(item)}"
            aria-pressed="${item === activeValue}"
          >
            ${escapeHtml(item)}
          </button>`
      )
      .join("");

    container.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        onSelect(btn.dataset.filter);
      });
    });
  }

  function renderActionLinks(project) {
    const links = [];
    if (project.urlDemo) {
      const targetAttr = project.demoMesmaAba ? "" : ' target="_blank" rel="noopener noreferrer"';
      links.push(
        `<a class="btn btn-primary btn-sm" href="${escapeHtml(project.urlDemo)}"${targetAttr}>
          <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
          ${escapeHtml(project.demoLabel || "Ver demonstração")}
        </a>`
      );
    }

    if (!project.repoPrivado && project.urlRepositorio) {
      links.push(
        `<a class="btn btn-secondary btn-sm" href="${escapeHtml(project.urlRepositorio)}" target="_blank" rel="noopener noreferrer">
          <i class="fa-brands fa-github" aria-hidden="true"></i>
          Ver código
        </a>`
      );
    }
    return links.join("");
  }

  function renderFeaturedProject(project) {
    if (!project) {
      featuredContainer.innerHTML = "";
      return;
    }

    const pillarsHtml = (project.pilares || [])
      .map(
        (p) => `
          <div class="pillar-box">
            <div class="pillar-title"><i class="fa-solid ${escapeHtml(p.icone)}" aria-hidden="true"></i>${escapeHtml(p.titulo)}</div>
            <div class="pillar-text">${escapeHtml(p.texto)}</div>
          </div>`
      )
      .join("");

    const visualHtml = project.imagem
      ? `
        <button type="button" class="featured-gallery-img-btn" data-open-lightbox="${escapeHtml(project.id)}" aria-label="Ampliar imagem do projeto ${escapeHtml(project.nome)}">
          <img src="${escapeHtml(project.imagem)}" alt="Captura do projeto ${escapeHtml(project.nome)}" loading="lazy" />
        </button>
        <p class="visual-caption">Clique na imagem para ampliar</p>`
      : `
        <div class="ecosystem-preview" aria-label="Prévia estrutural do ecossistema Web e Mobile do ServiceGo">
          <div class="device-web">
            <div class="device-web-bar">
              <span class="dot"></span><span class="dot"></span><span class="dot"></span>
              <span>ServiceGo Web • React + Java + PostgreSQL</span>
            </div>
            <div class="device-screen">
              <div class="device-icon-badge"><i class="fa-solid fa-car-side" aria-hidden="true"></i></div>
              <strong>Gestão Financeira e Operacional</strong>
              <span class="pillar-text">Viagens, receitas, despesas e rentabilidade em versão Web e Mobile</span>
            </div>
          </div>
          <div class="device-mobile">
            <div class="device-mobile-notch"></div>
            <div class="device-mobile-body">
              <i class="fa-solid fa-mobile-screen-button" aria-hidden="true"></i>
              <strong>App Mobile</strong>
              <span>React Native</span>
            </div>
          </div>
        </div>
        <p class="visual-caption">Capturas reais da aplicação serão adicionadas em breve</p>`;

    featuredContainer.innerHTML = `
      <article class="featured-project" aria-label="Projeto em destaque: ${escapeHtml(project.nome)}">
        <div class="featured-body">
          <div>
            <div class="featured-badges">
              <span class="featured-tag"><i class="fa-solid fa-star" aria-hidden="true"></i> Projeto em Destaque</span>
              <span class="status-badge ${modalController.statusClass(project.status)}">${escapeHtml(project.status)}</span>
              <span class="category-tag">Web &amp; Mobile</span>
            </div>
            <h3 class="featured-title" style="margin-top: 12px;">${escapeHtml(project.nome)}</h3>
            <p class="featured-desc" style="margin-top: 10px;">${escapeHtml(project.descricao)}</p>
          </div>

          <div class="featured-pillars">${pillarsHtml}</div>

          <div>
            <div class="project-stacks" aria-label="Tecnologias utilizadas">
              ${project.tecnologias.map((t) => `<span class="chip chip-accent">${escapeHtml(t)}</span>`).join("")}
            </div>
          </div>

          <div class="project-links">
            <button type="button" class="btn btn-primary btn-sm" data-open-details="${escapeHtml(project.id)}">
              <i class="fa-solid fa-circle-info" aria-hidden="true"></i>
              Ver detalhes
            </button>
            ${renderActionLinks(project)}
          </div>
        </div>

        <div class="featured-visual">${visualHtml}</div>
      </article>
    `;
  }

  function renderProjectCard(project) {
    const visibleTechs = project.tecnologias.slice(0, 5);
    const remainingCount = project.tecnologias.length - visibleTechs.length;

    return `
      <article class="project-card">
        <div class="project-thumb-wrap">
          <button
            type="button"
            class="project-thumb-btn"
            data-open-lightbox="${escapeHtml(project.id)}"
            aria-label="Ampliar imagem do projeto ${escapeHtml(project.nome)}"
          >
            <img
              src="${escapeHtml(project.imagem)}"
              alt="Captura do projeto ${escapeHtml(project.nome)}"
              class="project-thumb"
              loading="lazy"
            />
          </button>
          <span class="project-zoom-hint" aria-hidden="true"><i class="fa-solid fa-magnifying-glass-plus"></i></span>
        </div>

        <div class="project-card-body">
          <div class="project-meta">
            <span class="status-badge ${modalController.statusClass(project.status)}">${escapeHtml(project.status)}</span>
            <span class="category-tag">${escapeHtml(project.categoria[0])}</span>
          </div>
          <h3 class="project-title">${escapeHtml(project.nome)}</h3>
          <p class="project-desc">${escapeHtml(project.descricao)}</p>
          <div class="project-stacks" aria-label="Tecnologias do projeto">
            ${visibleTechs.map((tech) => `<span class="chip">${escapeHtml(tech)}</span>`).join("")}
            ${remainingCount > 0 ? `<span class="chip">+${remainingCount}</span>` : ""}
          </div>
        </div>

        <div class="project-card-footer">
          <div class="project-links">
            ${renderActionLinks(project)}
          </div>
          <button type="button" class="btn btn-ghost btn-sm" data-open-details="${escapeHtml(project.id)}">
            Detalhes <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
          </button>
        </div>
      </article>
    `;
  }

  function render() {
    buildFilterButtons(categoryContainer, categories, selectedCategory, (cat) => {
      selectedCategory = cat;
      render();
    });

    buildFilterButtons(statusContainer, statuses, selectedStatus, (st) => {
      selectedStatus = st;
      render();
    });

    const matchesFilter = (project) => {
      const catMatch =
        selectedCategory === "Todos" || project.categoria.includes(selectedCategory);
      const statusMatch =
        selectedStatus === "Todos" || project.status === selectedStatus;
      return catMatch && statusMatch;
    };

    const filtered = projects.filter(matchesFilter);
    const featured = filtered.find((p) => p.destaque);
    const regular = filtered.filter((p) => !p.destaque);

    renderFeaturedProject(featured);
    gridContainer.innerHTML = regular.map(renderProjectCard).join("");

    if (resultsCountEl) {
      resultsCountEl.textContent =
        filtered.length === 1
          ? "Exibindo 1 projeto"
          : `Exibindo ${filtered.length} projetos`;
    }

    if (emptyStateEl) {
      emptyStateEl.classList.toggle("visible", filtered.length === 0);
    }

    document.querySelectorAll("[data-open-details]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = projects.find((p) => p.id === btn.dataset.openDetails);
        modalController.openProjectModal(target, btn);
      });
    });

    document.querySelectorAll("[data-open-lightbox]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = projects.find((p) => p.id === btn.dataset.openLightbox);
        if (target?.imagem) {
          modalController.openLightbox(
            target.imagem,
            `Captura do projeto ${target.nome}`,
            btn
          );
        }
      });
    });
  }

  resetBtn?.addEventListener("click", () => {
    selectedCategory = "Todos";
    selectedStatus = "Todos";
    render();
  });

  render();
};
