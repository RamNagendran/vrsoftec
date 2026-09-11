import { useEffect } from "react";

/**
 * Global "rise from the bottom" reveal for content blocks that aren't already
 * wrapped in <Reveal>. Staggers siblings. Uses its own .vr-auto / .vr-auto--in
 * classes so it can't collide with <Reveal>.
 *
 * Re-entrant: safe under React StrictMode's double-invoke — each run re-collects
 * every not-yet-revealed target and re-observes it.
 */
const SELECTORS = [
  ".vr-stats__item",
  ".vr-service-tab",
  ".vr-services__stage",
  ".vr-services__count",
  ".vr-services__list > .vr-service-panel",
  ".vr-contact__row",
  ".vr-field",
  ".vr-form__msg",
  ".vr-footer__top > *",
  ".vr-footer__bottom",
];

export function useAutoReveal() {
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const els = [];
    SELECTORS.forEach((sel) => {
      document.querySelectorAll(sel).forEach((el) => {
        if (el.classList.contains("reveal") || el.closest(".reveal")) return;
        if (el.closest("#home")) return;
        if (el.classList.contains("vr-auto--in")) return;
        els.push(el);
      });
    });
    if (!els.length) return undefined;

    if (prefersReduced || typeof IntersectionObserver === "undefined") {
      els.forEach((el) => el.classList.add("vr-auto", "vr-auto--in"));
      return undefined;
    }

    const perParent = new Map();
    els.forEach((el) => {
      el.classList.add("vr-auto");
      if (!el.dataset.arReady) {
        const parent = el.parentElement;
        const n = perParent.get(parent) || 0;
        perParent.set(parent, n + 1);
        if (n) el.style.transitionDelay = `${Math.min(n * 0.07, 0.35)}s`;
        el.dataset.arReady = "1";
      }
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("vr-auto--in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -2% 0px" }
    );

    // reveal anything already on screen on the next frame (transition still plays)
    const raf = requestAnimationFrame(() => {
      els.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) {
          el.classList.add("vr-auto--in");
        } else {
          io.observe(el);
        }
      });
    });

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);
}
