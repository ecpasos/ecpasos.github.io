(function () {
  "use strict";

  // Project console: tabs on wide screens, a plain stacked list otherwise.
  function initConsole() {
    var root = document.querySelector("[data-console]");
    if (!root || !window.matchMedia) {
      return;
    }
    var tabs = Array.prototype.slice.call(root.querySelectorAll('[role="tab"]'));
    var panels = tabs.map(function (tab) {
      return document.getElementById(tab.getAttribute("aria-controls"));
    });
    var wide = window.matchMedia("(min-width: 60rem)");
    var current = 0;

    function render() {
      root.classList.toggle("is-tabbed", wide.matches);
      tabs.forEach(function (tab, i) {
        var on = i === current;
        tab.setAttribute("aria-selected", on ? "true" : "false");
        tab.tabIndex = on ? 0 : -1;
        panels[i].hidden = wide.matches && !on;
        if (wide.matches) {
          panels[i].setAttribute("role", "tabpanel");
        } else {
          panels[i].removeAttribute("role");
        }
      });
    }

    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () {
        current = i;
        render();
      });
      tab.addEventListener("keydown", function (event) {
        var last = tabs.length - 1;
        var next = {
          ArrowDown: i === last ? 0 : i + 1,
          ArrowUp: i === 0 ? last : i - 1,
          Home: 0,
          End: last
        }[event.key];
        if (next === undefined) {
          return;
        }
        event.preventDefault();
        current = next;
        render();
        tabs[next].focus();
      });
    });

    if (wide.addEventListener) {
      wide.addEventListener("change", render);
    }
    render();
  }

  function copyTextFallback(text) {
    var input = document.createElement("input");
    input.type = "text";
    input.value = text;
    input.setAttribute("readonly", "");
    input.style.position = "absolute";
    input.style.left = "-9999px";
    document.body.appendChild(input);
    input.select();
    var ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (err) {
      ok = false;
    }
    document.body.removeChild(input);
    return ok;
  }

  function initCopyButtons() {
    var copyButtons = document.querySelectorAll("[data-copy-email]");
    if (!copyButtons.length) {
      return;
    }

    copyButtons.forEach(function (btn) {
      var defaultLabel = btn.textContent;
      var resetTimer = null;

      btn.addEventListener("click", function () {
        var email = btn.getAttribute("data-copy-email");
        if (!email) {
          return;
        }

        var showConfirmation = function (succeeded) {
          if (resetTimer) {
            window.clearTimeout(resetTimer);
          }
          btn.textContent = succeeded ? "Copied " + email : "Copy failed — use " + email;
          resetTimer = window.setTimeout(function () {
            btn.textContent = defaultLabel;
          }, 2400);
        };

        if (navigator.clipboard && window.isSecureContext) {
          navigator.clipboard.writeText(email).then(
            function () {
              showConfirmation(true);
            },
            function () {
              showConfirmation(copyTextFallback(email));
            }
          );
        } else {
          showConfirmation(copyTextFallback(email));
        }
      });
    });
  }

  function initPrintButtons() {
    var printButtons = document.querySelectorAll("[data-print-resume]");
    printButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        window.print();
      });
    });
  }

  initConsole();
  initCopyButtons();
  initPrintButtons();
})();
