const SITE_LINKS = {
  profiles: {
    scholar: "https://scholar.google.com/citations?user=1ckJWpcAAAAJ&hl=en",
    orcid: "https://orcid.org/0009-0006-8510-7043",
    openreview: "https://openreview.net/profile?id=~Eshan_Varma1",
    linkedin: "https://www.linkedin.com/in/eshanv/",
    github: "https://github.com/eshannv",
  },
  affiliations: {
    hive: "https://hive.chia.cam.ac.uk/",
  },
  press: {
    "stthomas-mayo":
      "https://news.stthomas.edu/innovative-thinking-drives-leading-edge-student-work-with-mayo-clinic/",
  },
};

function initFloatingInfinities() {
  const stage = document.getElementById("infinity-stage");
  const container = document.getElementById("infinity-motes");
  if (!stage || !container) return;

  const MOTES = [
    { cls: "inf-drift-lr", x: 0, y: 6, dur: 46, del: -4, sway: "-5vh", op: 0.2 },
    { cls: "inf-drift-lr", x: 0, y: 20, dur: 52, del: -21, sway: "6vh", op: 0.18 },
    { cls: "inf-drift-lr", x: 0, y: 35, dur: 48, del: -35, sway: "-6vh", op: 0.17 },
    { cls: "inf-drift-lr", x: 0, y: 50, dur: 50, del: -14, sway: "5vh", op: 0.17 },
    { cls: "inf-drift-lr", x: 0, y: 65, dur: 45, del: -28, sway: "-5vh", op: 0.19 },
    { cls: "inf-drift-lr", x: 0, y: 80, dur: 49, del: -9, sway: "6vh", op: 0.2 },
    { cls: "inf-drift-lr", x: 0, y: 92, dur: 54, del: -41, sway: "-4vh", op: 0.2 },

    { cls: "inf-drift-rl", x: 0, y: 12, dur: 50, del: -11, sway: "5vh", op: 0.2 },
    { cls: "inf-drift-rl", x: 0, y: 27, dur: 47, del: -27, sway: "-6vh", op: 0.17 },
    { cls: "inf-drift-rl", x: 0, y: 42, dur: 51, del: -6, sway: "6vh", op: 0.17 },
    { cls: "inf-drift-rl", x: 0, y: 57, dur: 46, del: -33, sway: "-5vh", op: 0.18 },
    { cls: "inf-drift-rl", x: 0, y: 73, dur: 48, del: -19, sway: "5vh", op: 0.2 },
    { cls: "inf-drift-rl", x: 0, y: 87, dur: 53, del: -38, sway: "-6vh", op: 0.2 },
    { cls: "inf-drift-rl", x: 0, y: 96, dur: 55, del: -24, sway: "4vh", op: 0.19 },

    { cls: "inf-drift-tb", x: 7, y: 0, dur: 48, del: -7, sway: "8vw", op: 0.2 },
    { cls: "inf-drift-tb", x: 21, y: 0, dur: 52, del: -29, sway: "-7vw", op: 0.19 },
    { cls: "inf-drift-tb", x: 36, y: 0, dur: 46, del: -15, sway: "8vw", op: 0.17 },
    { cls: "inf-drift-tb", x: 51, y: 0, dur: 50, del: -37, sway: "-8vw", op: 0.17 },
    { cls: "inf-drift-tb", x: 66, y: 0, dur: 47, del: -21, sway: "7vw", op: 0.18 },
    { cls: "inf-drift-tb", x: 81, y: 0, dur: 53, del: -11, sway: "-7vw", op: 0.2 },
    { cls: "inf-drift-tb", x: 93, y: 0, dur: 45, del: -40, sway: "-6vw", op: 0.2 },

    { cls: "inf-drift-bt", x: 13, y: 0, dur: 51, del: -16, sway: "7vw", op: 0.2 },
    { cls: "inf-drift-bt", x: 28, y: 0, dur: 47, del: -34, sway: "-8vw", op: 0.18 },
    { cls: "inf-drift-bt", x: 44, y: 0, dur: 53, del: -8, sway: "8vw", op: 0.17 },
    { cls: "inf-drift-bt", x: 59, y: 0, dur: 49, del: -26, sway: "-7vw", op: 0.17 },
    { cls: "inf-drift-bt", x: 74, y: 0, dur: 46, del: -42, sway: "7vw", op: 0.19 },
    { cls: "inf-drift-bt", x: 88, y: 0, dur: 52, del: -19, sway: "-6vw", op: 0.2 },
    { cls: "inf-drift-bt", x: 4, y: 0, dur: 55, del: -31, sway: "6vw", op: 0.2 },

    { cls: "inf-bounce-a", x: 5, y: 11, dur: 32, del: -5, op: 0.2 },
    { cls: "inf-bounce-c", x: 17, y: 8, dur: 35, del: -17, op: 0.19 },
    { cls: "inf-bounce-a", x: 30, y: 13, dur: 31, del: -24, op: 0.17 },
    { cls: "inf-bounce-b", x: 43, y: 9, dur: 34, del: -11, op: 0.17 },
    { cls: "inf-bounce-c", x: 56, y: 14, dur: 30, del: -28, op: 0.17 },
    { cls: "inf-bounce-b", x: 69, y: 8, dur: 36, del: -7, op: 0.19 },
    { cls: "inf-bounce-c", x: 81, y: 12, dur: 33, del: -19, op: 0.2 },
    { cls: "inf-bounce-b", x: 92, y: 10, dur: 31, del: -26, op: 0.2 },

    { cls: "inf-bounce-c", x: 6, y: 34, dur: 34, del: -13, op: 0.2 },
    { cls: "inf-bounce-a", x: 18, y: 38, dur: 30, del: -22, op: 0.18 },
    { cls: "inf-bounce-c", x: 32, y: 31, dur: 36, del: -9, op: 0.16 },
    { cls: "inf-bounce-b", x: 46, y: 36, dur: 33, del: -27, op: 0.16 },
    { cls: "inf-bounce-a", x: 60, y: 33, dur: 35, del: -15, op: 0.16 },
    { cls: "inf-bounce-d", x: 73, y: 39, dur: 31, del: -4, op: 0.17 },
    { cls: "inf-bounce-b", x: 84, y: 32, dur: 34, del: -20, op: 0.2 },
    { cls: "inf-bounce-d", x: 93, y: 37, dur: 32, del: -12, op: 0.2 },

    { cls: "inf-bounce-a", x: 5, y: 59, dur: 31, del: -18, op: 0.2 },
    { cls: "inf-bounce-d", x: 16, y: 63, dur: 35, del: -6, op: 0.19 },
    { cls: "inf-bounce-a", x: 29, y: 57, dur: 33, del: -25, op: 0.17 },
    { cls: "inf-bounce-d", x: 44, y: 62, dur: 30, del: -14, op: 0.17 },
    { cls: "inf-bounce-b", x: 58, y: 58, dur: 36, del: -29, op: 0.17 },
    { cls: "inf-bounce-a", x: 71, y: 64, dur: 32, del: -8, op: 0.18 },
    { cls: "inf-bounce-d", x: 83, y: 56, dur: 34, del: -21, op: 0.2 },
    { cls: "inf-bounce-b", x: 92, y: 62, dur: 30, del: -16, op: 0.2 },

    { cls: "inf-bounce-d", x: 7, y: 84, dur: 35, del: -10, op: 0.2 },
    { cls: "inf-bounce-a", x: 20, y: 88, dur: 32, del: -23, op: 0.2 },
    { cls: "inf-bounce-d", x: 34, y: 81, dur: 34, del: -5, op: 0.19 },
    { cls: "inf-bounce-a", x: 48, y: 87, dur: 31, del: -19, op: 0.19 },
    { cls: "inf-bounce-b", x: 62, y: 82, dur: 36, del: -28, op: 0.19 },
    { cls: "inf-bounce-d", x: 75, y: 89, dur: 33, del: -12, op: 0.19 },
    { cls: "inf-bounce-b", x: 86, y: 83, dur: 30, del: -24, op: 0.2 },
    { cls: "inf-bounce-d", x: 93, y: 90, dur: 35, del: -15, op: 0.2 },
  ];

  const frag = document.createDocumentFragment();
  for (let i = 0; i < MOTES.length; i++) {
    const m = MOTES[i];
    const el = document.createElement("span");
    el.className = `inf-mote inf-c${i % 5} ${m.cls}`;
    el.style.left = `${m.x}%`;
    el.style.top = `${m.y}%`;
    el.style.setProperty("--dur", `${m.dur}s`);
    el.style.setProperty("--del", `${m.del}s`);
    el.style.setProperty("--op", String(m.op));
    if (m.sway) {
      el.style.setProperty("--sway", m.sway);
    }
    frag.appendChild(el);
  }

  container.textContent = "";
  container.appendChild(frag);

  const toggleBtn = document.getElementById("infinity-toggle");
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let userEnabled = !prefersReduced;
  let windowFocused = document.hasFocus ? document.hasFocus() : true;

  function syncPlayState() {
    stage.classList.toggle("is-hidden", !userEnabled);
    stage.classList.toggle("is-hibernating", document.hidden);
    stage.classList.toggle("is-paused", !windowFocused && !document.hidden);
    if (toggleBtn) {
      toggleBtn.setAttribute("aria-pressed", String(userEnabled));
    }
  }

  document.addEventListener("visibilitychange", syncPlayState);
  window.addEventListener("blur", () => {
    windowFocused = false;
    syncPlayState();
  });
  window.addEventListener("focus", () => {
    windowFocused = true;
    syncPlayState();
  });

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      userEnabled = !userEnabled;
      syncPlayState();
    });
  }

  syncPlayState();
  container.classList.add("is-ready");
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-profile]").forEach((el) => {
    const key = el.getAttribute("data-profile");
    if (SITE_LINKS.profiles[key]) {
      el.setAttribute("href", SITE_LINKS.profiles[key]);
    }
  });

  document.querySelectorAll("[data-affiliation]").forEach((el) => {
    const key = el.getAttribute("data-affiliation");
    if (SITE_LINKS.affiliations[key]) {
      el.setAttribute("href", SITE_LINKS.affiliations[key]);
    }
  });

  document.querySelectorAll("[data-press]").forEach((el) => {
    const key = el.getAttribute("data-press");
    if (SITE_LINKS.press[key]) {
      el.setAttribute("href", SITE_LINKS.press[key]);
    }
  });

  const tabButtons = Array.from(document.querySelectorAll('[role="tab"][data-tab]'));
  const tabPanels = Array.from(document.querySelectorAll('[role="tabpanel"]'));
  const validTabs = new Set(tabButtons.map((btn) => btn.dataset.tab));

  function activateTab(tabName, updateHash = true) {
    const resolved = tabName === "press" || tabName === "media" ? "highlights" : tabName;
    const target = validTabs.has(resolved) ? resolved : "home";

    for (let i = 0; i < tabButtons.length; i++) {
      const btn = tabButtons[i];
      const isSelected = btn.dataset.tab === target;
      if (btn.getAttribute("aria-selected") !== String(isSelected)) {
        btn.setAttribute("aria-selected", String(isSelected));
      }
    }

    for (let i = 0; i < tabPanels.length; i++) {
      const panel = tabPanels[i];
      panel.classList.toggle("is-active", panel.id === `panel-${target}`);
    }

    if (updateHash) {
      const newHash = target === "home" ? "#home" : `#${target}`;
      if (window.location.hash !== newHash) {
        try {
          history.replaceState(null, "", newHash);
        } catch {}
      }
    }
  }

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activateTab(btn.dataset.tab, true);
    });
  });

  document.querySelectorAll("[data-tab-link]").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      activateTab(link.getAttribute("data-tab-link"), true);
    });
  });

  window.addEventListener("hashchange", () => {
    const hashTab = window.location.hash.replace(/^#/, "");
    activateTab(hashTab, false);
  });

  const initialHash = window.location.hash.replace(/^#/, "");
  if (initialHash) {
    activateTab(initialHash, false);
  }

  const yearEl = document.getElementById("copyright-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  window.requestAnimationFrame(() => {
    window.setTimeout(initFloatingInfinities, 20);
  });
});
