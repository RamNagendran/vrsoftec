import { useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Logo from "../assets/vrSoftec_logo.png";
import { IconMenu, IconClose, IconArrow } from "./icons";
import { scrollToId } from "../lib/smoothScroll";

gsap.registerPlugin(ScrollTrigger);

const LINKS = [
  { name: "Services", href: "#services" },
  { name: "AI Consulting", href: "#ai-consulting" },
  { name: "VR Pulse", href: "#vr-pulse" },
  { name: "Solutions", href: "#solutions" },
  { name: "About", href: "#about" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const bar = document.querySelector(".vr-progress");
    if (!bar) return undefined;
    const st = gsap.to(bar, {
      scaleX: 1,
      ease: "none",
      scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
    });
    return () => {
      st.scrollTrigger && st.scrollTrigger.kill();
      st.kill();
    };
  }, []);

  const go = (href) => {
    setMenuOpen(false);
    scrollToId(href);
  };

  return (
    <>
      <div className="vr-progress" />

      <nav className={`vr-nav ${scrolled ? "is-scrolled" : ""}`}>
        <button className="vr-nav__brand" onClick={() => scrollToId("#home")}>
          <img src={Logo} alt="VRSoftec" />
          VRSoftec
        </button>

        <div className="vr-nav__links">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => {
                e.preventDefault();
                go(l.href);
              }}
            >
              {l.name}
            </a>
          ))}
        </div>

        <a
          className="vr-nav__cta"
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            go("#contact");
          }}
        >
          Start a project <IconArrow style={{ width: 15, height: 15 }} />
        </a>

        <button
          className="vr-nav__burger"
          aria-label="Open menu"
          onClick={() => setMenuOpen(true)}
        >
          <IconMenu />
        </button>
      </nav>

      <div className={`vr-mobile-menu ${menuOpen ? "is-open" : ""}`}>
        <button
          className="vr-mobile-menu__close"
          aria-label="Close menu"
          onClick={() => setMenuOpen(false)}
        >
          <IconClose />
        </button>
        {LINKS.map((l) => (
          <a
            key={l.href}
            href={l.href}
            onClick={(e) => {
              e.preventDefault();
              go(l.href);
            }}
          >
            {l.name}
          </a>
        ))}
        <a
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            go("#contact");
          }}
          style={{ color: "var(--accent)" }}
        >
          Start a project
        </a>
      </div>
    </>
  );
}
