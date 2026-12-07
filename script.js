(function () {
  var root = document.documentElement;
  var themeToggle = document.getElementById("theme-toggle");
  var copyEmailBtn = document.getElementById("copy-email-btn");
  var copyEmailLabel = document.getElementById("copy-email-label");
  var printButtons = [
    document.getElementById("print-cv-btn"),
    document.getElementById("hero-print-btn"),
    document.getElementById("footer-print-btn")
  ];
  var filterButtons = document.querySelectorAll(".filter-pill");
  var skillCards = document.querySelectorAll(".skill-card");
  var focusButtons = document.querySelectorAll(".focus-btn");
  var leadTi = document.getElementById("summary-lead-ti");
  var leadAdmin = document.getElementById("summary-lead-admin");
  var heroRoleText = document.getElementById("hero-role-text");

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", nextTheme);
      try {
        localStorage.setItem("cv-theme", nextTheme);
      } catch (e) {}
    });
  }

  if (copyEmailBtn && copyEmailLabel) {
    copyEmailBtn.addEventListener("click", function () {
      var email = copyEmailBtn.getAttribute("data-email") || "sdbernalg004@gmail.com";
      var markCopied = function () {
        copyEmailBtn.classList.add("is-copied");
        copyEmailLabel.textContent = "¡Copiado!";
        setTimeout(function () {
          copyEmailBtn.classList.remove("is-copied");
          copyEmailLabel.textContent = "Copiar";
        }, 2000);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(markCopied).catch(function () {
          fallbackCopy(email, markCopied);
        });
      } else {
        fallbackCopy(email, markCopied);
      }
    });
  }

  function fallbackCopy(text, onDone) {
    var input = document.createElement("textarea");
    input.value = text;
    input.style.position = "fixed";
    input.style.opacity = "0";
    document.body.appendChild(input);
    input.select();
    try {
      document.execCommand("copy");
      onDone();
    } catch (e) {}
    document.body.removeChild(input);
  }

  printButtons.forEach(function (btn) {
    if (btn) {
      btn.addEventListener("click", function () {
        window.print();
      });
    }
  });

  filterButtons.forEach(function (pill) {
    pill.addEventListener("click", function () {
      var selected = pill.getAttribute("data-filter");
      filterButtons.forEach(function (b) {
        b.classList.toggle("is-active", b === pill);
      });
      skillCards.forEach(function (card) {
        var cat = card.getAttribute("data-category");
        card.classList.toggle("is-hidden", selected !== "all" && cat !== selected);
      });
    });
  });

  focusButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var target = btn.getAttribute("data-focus-target") || "ti";
      root.setAttribute("data-focus", target);
      focusButtons.forEach(function (b) {
        b.classList.toggle("is-active", b === btn);
      });
      if (leadTi && leadAdmin) {
        leadTi.classList.toggle("is-hidden", target !== "ti");
        leadAdmin.classList.toggle("is-hidden", target !== "admin");
      }
      if (heroRoleText) {
        heroRoleText.textContent =
          target === "admin"
            ? "Ingeniero en Computación · Gestión Administrativa, Control Escolar y Apoyo Digital"
            : "Ingeniero en Computación · Desarrollador Backend & Full-Stack · Soporte Técnico TI";
      }
    });
  });
})();
