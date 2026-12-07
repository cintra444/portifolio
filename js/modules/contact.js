window.PortfolioModules = window.PortfolioModules || {};

window.PortfolioModules.initContact = function initContact() {
  const form = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");
  const copyEmailBtn = document.getElementById("copy-email-btn");

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = copyEmailBtn.dataset.copyEmail;
      if (!email) return;
      try {
        await navigator.clipboard.writeText(email);
        const originalText = copyEmailBtn.textContent;
        copyEmailBtn.textContent = "Copiado!";
        setTimeout(() => {
          copyEmailBtn.textContent = originalText;
        }, 2200);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  if (!form || !formStatus) return;

  let lastSentAt = 0;

  function setFeedback(type, message) {
    formStatus.textContent = message;
    formStatus.className = `form-feedback ${type}`;
  }

  function clearFieldErrors() {
    form.querySelectorAll("[aria-invalid]").forEach((el) => {
      el.removeAttribute("aria-invalid");
    });
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    clearFieldErrors();

    const honeypot = document.getElementById("website");
    if (honeypot && honeypot.value.trim() !== "") {
      return;
    }

    const nomeInput = document.getElementById("nome");
    const emailInput = document.getElementById("email");
    const assuntoInput = document.getElementById("assunto");
    const mensagemInput = document.getElementById("mensagem");

    const nome = nomeInput.value.trim();
    const email = emailInput.value.trim();
    const assunto = assuntoInput ? assuntoInput.value.trim() : "";
    const mensagem = mensagemInput.value.trim();

    if (nome.length < 2) {
      nomeInput.setAttribute("aria-invalid", "true");
      nomeInput.focus();
      setFeedback("error", "Por favor, informe seu nome (mínimo de 2 caracteres).");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      emailInput.setAttribute("aria-invalid", "true");
      emailInput.focus();
      setFeedback("error", "Por favor, insira um e-mail válido.");
      return;
    }

    if (mensagem.length < 10) {
      mensagemInput.setAttribute("aria-invalid", "true");
      mensagemInput.focus();
      setFeedback("error", "Escreva uma mensagem com pelo menos 10 caracteres.");
      return;
    }

    const now = Date.now();
    if (now - lastSentAt < 15000) {
      setFeedback("error", "Aguarde alguns segundos antes de enviar outra mensagem.");
      return;
    }

    if (typeof window.emailjs === "undefined") {
      setFeedback(
        "error",
        "Serviço de envio indisponível no momento. Utilize o e-mail cintra.eber@gmail.com."
      );
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalHtml = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> Enviando...';
    submitBtn.disabled = true;

    const templateParams = {
      from_name: nome,
      from_email: email,
      subject: assunto || "Contato pelo Portfólio",
      message: assunto ? `[Assunto: ${assunto}]\n\n${mensagem}` : mensagem
    };

    window.emailjs
      .send("service_0vp9zkg", "template_qxcsrp2", templateParams)
      .then(() => {
        lastSentAt = Date.now();
        setFeedback(
          "success",
          "Mensagem enviada com sucesso! Obrigado pelo contato, responderei em breve."
        );
        form.reset();
      })
      .catch((error) => {
        console.error("Erro ao enviar mensagem:", error);
        setFeedback(
          "error",
          "Não foi possível enviar sua mensagem agora. Tente novamente ou envie para cintra.eber@gmail.com."
        );
      })
      .finally(() => {
        submitBtn.innerHTML = originalHtml;
        submitBtn.disabled = false;
      });
  });
};
