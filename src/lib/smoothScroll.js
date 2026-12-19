import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

let lenisInstance = null;

export function getLenis() {
  return lenisInstance;
}

/**
 * Wires Lenis smooth scrolling into GSAP's ScrollTrigger + rAF loop.
 * Mount once, near the app root.
 */
export function useSmoothScroll() {
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      return undefined;
    }

    const lenis = new Lenis({
      // Higher lerp = page follows the wheel/trackpad more tightly.
      // 0.1 left a long "glide" after you stopped scrolling.
      lerp: 0.2,
      smoothWheel: true,
      wheelMultiplier: 1,
    });
    lenisInstance = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const onRaf = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onRaf);
    gsap.ticker.lagSmoothing(0);

    // anchor links → lenis
    const handleAnchorClick = (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const id = link.getAttribute("href");
      if (!id || id === "#") return;
      announce(id);
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, { offset: -90, duration: 1.4 });
    };
    document.addEventListener("click", handleAnchorClick);

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      gsap.ticker.remove(onRaf);
      lenis.destroy();
      lenisInstance = null;
    };
  }, []);
}

/** Lets sections react to in-page links (e.g. the Work showcase picks a project). */
function announce(id) {
  window.dispatchEvent(new CustomEvent("vr:goto", { detail: id }));
}

export function scrollToId(id) {
  announce(id);
  const target = document.querySelector(id);
  if (!target) return;
  if (lenisInstance) {
    lenisInstance.scrollTo(target, { offset: -90, duration: 1.4 });
  } else {
    target.scrollIntoView({ behavior: "smooth" });
  }
}
