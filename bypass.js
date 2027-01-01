// ==UserScript==
// @name         MOWA Overlay Nuker & Link Scanner
// @namespace    https://github.com/fumoexe/mowa-unlocker
// @version      1.0.0
// @description  Auto-detects and removes follow-gate overlays, restores scrolling/clicks, and scans DOM + JS bundles for exposed download links.
// @author       YOUR_USERNAME
// @match        *://*/*
// @grant        GM_registerMenuCommand
// @run-at       document-idle
// ==/UserScript==

(function () {
  "use strict";

  const LOG_PREFIX = "%c[MOWA]";
  const STYLE_OK = "color:#00ff9c;font-weight:bold";
  const STYLE_INFO = "color:#00f0ff;font-weight:bold";
  const STYLE_WARN = "color:#ffaa00;font-weight:bold";

  const TRIGGER_PHRASES = [
    "follow to unlock",
    "follow us",
    "paste the link",
    "steal the game",
    "unlock link",
    "subscribe to unlock",
  ];

  const URL_REGEX =
    /https?:\/\/[^\s"'<>\\`]+(?:\.zip|\.rar|\.7z|github\.com|drive\.google\.com|mega\.nz|dropbox\.com|mediafire\.com|notion\.site|gumroad\.com|gist\.github\.com)[^\s"'<>\\`]*/gi;

  // ============ PART 1: Remove overlays & restore scrolling ============
  function nukeOverlays() {
    let removed = 0;

    document.querySelectorAll("div, section, aside").forEach((el) => {
      if (!el.isConnected) return;
      const s = getComputedStyle(el);
      const z = parseInt(s.zIndex, 10) || 0;
      const covers =
        el.offsetWidth >= window.innerWidth * 0.5 &&
        el.offsetHeight >= window.innerHeight * 0.5;

      if ((s.position === "fixed" || s.position === "sticky") && (z >= 50 || covers)) {
        const txt = (el.innerText || "").toLowerCase();
        const matchesPhrase = TRIGGER_PHRASES.some((p) => txt.includes(p));
        if (matchesPhrase || (covers && z >= 50)) {
          el.remove();
          removed++;
        }
      }
    });

    if (removed > 0) {
      restoreInteractions();
      console.log(`${LOG_PREFIX} Removed ${removed} overlay(s). Scrolling restored.`, STYLE_OK);
    }
    return removed;
  }

  // ============ PART 2: Restore scroll, clicks & remove locks ============
  function restoreInteractions() {
    document.documentElement.style.setProperty("overflow", "auto", "important");
    document.body.style.setProperty("overflow", "auto", "important");
    document.body.classList.remove("overflow-hidden", "modal-open", "no-scroll");

    document.documentElement.style.setProperty("pointer-events", "auto", "important");
    document.body.style.setProperty("pointer-events", "auto", "important");

    document.querySelectorAll("[inert]").forEach((el) => el.removeAttribute("inert"));
    document.querySelectorAll('[aria-hidden="true"]').forEach((el) => {
      el.removeAttribute("aria-hidden");
    });

    // Remove invisible full-screen click blockers
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    for (let i = 0; i < 5; i++) {
      const topEl = document.elementFromPoint(cx, cy);
      if (!topEl || topEl === document.body || topEl === document.documentElement) break;
      const s = getComputedStyle(topEl);
      const isBlocker =
        (s.position === "fixed" || s.position === "absolute") &&
        topEl.offsetWidth >= window.innerWidth * 0.8 &&
        topEl.offsetHeight >= window.innerHeight * 0.8 &&
        parseFloat(s.opacity) === 0;

      if (isBlocker) {
        console.log(`${LOG_PREFIX} Removed invisible blocker:`, STYLE_OK, topEl);
        topEl.remove();
      } else {
        break;
      }
    }
  }

  // ============ PART 3: Scan DOM + same-origin JS bundles ============
  function scanLinks() {
    const found = new Set(document.documentElement.innerHTML.match(URL_REGEX) || []);
    const scripts = [...document.querySelectorAll("script[src]")].filter((s) => {
      try {
        return new URL(s.src, location.href).origin === location.origin;
      } catch {
        return false;
      }
    });

    Promise.all(
      scripts.map((s) =>
        fetch(s.src)
          .then((r) => (r.ok ? r.text() : ""))
          .then((t) => {
            (t.match(URL_REGEX) || []).forEach((u) => found.add(u));
          })
          .catch(() => {})
      )
    ).then(() => {
      if (found.size) {
        console.log(`${LOG_PREFIX} Found ${found.size} link(s):`, STYLE_INFO);
        console.log([...found]);
      } else {
        console.log(`${LOG_PREFIX} No exposed download links found in DOM or JS.`, STYLE_WARN);
      }
    });
  }

  // ============ PART 4: Full run & auto-detect observer ============
  function runAll() {
    nukeOverlays();
    restoreInteractions();
    scanLinks();
  }

  // Initial auto-detect run only if a matching trigger phrase exists on the page
  function checkAndAutoRun() {
    const bodyText = (document.body?.innerText || "").toLowerCase();
    if (TRIGGER_PHRASES.some((p) => bodyText.includes(p))) {
      nukeOverlays();
    }
  }

  // Debounced MutationObserver to catch late-loading modals
  let timer = null;
  const observer = new MutationObserver(() => {
    clearTimeout(timer);
    timer = setTimeout(checkAndAutoRun, 350);
  });

  if (document.body) {
    checkAndAutoRun();
    observer.observe(document.body, { childList: true, subtree: true });
  }

  // Manual trigger via Tampermonkey menu
  if (typeof GM_registerMenuCommand === "function") {
    GM_registerMenuCommand("MOWA: Nuke Overlays & Scan Links", runAll);
  }

  // Manual trigger via keyboard shortcut: Alt + Shift + U
  window.addEventListener("keydown", (e) => {
    if (e.altKey && e.shiftKey && e.code === "KeyU") {
      e.preventDefault();
      console.log(`${LOG_PREFIX} Manual run triggered.`, STYLE_INFO);
      runAll();
    }
  });
})();
