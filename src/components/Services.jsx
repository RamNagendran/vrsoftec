import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Reveal from "./Reveal";
import { IconCheck } from "./icons";
import { getLenis } from "../lib/smoothScroll";
import mobileImg from "../assets/media/mobile-apps.jpg";
import webImg from "../assets/media/web-trends.jpg";
import dashImg from "../assets/media/dashboard.jpg";
import analyticsImg from "../assets/media/analytics.jpg";
import spaceImg from "../assets/media/hero-space.jpg";
import aiImg from "../assets/media/ai-abstract.jpg";

gsap.registerPlugin(ScrollTrigger);

const SERVICES = [
  {
    label: "Responsive Mobile Apps",
    title: "Responsive mobile apps",
    image: mobileImg,
    copy: "Native-quality iOS and Android from one team.",
    items: [
      "Native iOS (Swift) and Android (Kotlin)",
      "Cross-platform with React Native and Flutter",
      "Layouts that fit phone, foldable and tablet",
      "Store submission and release management",
    ],
  },
  {
    label: "Latest-Trend Websites",
    title: "Latest-trend websites",
    image: webImg,
    copy: "Built like the best product companies build today.",
    items: [
      "Scroll-driven animation and smooth scrolling",
      "Design systems, dark mode, fluid type",
      "Sub-second loads, 90+ Lighthouse scores",
      "Headless CMS, SEO and analytics built in",
    ],
  },
  {
    label: "Frontend Engineering",
    title: "Frontend engineering",
    image: dashImg,
    copy: "Complex, data-heavy interfaces that stay fast.",
    items: [
      "React, Vue and Angular applications",
      "Progressive Web Apps, installable and offline",
      "Reusable component and design systems",
      "Accessibility to WCAG AA standards",
    ],
  },
  {
    label: "Backend & APIs",
    title: "Backend & APIs",
    image: analyticsImg,
    copy: "APIs and infrastructure that hold up under load.",
    items: [
      "REST and GraphQL API design",
      "Database design and query optimization",
      "Microservices and event-driven systems",
      "Auth, rate limiting and background jobs",
    ],
  },
  {
    label: "Cloud & DevOps",
    title: "Cloud & DevOps",
    image: spaceImg,
    copy: "Ship continuously, scale sanely, sleep at night.",
    items: [
      "AWS, Azure and GCP architecture",
      "CI/CD with tests and rollbacks",
      "Containers and infrastructure as code",
      "Monitoring, logging and uptime SLAs",
    ],
  },
  {
    label: "AI Product Engineering",
    title: "AI product engineering",
    image: aiImg,
    copy: "We build AI into production products, like VR Pulse.",
    items: [
      "Retrieval, agents and multi-step LLM flows",
      "Private, self-hosted models",
      "Research, extraction and generation pipelines",
      "Human review, guardrails and cost control",
    ],
  },
];

const LAST = SERVICES.length - 1;
const PIN_QUERY =
  "(min-width: 900px) and (min-height: 480px) and (prefers-reduced-motion: no-preference)";

function Panel({ svc }) {
  return (
    <>
      <div className="vr-service-panel__media">
        <img src={svc.image} alt={svc.title} loading="lazy" />
      </div>
      <div className="vr-service-panel__body">
        <h3>{svc.title}</h3>
        <p className="vr-lead" style={{ fontSize: "1rem" }}>
          {svc.copy}
        </p>
        <ul>
          {svc.items.map((it) => (
            <li key={it}>
              <IconCheck />
              <span>{it}</span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default function Services() {
  const sectionRef = useRef(null);
  const pinRef = useRef(null);
  const stRef = useRef(null);
  const [active, setActive] = useState(0);
  const [pinned, setPinned] = useState(
    () =>
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia(PIN_QUERY).matches
  );

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(PIN_QUERY, () => {
      setPinned(true);

      const st = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: () => `+=${SERVICES.length * 440}`,
        pin: pinRef.current,
        pinSpacing: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const idx = Math.min(LAST, Math.round(self.progress * LAST));
          setActive((prev) => (prev === idx ? prev : idx));
        },
        snap: {
          snapTo: (v) => Math.round(v * LAST) / LAST,
          duration: { min: 0.15, max: 0.35 },
          ease: "power1.inOut",
        },
      });
      stRef.current = st;

      const t = setTimeout(() => ScrollTrigger.refresh(), 300);

      return () => {
        clearTimeout(t);
        st.kill();
        stRef.current = null;
        setPinned(false);
      };
    });

    return () => mm.revert();
  }, []);

  const goTo = (i) => {
    const st = stRef.current;
    if (!st) {
      setActive(i);
      return;
    }
    const y = st.start + (i / LAST) * (st.end - st.start);
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(y, { duration: 1.1 });
    else window.scrollTo({ top: y, behavior: "smooth" });
  };

  return (
    <section id="services" className="vr-section vr-services" ref={sectionRef}>
      <div
        className={`vr-services__pin ${pinned ? "is-pinned" : ""}`}
        ref={pinRef}
      >
        <div className="vr-wrap">
          <Reveal as="span" className="vr-eyebrow">
            What we offer
          </Reveal>
          <Reveal as="h2" className="vr-h2" delay={0.05}>
            One team for the whole <span className="vr-gradient-text">product</span>
          </Reveal>
          <Reveal as="p" className="vr-lead vr-services__hint" delay={0.1}>
            {pinned
              ? "Keep scrolling — each step opens the next capability."
              : "Six capabilities, one team."}
          </Reveal>

          {/* Pinned stepped scroller (desktop, tall enough viewports) */}
          <div className="vr-services__layout" hidden={!pinned}>
            <div className="vr-services__sticky">
              <div className="vr-services__index" role="tablist">
                {SERVICES.map((s, i) => (
                  <button
                    key={s.label}
                    type="button"
                    role="tab"
                    aria-selected={i === active}
                    className={`vr-service-tab ${i === active ? "is-active" : ""}`}
                    onClick={() => goTo(i)}
                  >
                    <span className="vr-service-tab__n">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {s.label}
                  </button>
                ))}
              </div>
              <div className="vr-services__count">
                <span>{String(active + 1).padStart(2, "0")}</span>
                <i />
                <span>{String(SERVICES.length).padStart(2, "0")}</span>
                <div className="vr-services__bar">
                  <div
                    style={{
                      transform: `scaleX(${(active + 1) / SERVICES.length})`,
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="vr-services__stage">
              {SERVICES.map((s, i) => (
                <div
                  key={s.label}
                  className={`vr-service-panel vr-services__panel ${
                    i === active ? "is-active" : ""
                  }`}
                  aria-hidden={i !== active}
                >
                  <Panel svc={s} />
                </div>
              ))}
            </div>
          </div>

          {/* Fallback: plain stacked list (mobile, short viewports, reduced-motion) */}
          <div className="vr-services__list" hidden={pinned}>
            {SERVICES.map((s) => (
              <div className="vr-service-panel" key={s.label}>
                <Panel svc={s} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
