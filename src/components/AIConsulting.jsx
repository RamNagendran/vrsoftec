import Reveal from "./Reveal";
import AIOrbit from "./AIOrbit";
import {
  IconArrow,
  IconSpark,
  IconCheck,
  IconFactory,
  IconHeart,
  IconBank,
  IconCart,
  IconTruck,
  IconBuilding,
  IconCap,
  IconRocket,
  IconUser,
} from "./icons";
import { scrollToId } from "../lib/smoothScroll";
import imgWorkflow from "../assets/media/ai-workflow.jpg";
import imgAgent from "../assets/media/ai-agent.jpg";
import imgKnowledge from "../assets/media/ai-knowledge.jpg";
import imgPrivate from "../assets/media/ai-private.jpg";

const AUDIENCE = [
  { icon: <IconFactory />, label: "Manufacturing" },
  { icon: <IconHeart />, label: "Healthcare" },
  { icon: <IconBank />, label: "Finance" },
  { icon: <IconCart />, label: "Retail & E-commerce" },
  { icon: <IconTruck />, label: "Logistics" },
  { icon: <IconBuilding />, label: "Real Estate" },
  { icon: <IconCap />, label: "Education" },
  { icon: <IconRocket />, label: "SaaS & Startups" },
  { icon: <IconUser />, label: "Solo founders & individuals" },
];

const BLOCKS = [
  {
    image: imgWorkflow,
    kicker: "01. Workflow automation",
    title: "Turn repetitive work into automated flows",
    body: "We map a process end to end, from intake and data entry through enrichment, routing, approvals and reporting, then rebuild it as an automation that runs on its own. Your team handles the edge cases; the system does the other 90%.",
    points: [
      "Document, invoice and form processing",
      "Cross-app sync across CRM, email, sheets and ERP",
      "Scheduled jobs, reminders and exception alerts",
    ],
  },
  {
    image: imgAgent,
    kicker: "02. AI agents that act",
    title: "Agents that research, decide and do",
    body: "These go beyond a chatbot. They pull the information they need, make a call against your rules, and take the next action across your tools, with a human approval step wherever a mistake would be expensive.",
    points: [
      "Lead research and outreach, the engine behind VR Pulse",
      "Support ticket triage with drafted replies",
      "Back-office reconciliation and data clean-up",
    ],
  },
  {
    image: imgKnowledge,
    kicker: "03. Knowledge assistants",
    title: "Answers straight from your own documents",
    body: "A private assistant that reads your contracts, SOPs, product docs and past tickets, then answers questions with citations you can check. Onboard staff faster, cut the repeat questions, brief anyone in seconds.",
    points: [
      "Grounded answers with linked sources",
      "Staff-facing, customer-facing or exec-facing",
      "Stays current automatically as documents change",
    ],
  },
  {
    image: imgPrivate,
    kicker: "04. Private and self-hosted",
    title: "Your data never leaves your walls",
    body: "Every engagement can run entirely on infrastructure you control. Patient records, financials, IP and prospect lists are processed by self-hosted models, so there's no third-party AI vendor, no per-token bill, and nothing of yours used for training.",
    points: [
      "On-premise or in your own private cloud",
      "Full audit logs and role-based access",
      "Fixed, predictable cost as usage grows",
    ],
  },
];

export default function AIConsulting() {
  return (
    <section id="ai-consulting" className="vr-section vr-ai">
      <div className="vr-wrap">
        <div className="vr-ai__top">
          <div>
            <Reveal as="span" className="vr-eyebrow vr-ai__badge">
              <IconSpark style={{ width: 13, height: 13 }} /> Our focus: AI Consultations
            </Reveal>
            <Reveal as="h2" className="vr-h2" delay={0.05}>
              Automation and AI workflows for your{" "}
              <span className="vr-gradient-text">industry or team</span>
            </Reveal>
            <Reveal as="p" className="vr-lead" delay={0.1}>
              We help companies and solo operators put AI to work on the boring,
              repetitive parts of the business: intake forms, follow-ups,
              research, reporting. We scope one real workflow, prove it
              pays off, then scale what works. Every engagement can run on private,
              self-hosted models.
            </Reveal>
            <Reveal
              delay={0.15}
              style={{ marginTop: 28, display: "flex", gap: 14, flexWrap: "wrap" }}
            >
              <button className="vr-btn" onClick={() => scrollToId("#contact")}>
                Book an AI consultation <IconArrow />
              </button>
              <button
                className="vr-btn vr-btn--ghost"
                onClick={() => scrollToId("#vr-pulse")}
              >
                See AI we already shipped
              </button>
            </Reveal>
          </div>

          <Reveal className="vr-ai__orbit" delay={0.1}>
            <AIOrbit />
          </Reveal>
        </div>

        {/* who it's for */}
        <div className="vr-ai__for">
          <Reveal as="p" className="vr-ai__for-label">
            Built for teams and individuals across
          </Reveal>
          <div className="vr-ai__chips">
            {AUDIENCE.map((a) => (
              <Reveal className="vr-ai__chip" key={a.label}>
                {a.icon}
                {a.label}
              </Reveal>
            ))}
          </div>
        </div>

        {/* illustrated blocks */}
        <div className="vr-ai__blocks">
          {BLOCKS.map((blk) => (
            <Reveal className="vr-ai__block" key={blk.kicker}>
              <div className="vr-ai__block-media">
                <img src={blk.image} alt={blk.title} loading="lazy" />
              </div>
              <div>
                <p className="vr-ai__block-kicker">{blk.kicker}</p>
                <h3>{blk.title}</h3>
                <p>{blk.body}</p>
                <ul>
                  {blk.points.map((pt) => (
                    <li key={pt}>
                      <IconCheck />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
