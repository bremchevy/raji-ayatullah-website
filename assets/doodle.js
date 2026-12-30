/* ==========================================================================
   Raji Ayatullah — Interactive Doodle Portfolio Engine
   States: Passive · Hover/Synced · Active/Drag · Open
   ========================================================================== */

(() => {
  "use strict";

  setInterval(() => {
    const el = document.getElementById("phClock");
    if (el) el.textContent = "Osogbo · " + new Date().toLocaleTimeString("en-GB",{timeZone:"Africa/Lagos",hour:"2-digit",minute:"2-digit"});
  }, 1000);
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
        "One of the main developers of spacel.app at Zynra Studio, building and maintaining its iOS, Android, and web platforms. The flexible commercial space marketplace for Melbourne and Sydney supports hourly bookings, real-time messaging, Stripe payments, and a partner earnings dashboard.",
      live: "https://spacel.app/",
      caseStudy: "spacel-case-study.html",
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
        "Fragrance discovery app whose 4-question quiz recommends up to 3 matches from 12 fragrances across 4 scent families and 34 notes, with a filterable catalogue, favourites, and shopping bag. Scores 99 for desktop performance and 100 for SEO in Lighthouse.",
      live: "https://aurelia-perfume-finder.vercel.app/",
      code: "https://github.com/bremchevy/aurelia-perfume-finder",
      image: "assets/project-aurelia.webp",
      video: "assets/project-aurelia.mp4",
      stack: ["HTML", "CSS", "JavaScript", "UI/UX"],
    },
    {
      id: "mindgarden",
      name: "MindGarden",
      badge: "AI Study Planner",
      platforms: "Web · Vercel",
      summary:
        "Study planner that breaks 10-300 minute study blocks into focused sessions and breaks, combining a task checklist, 6 study templates, and a timer with 5 presets. Scores 98 for mobile performance and 100 for SEO in Lighthouse.",
      live: "https://mindgarden-study-planner.vercel.app/",
      code: "https://github.com/bremchevy/mindgarden-study-planner",
      image: "assets/project-mindgarden.webp",
      video: "assets/project-mindgarden.mp4",
      stack: ["HTML", "CSS", "JavaScript"],
    },
    {
      id: "pulse",
      name: "Pulse",
      badge: "Fitness Tracker",
      platforms: "Web · Vercel",
      summary:
        "Workout tracker supporting 8 workout types, 5 effort levels, and 6 preset training programs, with weekly minute goals and live progress charts. Scores 99 on desktop and 98 on mobile for Lighthouse performance with a 114 KiB page load.",
      live: "https://pulse-fitness-tracker-dun.vercel.app/",
      code: "https://github.com/bremchevy/pulse-fitness-tracker",
      image: "assets/project-pulse.webp",
      video: "assets/project-pulse.mp4",
      stack: ["HTML", "CSS", "JavaScript", "Product Design"],
    },
    {
      id: "nomad",
      name: "Nomad Eats",
      badge: "Food Discovery",
      platforms: "Web · Vercel",
      summary:
        "Food discovery interface featuring 15 restaurants across 5 cuisines and 11 Lagos areas, with live search by name or dish, cuisine and price filters, 4 sorting options, and a saved shortlist.",
      live: "https://nomad-eats-food-discovery.vercel.app/",
      code: "https://github.com/bremchevy/nomad-eats-food-discovery",
      image: "assets/project-nomad-eats.webp",
      video: "assets/project-nomad-eats.mp4",
      stack: ["HTML", "CSS", "JavaScript", "Discovery"],
    },
    {
      id: "shoptrack",
      name: "ShopTrack",
      badge: "Inventory & Sales Platform",
      platforms: "Web · Vercel",
      summary:
        "US retail inventory and sales dashboard with 6 connected views for stock tracking, low-stock alerts, sales, customers, and reports. Recording a sale automatically deducts stock and calculates 8.25% Texas sales tax in a 66 KiB browser app scoring 97 for desktop performance.",
      live: "https://shoptrack-store.vercel.app/",
      code: "https://github.com/bremchevy/shoptrack-store",
      image: "assets/project-shoptrack.webp",
      video: "assets/project-shoptrack.mp4",
      stack: ["HTML", "CSS", "JavaScript", "Dashboard"],
    },
    {
      id: "dear-osun",
      name: "Dear Osun",
      badge: "Visual Exploration · Osun State",
      platforms: "Web · Vercel · Supabase",
      summary:
        "Three-page visual exhibition of Osun State featuring a 31-photo gallery across 4 categories, 13 profiles of notable people, historical timelines, and cultural stories, paired with a Supabase community submission flow designed for moderated approval.",
      live: "https://dear-osun-bremchevys-projects.vercel.app/",
      code: "https://github.com/bremchevy/dear-osun",
      image: "assets/project-dear-osun.webp",
      stack: ["HTML", "CSS", "JavaScript", "Supabase"],
    },
  ];

  const TRACKS = [
      {
          "title": "Lagos Late Night",
          "artist": "Lo-fi Keys",
          "bpm": 76,
          "drums": "lofi",
          "swing": 0.12,
          "artBg": "linear-gradient(140deg, #E68A2E, #7C2D12)",
          "durationSec": 214,
          "chords": [
              [
                  53,
                  57,
                  60,
                  64
              ],
              [
                  57,
                  60,
                  64,
                  67
              ],
              [
                  50,
                  53,
                  57,
                  60
              ],
              [
                  46,
                  50,
                  53,
                  57
              ]
          ],
          "melody": [
              69,
              null,
              72,
              null,
              76,
              null,
              72,
              null,
              74,
              null,
              72,
              null,
              69,
              null,
              null,
              null,
              72,
              null,
              69,
              null,
              65,
              null,
              69,
              null,
              70,
              null,
              69,
              null,
              65,
              null,
              null,
              null
          ],
          "bass": [
              41,
              null,
              null,
              null,
              null,
              null,
              43,
              null,
              45,
              null,
              null,
              null,
              null,
              null,
              43,
              null,
              38,
              null,
              null,
              null,
              null,
              null,
              41,
              null,
              34,
              null,
              null,
              null,
              null,
              null,
              41,
              null
          ],
          "album": "Studio Loop"
      },
      {
          "title": "Abuja Sunrise",
          "artist": "Afrobeats Groove",
          "bpm": 104,
          "drums": "afro",
          "swing": 0.0,
          "artBg": "linear-gradient(140deg, #F59E0B, #9A3412)",
          "durationSec": 206,
          "chords": [
              [
                  60,
                  64,
                  67,
                  71
              ],
              [
                  57,
                  60,
                  64,
                  67
              ],
              [
                  53,
                  57,
                  60,
                  64
              ],
              [
                  55,
                  59,
                  62,
                  65
              ]
          ],
          "melody": [
              76,
              null,
              74,
              72,
              null,
              74,
              null,
              null,
              72,
              null,
              69,
              null,
              72,
              null,
              74,
              null,
              69,
              null,
              72,
              null,
              76,
              null,
              74,
              72,
              74,
              null,
              null,
              71,
              null,
              null,
              null,
              null
          ],
          "bass": [
              36,
              null,
              null,
              43,
              null,
              null,
              36,
              null,
              33,
              null,
              null,
              40,
              null,
              null,
              33,
              null,
              29,
              null,
              null,
              36,
              null,
              null,
              29,
              null,
              31,
              null,
              null,
              38,
              null,
              null,
              43,
              null
          ],
          "album": "Studio Loop"
      },
      {
          "title": "Osogbo Rain",
          "artist": "Chill Piano",
          "bpm": 68,
          "drums": "none",
          "swing": 0.0,
          "artBg": "linear-gradient(140deg, #3B82F6, #1E3A8A)",
          "durationSec": 188,
          "chords": [
              [
                  50,
                  57,
                  62,
                  65
              ],
              [
                  46,
                  53,
                  58,
                  62
              ],
              [
                  43,
                  50,
                  55,
                  59
              ],
              [
                  45,
                  52,
                  57,
                  60
              ]
          ],
          "melody": [
              74,
              null,
              null,
              72,
              null,
              null,
              69,
              null,
              70,
              null,
              null,
              69,
              null,
              null,
              65,
              null,
              67,
              null,
              null,
              69,
              null,
              null,
              71,
              null,
              72,
              null,
              null,
              69,
              null,
              null,
              null,
              null
          ],
          "bass": [
              38,
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              34,
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              31,
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              33,
              null,
              null,
              null,
              null,
              null,
              null,
              null
          ],
          "album": "Studio Loop"
      },
      {
          "title": "Midnight Debug",
          "artist": "Synthwave Arp",
          "bpm": 92,
          "drums": "synth",
          "swing": 0.0,
          "artBg": "linear-gradient(140deg, #8B5CF6, #3B0764)",
          "durationSec": 196,
          "chords": [
              [
                  57,
                  60,
                  64
              ],
              [
                  53,
                  57,
                  60
              ],
              [
                  48,
                  52,
                  55
              ],
              [
                  55,
                  59,
                  62
              ]
          ],
          "melody": [
              69,
              72,
              76,
              72,
              69,
              72,
              76,
              79,
              77,
              72,
              69,
              72,
              77,
              81,
              77,
              72,
              72,
              76,
              79,
              76,
              72,
              76,
              79,
              84,
              83,
              79,
              76,
              79,
              83,
              86,
              83,
              79
          ],
          "bass": [
              33,
              null,
              33,
              null,
              33,
              null,
              33,
              null,
              29,
              null,
              29,
              null,
              29,
              null,
              29,
              null,
              36,
              null,
              36,
              null,
              36,
              null,
              36,
              null,
              31,
              null,
              31,
              null,
              31,
              null,
              38,
              null
          ],
          "album": "Studio Loop"
      },
      {
          "title": "Rainy Studio",
          "artist": "Jazz Rhodes",
          "bpm": 82,
          "drums": "lofi",
          "swing": 0.18,
          "artBg": "linear-gradient(140deg, #0EA5E9, #164E63)",
          "durationSec": 224,
          "chords": [
              [
                  51,
                  55,
                  58,
                  62
              ],
              [
                  56,
                  60,
                  63,
                  67
              ],
              [
                  49,
                  53,
                  56,
                  60
              ],
              [
                  53,
                  57,
                  60,
                  64
              ]
          ],
          "melody": [
              70,
              null,
              null,
              74,
              null,
              72,
              null,
              null,
              75,
              null,
              null,
              72,
              null,
              null,
              70,
              null,
              68,
              null,
              null,
              72,
              null,
              70,
              null,
              null,
              69,
              null,
              72,
              null,
              null,
              null,
              null,
              null
          ],
          "bass": [
              39,
              null,
              null,
              null,
              null,
              null,
              46,
              null,
              44,
              null,
              null,
              null,
              null,
              null,
              51,
              null,
              37,
              null,
              null,
              null,
              null,
              null,
              44,
              null,
              41,
              null,
              null,
              null,
              null,
              null,
              48,
              null
          ],
          "album": "Studio Loop"
      },
      {
          "title": "Golden Hour Drive",
          "artist": "Cinematic",
          "bpm": 72,
          "drums": "none",
          "swing": 0.0,
          "artBg": "linear-gradient(140deg, #16A34A, #14532D)",
          "durationSec": 242,
          "chords": [
              [
                  48,
                  55,
                  60,
                  64
              ],
              [
                  43,
                  50,
                  55,
                  59
              ],
              [
                  45,
                  52,
                  57,
                  60
              ],
              [
                  41,
                  48,
                  53,
                  57
              ]
          ],
          "melody": [
              72,
              null,
              76,
              null,
              79,
              null,
              76,
              null,
              74,
              null,
              71,
              null,
              74,
              null,
              null,
              null,
              76,
              null,
              72,
              null,
              69,
              null,
              72,
              null,
              77,
              null,
              76,
              null,
              72,
              null,
              null,
              null
          ],
          "bass": [
              36,
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              31,
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              33,
              null,
              null,
              null,
              null,
              null,
              null,
              null,
              29,
              null,
              null,
              null,
              null,
              null,
              null,
              null
          ],
          "album": "Studio Loop"
      }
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

    const mf = (m) => 440 * Math.pow(2, (m - 69) / 12);
    let delayNode = null;
    function ensureDelay(c) {
      if (!delayNode) {
        delayNode = c.createDelay(1);
        delayNode.delayTime.value = 0.28;
        const fb = c.createGain(); fb.gain.value = 0.32;
        const wet = c.createGain(); wet.gain.value = 0.18;
        delayNode.connect(fb); fb.connect(delayNode);
        delayNode.connect(wet); wet.connect(outputGain);
      }
      return delayNode;
    }
    function note(midi, at, dur, vol, type) {
      const c = ensureCtx(); if (!c) return;
      const osc = c.createOscillator(); osc.type = type; osc.frequency.value = mf(midi);
      const g = c.createGain();
      g.gain.setValueAtTime(0.0001, at);
      g.gain.linearRampToValueAtTime(vol, at + 0.01);
      g.gain.exponentialRampToValueAtTime(0.001, at + dur);
      osc.connect(g); g.connect(outputGain); g.connect(ensureDelay(c));
      osc.addEventListener("ended", () => { activeOscs = activeOscs.filter((o) => o !== osc); });
      activeOscs.push(osc); osc.start(at); osc.stop(at + dur + 0.05);
    }
    function pad(midis, at, dur) {
      const c = ensureCtx(); if (!c) return;
      const filter = c.createBiquadFilter(); filter.type = "lowpass"; filter.frequency.value = 1150;
      const g = c.createGain();
      g.gain.setValueAtTime(0.0001, at);
      g.gain.linearRampToValueAtTime(0.035, at + 0.4);
      g.gain.setValueAtTime(0.035, at + Math.max(0.4, dur - 0.4));
      g.gain.linearRampToValueAtTime(0.0001, at + dur);
      filter.connect(g); g.connect(outputGain);
      midis.forEach((m) => {
        const osc = c.createOscillator(); osc.type = "triangle"; osc.frequency.value = mf(m);
        osc.connect(filter);
        osc.addEventListener("ended", () => { activeOscs = activeOscs.filter((o) => o !== osc); });
        activeOscs.push(osc); osc.start(at); osc.stop(at + dur + 0.05);
      });
    }
    function kick(at, vol) {
      const c = ensureCtx(); if (!c) return;
      const osc = c.createOscillator(); const g = c.createGain();
      osc.frequency.setValueAtTime(120, at);
      osc.frequency.exponentialRampToValueAtTime(45, at + 0.16);
      g.gain.setValueAtTime(vol, at);
      g.gain.exponentialRampToValueAtTime(0.001, at + 0.18);
      osc.connect(g); g.connect(outputGain);
      activeOscs.push(osc); osc.start(at); osc.stop(at + 0.2);
    }
    function hat(at, vol, open) {
      const c = ensureCtx(); if (!c) return;
      const len = Math.floor(c.sampleRate * (open ? 0.12 : 0.04));
      const buf = c.createBuffer(1, len, c.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
      const src = c.createBufferSource(); src.buffer = buf;
      const hp = c.createBiquadFilter(); hp.type = "highpass"; hp.frequency.value = 7000;
      const g = c.createGain(); g.gain.value = vol;
      src.connect(hp); hp.connect(g); g.connect(outputGain);
      activeOscs.push(src); src.start(at);
    }
    let step = 0;
    function startLoop() {
      stopLoop(true);
      isPlaying = true;
      step = 0;
      const playStep = () => {
        if (!isPlaying) return;
        const c = ensureCtx(); if (!c) return;
        const t = TRACKS[trackIndex];
        const eighth = 60 / t.bpm / 2;
        const i = step % 32;
        const at = c.currentTime + 0.03 + (i % 2 ? eighth * (t.swing || 0) : 0);
        if (i % 8 === 0) pad(t.chords[Math.floor(i / 8)], at, eighth * 8 + 0.3);
        if (t.melody[i]) note(t.melody[i], at, eighth * 1.8, 0.11, "triangle");
        if (t.bass[i]) note(t.bass[i], at, eighth * 2.2, 0.20, "sine");
        if (t.drums === "lofi") {
          if (i % 8 === 0) kick(at, 0.35);
          if (i % 8 === 6) kick(at, 0.2);
          if (i % 2 === 0) hat(at, 0.035, false);
          if (i % 8 === 4) hat(at, 0.07, true);
        } else if (t.drums === "afro") {
          if (i % 4 === 0) kick(at, 0.38);
          hat(at, 0.03, false);
          if (i % 8 === 7) hat(at, 0.06, true);
        } else if (t.drums === "synth") {
          if (i % 4 === 0) kick(at, 0.42);
          if (i % 2 === 1) hat(at, 0.04, false);
        }
        step++;
        timer = setTimeout(playStep, eighth * 1000);
      };
      playStep();
      syncVinylUI();
    }

    function stopLoop(silent = false) {
      isPlaying = false;
      if (timer) {
        clearTimeout(timer);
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
    const img=document.getElementById("rajiPortraitImg"); if(img) img.setAttribute("href", hasShades ? "assets/raji-portrait-shades.webp" : "assets/raji-portrait.webp");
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
  function showChevyAnimation() {
    let ov = document.getElementById("chevyAnimOverlay");
    if (!ov) {
      ov = document.createElement("div");
      ov.id = "chevyAnimOverlay";
      ov.innerHTML = '<canvas class="chevy-confetti"></canvas><div class="chevy-anim-card"><div class="chevy-bubble">hey, I\'m Chevy!</div><img src="assets/raji-portrait-shades.webp" alt="Chevy doodle" style="width:100%;height:100%;object-fit:cover;animation:chevyBob 1.6s ease-in-out infinite"><style>@keyframes chevyBob{0%,100%{transform:translateY(0) rotate(-1deg) scale(1)}50%{transform:translateY(-10px) rotate(1deg) scale(1.03)}}</style><button type="button" class="chevy-anim-close" aria-label="Close">\u00d7</button></div>';
      document.body.appendChild(ov);
      ov.addEventListener("click", () => { ov.classList.remove("is-open"); ov.querySelector("video").pause(); });
    }
    ov.classList.remove("is-open"); void ov.offsetWidth;
    ov.classList.add("is-open"); burstConfetti(ov); popSound();
    const v = ov.querySelector("video"); v.currentTime = 0; v.play().catch(()=>{});
  }
  function popSound() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      const ac = popSound._ac || (popSound._ac = new AC());
      if (ac.state === "suspended") ac.resume();
      const t = ac.currentTime;
      [523.25, 783.99].forEach((f, i) => {
        const o = ac.createOscillator(), g = ac.createGain();
        o.type = "sine"; o.frequency.setValueAtTime(f, t + i * 0.09);
        g.gain.setValueAtTime(0.0001, t + i * 0.09);
        g.gain.exponentialRampToValueAtTime(0.18, t + i * 0.09 + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.09 + 0.28);
        o.connect(g).connect(ac.destination); o.start(t + i * 0.09); o.stop(t + i * 0.09 + 0.3);
      });
    } catch (e) {}
  }
  function burstConfetti(ov) {
    const cv = ov.querySelector(".chevy-confetti"); if (!cv) return;
    cv.width = innerWidth; cv.height = innerHeight;
    const ctx = cv.getContext("2d");
    const colors = ["#E68A2E","#1F6E43","#FDE68A","#3B82F6","#EA580C","#FFFDF8"];
    const parts = Array.from({length: 90}, () => ({
      x: innerWidth/2, y: innerHeight/2,
      vx: (Math.random()-0.5)*14, vy: -Math.random()*11-3,
      s: Math.random()*8+4, r: Math.random()*Math.PI, vr: (Math.random()-0.5)*0.3,
      c: colors[Math.floor(Math.random()*colors.length)]
    }));
    const t0 = performance.now();
    (function tick(t) {
      ctx.clearRect(0,0,cv.width,cv.height);
      parts.forEach(pt => { pt.x+=pt.vx; pt.y+=pt.vy; pt.vy+=0.35; pt.vx*=0.99; pt.r+=pt.vr;
        ctx.save(); ctx.translate(pt.x,pt.y); ctx.rotate(pt.r); ctx.fillStyle=pt.c;
        ctx.fillRect(-pt.s/2,-pt.s/2,pt.s,pt.s*0.6); ctx.restore(); });
      if (t - t0 < 1600) requestAnimationFrame(tick); else ctx.clearRect(0,0,cv.width,cv.height);
    })(t0);
  }
  if (brandReset) {
    brandReset.addEventListener("click", (e) => {
      e.preventDefault();
      closeSheet();
      tidyDoodles();
      showChevyAnimation();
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
              Open ${sel.name} <svg class="ext-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg>
            </a>
            ${
              sel.caseStudy
                ? `<a class="sketch-btn" href="${sel.caseStudy}">Case study</a>`
                : ""
            }
            ${
              sel.code
                ? `<a class="sketch-btn" href="${sel.code}" target="_blank" rel="noopener noreferrer">Source <svg class="ext-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg></a>`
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
                ? `<a href="${displayUrl}" target="_blank" rel="noopener noreferrer" style="color:#B3B0A8;text-decoration:underline;">Open on Spotify <svg class="ext-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg></a>`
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
              <span class="tag-pill">JavaScript</span><span class="tag-pill">HTML &amp; CSS</span><span class="tag-pill">Tailwind CSS</span>
              <span class="tag-pill">Node.js</span><span class="tag-pill">Vercel</span><span class="tag-pill">GitHub</span>
              <span class="tag-pill">Responsive Design</span><span class="tag-pill">REST APIs</span><span class="tag-pill">Product Design</span>
            </div>
          </div>
          <div class="sketch-card">
            <div class="sh-subhead">AI Evaluation &amp; QA</div>
            <div class="pill-row">
              <span class="tag-pill">LLM Response Ranking</span><span class="tag-pill">Hallucination Audits</span>
              <span class="tag-pill">Prompt Engineering</span><span class="tag-pill">Multimodal Eval</span>
              <span class="tag-pill">Label Studio</span><span class="tag-pill">Outlier &amp; Scale AI</span>
              <span class="tag-pill">GEO / AEO</span><span class="tag-pill">AI Video Production</span><span class="tag-pill">Factuality Checking</span>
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
            <span id="phClock">Osogbo</span>
            <span>● Open to Remote</span>
            <span>NG · English</span>
          </div>

          <div class="ph-contact-head">
            <div class="ph-avatar-ring"><img src="assets/raji-portrait.webp" alt="Raji Ayatullah" class="ph-avatar-img"></div>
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
            <button type="submit" class="sketch-btn emerald" style="padding:8px 14px;">Email <svg class="ext-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg></button>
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
          html: `Opening your email client to send to <strong>${EMAIL}</strong>. If nothing opened, <a href="${mailtoHref}" style="text-decoration:underline;font-weight:600;">open mail draft <svg class="ext-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg></a> or <button type="button" data-copy-msg="${escapeHtml(text)}" style="text-decoration:underline;font-weight:600;">copy message</button>.`,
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
