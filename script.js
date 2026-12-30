(function () {
  var toggle = document.querySelector(".nav-toggle");
  var menu = document.getElementById("menu-mobile");
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var open = menu.hasAttribute("hidden");
      if (open) menu.removeAttribute("hidden");
      else menu.setAttribute("hidden", "");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        menu.setAttribute("hidden", "");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  var form = document.getElementById("form-interesse");
  var feedback = document.getElementById("form-feedback");
  if (!form || !feedback) return;
  var submitBtn = form.querySelector('button[type="submit"]');

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var nome = form.nome.value.trim();
    var escritorio = form.escritorio.value.trim();
    var perfil = form.perfil.value;
    var email = form.email.value.trim();
    feedback.hidden = false;

    if (!nome || !escritorio || !perfil || !email || email.indexOf("@") === -1) {
      feedback.textContent = "Preencha nome, escritório, atuação e um e-mail válido para enviar.";
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Enviando...";
    }
    feedback.textContent = "Enviando sua solicitação...";

    var endpoint = form.getAttribute("data-ajax-action") || "https://api.web3forms.com/submit";
    var formData = new FormData(form);
    var payload = {};
    formData.forEach(function (value, key) {
      payload[key] = value;
    });
    if (typeof payload.botcheck === "undefined") {
      payload.botcheck = false;
    }

    fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: JSON.stringify(payload)
    })
      .then(function (response) {
        if (!response.ok) throw new Error("HTTP " + response.status);
        return response.json();
      })
      .then(function (data) {
        if (data && (data.success === "true" || data.success === true)) {
          feedback.textContent = "Recebemos seu interesse. Nossa equipe retornará pelo e-mail informado.";
          form.reset();
        } else {
          feedback.textContent = "Não foi possível enviar pelo formulário agora. Escreva diretamente para contato@ideia.log.br.";
        }
      })
      .catch(function () {
        feedback.textContent = "Não foi possível enviar pelo formulário agora. Escreva diretamente para contato@ideia.log.br.";
      })
      .finally(function () {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = "Enviar interesse";
        }
      });
  });
})();
