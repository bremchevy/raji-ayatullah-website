(function () {
  "use strict";

  var root = document.documentElement;
  var themeToggle = document.getElementById("theme-toggle");
  var metaTheme = document.getElementById("meta-theme-color");
  var liveStatus = document.getElementById("live-status");

  function announce(msg) {
    if (!liveStatus) return;
    liveStatus.textContent = "";
    window.setTimeout(function () {
      liveStatus.textContent = msg;
    }, 20);
  }

  function applyTheme(theme, persist) {
    root.setAttribute("data-theme", theme);
    if (metaTheme) {
      metaTheme.setAttribute("content", theme === "dark" ? "#0d0f13" : "#f9f9f7");
    }
    if (themeToggle) {
      themeToggle.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
      themeToggle.setAttribute(
        "aria-label",
        theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
      );
    }
    if (persist) {
      try {
        localStorage.setItem("ra-theme", theme);
      } catch (e) {}
    }
  }

  var initialTheme = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  applyTheme(initialTheme, false);

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.classList.add("theme-switching");
      applyTheme(next, true);
      void root.offsetHeight;
      root.classList.remove("theme-switching");
      announce("Switched to " + next + " theme");
    });
  }

  // Copy email buttons
  var copyButtons = document.querySelectorAll("[data-copy]");
  copyButtons.forEach(function (btn) {
    var defaultLabel = btn.textContent;
    btn.addEventListener("click", function () {
      var value = btn.getAttribute("data-copy");
      if (!value) return;

      function onCopied() {
        btn.textContent = "Copied";
        announce("Email address copied to clipboard");
        window.setTimeout(function () {
          btn.textContent = defaultLabel;
        }, 1800);
      }

      function onCopyFailed() {
        btn.textContent = "Copy failed";
        announce("Could not copy email address");
        window.setTimeout(function () {
          btn.textContent = defaultLabel;
        }, 1800);
      }

      function fallbackCopy() {
        var input = document.createElement("textarea");
        input.value = value;
        input.setAttribute("readonly", "");
        input.style.position = "fixed";
        input.style.opacity = "0";
        document.body.appendChild(input);
        input.select();
        var copied = false;
        try {
          copied = Boolean(document.execCommand("copy"));
        } catch (e) {
          copied = false;
        }
        document.body.removeChild(input);
        if (copied) {
          onCopied();
        } else {
          onCopyFailed();
        }
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(onCopied).catch(fallbackCopy);
      } else {
        fallbackCopy();
      }
    });
  });

  // Subtle cursor-follow on the isometric RA mark (respects reduced motion)
  var reducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var stage = document.getElementById("hero-stage");
  var isoWrap = document.getElementById("iso-wrap");
  var coordsEl = document.getElementById("cursor-coords");

  if (!reducedMotion && stage && isoWrap) {
    var rafId = 0;
    var targetX = 0;
    var targetY = 0;

    stage.addEventListener("pointermove", function (event) {
      if (event.pointerType === "touch") return;
      var rect = stage.getBoundingClientRect();
      var nx = (event.clientX - rect.left) / rect.width - 0.5;
      var ny = (event.clientY - rect.top) / rect.height - 0.5;
      targetX = nx * 10;
      targetY = ny * 7;

      if (coordsEl) {
        var px = Math.max(0, Math.round(event.clientX - rect.left));
        var py = Math.max(0, Math.round(event.clientY - rect.top));
        coordsEl.textContent =
          "X:" +
          String(px).padStart(3, "0") +
          " Y:" +
          String(py).padStart(3, "0") +
          " · ISO 30°";
      }

      if (!rafId) {
        rafId = window.requestAnimationFrame(function () {
          isoWrap.style.transform =
            "translate3d(" + targetX.toFixed(2) + "px, " + targetY.toFixed(2) + "px, 0)";
          rafId = 0;
        });
      }
    });

    stage.addEventListener("pointerleave", function () {
      targetX = 0;
      targetY = 0;
      isoWrap.style.transform = "translate3d(0, 0, 0)";
      if (coordsEl) {
        coordsEl.textContent = "ISO 30° · SCALE 1:1";
      }
    });
  }
})();
