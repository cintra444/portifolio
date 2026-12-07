window.PortfolioModules = window.PortfolioModules || {};

window.PortfolioModules.initSkills = function initSkills() {
  const container = document.getElementById("skills-grid");
  const skills = window.PortfolioData?.skills || [];
  const { escapeHtml } = window.PortfolioUtils;

  if (!container) return;

  container.innerHTML = skills
    .map(
      (group) => `
        <article class="skill-group-card">
          <div class="skill-group-head">
            <span class="skill-group-icon" aria-hidden="true">
              <i class="fa-solid ${escapeHtml(group.icone)}"></i>
            </span>
            <h3 class="skill-group-title">${escapeHtml(group.grupo)}</h3>
          </div>
          <div class="skill-chips">
            ${group.itens
              .map(
                (item) => `
                  <span class="skill-chip">
                    <i class="${escapeHtml(item.icone)}" aria-hidden="true"></i>
                    ${escapeHtml(item.nome)}
                  </span>`
              )
              .join("")}
          </div>
        </article>`
    )
    .join("");
};
