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

  // Replay signature animation on tap/click or hover after resting (respects reduced motion)
  var reducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var stage = document.getElementById("hero-stage");
  var sigWrap = document.getElementById("sig-wrap");

  if (!reducedMotion && stage && sigWrap) {
    var ANIMATION_MS = 3250;
    var readyAt = Date.now() + ANIMATION_MS;

    stage.setAttribute("role", "button");
    stage.setAttribute("tabindex", "0");
    stage.setAttribute("aria-label", "Replay Raji signature animation");
    stage.setAttribute("title", "Click, tap, or press Enter to replay signature");

    function replaySignature() {
      sigWrap.classList.add("sig-reset");
      void sigWrap.offsetWidth;
      sigWrap.classList.remove("sig-reset");
      readyAt = Date.now() + ANIMATION_MS;
    }

    stage.addEventListener("click", replaySignature);

    stage.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        replaySignature();
      }
    });

    stage.addEventListener("pointerenter", function (event) {
      if (event.pointerType === "touch") return;
      if (Date.now() >= readyAt) {
        replaySignature();
      }
    });
  }
})();
