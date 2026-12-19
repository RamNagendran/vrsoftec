import { useEffect } from "react";

/**
 * Pauses endless CSS animations (orbit, marquee, live dots) while they are off
 * screen, so the browser isn't redrawing things nobody can see during scroll.
 */
const SELECTORS = [".vr-aiorbit", ".vr-marquee-track", ".vr-livedot", ".vr-flow"];

export function usePauseOffscreen() {
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return undefined;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.target.classList.toggle("is-offscreen", !e.isIntersecting)),
      { rootMargin: "100px 0px" }
    );
    const watched = new Set();
    const scan = () =>
      document.querySelectorAll(SELECTORS.join(",")).forEach((el) => {
        if (!watched.has(el)) {
          watched.add(el);
          io.observe(el);
        }
      });
    scan();
    // the Work section swaps panels, so pick up new elements as they mount
    const mo = new MutationObserver(scan);
    mo.observe(document.querySelector("main") || document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);
}
