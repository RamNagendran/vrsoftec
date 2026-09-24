import { useEffect, useState } from "react";
import Reveal from "./Reveal";
import {
  IconSearch,
  IconPen,
  IconSend,
  IconRepeat,
  IconMessage,
  IconArrow,
  IconChart,
  IconGlobe,
  IconWand,
  IconClock,
} from "./icons";
import nikuraLogo from "../assets/media/nikura-logo.png";

const STAGES = [
  { icon: <IconSearch />, title: "Research", sub: "Know every prospect before you reach out" },
  { icon: <IconPen />, title: "Write", sub: "Outreach written for each person" },
  { icon: <IconSend />, title: "Send", sub: "Delivered at the right moment" },
  { icon: <IconRepeat />, title: "Follow up", sub: "Automatic, well-timed nudges" },
  { icon: <IconMessage />, title: "Read the reply", sub: "Interested prospects surface first" },
];

const WHY = [
  {
    title: "Personalization at scale",
    body: "Every message reflects the person and company it's written for, not a generic template.",
  },
  {
    title: "Runs the whole sequence",
    body: "From first research to final follow-up, VR Pulse handles the routine work. You review; your team focuses on conversations.",
  },
  {
    title: "Your data stays private",
    body: "Built with privacy in mind, so your prospect and campaign data stays yours.",
  },
  {
    title: "Built for agencies and teams",
    body: "Run outreach for several clients and team members from one workspace.",
  },
];

const FEATURES = [
  {
    icon: <IconSearch />,
    title: "Smart Prospect Research",
    body: "Builds a clear picture of each prospect before any message goes out, so every conversation starts with context.",
  },
  {
    icon: <IconPen />,
    title: "Personalized Outreach",
    body: "Emails and LinkedIn messages written for each prospect in a voice that fits your brand. Reach one high-value lead or an entire list.",
  },
  {
    icon: <IconRepeat />,
    title: "Automated Follow-Ups",
    body: "Timely follow-ups that keep the conversation moving and stop the moment a prospect replies.",
  },
  {
    icon: <IconMessage />,
    title: "Reply Insights",
    body: "Know which replies deserve attention first, so your team spends its time on the right people.",
  },
  {
    icon: <IconChart />,
    title: "Clear Reporting",
    body: "See how your campaigns are performing and how your team is doing, all in one place.",
  },
  {
    icon: <IconGlobe />,
    title: "Agency-Ready Workspaces",
    body: "Manage multiple clients and team members from a single account.",
  },
];

const STEPS = [
  "Add your prospects.",
  "Tell VR Pulse about your product and audience.",
  "VR Pulse researches each prospect and prepares the outreach.",
  "You review and approve.",
  "It sends, follows up and highlights the replies worth your time.",
];

export default function VRPulse() {
  const [lit, setLit] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setLit(STAGES.length - 1);
      return undefined;
    }
    const id = setInterval(() => {
      setLit((n) => (n + 1) % (STAGES.length + 1));
    }, 1400);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="vr-pulse" className="vr-section vr-pulse">
      <div className="vr-wrap">
        <div className="vr-pulse__hero">
          <div>
            <Reveal as="span" className="vr-eyebrow vr-pulse__eyebrow">
              A dedicated VRSoftec web app
            </Reveal>
            <Reveal as="h2" delay={0.05}>
              VR <span className="vr-pulse__gradient-text">Pulse</span>
            </Reveal>
            <Reveal as="p" className="vr-pulse__tag" delay={0.1}>
              AI outreach that researches every lead, writes the email, sends it,
              and follows up on its own.
            </Reveal>
            <Reveal as="p" className="vr-lead" delay={0.12}>
              VR Pulse is an AI-powered sales outreach platform by VRSoftec.
              It researches your prospects, writes personalized outreach,
              follows up automatically and shows you which replies are worth
              your time.
            </Reveal>
            <Reveal className="vr-pulse__cta" delay={0.16}>
              <a className="vr-btn vr-btn--pulse" href="#contact">
                Request a demo <IconArrow />
              </a>
              <a className="vr-btn vr-btn--ghost" href="mailto:contact@vrsoftec.com">
                Email us for details
              </a>
            </Reveal>
          </div>

          <Reveal className="vr-pulse__panel" delay={0.1} y={20}>
            <div className="vr-pulse__pipeline">
              {STAGES.map((s, i) => (
                <div
                  key={s.title}
                  className={`vr-pulse__stage ${i < lit ? "is-lit" : ""}`}
                >
                  <span className="vr-pulse__stage-ico">{s.icon}</span>
                  <span>
                    <b>{s.title}</b>
                    <span>{s.sub}</span>
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Why */}
        <Reveal as="h3" className="vr-h2" style={{ marginTop: 100, fontSize: "clamp(1.6rem,3.5vw,2.4rem)" }}>
          Why VR Pulse
        </Reveal>
        <Reveal className="vr-band">
          {WHY.map((w) => (
            <div className="vr-band__cell" key={w.title}>
              <h4>{w.title}</h4>
              <p>{w.body}</p>
            </div>
          ))}
        </Reveal>

        {/* Features */}
        <Reveal as="h3" className="vr-h2" style={{ marginTop: 90, fontSize: "clamp(1.6rem,3.5vw,2.4rem)" }}>
          <IconWand style={{ width: 26, height: 26, verticalAlign: "-4px", color: "var(--pulse)" }} />{" "}
          Features
        </Reveal>
        <div className="vr-spec">
          {FEATURES.map((f) => (
            <Reveal className="vr-spec__row" key={f.title}>
              <span className="vr-spec__ico">{f.icon}</span>
              <h4>{f.title}</h4>
              <p>{f.body}</p>
            </Reveal>
          ))}
        </div>

        {/* How it works */}
        <Reveal as="h3" className="vr-h2" style={{ marginTop: 90, fontSize: "clamp(1.6rem,3.5vw,2.4rem)" }}>
          <IconClock style={{ width: 24, height: 24, verticalAlign: "-3px", color: "var(--pulse)" }} />{" "}
          How it works
        </Reveal>
        <div className="vr-pulse__steps">
          {STEPS.map((s, i) => (
            <Reveal className="vr-pulse__step" key={s} delay={(i % 2) * 0.06}>
              {s}
            </Reveal>
          ))}
        </div>

        {/* Client */}
        <Reveal className="vr-pulse__client" y={20}>
          <img
            className="vr-pulse__client-logo"
            src={nikuraLogo}
            alt="Nikura Solutions"
          />
          <div className="vr-pulse__client-copy">
            <span>VR Pulse client</span>
            <p>
              <strong>Nikura Solutions Pvt. Ltd.</strong>, a Chennai-based B2B
              prospecting and appointment-setting firm ("100% Results, 0% Risk")
              running appointment setting, market research, data enrichment and
              business events. VR Pulse powers the research-and-outreach engine
              behind their campaigns.
            </p>
          </div>
          <a
            className="vr-btn vr-btn--ghost"
            href="https://nikurasolutions.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit nikurasolutions.com <IconArrow />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
