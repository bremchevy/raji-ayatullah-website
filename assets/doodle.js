/* ==========================================================================
   Raji Ayatullah — Interactive Doodle Portfolio Engine
   States: Passive · Hover/Synced · Active/Drag · Open
   ========================================================================== */

(() => {
  "use strict";

  const EMAIL = "bremchevy@gmail.com";
  const GITHUB = "https://github.com/bremchevy";
  const CV_PATH = "assets/raji-ayatullah-cv.pdf";

  /* ------------------------------------------------------------------------
     DATA (Grounded directly in Raji Ayatullah's CV & repo assets)
     ------------------------------------------------------------------------ */

  const PROJECTS = [
    {
      id: "spacel",
      name: "spacel.app",
      badge: "Core Developer",
      platforms: "iOS · Android · Web",
      summary:
        "One of the main developers behind spacel.app — built both the iOS and Android mobile apps alongside the production web platform at Zynra Studio.",
      live: "https://spacel.app/",
      image: "assets/project-spacel.webp",
      stack: ["iOS", "Android", "Web", "Full-Stack", "UI/UX"],
      featured: true,
    },
    {
      id: "aurelia",
      name: "Aurelia",
      badge: "AI Perfume Finder",
      platforms: "Web · Vercel",
      summary:
        "AI-powered luxury fragrance discovery app matching scent notes, moods, and occasions with a refined editorial UI.",
      live: "https://aurelia-perfume-finder.vercel.app/",
      code: "https://github.com/bremchevy/aurelia-perfume-finder",
      image: "assets/project-aurelia.webp",
      video: "assets/project-aurelia.mp4",
      stack: ["Next.js", "AI", "UI/UX"],
    },
    {
      id: "mindgarden",
      name: "MindGarden",
      badge: "AI Study Planner",
      platforms: "Web · Vercel",
      summary:
        "Adaptive AI study planner that turns syllabi and goals into calm, structured learning roadmaps.",
      live: "https://mindgarden-study-planner.vercel.app/",
      code: "https://github.com/bremchevy/mindgarden-study-planner",
      image: "assets/project-mindgarden.webp",
      video: "assets/project-mindgarden.mp4",
      stack: ["React", "Next.js", "AI Workflows"],
    },
    {
      id: "pulse",
      name: "Pulse",
      badge: "Fitness Tracker",
      platforms: "Web · Vercel",
      summary:
        "Minimalist workout and habit tracker focused on clarity, streaks, and frictionless daily logging.",
      live: "https://pulse-fitness-tracker-dun.vercel.app/",
      code: "https://github.com/bremchevy/pulse-fitness-tracker",
      image: "assets/project-pulse.webp",
      video: "assets/project-pulse.mp4",
      stack: ["React", "TypeScript", "Product Design"],
    },
    {
      id: "nomad",
      name: "Nomad Eats",
      badge: "Food Discovery",
      platforms: "Web · Vercel",
      summary:
        "Curated local dining and food discovery platform built for fast browsing and visual appetite appeal.",
      live: "https://nomad-eats-food-discovery.vercel.app/",
      code: "https://github.com/bremchevy/nomad-eats-food-discovery",
      image: "assets/project-nomad-eats.webp",
      video: "assets/project-nomad-eats.mp4",
      stack: ["Next.js", "UI/UX", "Discovery"],
    },
  ];

  const TRACKS = [
    {
      title: "Lagos Late Night",
      artist: "Afro-Fusion · Warm Rhodes",
      bpm: 84,
      chords: [
        [261.63, 329.63, 392.0, 493.88],
        [220.0, 261.63, 329.63, 392.0],
        [174.61, 220.0, 261.63, 329.63],
        [196.0, 246.94, 293.66, 392.0],
      ],
    },
    {
      title: "Osogbo Rain",
      artist: "Lo-Fi Study · Soft Keys",
      bpm: 72,
      chords: [
        [293.66, 349.23, 440.0, 523.25],
        [246.94, 293.66, 349.23, 440.0],
        [220.0, 261.63, 329.63, 392.0],
        [196.0, 246.94, 293.66, 349.23],
      ],
    },
    {
      title: "Studio Session 04",
      artist: "Alté Chill · Deep Groove",
      bpm: 92,
      chords: [
        [233.08, 293.66, 349.23, 440.0],
        [196.0, 233.08, 293.66, 349.23],
        [155.56, 196.0, 233.08, 293.66],
        [174.61, 220.0, 261.63, 349.23],
      ],
    },
    {
      title: "Midnight Debug",
      artist: "Ambient Synth · Focus",
      bpm: 66,
      chords: [
        [261.63, 311.13, 392.0, 466.16],
        [207.65, 261.63, 311.13, 392.0],
        [174.61, 207.65, 261.63, 349.23],
        [196.0, 233.08, 293.66, 349.23],
      ],
    },
  ];

  const EVAL_CHALLENGES = [
    {
      prompt: 'Prompt: "Does HTTP 204 No Content allow a response body?"',
      a: {
        label: "Model A",
        text: "Yes — RFC 9110 recommends returning a minimal JSON `{status: 'ok'}` body so clients can confirm deletion.",
        isBetter: false,
      },
      b: {
        label: "Model B",
        text: "No. Per RFC 9110 §15.3.5, a 204 response MUST NOT contain a message body and terminates after the header fields.",
        isBetter: true,
      },
      explanation:
        "Model A confidently hallucinates an RFC rule. Model B accurately cites RFC 9110 and avoids fabricating JSON conventions.",
    },
    {
      prompt: 'Prompt: "Summarize the trade-off of React Server Components in 1 sentence."',
      a: {
        label: "Model A",
        text: "RSCs run on the server to shrink client JS bundles and fetch data closer to the source, at the cost of no browser state/effects inside server-only components.",
        isBetter: true,
      },
      b: {
        label: "Model B",
        text: "React Server Components are a great modern feature introduced in React 18 that improve performance and make websites much faster for users everywhere.",
        isBetter: false,
      },
      explanation:
        "Model B is vague filler and omits the requested trade-off. Model A follows the 1-sentence constraint and names both the upside and the limitation.",
    },
  ];

  /* ------------------------------------------------------------------------
     COZY WEB AUDIO FOLEY & SYNTHESIZED LO-FI VINYL ENGINE
     ------------------------------------------------------------------------ */

  const sound = (() => {
    let ctx = null;
    let isPlaying = false;
    let trackIndex = 0;
    let chordStep = 0;
    let timer = null;

    function ensureCtx() {
      if (!ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        ctx = new AudioCtx();
      }
      if (ctx.state === "suspended") ctx.resume().catch(() => {});
      return ctx;
    }

    function playClick(pitch = 520, duration = 0.045) {
      const c = ensureCtx();
      if (!c) return;
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(pitch, c.currentTime);
      osc.frequency.exponentialRampToValueAtTime(pitch * 0.55, c.currentTime + duration);
      gain.gain.setValueAtTime(0.055, c.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + duration);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start();
      osc.stop(c.currentTime + duration);
    }

    function playPop() {
      playClick(640, 0.06);
      setTimeout(() => playClick(880, 0.05), 45);
    }

    function triggerChord(freqs, beatSec) {
      const c = ensureCtx();
      if (!c) return;
      const now = c.currentTime;
      const master = c.createGain();
      const filter = c.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(1150, now);

      master.gain.setValueAtTime(0.0001, now);
      master.gain.linearRampToValueAtTime(0.045, now + 0.08);
      master.gain.exponentialRampToValueAtTime(0.001, now + beatSec * 3.6);

      filter.connect(master);
      master.connect(c.destination);

      freqs.forEach((f, idx) => {
        const osc = c.createOscillator();
        osc.type = idx === 0 ? "sine" : "triangle";
        osc.frequency.setValueAtTime(f, now + idx * 0.025);
        osc.connect(filter);
        osc.start(now + idx * 0.025);
        osc.stop(now + beatSec * 3.7);
      });
    }

    function startLoop() {
      stopLoop();
      isPlaying = true;
      const track = TRACKS[trackIndex];
      const beatSec = 60 / track.bpm;
      const playStep = () => {
        if (!isPlaying) return;
        const t = TRACKS[trackIndex];
        triggerChord(t.chords[chordStep % t.chords.length], 60 / t.bpm);
        chordStep++;
      };
      playStep();
      timer = setInterval(playStep, beatSec * 4 * 1000);
      syncVinylUI();
    }

    function stopLoop() {
      isPlaying = false;
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
      syncVinylUI();
    }

    function toggle() {
      if (isPlaying) stopLoop();
      else startLoop();
    }

    function selectTrack(idx) {
      trackIndex = idx;
      chordStep = 0;
      startLoop();
    }

    return {
      playClick,
      playPop,
      toggle,
      selectTrack,
      getState: () => ({ isPlaying, trackIndex, track: TRACKS[trackIndex] }),
    };
  })();

  /* ------------------------------------------------------------------------
     DOM REFERENCES & STATE
     ------------------------------------------------------------------------ */

  const doodleItems = Array.from(document.querySelectorAll(".doodle-item"));
  const navRows = Array.from(document.querySelectorAll(".nav-row"));
  const detailSheet = document.getElementById("detailSheet");
  const sheetBackdrop = document.getElementById("sheetBackdrop");
  const sheetTitle = document.getElementById("sheetTitle");
  const sheetBody = document.getElementById("sheetBody");
  const sheetClose = document.getElementById("sheetClose");
  const stageCol = document.getElementById("stageCol");
  const brandReset = document.getElementById("brandReset");
  const aboutDoodle = document.querySelector('.doodle-item[data-id="about"]');
  const vinylDoodle = document.querySelector('.doodle-item[data-id="vinyl"]');
  const contactDoodle = document.querySelector('.doodle-item[data-id="contact"]');
  const rajiBubble = document.getElementById("rajiBubble");
  const vinylSleeveTitle = document.getElementById("vinylSleeveTitle");
  const vinylSleeveSub = document.getElementById("vinylSleeveSub");
  const leftTrackMeta = document.getElementById("leftTrackMeta");

  let activeSection = null;
  let hasShades = false;
  let evalIndex = 0;
  let evalChoice = null;
  let cvTab = "experience";
  let topZ = 15;

  function syncVinylUI() {
    const { isPlaying, track } = sound.getState();
    if (vinylDoodle) {
      vinylDoodle.classList.toggle("is-paused", !isPlaying);
    }
    if (vinylSleeveTitle) vinylSleeveTitle.textContent = track.title;
    if (vinylSleeveSub) vinylSleeveSub.textContent = isPlaying ? "♪ Playing..." : track.artist.split("·")[0].trim();
    if (leftTrackMeta) leftTrackMeta.textContent = isPlaying ? `♪ ${track.title}` : "Spotify rotation";
    if (activeSection === "vinyl") renderSheet("vinyl");
  }

  // Vinyl starts spinning visually in passive mode (silent until user clicks play)
  if (vinylDoodle) vinylDoodle.classList.remove("is-paused");

  /* ------------------------------------------------------------------------
     CONFETTI BURST HELPER
     ------------------------------------------------------------------------ */

  function spawnConfetti(x, y) {
    const colors = ["#3B82F6", "#F59E0B", "#16A34A", "#EA580C", "#1D1B18"];
    for (let i = 0; i < 16; i++) {
      const dot = document.createElement("span");
      dot.className = "confetti-dot";
      const angle = (Math.PI * 2 * i) / 16 + (Math.random() - 0.5) * 0.4;
      const dist = 36 + Math.random() * 58;
      dot.style.left = `${x}px`;
      dot.style.top = `${y}px`;
      dot.style.background = colors[i % colors.length];
      dot.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
      dot.style.setProperty("--dy", `${Math.sin(angle) * dist - 14}px`);
      dot.style.setProperty("--rot", `${(Math.random() - 0.5) * 320}deg`);
      document.body.appendChild(dot);
      setTimeout(() => dot.remove(), 820);
    }
  }

  /* ------------------------------------------------------------------------
     1. RAJI PORTRAIT — CURSOR-TRACKING EYES, NATURAL BLINK & SHADES EASTER EGG
     ------------------------------------------------------------------------ */

  const pupils = Array.from(document.querySelectorAll(".raji-pupil"));

  window.addEventListener(
    "pointermove",
    (e) => {
      if (!aboutDoodle || pupils.length === 0) return;
      const rect = aboutDoodle.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height * 0.38;
      const angle = Math.atan2(e.clientY - cy, e.clientX - cx);
      const dist = Math.min(3.2, Math.hypot(e.clientX - cx, e.clientY - cy) / 95);
      const dx = Math.cos(angle) * dist;
      const dy = Math.sin(angle) * dist;
      pupils.forEach((p) => {
        p.style.transform = `translate(${dx.toFixed(2)}px, ${dy.toFixed(2)}px)`;
      });
    },
    { passive: true }
  );

  function scheduleBlink() {
    const delay = 3200 + Math.random() * 3200;
    setTimeout(() => {
      if (aboutDoodle && !hasShades) {
        aboutDoodle.classList.add("is-blinking");
        setTimeout(() => aboutDoodle.classList.remove("is-blinking"), 135);
      }
      scheduleBlink();
    }, delay);
  }
  scheduleBlink();

  function toggleShades(originEvent) {
    hasShades = !hasShades;
    if (aboutDoodle) aboutDoodle.classList.toggle("has-shades", hasShades);
    if (rajiBubble) rajiBubble.textContent = hasShades ? "looking sharp!" : "hey there!";
    sound.playPop();
    if (originEvent) {
      spawnConfetti(originEvent.clientX, originEvent.clientY);
    } else if (aboutDoodle) {
      const r = aboutDoodle.getBoundingClientRect();
      spawnConfetti(r.left + r.width / 2, r.top + r.height / 2);
    }
    if (activeSection === "about") renderSheet("about");
  }

  if (aboutDoodle) {
    aboutDoodle.addEventListener("dblclick", (e) => {
      e.stopPropagation();
      toggleShades(e);
    });
  }

  /* ------------------------------------------------------------------------
     2. OCCASIONAL PASSIVE PHONE RING WIGGLE
     ------------------------------------------------------------------------ */

  function schedulePhoneRing() {
    setTimeout(() => {
      if (contactDoodle && activeSection !== "contact") {
        contactDoodle.classList.add("is-ringing");
        setTimeout(() => contactDoodle.classList.remove("is-ringing"), 650);
      }
      schedulePhoneRing();
    }, 8500 + Math.random() * 6500);
  }
  schedulePhoneRing();

  /* ------------------------------------------------------------------------
     3. DRAGGABLE PHYSICS ON DESKTOP + CRISP CLICK DETECTION
     ------------------------------------------------------------------------ */

  doodleItems.forEach((el) => {
    const id = el.dataset.id;
    let startX = 0;
    let startY = 0;
    let baseTx = 0;
    let baseTy = 0;
    let dragging = false;
    let moved = false;

    el.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      const isDesktop = window.innerWidth > 960;
      startX = e.clientX;
      startY = e.clientY;
      baseTx = parseFloat(el.style.getPropertyValue("--tx")) || 0;
      baseTy = parseFloat(el.style.getPropertyValue("--ty")) || 0;
      moved = false;

      if (!isDesktop) return;

      dragging = true;
      topZ += 1;
      el.style.zIndex = String(topZ);
      el.setPointerCapture(e.pointerId);
    });

    el.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (!moved && Math.hypot(dx, dy) > 6) {
        moved = true;
        el.classList.add("is-dragging");
      }
      if (moved) {
        el.style.setProperty("--tx", `${baseTx + dx}px`);
        el.style.setProperty("--ty", `${baseTy + dy}px`);
      }
    });

    const endDrag = (e) => {
      if (dragging) {
        dragging = false;
        el.classList.remove("is-dragging");
        if (el.hasPointerCapture(e.pointerId)) {
          el.releasePointerCapture(e.pointerId);
        }
      }
      if (!moved) {
        openSection(id);
      }
    };

    el.addEventListener("pointerup", endDrag);
    el.addEventListener("pointercancel", () => {
      dragging = false;
      el.classList.remove("is-dragging");
    });

    // Keyboard accessibility
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openSection(id);
      }
    });

    // Sync hover back to left column nav
    el.addEventListener("mouseenter", () => setHovered(id, true));
    el.addEventListener("mouseleave", () => setHovered(id, false));
  });

  // Secret delight: double-click empty stage or click `raji.` logo to gently tidy doodles home
  function tidyDoodles() {
    doodleItems.forEach((el) => {
      el.style.setProperty("--tx", "0px");
      el.style.setProperty("--ty", "0px");
    });
    sound.playClick(420, 0.05);
  }

  if (stageCol) {
    stageCol.addEventListener("dblclick", (e) => {
      if (!e.target.closest(".doodle-item")) tidyDoodles();
    });
  }
  if (brandReset) {
    brandReset.addEventListener("click", (e) => {
      e.preventDefault();
      closeSheet();
      tidyDoodles();
    });
  }

  /* ------------------------------------------------------------------------
     4. BIDIRECTIONAL LEFT NAV ↔ RIGHT DOODLE SYNC
     ------------------------------------------------------------------------ */

  function setHovered(id, on) {
    navRows.forEach((row) => {
      if (row.dataset.sync === id) row.classList.toggle("is-hovered", on);
    });
    doodleItems.forEach((item) => {
      if (item.dataset.id === id) item.classList.toggle("is-hovered", on);
    });
  }

  navRows.forEach((row) => {
    const id = row.dataset.sync;
    row.addEventListener("mouseenter", () => setHovered(id, true));
    row.addEventListener("mouseleave", () => setHovered(id, false));
  });

  document.querySelectorAll("[data-open]").forEach((btn) => {
    btn.addEventListener("click", () => openSection(btn.dataset.open));
  });

  /* ------------------------------------------------------------------------
     5. OPEN DETAIL SHEETS (ALL 6 INTERACTIVE SECTIONS)
     ------------------------------------------------------------------------ */

  const TITLES = {
    about: "About Raji",
    projects: "Projects & Builds",
    vinyl: "Now Spinning",
    eval: "AI Evaluation Lab",
    cv: "Experience & CV",
    contact: "Get in Touch",
  };

  function openSection(id) {
    if (!TITLES[id]) return;
    activeSection = id;
    sound.playClick(560, 0.05);

    doodleItems.forEach((el) => el.classList.toggle("is-open", el.dataset.id === id));
    navRows.forEach((row) => row.classList.toggle("is-active", row.dataset.sync === id));

    sheetTitle.textContent = TITLES[id];
    renderSheet(id);

    sheetBackdrop.classList.add("is-open");
    sheetBackdrop.setAttribute("aria-hidden", "false");
    detailSheet.classList.add("is-open");
    detailSheet.setAttribute("aria-hidden", "false");
  }

  function closeSheet() {
    activeSection = null;
    doodleItems.forEach((el) => el.classList.remove("is-open"));
    navRows.forEach((row) => row.classList.remove("is-active"));
    sheetBackdrop.classList.remove("is-open");
    sheetBackdrop.setAttribute("aria-hidden", "true");
    detailSheet.classList.remove("is-open");
    detailSheet.setAttribute("aria-hidden", "true");
  }

  sheetClose.addEventListener("click", closeSheet);
  sheetBackdrop.addEventListener("click", closeSheet);
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && activeSection) closeSheet();
  });

  function renderSheet(id) {
    if (id === "about") {
      sheetBody.innerHTML = `
        <div class="sketch-card tint-amber">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:10px;">
            <div>
              <div class="sh-subhead" style="margin-bottom:2px;">Raji Ayatullah</div>
              <div style="font-size:13px;color:var(--ink-muted);">Osogbo, Osun State, Nigeria · Open to Remote</div>
            </div>
            <button type="button" class="sketch-btn butter" id="shadesToggleBtn">
              ${hasShades ? "Remove shades" : "Try on shades 🕶"}
            </button>
          </div>
          <p class="sh-lead">
            First-Class Computer Science graduate from the <strong>University of Ibadan</strong> with 5+ years bridging full-stack &amp; mobile engineering and rigorous AI evaluation.
          </p>
        </div>

        <div class="sketch-card">
          <div class="sh-subhead">What I do</div>
          <p class="sh-lead">
            At <strong>Zynra Studio</strong>, I build production web and AI-driven apps end-to-end — including serving as one of the core developers of <strong>spacel.app</strong> across iOS, Android, and web. Alongside engineering, I've logged <strong>900+ hours</strong> auditing LLM reasoning, hallucinations, and instruction adherence for Outlier AI, Scale AI, Appen, OneForma, and Test IO.
          </p>
        </div>

        <div class="sketch-card">
          <div class="sh-subhead">Off-duty &amp; interests</div>
          <div class="pill-row">
            <span class="tag-pill">Fitness &amp; training (Pulse)</span>
            <span class="tag-pill">Food discovery (Nomad Eats)</span>
            <span class="tag-pill">Afro-Fusion &amp; Lo-Fi</span>
            <span class="tag-pill">Technical writing</span>
            <span class="tag-pill">English &amp; Yoruba</span>
          </div>
        </div>

        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <button type="button" class="sketch-btn primary" data-jump="projects">Explore 5 Builds →</button>
          <button type="button" class="sketch-btn emerald" data-jump="contact">Say Hello ☎</button>
        </div>
      `;

      document.getElementById("shadesToggleBtn").addEventListener("click", (e) => toggleShades(e));
      sheetBody.querySelectorAll("[data-jump]").forEach((b) =>
        b.addEventListener("click", () => openSection(b.dataset.jump))
      );
      return;
    }

    if (id === "projects") {
      sheetBody.innerHTML = PROJECTS.map(
        (p) => `
        <article class="sketch-card ${p.featured ? "tint-blue" : ""}">
          <div class="proj-item-head">
            <h3 class="proj-item-title">${p.name}</h3>
            <span class="proj-badge">${p.badge}</span>
          </div>
          <div style="font-size:12px;color:var(--ink-muted);margin-bottom:6px;">${p.platforms}</div>
          ${
            p.video
              ? `<video class="proj-media" src="${p.video}" poster="${p.image}" muted loop playsinline autoplay></video>`
              : `<img class="proj-media" src="${p.image}" alt="${p.name} preview" loading="lazy" />`
          }
          <p class="sh-lead">${p.summary}</p>
          <div class="pill-row" style="margin-top:10px;">
            ${p.stack.map((s) => `<span class="tag-pill">${s}</span>`).join("")}
          </div>
          <div class="proj-actions">
            <a class="sketch-btn primary" href="${p.live}" target="_blank" rel="noopener noreferrer">
              Visit ${p.name} ↗
            </a>
            ${
              p.code
                ? `<a class="sketch-btn" href="${p.code}" target="_blank" rel="noopener noreferrer">Source Code ↗</a>`
                : ""
            }
          </div>
        </article>
      `
      ).join("");
      return;
    }

    if (id === "vinyl") {
      const { isPlaying, trackIndex, track } = sound.getState();
      sheetBody.innerHTML = `
        <div class="sketch-card tint-amber">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:10px;">
            <div>
              <div style="font-size:12px;font-weight:600;color:var(--terracotta);margin-bottom:2px;">
                ${isPlaying ? "● NOW SPINNING (LIVE SYNTH)" : "○ READY TO SPIN"}
              </div>
              <div class="sh-subhead" style="margin-bottom:0;">${track.title}</div>
              <div style="font-size:13px;color:var(--ink-soft);">${track.artist}</div>
            </div>
            <button type="button" class="sketch-btn primary" id="vinylPlayBtn">
              ${isPlaying ? "❚❚ Pause" : "▶ Spin & Play"}
            </button>
          </div>
          <p class="sh-lead" style="font-size:13px;">
            Built with a cozy Web Audio synthesizer so you can actually spin the vinyl right on the page while exploring.
          </p>
        </div>

        <div style="display:flex;flex-direction:column;gap:9px;">
          ${TRACKS.map(
            (t, idx) => `
            <button type="button" class="track-row ${idx === trackIndex ? "is-current" : ""}" data-track="${idx}">
              <div>
                <span class="track-name">${idx + 1}. ${t.title}</span>
                <span class="track-meta">${t.artist} · ${t.bpm} BPM</span>
              </div>
              <span style="font-size:15px;font-weight:700;">
                ${idx === trackIndex && isPlaying ? "♪ Playing" : "▶"}
              </span>
            </button>
          `
          ).join("")}
        </div>
      `;

      document.getElementById("vinylPlayBtn").addEventListener("click", () => sound.toggle());
      sheetBody.querySelectorAll("[data-track]").forEach((btn) => {
        btn.addEventListener("click", () => sound.selectTrack(Number(btn.dataset.track)));
      });
      return;
    }

    if (id === "eval") {
      const c = EVAL_CHALLENGES[evalIndex];
      const answered = evalChoice !== null;
      const gotItRight =
        answered && ((evalChoice === "a" && c.a.isBetter) || (evalChoice === "b" && c.b.isBetter));

      sheetBody.innerHTML = `
        <div class="sketch-card tint-dark">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
            <span style="font-family:var(--font-display);font-size:26px;font-weight:700;color:var(--butter);">
              900+ Hours of AI Evaluation
            </span>
            <span style="font-size:12px;color:#A8A29E;">2021 – Present</span>
          </div>
          <p style="font-size:13.5px;line-height:1.6;color:#E7E3DA;">
            Assessing GPT, Claude &amp; Gemini outputs across <strong>Outlier AI, Scale AI, Appen, OneForma, and Test IO</strong> — auditing hallucinations, multi-step reasoning, and writing structured RLHF rubrics.
          </p>
        </div>

        <div class="sketch-card tint-amber">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">
            <div class="sh-subhead" style="margin-bottom:0;">Try grading like Raji (${evalIndex + 1}/${EVAL_CHALLENGES.length})</div>
            <button type="button" class="sketch-btn" id="nextEvalBtn" style="padding:4px 11px;font-size:12px;">
              Next prompt →
            </button>
          </div>
          <div style="font-size:13.5px;font-weight:600;margin-bottom:6px;">${c.prompt}</div>
          <div class="eval-choices">
            <button type="button" class="eval-opt ${
              answered ? (c.a.isBetter ? "correct" : evalChoice === "a" ? "wrong" : "") : ""
            }" data-pick="a">
              <strong>${c.a.label}</strong>
              <p>${c.a.text}</p>
            </button>
            <button type="button" class="eval-opt ${
              answered ? (c.b.isBetter ? "correct" : evalChoice === "b" ? "wrong" : "") : ""
            }" data-pick="b">
              <strong>${c.b.label}</strong>
              <p>${c.b.text}</p>
            </button>
          </div>
          ${
            answered
              ? `<div class="eval-verdict">
                  <strong>${gotItRight ? "Spot on! ✓" : "Tricky hallucination!"}</strong> ${c.explanation}
                </div>`
              : ""
          }
        </div>

        <div class="sketch-card">
          <div class="sh-subhead">Evaluation Focus Areas</div>
          <div class="pill-row">
            <span class="tag-pill">Factual accuracy &amp; citations</span>
            <span class="tag-pill">Reasoning &amp; logic audits</span>
            <span class="tag-pill">Instruction adherence</span>
            <span class="tag-pill">Side-by-side RLHF ranking</span>
            <span class="tag-pill">Multimodal &amp; image eval</span>
            <span class="tag-pill">Prompt engineering</span>
          </div>
        </div>
      `;

      sheetBody.querySelectorAll("[data-pick]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          evalChoice = btn.dataset.pick;
          const right = (evalChoice === "a" && c.a.isBetter) || (evalChoice === "b" && c.b.isBetter);
          if (right) {
            sound.playPop();
            spawnConfetti(e.clientX, e.clientY);
          } else {
            sound.playClick(300, 0.08);
          }
          renderSheet("eval");
        });
      });

      document.getElementById("nextEvalBtn").addEventListener("click", () => {
        evalIndex = (evalIndex + 1) % EVAL_CHALLENGES.length;
        evalChoice = null;
        sound.playClick(540, 0.045);
        renderSheet("eval");
      });
      return;
    }

    if (id === "cv") {
      const tabContent =
        cvTab === "experience"
          ? `
          <div class="timeline">
            <div class="tl-item">
              <div class="tl-role">Developer · Zynra Studio</div>
              <div class="tl-period">Jan 2026 – Present</div>
              <div class="tl-desc">Building web and AI-driven products end-to-end from UI/UX implementation to production delivery.</div>
            </div>
            <div class="tl-item">
              <div class="tl-role">Core Developer · spacel.app</div>
              <div class="tl-period">iOS, Android &amp; Web</div>
              <div class="tl-desc">One of the main developers behind spacel.app — shipped both mobile apps and the production web platform.</div>
            </div>
            <div class="tl-item">
              <div class="tl-role">AI Data Trainer &amp; Evaluator · Outlier, Scale AI, Appen, OneForma, Test IO</div>
              <div class="tl-period">2024 – Present · Remote</div>
              <div class="tl-desc">Evaluated thousands of LLM responses for factuality, reasoning, safety, and rubric compliance.</div>
            </div>
            <div class="tl-item">
              <div class="tl-role">Freelance AI &amp; Full-Stack Specialist · Self-Employed &amp; Fiverr</div>
              <div class="tl-period">2020 – Present · Remote</div>
              <div class="tl-desc">Full-stack React/web builds, prompt engineering, fact-checking, and technical editorial work.</div>
            </div>
            <div class="tl-item">
              <div class="tl-role">B.Sc. Computer Science — First Class Honours</div>
              <div class="tl-period">University of Ibadan · 2020</div>
              <div class="tl-desc">Graduated with distinction in algorithms, systems, and analytical problem-solving.</div>
            </div>
          </div>`
          : cvTab === "skills"
          ? `
          <div class="sketch-card">
            <div class="sh-subhead">Engineering &amp; Product</div>
            <div class="pill-row">
              <span class="tag-pill">React.js</span><span class="tag-pill">Next.js</span><span class="tag-pill">TypeScript</span>
              <span class="tag-pill">Supabase</span><span class="tag-pill">iOS &amp; Android</span><span class="tag-pill">APIs</span>
              <span class="tag-pill">UI/UX Design</span><span class="tag-pill">Web3</span><span class="tag-pill">Cursor · v0 · Git</span>
            </div>
          </div>
          <div class="sketch-card">
            <div class="sh-subhead">AI Evaluation &amp; QA</div>
            <div class="pill-row">
              <span class="tag-pill">LLM Response Ranking</span><span class="tag-pill">Hallucination Audits</span>
              <span class="tag-pill">Prompt Engineering</span><span class="tag-pill">Multimodal Eval</span>
              <span class="tag-pill">Label Studio</span><span class="tag-pill">Outlier &amp; Scale AI</span>
            </div>
          </div>`
          : `
          <div class="sketch-card">
            <div class="sh-subhead">Certifications</div>
            <div class="pill-row">
              <span class="tag-pill">Stanford Machine Learning</span>
              <span class="tag-pill">AWS ML Foundations</span>
              <span class="tag-pill">Google Cloud AI</span>
              <span class="tag-pill">AI for Everyone (Coursera)</span>
              <span class="tag-pill">IBM Data Analytics</span>
              <span class="tag-pill">Data Annotation &amp; Labeling</span>
              <span class="tag-pill">Quality Management Systems</span>
              <span class="tag-pill">Google Digital Marketing</span>
            </div>
          </div>`;

      sheetBody.innerHTML = `
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
          <div class="cv-tabs">
            <button type="button" class="cv-tab ${cvTab === "experience" ? "is-active" : ""}" data-cvtab="experience">Experience</button>
            <button type="button" class="cv-tab ${cvTab === "skills" ? "is-active" : ""}" data-cvtab="skills">Skills</button>
            <button type="button" class="cv-tab ${cvTab === "certs" ? "is-active" : ""}" data-cvtab="certs">Certs</button>
          </div>
          <a class="sketch-btn primary" href="${CV_PATH}" download="Raji-Ayatullah-CV.pdf">
            Download PDF ↓
          </a>
        </div>
        ${tabContent}
      `;

      sheetBody.querySelectorAll("[data-cvtab]").forEach((btn) => {
        btn.addEventListener("click", () => {
          cvTab = btn.dataset.cvtab;
          sound.playClick(500, 0.04);
          renderSheet("cv");
        });
      });
      return;
    }

    if (id === "contact") {
      sheetBody.innerHTML = `
        <div class="sketch-card tint-green">
          <div style="font-size:12.5px;font-weight:700;color:#1F6E43;margin-bottom:4px;">● OPEN TO REMOTE ROLES &amp; COLLABORATIONS</div>
          <div class="sh-subhead">Let's build something together.</div>
          <p class="sh-lead" style="margin-bottom:14px;">
            Available for remote Product Engineering, Full-Stack / Mobile builds, and AI Evaluation engagements worldwide.
          </p>
          <div style="display:flex;flex-wrap:wrap;gap:9px;">
            <button type="button" class="sketch-btn emerald" id="copyEmailBtn">Copy ${EMAIL}</button>
            <a class="sketch-btn" href="mailto:${EMAIL}">Open Mail App ↗</a>
            <a class="sketch-btn" href="${GITHUB}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          </div>
        </div>

        <form class="sketch-card" id="quickMsgForm" style="display:flex;flex-direction:column;gap:11px;">
          <div class="sh-subhead" style="margin-bottom:0;">Send a quick note</div>
          <input class="sketch-input" type="text" name="name" placeholder="Your name" required />
          <input class="sketch-input" type="text" name="subject" placeholder="What are we building?" required />
          <textarea class="sketch-input" name="body" rows="3" placeholder="Tell Raji a bit about the role or project..." required></textarea>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
            <button type="submit" class="sketch-btn primary">Draft Email ↗</button>
            <span id="formStatus" style="font-size:13px;color:#1F6E43;font-weight:600;"></span>
          </div>
        </form>
      `;

      const copyBtn = document.getElementById("copyEmailBtn");
      copyBtn.addEventListener("click", (e) => {
        if (navigator.clipboard) navigator.clipboard.writeText(EMAIL).catch(() => {});
        copyBtn.textContent = "Copied! ✓";
        sound.playPop();
        spawnConfetti(e.clientX, e.clientY);
        setTimeout(() => {
          copyBtn.textContent = `Copy ${EMAIL}`;
        }, 2200);
      });

      const form = document.getElementById("quickMsgForm");
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const fd = new FormData(form);
        const subj = encodeURIComponent(`${fd.get("subject")} — from ${fd.get("name")}`);
        const body = encodeURIComponent(String(fd.get("body") || ""));
        document.getElementById("formStatus").textContent = "Opening mail draft ✓";
        sound.playPop();
        window.location.href = `mailto:${EMAIL}?subject=${subj}&body=${body}`;
      });
    }
  }
})();
