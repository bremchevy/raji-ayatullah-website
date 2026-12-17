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
      badge: "Core Developer · Production",
      platforms: "iOS · Android · Web",
      summary:
        "Production product at Zynra Studio where I served as one of the main developers — built both the iOS and Android apps alongside the production web platform, and continue building and maintaining core features across mobile and web.",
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
        "AI-powered luxury fragrance discovery app matching scent notes, moods, and occasions with a refined editorial UI. Demonstrates prompt-driven recommendation flows and editorial product design.",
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
        "Adaptive AI study planner that turns syllabi and goals into calm, structured learning roadmaps. Demonstrates structured AI workflow generation and multi-step planning UX.",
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
        "Minimalist workout and habit tracker focused on clarity, streaks, and frictionless daily logging. Demonstrates stateful client-side tracking and low-friction daily UI.",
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
        "Curated local dining and food discovery platform built for fast browsing and visual appetite appeal. Demonstrates responsive discovery layouts, filtering ergonomics, and visual hierarchy.",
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
      artist: "Ambient Synth · Warm Rhodes",
      album: "Studio Loop",
      durationSec: 214,
      artBg: "linear-gradient(140deg, #E68A2E, #7C2D12)",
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
      artist: "Ambient Synth · Soft Keys",
      album: "Studio Loop",
      durationSec: 188,
      artBg: "linear-gradient(140deg, #3B82F6, #1E3A8A)",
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
      artist: "Ambient Synth · Deep Groove",
      album: "Studio Loop",
      durationSec: 242,
      artBg: "linear-gradient(140deg, #16A34A, #14532D)",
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
      album: "Studio Loop",
      durationSec: 196,
      artBg: "linear-gradient(140deg, #8B5CF6, #3B0764)",
      bpm: 66,
      chords: [
        [261.63, 311.13, 392.0, 466.16],
        [207.65, 261.63, 311.13, 392.0],
        [174.61, 207.65, 261.63, 349.23],
        [196.0, 233.08, 293.66, 349.23],
      ],
    },
    {
      title: "Abuja Sunrise",
      artist: "Ambient Synth \u00b7 Golden Hour",
      album: "Studio Loop",
      durationSec: 206,
      artBg: "linear-gradient(140deg, #F59E0B, #9A3412)",
      bpm: 78,
      chords: [
        [293.66, 369.99, 440.0, 554.37],
        [246.94, 293.66, 369.99, 440.0],
        [220.0, 277.18, 329.63, 415.3],
        [261.63, 329.63, 392.0, 493.88],
      ],
    },
    {
      title: "Rainy Studio",
      artist: "Ambient Synth \u00b7 Lo-fi Keys",
      album: "Studio Loop",
      durationSec: 224,
      artBg: "linear-gradient(140deg, #0EA5E9, #164E63)",
      bpm: 70,
      chords: [
        [220.0, 261.63, 329.63, 392.0],
        [174.61, 220.0, 261.63, 329.63],
        [196.0, 246.94, 293.66, 349.23],
        [164.81, 196.0, 246.94, 329.63],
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
     OPT-IN WEB AUDIO SYNTH ENGINE (never plays on navigation; only when Play pressed)
     ------------------------------------------------------------------------ */

  const sound = (() => {
    let ctx = null;
    let outputGain = null;
    let isPlaying = false;
    let muted = false;
    let trackIndex = 0;
    let chordStep = 0;
    let timer = null;
    let activeOscs = [];

    function stopActiveOscs() {
      activeOscs.forEach((osc) => {
        try {
          osc.stop();
          osc.disconnect();
        } catch {}
      });
      activeOscs = [];
    }

    function ensureCtx() {
      if (!ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        ctx = new AudioCtx();
        outputGain = ctx.createGain();
        outputGain.gain.setValueAtTime(muted ? 0 : 1, ctx.currentTime);
        outputGain.connect(ctx.destination);
      }
      if (ctx.state === "suspended") ctx.resume().catch(() => {});
      return ctx;
    }

    // Navigation and UI clicks remain silent so audio only starts on explicit Play
    function playClick() {}
    function playPop() {}

    function setMuted(val) {
      muted = Boolean(val);
      if (ctx && outputGain) {
        outputGain.gain.setValueAtTime(muted ? 0 : 1, ctx.currentTime);
      }
    }

    function triggerChord(freqs, beatSec) {
      const c = ensureCtx();
      if (!c || !outputGain) return;
      const now = c.currentTime;
      const master = c.createGain();
      const filter = c.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(1150, now);

      master.gain.setValueAtTime(0.0001, now);
      master.gain.linearRampToValueAtTime(0.045, now + 0.08);
      master.gain.exponentialRampToValueAtTime(0.001, now + beatSec * 3.6);

      filter.connect(master);
      master.connect(outputGain);

      freqs.forEach((f, idx) => {
        const osc = c.createOscillator();
        osc.type = idx === 0 ? "sine" : "triangle";
        osc.frequency.setValueAtTime(f, now + idx * 0.025);
        osc.connect(filter);
        osc.addEventListener("ended", () => {
          activeOscs = activeOscs.filter((o) => o !== osc);
        });
        activeOscs.push(osc);
        osc.start(now + idx * 0.025);
        osc.stop(now + beatSec * 3.7);
      });
    }

    function startLoop() {
      stopLoop(true);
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

    function stopLoop(silent = false) {
      isPlaying = false;
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
      stopActiveOscs();
      if (!silent) syncVinylUI();
    }

    function toggle() {
      if (isPlaying) stopLoop();
      else startLoop();
    }

    function selectTrack(idx, keepPlaying = false) {
      trackIndex = idx;
      chordStep = 0;
      if (keepPlaying) {
        startLoop();
      } else {
        stopLoop();
      }
    }

    return {
      playClick,
      playPop,
      toggle,
      stop: () => stopLoop(),
      setMuted,
      isMuted: () => muted,
      selectTrack,
      getState: () => ({ isPlaying, muted, trackIndex, track: TRACKS[trackIndex] }),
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
  const stageBoard = document.getElementById("stageBoard");
  const stackBackdrop = document.getElementById("stackBackdrop");
  const brandReset = document.getElementById("brandReset");
  const aboutDoodle = document.querySelector('.doodle-item[data-id="about"]');
  const vinylDoodle = document.querySelector('.doodle-item[data-id="vinyl"]');
  const contactDoodle = document.querySelector('.doodle-item[data-id="contact"]');
  const rajiBubble = document.getElementById("rajiBubble");
  const vinylSleeveBadge = document.getElementById("vinylSleeveBadge");
  const vinylSleeveTitle = document.getElementById("vinylSleeveTitle");
  const vinylSleeveSub = document.getElementById("vinylSleeveSub");
  const leftTrackMeta = document.getElementById("leftTrackMeta");
  const audioPill = document.getElementById("audioPill");
  const audioPillOpen = document.getElementById("audioPillOpen");
  const audioPillTitle = document.getElementById("audioPillTitle");
  const audioPillMute = document.getElementById("audioPillMute");
  const audioPillPause = document.getElementById("audioPillPause");

  let activeSection = null;
  let hasShades = true;
  let mobileStackOpen = false;

  function setMobileStack(open) {
    mobileStackOpen = Boolean(open);
    if (stageBoard) stageBoard.classList.toggle("is-expanded", mobileStackOpen);
    if (stackBackdrop) {
      stackBackdrop.classList.toggle("is-open", mobileStackOpen);
      stackBackdrop.setAttribute("aria-hidden", mobileStackOpen ? "false" : "true");
    }
  }

  if (stackBackdrop) {
    stackBackdrop.addEventListener("click", () => {
      setMobileStack(false);
      sound.playClick(420, 0.04);
    });
  }
  let selectedProjectId = PROJECTS[0].id;
  let evalIndex = 0;
  let evalChoice = null;
  let cvTab = "experience";
  let likedTracks = new Set(["local:0"]);
  let shuffleOn = false;
  let repeatOn = false;
  let progressSec = 68;
  let chatMessages = [
    {
      from: "in",
      text: "Hey! I'm Raji — open to remote Product Engineering & AI Evaluation roles. What are we building?",
    },
  ];
  let liveSpotify = null;
  let previewAudio = null;
  let audioMuted = false;
  let userSelectedLocal = false;
  let topZ = 15;

  const SPOTIFY_ENDPOINT = window.SPOTIFY_NOW_PLAYING_URL || "/api/spotify";

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function isRealSpotifyTrack(data) {
    return Boolean(
      data &&
        data.configured &&
        data.title &&
        typeof data.spotifyUrl === "string" &&
        /^https:\/\/open\.spotify\.com\/track\/[A-Za-z0-9]+/.test(data.spotifyUrl)
    );
  }

  function isAudioPlaying() {
    return Boolean(sound.getState().isPlaying || (previewAudio && !previewAudio.paused));
  }

  function getTrackLikeKey(trackIdx) {
    if (isRealSpotifyTrack(liveSpotify)) {
      return `spotify:${liveSpotify.title}|${liveSpotify.artist || ""}`;
    }
    return `local:${trackIdx}`;
  }

  function stopPreviewAudio() {
    if (previewAudio) {
      previewAudio.pause();
      previewAudio.currentTime = 0;
    }
  }

  function pauseAllAudio() {
    if (previewAudio && !previewAudio.paused) {
      previewAudio.pause();
    }
    if (sound.getState().isPlaying) {
      sound.stop();
    } else {
      syncVinylUI();
    }
  }

  function toggleMute() {
    audioMuted = !audioMuted;
    sound.setMuted(audioMuted);
    if (previewAudio) previewAudio.muted = audioMuted;
    syncAudioPill();
  }

  function syncAudioPill() {
    if (!audioPill) return;
    const playing = isAudioPlaying();
    audioPill.hidden = !playing;
    if (!playing) return;
    const { track } = sound.getState();
    const title = sound.getState().isPlaying ? track.title : isRealSpotifyTrack(liveSpotify) ? liveSpotify.title : track.title;
    if (audioPillTitle) audioPillTitle.textContent = truncate(title, 22);
    audioPill.classList.toggle("is-muted", audioMuted);
    if (audioPillMute) {
      audioPillMute.textContent = audioMuted ? "Unmute" : "Mute";
      audioPillMute.setAttribute("aria-label", audioMuted ? "Unmute audio" : "Mute audio");
    }
  }

  if (audioPillOpen) {
    audioPillOpen.addEventListener("click", () => openSection("vinyl"));
  }
  if (audioPillMute) {
    audioPillMute.addEventListener("click", () => toggleMute());
  }
  if (audioPillPause) {
    audioPillPause.addEventListener("click", () => pauseAllAudio());
  }

  function toggleSpotifyOrSynth() {
    if (sound.getState().isPlaying) {
      sound.toggle();
      return;
    }
    const activePreviewUrl = isRealSpotifyTrack(liveSpotify) && liveSpotify.previewUrl;
    if (activePreviewUrl) {
      if (!previewAudio || previewAudio.src !== activePreviewUrl) {
        stopPreviewAudio();
        previewAudio = new Audio(activePreviewUrl);
        previewAudio.volume = 0.65;
        previewAudio.muted = audioMuted;
        previewAudio.loop = repeatOn;
        previewAudio.addEventListener("timeupdate", () => {
          if (!previewAudio || previewAudio.paused) return;
          const dur = previewAudio.duration || 30;
          progressSec = Math.floor(previewAudio.currentTime);
          const fill = document.getElementById("spBarFill");
          const elapsed = document.getElementById("spElapsed");
          if (fill) fill.style.width = `${Math.min(100, (previewAudio.currentTime / dur) * 100)}%`;
          if (elapsed) elapsed.textContent = formatTime(previewAudio.currentTime);
        });
        previewAudio.addEventListener("ended", () => {
          syncVinylUI();
        });
      }
      previewAudio.loop = repeatOn;
      previewAudio.muted = audioMuted;
      if (previewAudio.paused) {
        previewAudio.play().then(() => syncVinylUI()).catch(() => sound.toggle());
      } else {
        previewAudio.pause();
        syncVinylUI();
      }
      return;
    }
    sound.toggle();
  }

  function truncate(str, max) {
    if (!str) return "";
    return str.length > max ? `${str.slice(0, max - 1)}…` : str;
  }

  async function pollSpotify() {
    try {
      const res = await fetch(SPOTIFY_ENDPOINT);
      if (!res.ok) return;
      const data = await res.json();
      if (isRealSpotifyTrack(data)) {
        // Never interrupt active listening or overwrite a manually selected local ambient track
        if (isAudioPlaying() || userSelectedLocal) return;
        const prevTitle = liveSpotify && liveSpotify.title;
        if (prevTitle && data.title !== prevTitle) {
          stopPreviewAudio();
          previewAudio = null;
        }
        liveSpotify = data;
        if (data.title !== prevTitle || !previewAudio || previewAudio.paused) {
          if (typeof data.progressMs === "number") {
            progressSec = Math.floor(data.progressMs / 1000);
          }
        }
        syncVinylUI();
      }
    } catch {
      // Static preview or offline — gracefully keep local ambient synth without Spotify branding
    }
  }

  pollSpotify();
  setInterval(pollSpotify, 30000);

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${m}:${rem < 10 ? "0" : ""}${rem}`;
  }

  // Advance progress bar gently when synth is playing
  setInterval(() => {
    const { isPlaying, track } = sound.getState();
    if (!isPlaying) return;
    progressSec = (progressSec + 1) % track.durationSec;
    const fill = document.getElementById("spBarFill");
    const elapsed = document.getElementById("spElapsed");
    if (fill) fill.style.width = `${(progressSec / track.durationSec) * 100}%`;
    if (elapsed) elapsed.textContent = formatTime(progressSec);
  }, 1000);

  function syncVinylUI() {
    const { isPlaying: synthPlaying, track } = sound.getState();
    const audioPlaying = Boolean(previewAudio && !previewAudio.paused);
    const playing = audioPlaying || synthPlaying;
    const hasSpotify = isRealSpotifyTrack(liveSpotify);

    if (vinylDoodle) {
      vinylDoodle.classList.toggle("is-paused", !playing && !(hasSpotify && liveSpotify.isPlaying));
    }
    if (hasSpotify && !synthPlaying) {
      if (vinylSleeveBadge) vinylSleeveBadge.textContent = liveSpotify.isPlaying ? "SPOTIFY · LIVE" : "SPOTIFY";
      if (vinylSleeveTitle) vinylSleeveTitle.textContent = truncate(liveSpotify.title, 15);
      if (vinylSleeveSub) vinylSleeveSub.textContent = playing ? "♪ Playing..." : truncate(liveSpotify.artist || "Spotify", 20);
      if (leftTrackMeta) leftTrackMeta.textContent = `♪ ${truncate(liveSpotify.title, 18)}`;
    } else {
      if (vinylSleeveBadge) vinylSleeveBadge.textContent = "NOW SPINNING";
      if (vinylSleeveTitle) vinylSleeveTitle.textContent = track.title;
      if (vinylSleeveSub) vinylSleeveSub.textContent = playing ? "♪ Playing..." : "Ambient synth";
      if (leftTrackMeta) leftTrackMeta.textContent = playing ? `♪ ${track.title}` : "Ambient synth";
    }
    syncAudioPill();
    if (activeSection === "vinyl") renderSheet("vinyl");
  }

  // Vinyl starts spinning visually in passive mode (silent until user explicitly clicks Play)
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

  let aboutClickTimer = null;

  if (aboutDoodle) {
    aboutDoodle.addEventListener("dblclick", (e) => {
      e.stopPropagation();
      if (aboutClickTimer) {
        clearTimeout(aboutClickTimer);
        aboutClickTimer = null;
      }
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
      if (window.innerWidth <= 960) return;
      if (dragging) {
        dragging = false;
        el.classList.remove("is-dragging");
        if (el.hasPointerCapture(e.pointerId)) {
          el.releasePointerCapture(e.pointerId);
        }
      }
      if (!moved) {
        if (id === "about") {
          if (aboutClickTimer) clearTimeout(aboutClickTimer);
          aboutClickTimer = setTimeout(() => {
            aboutClickTimer = null;
            openSection(id);
          }, 230);
        } else {
          openSection(id);
        }
      }
    };

    el.addEventListener("pointerup", endDrag);
    el.addEventListener("pointercancel", () => {
      dragging = false;
      el.classList.remove("is-dragging");
    });

    // Reliable mobile tap handler (works across touch, DevTools, and preview iframes)
    el.addEventListener("click", (e) => {
      if (window.innerWidth > 960) return;
      e.stopPropagation();
      if (!mobileStackOpen) {
        setMobileStack(true);
        sound.playPop();
      } else {
        setMobileStack(false);
        openSection(id);
      }
    });

    // Keyboard accessibility
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        if (window.innerWidth <= 960) {
          if (!mobileStackOpen) {
            setMobileStack(true);
            sound.playPop();
          } else {
            setMobileStack(false);
            openSection(id);
          }
          return;
        }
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

  if (stageBoard) {
    stageBoard.addEventListener("click", () => {
      if (window.innerWidth <= 960 && !mobileStackOpen) {
        setMobileStack(true);
        sound.playPop();
      }
    });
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

  let lastFocusedEl = null;
  detailSheet.inert = true;

  function openSection(id) {
    if (!TITLES[id]) return;
    if (!activeSection) {
      lastFocusedEl = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    }
    activeSection = id;
    sound.playClick(560, 0.05);

    doodleItems.forEach((el) => el.classList.toggle("is-open", el.dataset.id === id));
    navRows.forEach((row) => row.classList.toggle("is-active", row.dataset.sync === id));

    sheetTitle.textContent = TITLES[id];
    detailSheet.classList.toggle("is-compact", id === "vinyl" || id === "contact");
    renderSheet(id);
    sheetBody.scrollTop = 0;

    sheetBackdrop.classList.add("is-open");
    sheetBackdrop.setAttribute("aria-hidden", "false");
    detailSheet.inert = false;
    detailSheet.classList.add("is-open");
    detailSheet.setAttribute("aria-hidden", "false");
    sheetClose.focus({ preventScroll: true });
  }

  function closeSheet() {
    activeSection = null;
    doodleItems.forEach((el) => el.classList.remove("is-open"));
    navRows.forEach((row) => row.classList.remove("is-active"));
    sheetBackdrop.classList.remove("is-open");
    sheetBackdrop.setAttribute("aria-hidden", "true");
    detailSheet.classList.remove("is-open");
    detailSheet.setAttribute("aria-hidden", "true");
    detailSheet.inert = true;
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus({ preventScroll: true });
      lastFocusedEl = null;
    }
  }

  sheetClose.addEventListener("click", closeSheet);
  sheetBackdrop.addEventListener("click", closeSheet);
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (activeSection) closeSheet();
      else if (mobileStackOpen) setMobileStack(false);
    }
  });

  if (window.location.hash === "#stack") {
    setMobileStack(true);
  }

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
      const sel = PROJECTS.find((p) => p.id === selectedProjectId) || PROJECTS[0];
      sheetBody.innerHTML = `
        <div class="fx-inspector">
          <div class="proj-item-head">
            <h3 class="proj-item-title">${sel.name}</h3>
            <span class="proj-badge">${sel.badge}</span>
          </div>
          ${
            sel.video
              ? `<video class="proj-media" src="${sel.video}" poster="${sel.image}" muted loop playsinline autoplay></video>`
              : `<img class="proj-media" src="${sel.image}" alt="${sel.name} preview" loading="lazy" />`
          }
          <p class="sh-lead">${sel.summary}</p>
          <div class="pill-row" style="margin-top:8px;">
            ${sel.stack.map((s) => `<span class="tag-pill">${s}</span>`).join("")}
          </div>
          <div class="proj-actions">
            <a class="sketch-btn primary" href="${sel.live}" target="_blank" rel="noopener noreferrer">
              Open ${sel.name} ↗
            </a>
            ${
              sel.code
                ? `<a class="sketch-btn" href="${sel.code}" target="_blank" rel="noopener noreferrer">Source ↗</a>`
                : ""
            }
          </div>
        </div>

        <div class="fx-window">
          <div class="fx-bar">
            <div class="fx-dots">
              <span style="background:#F87171;"></span>
              <span style="background:#FBBF24;"></span>
              <span style="background:#4ADE80;"></span>
            </div>
            <span class="fx-path">~/Raji/Projects</span>
            <span class="fx-count">${PROJECTS.length} files</span>
          </div>
          <div class="fx-list" role="listbox" aria-label="Project files">
            ${PROJECTS.map((p) => {
              const ext = p.id === "spacel" ? ".app" : ".web";
              const isSel = p.id === sel.id;
              return `
                <button type="button" class="fx-row ${isSel ? "is-selected" : ""}" data-proj="${p.id}" role="option" aria-selected="${isSel}">
                  <span class="fx-icon">${
                    p.id === "spacel"
                      ? '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2" width="12" height="20" rx="3"/><line x1="11" y1="18" x2="13" y2="18"/></svg>'
                      : '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>'
                  }</span>
                  <span class="fx-name">${p.name}</span>
                  <span class="fx-ext">${ext}</span>
                </button>
              `;
            }).join("")}
          </div>
        </div>
      `;

      sheetBody.querySelectorAll("[data-proj]").forEach((btn) => {
        btn.addEventListener("click", () => {
          selectedProjectId = btn.dataset.proj;
          sound.playClick(580, 0.04);
          renderSheet("projects");
        });
      });
      return;
    }

    if (id === "vinyl") {
      const { isPlaying: synthPlaying, trackIndex, track } = sound.getState();
      const audioPlaying = Boolean(previewAudio && !previewAudio.paused);
      const isPlaying = audioPlaying || synthPlaying;
      const hasRealSpotify = isRealSpotifyTrack(liveSpotify);
      const showSpotify = hasRealSpotify && !synthPlaying;
      const displayTitle = showSpotify ? liveSpotify.title : track.title;
      const displayArtist = showSpotify ? liveSpotify.artist : track.artist;
      const displayUrl = showSpotify ? liveSpotify.spotifyUrl : null;
      const hasLoadedPreview = Boolean(
        previewAudio &&
          hasRealSpotify &&
          liveSpotify.previewUrl &&
          previewAudio.src === liveSpotify.previewUrl &&
          Number.isFinite(previewAudio.duration) &&
          previewAudio.duration > 0
      );
      const duration = hasLoadedPreview
        ? Math.round(previewAudio.duration)
        : hasRealSpotify && liveSpotify.durationMs
        ? Math.round(liveSpotify.durationMs / 1000)
        : track.durationSec;
      const elapsed = hasLoadedPreview
        ? Math.floor(previewAudio.currentTime)
        : progressSec % Math.max(1, duration);
      const pct = Math.min(100, (elapsed / Math.max(1, duration)) * 100);
      const likeKey = getTrackLikeKey(trackIndex);
      const isLiked = likedTracks.has(likeKey);
      const badgeLabel = showSpotify
        ? `● SPOTIFY · ${liveSpotify.isPlaying ? "LISTENING LIVE" : "RECENTLY PLAYED"}`
        : isPlaying
        ? "● AMBIENT SYNTH · PLAYING"
        : "● AMBIENT SYNTH · READY";

      sheetBody.innerHTML = `
        <div class="sp-player">
          <div class="sp-top">
            <span class="sp-badge">${badgeLabel}</span>
            ${
              displayUrl
                ? `<a href="${displayUrl}" target="_blank" rel="noopener noreferrer" style="color:#B3B0A8;text-decoration:underline;">Open on Spotify ↗</a>`
                : `<span style="color:#9A968E;">Local Web Audio</span>`
            }
          </div>

          <div class="sp-art-row">
            <div class="sp-art" style="background:${track.artBg};">
              ${
                showSpotify && liveSpotify.albumArt
                  ? `<img src="${liveSpotify.albumArt}" alt="${escapeHtml(displayTitle)}" style="width:100%;height:100%;object-fit:cover;" />`
                  : `<div class="sp-art-disc ${isPlaying ? "" : "is-paused"}"><div class="sp-art-center"></div></div>`
              }
            </div>
            <div class="sp-track-info">
              <div class="sp-track-title">${escapeHtml(displayTitle)}</div>
              <div class="sp-track-artist">${escapeHtml(displayArtist)}</div>
            </div>
            <button type="button" class="sp-like-btn ${isLiked ? "is-liked" : ""}" id="spLikeBtn" aria-label="Like track">
              ${isLiked ? "♥" : "♡"}
            </button>
          </div>

          <div class="sp-progress-wrap">
            <div class="sp-bar" id="spBar">
              <div class="sp-bar-fill" id="spBarFill" style="width:${pct.toFixed(1)}%;"></div>
            </div>
            <div class="sp-times">
              <span id="spElapsed">${formatTime(elapsed)}</span>
              <span>${formatTime(duration)}</span>
            </div>
          </div>

          <div class="sp-controls">
            <button type="button" class="sp-ctrl ${shuffleOn ? "is-on" : ""}" id="spShuffle" aria-label="Shuffle">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg>
            </button>
            <button type="button" class="sp-ctrl" id="spPrev" aria-label="Previous track">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor"><rect x="4" y="5" width="2.8" height="14" rx="1"/><polygon points="20 5 9 12 20 19"/></svg>
            </button>
            <button type="button" class="sp-play-btn" id="vinylPlayBtn" aria-label="${isPlaying ? "Pause" : "Play"}">
              ${
                isPlaying
                  ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>'
                  : '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><polygon points="7 4 20 12 7 20"/></svg>'
              }
            </button>
            <button type="button" class="sp-ctrl" id="spNext" aria-label="Next track">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor"><polygon points="4 5 15 12 4 19"/><rect x="17.2" y="5" width="2.8" height="14" rx="1"/></svg>
            </button>
            <button type="button" class="sp-ctrl ${repeatOn ? "is-on" : ""}" id="spRepeat" aria-label="Repeat">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>
            </button>
          </div>
        </div>
      `;

      document.getElementById("vinylPlayBtn").addEventListener("click", () => toggleSpotifyOrSynth());
      document.getElementById("spPrev").addEventListener("click", () => {
        const wasPlaying = isAudioPlaying();
        stopPreviewAudio();
        userSelectedLocal = true;
        liveSpotify = null;
        progressSec = 0;
        sound.selectTrack((trackIndex - 1 + TRACKS.length) % TRACKS.length, wasPlaying);
      });
      document.getElementById("spNext").addEventListener("click", () => {
        const wasPlaying = isAudioPlaying();
        stopPreviewAudio();
        userSelectedLocal = true;
        liveSpotify = null;
        progressSec = 0;
        const nextIdx = shuffleOn
          ? Math.floor(Math.random() * TRACKS.length)
          : (trackIndex + 1) % TRACKS.length;
        sound.selectTrack(nextIdx, wasPlaying);
      });
      document.getElementById("spShuffle").addEventListener("click", () => {
        shuffleOn = !shuffleOn;
        renderSheet("vinyl");
      });
      document.getElementById("spRepeat").addEventListener("click", () => {
        repeatOn = !repeatOn;
        if (previewAudio) previewAudio.loop = repeatOn;
        renderSheet("vinyl");
      });
      document.getElementById("spLikeBtn").addEventListener("click", (e) => {
        if (likedTracks.has(likeKey)) likedTracks.delete(likeKey);
        else {
          likedTracks.add(likeKey);
          spawnConfetti(e.clientX, e.clientY);
        }
        renderSheet("vinyl");
      });
      document.getElementById("spBar").addEventListener("click", (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        if (previewAudio && Number.isFinite(previewAudio.duration) && previewAudio.duration > 0) {
          previewAudio.currentTime = ratio * previewAudio.duration;
          progressSec = Math.floor(previewAudio.currentTime);
        } else {
          progressSec = Math.floor(ratio * duration);
          if (liveSpotify) liveSpotify.progressMs = progressSec * 1000;
        }
        renderSheet("vinyl");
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
            <span style="font-size:12px;color:#A8A29E;">2024 – Present</span>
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
              <span class="tag-pill">AI for Everyone — Coursera (2024)</span>
              <span class="tag-pill">Data Annotation &amp; Labeling Fundamentals — Udemy (2024)</span>
              <span class="tag-pill">Google Digital Marketing &amp; E-Commerce — Google, Coursera (2023)</span>
              <span class="tag-pill">Quality Management Systems (QMS) Training</span>
              <span class="tag-pill">Google Cloud AI</span>
              <span class="tag-pill">Stanford Machine Learning</span>
              <span class="tag-pill">IBM Data Analytics</span>
              <span class="tag-pill">AWS Machine Learning Foundations</span>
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
        <div class="ph-frame">
          <div class="ph-status">
            <span>WAT · Osogbo</span>
            <span>● Open to Remote</span>
            <span>5G 100%</span>
          </div>

          <div class="ph-contact-head">
            <div class="ph-avatar-ring">
              <svg width="58" height="60" viewBox="0 0 188 210" fill="none">
                <path d="M20 194 C24 156, 48 144, 90 144 C132 144, 156 156, 160 194 Z" fill="#FFFFFF" stroke="#1D1B18" stroke-width="5"/>
                <rect x="74" y="118" width="32" height="30" rx="10" fill="#9E6238" stroke="#1D1B18" stroke-width="5"/>
                <path d="M50 76 C50 42, 67 29, 90 29 C113 29, 130 42, 130 76 C130 107, 113 130, 90 130 C67 130, 50 107, 50 76 Z" fill="#B17244" stroke="#1D1B18" stroke-width="5"/>
                <path d="M50 74 C49 41, 66 26, 90 26 C114 26, 131 41, 130 74 L126 74 C126 59, 123 48, 116 44 C107 42, 73 42, 64 44 C57 48, 54 59, 54 74 Z" fill="#1D1B18"/>
                <circle cx="72" cy="79" r="5" fill="#1D1B18"/>
                <circle cx="108" cy="79" r="5" fill="#1D1B18"/>
                <path d="M77 110 C84 117, 96 117, 103 110" stroke="#1D1B18" stroke-width="5" stroke-linecap="round"/>
              </svg>
            </div>
            <div class="sh-subhead" style="margin-bottom:2px;">Raji Ayatullah</div>
            <div style="font-size:12.5px;color:var(--ink-muted);">${EMAIL}</div>

            <div class="ph-actions">
              <a class="ph-act-btn green" href="mailto:${EMAIL}">
                <span class="ph-act-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="3"/><polyline points="22 6 12 13 2 6"/></svg></span><span>Mail</span>
              </a>
              <button type="button" class="ph-act-btn" id="copyEmailBtn">
                <span class="ph-act-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg></span><span id="copyEmailLbl">Copy</span>
              </button>
              <a class="ph-act-btn" href="${GITHUB}" target="_blank" rel="noopener noreferrer">
                <span class="ph-act-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg></span><span>GitHub</span>
              </a>
              <a class="ph-act-btn" href="${CV_PATH}" download="Raji-Ayatullah-CV.pdf">
                <span class="ph-act-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg></span><span>CV</span>
              </a>
            </div>
          </div>

          <div class="ph-chat" id="phChat">
            ${chatMessages
              .map((m) =>
                m.html
                  ? `<div class="ph-bubble ${m.from}">${m.html}</div>`
                  : `<div class="ph-bubble ${m.from}">${escapeHtml(m.text)}</div>`
              )
              .join("")}
          </div>

          <form class="ph-composer" id="quickMsgForm">
            <input
              class="sketch-input"
              type="text"
              name="msg"
              placeholder="Write a message (opens your email app)..."
              autocomplete="off"
              required
            />
            <button type="submit" class="sketch-btn emerald" style="padding:8px 14px;">Email ↗</button>
          </form>
        </div>
      `;

      const phChat = document.getElementById("phChat");
      if (phChat) phChat.scrollTop = phChat.scrollHeight;

      const copyBtn = document.getElementById("copyEmailBtn");
      const copyLbl = document.getElementById("copyEmailLbl");
      copyBtn.addEventListener("click", (e) => {
        if (navigator.clipboard) navigator.clipboard.writeText(EMAIL).catch(() => {});
        copyLbl.textContent = "Copied ✓";
        spawnConfetti(e.clientX, e.clientY);
        setTimeout(() => {
          copyLbl.textContent = "Copy";
        }, 2000);
      });

      sheetBody.querySelectorAll("[data-copy-msg]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const val = btn.dataset.copyMsg || "";
          if (navigator.clipboard) navigator.clipboard.writeText(val).catch(() => {});
          btn.textContent = "Copied ✓";
          setTimeout(() => {
            btn.textContent = "Copy message";
          }, 2000);
        });
      });

      const form = document.getElementById("quickMsgForm");
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const fd = new FormData(form);
        const text = String(fd.get("msg") || "").trim();
        if (!text) return;
        const subj = encodeURIComponent("Hello Raji — from your portfolio");
        const body = encodeURIComponent(text);
        const mailtoHref = `mailto:${EMAIL}?subject=${subj}&body=${body}`;
        chatMessages.push({ from: "out", text });
        chatMessages.push({
          from: "in",
          html: `Opening your email client to send to <strong>${EMAIL}</strong>. If nothing opened, <a href="${mailtoHref}" style="text-decoration:underline;font-weight:600;">open mail draft ↗</a> or <button type="button" data-copy-msg="${escapeHtml(text)}" style="text-decoration:underline;font-weight:600;">copy message</button>.`,
        });
        renderSheet("contact");
        window.location.href = mailtoHref;
      });
    }
  }

  // Allow direct hash deep-links (#projects, #vinyl, #contact, #eval, #cv, #about)
  const initialHash = window.location.hash.replace("#", "");
  if (TITLES[initialHash]) {
    openSection(initialHash);
  }
})();
