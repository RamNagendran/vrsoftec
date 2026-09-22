import Reveal from "./Reveal";
import {
  IconCode,
  IconBolt,
  IconShield,
  IconUsers,
  IconSpark,
  IconGlobe,
} from "./icons";

const FEATURES = [
  {
    icon: <IconCode />,
    title: "Modern Development",
    description:
      "The latest frameworks and tooling, chosen for the job and not for the hype, to build fast, maintainable products.",
  },
  {
    icon: <IconBolt />,
    title: "Fast Delivery",
    description:
      "A tight build loop that turns ideas into shippable software in weeks, not quarters.",
  },
  {
    icon: <IconShield />,
    title: "Security First",
    description:
      "Authentication, data protection and safe defaults baked in from the first commit.",
  },
  {
    icon: <IconUsers />,
    title: "Personal Attention",
    description:
      "You talk directly to the people building your product. No layers, no hand-offs.",
  },
  {
    icon: <IconSpark />,
    title: "Quality Focus",
    description:
      "Tested, reviewed and documented. We treat polish as part of the spec.",
  },
  {
    icon: <IconGlobe />,
    title: "Reliable Support",
    description:
      "We stay on after launch, monitoring, iterating and keeping things running.",
  },
];

const STATS = [
  { num: "5+", label: "Products shipped" },
  { num: "3+", label: "Industries served" },
  { num: "100%", label: "Self-hosted AI option" },
  { num: "24/7", label: "Post-launch support" },
];

export default function About() {
  return (
    <section id="about" className="vr-section">
      <div className="vr-wrap">
        <div style={{ maxWidth: 760 }}>
          <Reveal as="span" className="vr-eyebrow">
            About VRSoftec
          </Reveal>
          <Reveal as="h2" className="vr-h2" delay={0.05}>
            Turning ideas into{" "}
            <span className="vr-gradient-text">digital products</span> people
            actually use
          </Reveal>
          <Reveal as="p" className="vr-lead" delay={0.1}>
            We're a focused team of engineers, designers and AI builders. We
            partner with founders and companies to design, build and run software,
            from a single landing page to a full AI platform like VR Pulse.
          </Reveal>
        </div>

        <div className="vr-stats" style={{ marginTop: 56 }}>
          {STATS.map((s) => (
            <div className="vr-stats__item" key={s.label}>
              <div className="vr-stats__num vr-gradient-text">{s.num}</div>
              <div className="vr-stats__label">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="vr-grid vr-grid--3">
          {FEATURES.map((f, i) => (
            <Reveal className="vr-card" key={f.title} delay={(i % 3) * 0.08}>
              <div className="vr-card__icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
