import { useEffect, useState } from "react";
import Reveal from "./Reveal";
import {
  IconSearch,
  IconPen,
  IconSend,
  IconRepeat,
  IconMessage,
  IconArrow,
  IconTarget,
  IconShield,
  IconUsers,
  IconMail,
  IconChart,
  IconBolt,
  IconGlobe,
  IconWand,
  IconGrid,
  IconClock,
} from "./icons";
import nikuraLogo from "../assets/media/nikura-logo.png";

const STAGES = [
  { icon: <IconSearch />, title: "Research", sub: "Up to 14 public sources per lead" },
  { icon: <IconPen />, title: "Write", sub: "Personalized email + LinkedIn message" },
  { icon: <IconSend />, title: "Send", sub: "From your authenticated domain or mailbox" },
  { icon: <IconRepeat />, title: "Follow up", sub: "Up to 3 escalating touches, on schedule" },
  { icon: <IconMessage />, title: "Read the reply", sub: "Sentiment-scored, hot replies surfaced" },
];

const WHY = [
  {
    title: "Personalization at scale",
    body: "Every email is built from real research on that specific company and person, not pulled from a mail-merge token.",
  },
  {
    title: "Runs the whole sequence",
    body: "Research, write, send, follow up, read the reply. You review; VR Pulse executes.",
  },
  {
    title: "Your data stays private",
    body: "Powered by self-hosted AI models, so prospect and campaign data isn't shipped to third-party AI vendors.",
  },
  {
    title: "Built for agencies & teams",
    body: "Manage multiple clients, domains, senders and reps from one account.",
  },
];

const FEATURES = [
  {
    icon: <IconSearch />,
    title: "AI Prospect Research Agent",
    body: "Crawls the company's About, Team and Contact pages, then web search, news and LinkedIn, drawing on up to 14 sources per lead with a headless-browser fallback. You get a company profile, priorities, challenges, real buying triggers, talking points, decision-maker background and a 0-100 confidence score with cited sources. Results are cached, so no company gets researched twice.",
  },
  {
    icon: <IconPen />,
    title: "AI Email Writer",
    body: "Personalized cold emails grounded in the research packet, not templates. 8 tones, 3 lengths, a custom call-to-action, curiosity-driven subject lines and clean HTML, ready to send.",
  },
  {
    icon: <IconRepeat />,
    title: "Automated Follow-Ups",
    body: "Up to three follow-ups per lead that escalate on their own: a gentle reminder, a value proposition, then a final attempt. Timezone-aware, written in your tone, and cancelled the moment the prospect replies.",
  },
  {
    icon: <IconGrid />,
    title: "Bulk Campaigns",
    body: "Upload leads by CSV, XLSX or XLS with automatic column mapping and a preview step. VR Pulse runs the full pipeline for every lead in the background, with live per-stage progress, send batching and automatic recovery after any restart.",
  },
  {
    icon: <IconTarget />,
    title: "Single Campaigns",
    body: "One-off, high-value outreach using the same research-and-write engine when you want to target one prospect at a time.",
  },
  {
    icon: <IconUsers />,
    title: "LinkedIn Outreach",
    body: "AI-written connection notes and messages from the same research, in a task-based workflow with due dates, inline editing, follow-up sequencing and reply capture with sentiment tagging.",
  },
  {
    icon: <IconMessage />,
    title: "Reply Sentiment Analysis",
    body: "Every reply is classified positive, negative or neutral with a confidence level and a one-line reason. Quoted threads and signatures are stripped, soft rejections are caught, and out-of-office is treated as neutral so reps work the right inbox first.",
  },
  {
    icon: <IconMail />,
    title: "Deliverability & Sending",
    body: "Domain authentication with guided DNS setup, or connect Gmail, Outlook or Zoho via OAuth. Per-client sender identities, daily and monthly limits with automatic pacing, unsubscribe handling and automatic mail-provider detection.",
  },
  {
    icon: <IconChart />,
    title: "Engagement Tracking & Analytics",
    body: "Real-time delivered, opened, clicked, bounced and spam events via verified webhooks. Dashboard for delivery, open, click and reply rates across email and LinkedIn, trend charts, sender performance and one-click export to Excel.",
  },
  {
    icon: <IconGlobe />,
    title: "Multi-Client / Agency Workspace",
    body: "One account, many clients, each with its own domain, product description, audience, DNS setup, sender identities and business address. Assign reps to specific clients and identities, with plan-based limits.",
  },
  {
    icon: <IconUsers />,
    title: "Team Performance",
    body: "Admin view of results per rep, covering activity, output and reply rates, with drill-down into any team member.",
  },
  {
    icon: <IconShield />,
    title: "Private, Self-Hosted AI",
    body: "All research, writing, follow-ups and sentiment analysis run on self-hosted models with built-in concurrency control and retries. Your lists and campaign content are never handed to external AI providers.",
  },
];

const STEPS = [
  "Add your leads: upload a CSV or Excel list, or add a single prospect.",
  "Set the brief: product, audience, tone, length and call-to-action.",
  "VR Pulse researches every lead from public sources and builds a profile.",
  "It writes a personalized email and LinkedIn message for each one.",
  "You review and approve.",
  "It sends and follows up on schedule, from your authenticated domain or mailbox.",
  "It tracks and reads replies, cancels follow-ups on answer, and flags the prospects ready to talk.",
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
              VR Pulse is an AI-powered lead generation and sales outreach
              platform by VRSoftec. Upload a list of prospects and it researches
              each one from public sources, writes a personalized cold email and
              LinkedIn message, sends it from your authenticated domain, schedules
              the follow-ups, tracks every open and reply, and tells you which
              replies are actually worth your time.
            </Reveal>
            <Reveal className="vr-pulse__cta" delay={0.16}>
              <a className="vr-btn vr-btn--pulse" href="#contact">
                Start free <IconArrow />
              </a>
              <a className="vr-btn vr-btn--ghost" href="#contact">
                Book a demo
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
