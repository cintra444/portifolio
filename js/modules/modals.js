window.PortfolioModules = window.PortfolioModules || {};

window.PortfolioModules.createModalController = function createModalController() {
  const { escapeHtml } = window.PortfolioUtils;

  const projectModal = document.getElementById("project-modal");
  const projectModalBadges = document.getElementById("project-modal-badges");
  const projectModalTitle = document.getElementById("project-modal-title");
  const projectModalBody = document.getElementById("project-modal-body");
  const projectModalClose = document.getElementById("project-modal-close");

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxClose = document.getElementById("lightbox-close");

  let lastTriggerBeforeModal = null;
  let lastTriggerBeforeLightbox = null;

  function syncBodyLock() {
    const anyOpen =
      projectModal?.classList.contains("open") ||
      lightbox?.classList.contains("open");
    document.body.classList.toggle("modal-open", Boolean(anyOpen));
  }

  function statusClass(status) {
    if (status === "Finalizado") return "status-finalizado";
    if (status === "Em desenvolvimento") return "status-desenvolvimento";
    return "status-grupo";
  }

  function openLightbox(src, alt, triggerEl) {
    if (!lightbox || !lightboxImg || !src) return;
    lastTriggerBeforeLightbox = triggerEl || document.activeElement;
    lightboxImg.src = src;
    lightboxImg.alt = alt || "Imagem ampliada do projeto";
    lightbox.classList.add("open");
    syncBodyLock();
    lightboxClose?.focus();
  }

  function closeLightbox() {
    if (!lightbox || !lightbox.classList.contains("open")) return;
    lightbox.classList.remove("open");
    lightboxImg.src = "";
    syncBodyLock();
    if (lastTriggerBeforeLightbox && typeof lastTriggerBeforeLightbox.focus === "function") {
      lastTriggerBeforeLightbox.focus();
    }
    lastTriggerBeforeLightbox = null;
  }

  function openProjectModal(project, triggerEl) {
    if (!projectModal || !project) return;
    lastTriggerBeforeModal = triggerEl || document.activeElement;

    const detalhes = project.detalhes || {};
    const categorias = (project.categoria || []).join(" • ");

    projectModalBadges.innerHTML = `
      <span class="status-badge ${statusClass(project.status)}">${escapeHtml(project.status)}</span>
      <span class="category-tag">${escapeHtml(categorias)}</span>
    `;
    projectModalTitle.textContent = project.nome;

    const galleryHtml =
      Array.isArray(project.imagens) && project.imagens.length
        ? `
          <div class="modal-block">
            <h4>Capturas de tela</h4>
            <div class="modal-gallery">
              ${project.imagens
                .map(
                  (img) => `
                  <button type="button" data-lightbox-src="${escapeHtml(img.src)}" data-lightbox-alt="${escapeHtml(img.alt)}">
                    <img src="${escapeHtml(img.src)}" alt="${escapeHtml(img.alt)}" loading="lazy" />
                  </button>`
                )
                .join("")}
            </div>
          </div>`
        : "";

    const featuresHtml =
      Array.isArray(detalhes.funcionalidades) && detalhes.funcionalidades.length
        ? `
          <div class="modal-block">
            <h4>Principais funcionalidades</h4>
            <ul>
              ${detalhes.funcionalidades.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
            </ul>
          </div>`
        : "";

    const actions = [];
    if (project.urlDemo) {
      const targetAttr = project.demoMesmaAba ? "" : ' target="_blank" rel="noopener noreferrer"';
      actions.push(
        `<a class="btn btn-primary btn-sm" href="${escapeHtml(project.urlDemo)}"${targetAttr}>
          <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
          ${escapeHtml(project.demoLabel || "Ver demonstração")}
        </a>`
      );
    }

    if (!project.repoPrivado && project.urlRepositorio) {
      actions.push(
        `<a class="btn btn-secondary btn-sm" href="${escapeHtml(project.urlRepositorio)}" target="_blank" rel="noopener noreferrer">
          <i class="fa-brands fa-github" aria-hidden="true"></i>
          ${escapeHtml(project.labelRepositorioPrincipal || "Ver código")}
        </a>`
      );
    }

    if (!project.repoPrivado && project.urlRepositorioSecundario) {
      actions.push(
        `<a class="btn btn-secondary btn-sm" href="${escapeHtml(project.urlRepositorioSecundario)}" target="_blank" rel="noopener noreferrer">
          <i class="fa-brands fa-github" aria-hidden="true"></i>
          ${escapeHtml(project.labelRepositorioSecundario || "Repositório complementar")}
        </a>`
      );
    }

    projectModalBody.innerHTML = `
      <div class="modal-block">
        <h4>Visão geral</h4>
        <p>${escapeHtml(detalhes.visaoGeral || project.descricao)}</p>
      </div>
      ${
        detalhes.problema
          ? `<div class="modal-block"><h4>Problema que resolve</h4><p>${escapeHtml(detalhes.problema)}</p></div>`
          : ""
      }
      ${
        detalhes.objetivo
          ? `<div class="modal-block"><h4>Objetivo</h4><p>${escapeHtml(detalhes.objetivo)}</p></div>`
          : ""
      }
      ${featuresHtml}
      ${
        detalhes.arquitetura
          ? `<div class="modal-block"><h4>Arquitetura</h4><p>${escapeHtml(detalhes.arquitetura)}</p></div>`
          : ""
      }
      <div class="modal-block">
        <h4>Tecnologias</h4>
        <div class="project-stacks">
          ${project.tecnologias.map((tech) => `<span class="chip">${escapeHtml(tech)}</span>`).join("")}
        </div>
      </div>
      ${galleryHtml}
      ${
        detalhes.observacao
          ? `<p class="modal-note"><i class="fa-solid fa-circle-info" aria-hidden="true"></i> ${escapeHtml(detalhes.observacao)}</p>`
          : ""
      }
      ${actions.length ? `<div class="modal-footer-actions">${actions.join("")}</div>` : ""}
    `;

    projectModalBody.querySelectorAll("[data-lightbox-src]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openLightbox(btn.dataset.lightboxSrc, btn.dataset.lightboxAlt, btn);
      });
    });

    projectModal.classList.add("open");
    syncBodyLock();
    projectModalClose?.focus();
  }

  function closeProjectModal() {
    if (!projectModal || !projectModal.classList.contains("open")) return;
    projectModal.classList.remove("open");
    syncBodyLock();
    if (lastTriggerBeforeModal && typeof lastTriggerBeforeModal.focus === "function") {
      lastTriggerBeforeModal.focus();
    }
    lastTriggerBeforeModal = null;
  }

  projectModalClose?.addEventListener("click", closeProjectModal);
  projectModal?.addEventListener("click", (event) => {
    if (event.target === projectModal) closeProjectModal();
  });

  lightboxClose?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", (event) => {
    if (event.target === lightbox || event.target === lightboxImg) closeLightbox();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (lightbox?.classList.contains("open")) {
      closeLightbox();
      return;
    }
    if (projectModal?.classList.contains("open")) {
      closeProjectModal();
    }
  });

  return {
    openProjectModal,
    openLightbox,
    statusClass
  };
};
