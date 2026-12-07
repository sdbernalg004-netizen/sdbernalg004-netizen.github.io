(function () {
  var root = document.documentElement;
  var themeToggle = document.getElementById("theme-toggle");
  var copyEmailBtn = document.getElementById("copy-email-btn");
  var copyEmailLabel = document.getElementById("copy-email-label");
  var printBtn = document.getElementById("print-cv-btn");
  var focusTabs = document.querySelectorAll(".seg-btn");
  var leadTi = document.getElementById("summary-lead-ti");
  var leadAdmin = document.getElementById("summary-lead-admin");
  var heroRoleText = document.getElementById("hero-role-text");

  function syncThemeLabel() {
    if (!themeToggle) return;
    themeToggle.textContent =
      root.getAttribute("data-theme") === "dark" ? "Tema claro" : "Tema oscuro";
  }

  syncThemeLabel();

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", nextTheme);
      syncThemeLabel();
      try {
        localStorage.setItem("cv-theme", nextTheme);
      } catch (e) {}
    });
  }

  if (copyEmailBtn && copyEmailLabel) {
    copyEmailBtn.addEventListener("click", function () {
      var email = copyEmailBtn.getAttribute("data-email") || "sdbernalg004@gmail.com";
      var done = function () {
        copyEmailBtn.classList.add("is-copied");
        copyEmailLabel.textContent = "Copiado";
        setTimeout(function () {
          copyEmailBtn.classList.remove("is-copied");
          copyEmailLabel.textContent = "Copiar";
        }, 1800);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(done).catch(function () {
          fallbackCopy(email, done);
        });
      } else {
        fallbackCopy(email, done);
      }
    });
  }

  function fallbackCopy(text, onDone) {
    var area = document.createElement("textarea");
    area.value = text;
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand("copy");
      onDone();
    } catch (e) {}
    document.body.removeChild(area);
  }

  if (printBtn) {
    printBtn.addEventListener("click", function () {
      window.print();
    });
  }

  focusTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      var target = tab.getAttribute("data-focus-target") || "ti";
      root.setAttribute("data-focus", target);
      focusTabs.forEach(function (t) {
        t.classList.toggle("is-active", t === tab);
      });
      if (leadTi && leadAdmin) {
        leadTi.classList.toggle("is-hidden", target !== "ti");
        leadAdmin.classList.toggle("is-hidden", target !== "admin");
      }
      if (heroRoleText) {
        heroRoleText.textContent =
          target === "admin"
            ? "Gestión Administrativa, Control Escolar y Apoyo Digital"
            : "Desarrollo de Software, Bases de Datos y Soporte Técnico TI";
      }
    });
  });
})();
