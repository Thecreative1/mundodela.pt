// Formulários do site (contacto/ e adicionar-salao/): mensagens de validação, envio e confirmação, sem sair da página.
// Os textos vêm do HTML: data-falta e data-invalido em cada campo, data-enviada e data-falhou no formulário.
// A confirmação só aparece quando o envio foi aceite; se falhar, o que a pessoa escreveu fica no formulário.
(() => {
  "use strict";
  const form = document.querySelector("[data-formulario]");
  if (!form) return;
  const status = form.querySelector("[data-estado]");
  const button = form.querySelector("button[type=submit]");
  const say = (text) => { status.hidden = false; status.textContent = text; };

  for (const field of form.querySelectorAll("[data-falta]")) {
    field.addEventListener("invalid", () => {
      field.setCustomValidity(field.validity.valueMissing ? field.dataset.falta : field.dataset.invalido || "");
    });
    field.addEventListener("input", () => field.setCustomValidity(""));
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (button.disabled) return;
    button.disabled = true;
    say("A enviar…");
    try {
      const response = await fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
      const result = await response.json().catch(() => ({}));
      if (response.ok && result.ok) {
        form.reset();
        say(form.dataset.enviada);
        // Só a contagem, sem dados da pessoa: formulario/contacto ou formulario/adicionar-salao.
        window.goatcounter?.count?.({ path: "formulario/" + location.pathname.split("/").filter(Boolean).pop(), title: "Formulário enviado", event: true });
      } else {
        const email = (result.errors || []).some((error) => error.field === "email");
        say(form.dataset.falhou + (email
          ? " Confirma o teu email e tenta novamente."
          : " Tenta novamente dentro de alguns minutos. O que escreveste continua aqui."));
      }
    } catch {
      say(form.dataset.falhou + " Verifica a tua ligação à Internet e tenta novamente. O que escreveste continua aqui.");
    }
    button.disabled = false;
  });
})();
