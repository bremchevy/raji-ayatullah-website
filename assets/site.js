(function () {
  var root = document.documentElement;
  var body = document.body;
  var themeToggle = document.getElementById("theme-toggle");
  var metaTheme = document.getElementById("meta-theme-color");
  var liveStatus = document.getElementById("live-status");

  var reducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function announce(msg) {
    if (!liveStatus) return;
    liveStatus.textContent = "";
    window.setTimeout(function () {
      liveStatus.textContent = msg;
    }, 20);
  }

  // Theme toggle
  function applyTheme(theme, persist) {
    root.classList.add("theme-switching");
    root.setAttribute("data-theme", theme);
    if (metaTheme) {
      metaTheme.setAttribute("content", theme === "dark" ? "#0d0f13" : "#f9f9f7");
    }
    if (themeToggle) {
      themeToggle.setAttribute("aria-pressed", String(theme === "dark"));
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
    window.requestAnimationFrame(function () {
      root.classList.remove("theme-switching");
    });
  }

  var initialTheme = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  applyTheme(initialTheme, false);

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next, true);
      announce("Switched to " + next + " theme");
    });
  }

  // Copy email buttons with crisp confirmation state
  var copyButtons = document.querySelectorAll("[data-copy]");
  copyButtons.forEach(function (btn) {
    var defaultLabel = btn.textContent.trim();
    var resetTimer = 0;

    function resetSoon() {
      window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(function () {
        btn.textContent = defaultLabel;
        btn.classList.remove("is-copied");
      }, 1900);
    }

    function onCopied() {
      btn.textContent = "Copied ✓";
      btn.classList.add("is-copied");
      announce("Email address copied to clipboard");
      resetSoon();
    }

    function onCopyFailed() {
      btn.textContent = "Copy failed";
      btn.classList.remove("is-copied");
      announce("Could not copy email address");
      resetSoon();
    }

    function fallbackCopy(value) {
      var ta = document.createElement("textarea");
      ta.value = value;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      var copied = false;
      try {
        copied = Boolean(document.execCommand("copy"));
      } catch (e) {
        copied = false;
      }
      document.body.removeChild(ta);
      if (copied) {
        onCopied();
      } else {
        onCopyFailed();
      }
    }

    btn.addEventListener("click", function () {
      var value = btn.getAttribute("data-copy") || "";
      if (!value) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(value)
          .then(onCopied)
          .catch(function () {
            fallbackCopy(value);
          });
      } else {
        fallbackCopy(value);
      }
    });
  });

  // Signature hero replay + subtle cursor coordinates (respects reduced motion)
  var stage = document.getElementById("hero-stage");
  var sigWrap = document.getElementById("sig-wrap");
  var stageCoords = document.getElementById("stage-coords");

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

  if (stage && stageCoords) {
    var coordRaf = 0;
    var lastX = 0;
    var lastY = 0;

    stage.addEventListener("pointermove", function (event) {
      if (event.pointerType === "touch") return;
      var rect = stage.getBoundingClientRect();
      lastX = Math.max(0, Math.min(760, Math.round(((event.clientX - rect.left) / rect.width) * 760)));
      lastY = Math.max(0, Math.min(320, Math.round(((event.clientY - rect.top) / rect.height) * 320)));
      if (!coordRaf) {
        coordRaf = window.requestAnimationFrame(function () {
          stageCoords.textContent =
            "X:" +
            String(lastX).padStart(3, "0") +
            " Y:" +
            String(lastY).padStart(3, "0");
          coordRaf = 0;
        });
      }
    });

    stage.addEventListener("pointerleave", function () {
      stageCoords.textContent = "760 × 320";
    });
  }

  // Global scroll reveals (IntersectionObserver)
  var revealNodes = document.querySelectorAll("[data-reveal]");
  if (!reducedMotion && "IntersectionObserver" in window && revealNodes.length) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-revealed");
          revealObserver.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -40px 0px", threshold: 0.08 }
    );

    revealNodes.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.94) {
        el.classList.add("is-revealed");
      } else {
        revealObserver.observe(el);
      }
    });
  } else {
    revealNodes.forEach(function (el) {
      el.classList.add("is-revealed");
    });
  }

  // Scroll-linked systems: header shadow, progress bar, scrollspy, process timeline fill, back-to-top
  var progressBar = document.getElementById("scroll-progress");
  var backToTop = document.getElementById("back-to-top");
  var processWrap = document.getElementById("process-wrap");
  var processSteps = processWrap ? processWrap.querySelectorAll(".process-step") : [];
  var sectionIds = ["about", "work", "services", "process", "contact"];
  var sections = sectionIds
    .map(function (id) {
      return document.getElementById(id);
    })
    .filter(Boolean);
  var navLinks = document.querySelectorAll(".site-nav a, .mobile-nav a");

  function setActiveNav(activeId) {
    navLinks.forEach(function (link) {
      var isMatch = activeId && link.getAttribute("href") === "#" + activeId;
      link.classList.toggle("is-active", Boolean(isMatch));
      if (isMatch) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  var scrollRaf = 0;
  function onScrollFrame() {
    scrollRaf = 0;
    var scrollY = window.scrollY || window.pageYOffset || 0;
    var docHeight = document.documentElement.scrollHeight - window.innerHeight;
    var ratio = docHeight > 0 ? Math.max(0, Math.min(1, scrollY / docHeight)) : 0;

    body.classList.toggle("is-scrolled", scrollY > 12);

    if (progressBar) {
      progressBar.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
    }

    if (backToTop) {
      backToTop.classList.toggle("is-visible", scrollY > 420);
    }

    // Scrollspy
    var activeId = "";
    var offset = window.innerWidth <= 720 ? 128 : 96;
    if (scrollY + window.innerHeight >= document.documentElement.scrollHeight - 24) {
      activeId = sectionIds[sectionIds.length - 1];
    } else {
      for (var i = 0; i < sections.length; i++) {
        if (sections[i].getBoundingClientRect().top <= offset) {
          activeId = sections[i].id;
        }
      }
    }
    setActiveNav(activeId);

    // Process stepper timeline fill
    if (processWrap) {
      if (reducedMotion) {
        processWrap.style.setProperty("--process-progress", "1");
        processSteps.forEach(function (step) {
          step.classList.add("is-step-active");
        });
      } else {
        var rect = processWrap.getBoundingClientRect();
        var vh = window.innerHeight || 800;
        var atBottom = scrollY + vh >= document.documentElement.scrollHeight - 24;
        var start = vh * 0.88;
        var end = vh * 0.36;
        var p = atBottom ? 1 : (start - rect.top) / (start - end);
        p = Math.max(0, Math.min(1, p));
        processWrap.style.setProperty("--process-progress", p.toFixed(3));
        processSteps.forEach(function (step, idx) {
          var threshold = idx === 0 ? 0.08 : idx === 1 ? 0.45 : 0.85;
          step.classList.toggle("is-step-active", p >= threshold);
        });
      }
    }
  }

  function scheduleScrollUpdate() {
    if (!scrollRaf) {
      scrollRaf = window.requestAnimationFrame(onScrollFrame);
    }
  }

  window.addEventListener("scroll", scheduleScrollUpdate, { passive: true });
  window.addEventListener("resize", scheduleScrollUpdate, { passive: true });
  onScrollFrame();
})();
