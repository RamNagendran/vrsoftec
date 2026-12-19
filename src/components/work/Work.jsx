import { useEffect, useRef, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Reveal from "../Reveal";
import ProjectVisual from "./visuals";
import { IconArrow, IconCheck, IconWand, IconClock, IconPlus } from "../icons";
import { scrollToId } from "../../lib/smoothScroll";
import PROJECTS from "../../data/projects";

const pad = (n) => String(n).padStart(2, "0");
const FEATURE_PREVIEW = 6;

function themeVars(t) {
  return {
    "--p": t.p,
    "--p2": t.p2,
    "--p-rgb": t.rgb,
    "--p-ink": t.ink,
  };
}

/* Before / After ledger. Flips to "after" on its own the first time it is
   seen, unless the visitor has already used the toggle. */
function Problems({ items, name }) {
  const ref = useRef(null);
  const touched = useRef(false);
  const [after, setAfter] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      typeof IntersectionObserver === "undefined"
    ) {
      setAfter(true);
      return undefined;
    }
    let t;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          io.disconnect();
          t = setTimeout(() => !touched.current && setAfter(true), 1600);
        }
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clearTimeout(t);
    };
  }, []);

  const pick = (v) => {
    touched.current = true;
    setAfter(v);
  };

  return (
    <div className="vr-work__block" ref={ref}>
      <div className="vr-work__block-head">
        <h4 className="vr-work__h">The problems it solves</h4>
        <div className="vr-toggle" role="group" aria-label="Show before or after">
          <button className={!after ? "is-on" : ""} onClick={() => pick(false)} aria-pressed={!after}>
            Before
          </button>
          <button className={after ? "is-on" : ""} onClick={() => pick(true)} aria-pressed={after}>
            With {name}
          </button>
          <span className="vr-toggle__thumb" style={{ transform: after ? "translateX(100%)" : "none" }} />
        </div>
      </div>
      <div className={`vr-ledger ${after ? "is-after" : ""}`}>
        {items.map((p, i) => (
          <Reveal className="vr-ledger__row" key={p.title} delay={(i % 3) * 0.05}>
            <span className="vr-ledger__n">{pad(i + 1)}</span>
            <h5>{p.title}</h5>
            <div className="vr-ledger__swap">
              <p className="vr-ledger__before">{p.before}</p>
              <p className="vr-ledger__after">
                <IconCheck /> {p.after}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

function Features({ items }) {
  const [all, setAll] = useState(false);
  const shown = all ? items : items.slice(0, FEATURE_PREVIEW);
  return (
    <div className="vr-work__block">
      <h4 className="vr-work__h">
        <IconWand /> Key features
        <span className="vr-work__count">{items.length}</span>
      </h4>
      <div className="vr-spec">
        {shown.map((f) => (
          <Reveal className="vr-spec__row" key={f.title}>
            <span className="vr-spec__ico">{f.icon}</span>
            <h5>{f.title}</h5>
            <p>{f.body}</p>
          </Reveal>
        ))}
      </div>
      {items.length > FEATURE_PREVIEW && (
        <button className="vr-work__more" onClick={() => setAll((v) => !v)} aria-expanded={all}>
          {all ? "Show fewer" : `Show all ${items.length} features`}
          <IconPlus style={{ transform: all ? "rotate(45deg)" : "none" }} />
        </button>
      )}
    </div>
  );
}

function CaseStudy({ project: p, index, total, onNext, next }) {
  return (
    <article
      className="vr-work__stage"
      role="tabpanel"
      id={`work-panel-${p.slug}`}
      aria-labelledby={`work-tab-${p.slug}`}
    >
      <div className="vr-work__hero">
        <div>
          <span className="vr-work__case">
            Case {pad(index + 1)} / {pad(total)} · {p.kind}
          </span>
          <h3 className="vr-work__title">
            {p.name[0]} <span className="vr-work__grad">{p.name[1]}</span>
          </h3>
          <p className="vr-work__tag">{p.tagline}</p>
          <p className="vr-work__summary">{p.summary}</p>

          <dl className="vr-work__meta">
            <div>
              <dt>Type</dt>
              <dd>{p.meta.type}</dd>
            </div>
            <div>
              <dt>Stack</dt>
              <dd className="vr-work__chips">
                {p.meta.tech.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </dd>
            </div>
          </dl>

          <div className="vr-work__cta">
            <a className="vr-btn vr-btn--project" href={p.cta.href}>
              {p.cta.label} <IconArrow />
            </a>
            <a className="vr-btn vr-btn--ghost" href="mailto:contact@vrsoftec.com">
              Email us for details
            </a>
          </div>
        </div>
        <ProjectVisual type={p.visual} />
      </div>

      {p.highlights && (
        <Reveal className="vr-work__stats">
          {p.highlights.map((h) => (
            <div key={h.label}>
              <b>{h.value}</b>
              <span>{h.label}</span>
            </div>
          ))}
        </Reveal>
      )}

      {p.problems && <Problems items={p.problems} name={p.name.join(" ")} />}

      {p.why && (
        <div className="vr-work__block">
          <h4 className="vr-work__h">Why {p.name.join(" ")}</h4>
          <Reveal className="vr-band">
            {p.why.map((w) => (
              <div className="vr-band__cell" key={w.title}>
                <h5>{w.title}</h5>
                <p>{w.body}</p>
              </div>
            ))}
          </Reveal>
        </div>
      )}

      <Features items={p.features} />

      {p.steps && (
        <div className="vr-work__block">
          <h4 className="vr-work__h">
            <IconClock /> How it works
          </h4>
          <div className="vr-work__steps">
            {p.steps.map((s, i) => (
              <Reveal className="vr-work__step" key={s} delay={(i % 2) * 0.06}>
                {s}
              </Reveal>
            ))}
          </div>
        </div>
      )}

      {p.result && (
        <Reveal className="vr-work__result">
          <span>The result</span>
          <p>{p.result}</p>
        </Reveal>
      )}

      {next && (
        <button className="vr-work__next" onClick={onNext} style={themeVars(next.theme)}>
          <span>Next case</span>
          <b>
            {next.name.join(" ")} <IconArrow />
          </b>
          <em>{next.kind}</em>
        </button>
      )}
    </article>
  );
}

export default function Work() {
  const [active, setActive] = useState(0);
  const railRef = useRef(null);
  const p = PROJECTS[active];
  const next = PROJECTS.length > 1 ? PROJECTS[(active + 1) % PROJECTS.length] : null;

  // Deep links (#vr-pulse, #crumb-track) from anywhere on the page.
  useEffect(() => {
    const select = (hash) => {
      const i = PROJECTS.findIndex((x) => `#${x.slug}` === hash);
      if (i >= 0) setActive(i);
    };
    select(window.location.hash);
    const onGoto = (e) => select(e.detail);
    const onHash = () => select(window.location.hash);
    window.addEventListener("vr:goto", onGoto);
    window.addEventListener("hashchange", onHash);
    return () => {
      window.removeEventListener("vr:goto", onGoto);
      window.removeEventListener("hashchange", onHash);
    };
  }, []);

  // Page height changes when a different case is shown.
  useEffect(() => {
    const t = setTimeout(() => ScrollTrigger.refresh(), 120);
    return () => clearTimeout(t);
  }, [active]);

  // Keep the active tab visible inside the horizontally scrolling rail.
  useEffect(() => {
    const rail = railRef.current;
    const tab = rail && rail.children[active];
    if (tab) rail.scrollTo({ left: tab.offsetLeft - 16, behavior: "smooth" });
  }, [active]);

  const choose = (i) => setActive(i);
  const goNext = () => {
    setActive((a) => (a + 1) % PROJECTS.length);
    scrollToId("#work-rail");
  };

  const onKey = (e) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const d = e.key === "ArrowRight" ? 1 : -1;
    const i = (active + d + PROJECTS.length) % PROJECTS.length;
    setActive(i);
    railRef.current.children[i].focus();
  };

  return (
    <section id="work" className="vr-section vr-work" style={themeVars(p.theme)}>
      {PROJECTS.map((x) => (
        <span key={x.slug} id={x.slug} className="vr-work__anchor" aria-hidden="true" />
      ))}
      <div className="vr-wrap">
        <div className="vr-work__intro">
          <div>
            <Reveal as="span" className="vr-eyebrow vr-work__eyebrow">
              Delivered work
            </Reveal>
            <Reveal as="h2" className="vr-h2" delay={0.05}>
              Products we&apos;ve <span className="vr-gradient-text">built and shipped</span>
            </Reveal>
            <Reveal as="p" className="vr-lead" delay={0.1}>
              Real platforms running real businesses. Pick a case to see the
              problem, what we built and what changed for the client.
            </Reveal>
          </div>
          <Reveal className="vr-work__tally" delay={0.12}>
            <b>{pad(PROJECTS.length)}</b>
            <span>
              projects live
              <br />
              with clients
            </span>
          </Reveal>
        </div>

        <div className="vr-work__rail-wrap" id="work-rail">
          <div className="vr-work__rail" role="tablist" aria-label="Projects" ref={railRef} onKeyDown={onKey}>
            {PROJECTS.map((x, i) => (
              <button
                key={x.slug}
                id={`work-tab-${x.slug}`}
                role="tab"
                aria-selected={i === active}
                aria-controls={`work-panel-${x.slug}`}
                tabIndex={i === active ? 0 : -1}
                className={`vr-work__tab ${i === active ? "is-active" : ""}`}
                style={themeVars(x.theme)}
                onClick={() => choose(i)}
              >
                <span className="vr-work__tab-n">{pad(i + 1)}</span>
                <span className="vr-work__tab-text">
                  <b>{x.name.join(" ")}</b>
                  <span>{x.kind}</span>
                </span>
                <span className="vr-work__tab-status">{x.status}</span>
              </button>
            ))}
            <a className="vr-work__tab vr-work__tab--next" href="#contact">
              <span className="vr-work__tab-n">{pad(PROJECTS.length + 1)}</span>
              <span className="vr-work__tab-mark">
                <IconPlus />
              </span>
              <span className="vr-work__tab-text">
                <b>Your project</b>
                <span>Could be the next case here</span>
              </span>
            </a>
          </div>
        </div>

        <CaseStudy
          key={p.slug}
          project={p}
          index={active}
          total={PROJECTS.length}
          next={next}
          onNext={goNext}
        />
      </div>
    </section>
  );
}
