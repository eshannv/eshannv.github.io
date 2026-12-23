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
    "cambridge-chia":
      "https://www.chia.cam.ac.uk/news/explore-chia-research-social-and-interactive-ai",
    "stthomas-mayo":
      "https://news.stthomas.edu/innovative-thinking-drives-leading-edge-student-work-with-mayo-clinic/",
  },
};

function initFloatingInfinities() {
  const stage = document.getElementById("infinity-stage");
  const container = document.getElementById("infinity-motes");
  if (!stage || !container) return;

  const MOTES = [
    { cls: "inf-stream-lr1", x: 0, y: 9, dur: 48, del: -6, op: 0.24 },
    { cls: "inf-stream-lr2", x: 0, y: 27, dur: 54, del: -24, op: 0.21 },
    { cls: "inf-stream-lr1", x: 0, y: 46, dur: 50, del: -39, op: 0.2 },
    { cls: "inf-stream-lr2", x: 0, y: 66, dur: 52, del: -15, op: 0.22 },
    { cls: "inf-stream-lr1", x: 0, y: 86, dur: 46, del: -32, op: 0.24 },

    { cls: "inf-stream-rl1", x: 0, y: 16, dur: 52, del: -13, op: 0.24 },
    { cls: "inf-stream-rl2", x: 0, y: 36, dur: 49, del: -29, op: 0.2 },
    { cls: "inf-stream-rl1", x: 0, y: 56, dur: 55, del: -8, op: 0.21 },
    { cls: "inf-stream-rl2", x: 0, y: 76, dur: 48, del: -35, op: 0.23 },
    { cls: "inf-stream-rl1", x: 0, y: 93, dur: 51, del: -20, op: 0.24 },

    { cls: "inf-stream-tb", x: 9, y: 0, dur: 50, del: -9, op: 0.24 },
    { cls: "inf-stream-tb", x: 28, y: 0, dur: 54, del: -31, op: 0.21 },
    { cls: "inf-stream-tb", x: 49, y: 0, dur: 48, del: -17, op: 0.2 },
    { cls: "inf-stream-tb", x: 70, y: 0, dur: 52, del: -39, op: 0.21 },
    { cls: "inf-stream-tb", x: 89, y: 0, dur: 49, del: -23, op: 0.24 },

    { cls: "inf-stream-bt", x: 18, y: 0, dur: 53, del: -18, op: 0.24 },
    { cls: "inf-stream-bt", x: 39, y: 0, dur: 49, del: -36, op: 0.2 },
    { cls: "inf-stream-bt", x: 60, y: 0, dur: 55, del: -10, op: 0.21 },
    { cls: "inf-stream-bt", x: 79, y: 0, dur: 51, del: -28, op: 0.23 },
    { cls: "inf-stream-bt", x: 94, y: 0, dur: 48, del: -42, op: 0.24 },

    { cls: "inf-glide-a", x: 8, y: 14, dur: 30, del: -5, op: 0.25 },
    { cls: "inf-glide-b", x: 34, y: 11, dur: 33, del: -16, op: 0.21 },
    { cls: "inf-glide-c", x: 62, y: 13, dur: 29, del: -22, op: 0.21 },
    { cls: "inf-glide-d", x: 88, y: 12, dur: 32, del: -9, op: 0.25 },

    { cls: "inf-glide-c", x: 10, y: 39, dur: 32, del: -13, op: 0.24 },
    { cls: "inf-glide-a", x: 38, y: 36, dur: 34, del: -24, op: 0.19 },
    { cls: "inf-glide-d", x: 66, y: 38, dur: 30, del: -8, op: 0.19 },
    { cls: "inf-glide-b", x: 90, y: 40, dur: 33, del: -20, op: 0.24 },

    { cls: "inf-glide-a", x: 9, y: 65, dur: 31, del: -18, op: 0.24 },
    { cls: "inf-glide-d", x: 36, y: 63, dur: 33, del: -7, op: 0.21 },
    { cls: "inf-glide-b", x: 64, y: 66, dur: 30, del: -25, op: 0.21 },
    { cls: "inf-glide-c", x: 89, y: 64, dur: 34, del: -14, op: 0.24 },

    { cls: "inf-glide-d", x: 12, y: 88, dur: 33, del: -10, op: 0.25 },
    { cls: "inf-glide-a", x: 40, y: 86, dur: 30, del: -21, op: 0.22 },
    { cls: "inf-glide-b", x: 68, y: 89, dur: 34, del: -15, op: 0.22 },
    { cls: "inf-glide-c", x: 90, y: 87, dur: 31, del: -26, op: 0.25 },
  ];

  const frag = document.createDocumentFragment();
  for (let i = 0; i < MOTES.length; i++) {
    const m = MOTES[i];
    const el = document.createElement("span");
    el.className = `inf-mote ${m.cls}`;
    el.style.left = `${m.x}%`;
    el.style.top = `${m.y}%`;
    el.style.setProperty("--dur", `${m.dur}s`);
    el.style.setProperty("--del", `${m.del}s`);
    el.style.setProperty("--op", String(m.op));
    frag.appendChild(el);
  }

  container.textContent = "";
  container.appendChild(frag);

  const toggleBtn = document.getElementById("infinity-toggle");
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let userEnabled = !prefersReduced;

  function syncPlayState() {
    stage.classList.toggle("is-hidden", !userEnabled);
    stage.classList.toggle("is-paused", document.visibilityState === "hidden");
    if (toggleBtn) {
      toggleBtn.setAttribute("aria-pressed", String(userEnabled));
    }
  }

  document.addEventListener("visibilitychange", syncPlayState);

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
