import Reveal from "./Reveal";
import {
  IconGrid,
  IconTarget,
  IconChart,
  IconMessage,
  IconUsers,
  IconServer,
  IconGlobe,
  IconClock,
  IconShield,
  IconCode,
  IconMail,
  IconBolt,
  IconSearch,
  IconWand,
} from "./icons";

const PRODUCTS = [
  { icon: <IconClock />, title: "Event Registration", desc: "Forms, payments, QR tickets and event analytics." },
  { icon: <IconGrid />, title: "Recipe Management", desc: "Recipes, ingredient math, nutrition and shopping lists." },
  { icon: <IconMessage />, title: "Feedback Systems", desc: "Custom forms, real-time analytics and sentiment analysis." },
  { icon: <IconTarget />, title: "Job Board Platform", desc: "Postings, filters, application tracking and resume parsing." },
  { icon: <IconCode />, title: "Blog Platform", desc: "Multi-author, rich editor, scheduling and SEO built in." },
  { icon: <IconServer />, title: "Inventory System", desc: "Stock tracking, barcodes, purchase orders and analytics." },
  { icon: <IconGlobe />, title: "Vehicle Rental", desc: "Online booking, vehicle tracking and digital contracts." },
  { icon: <IconGlobe />, title: "Real Estate Platform", desc: "Listings, virtual tours, agent and lead management." },
  { icon: <IconChart />, title: "Survey Builder", desc: "Custom surveys, analytics, visualization and export." },
  { icon: <IconUsers />, title: "HR Management", desc: "Records, leave, payroll and performance tracking." },
  { icon: <IconShield />, title: "Healthcare System", desc: "Patient records, scheduling, prescriptions and billing." },
  { icon: <IconMail />, title: "Supply Chain", desc: "Order tracking, supplier portal and real-time analytics." },
  { icon: <IconBolt />, title: "Task Management", desc: "Projects, collaboration, time tracking and reporting." },
  { icon: <IconSearch />, title: "Institute Management", desc: "Students, courses, attendance, grades and parent portal." },
];

export default function Products() {
  return (
    <section id="solutions" className="vr-section">
      <div className="vr-wrap">
        <Reveal as="span" className="vr-eyebrow">
          Solutions we deliver
        </Reveal>
        <Reveal as="h2" className="vr-h2" delay={0.05}>
          Proven <span className="vr-gradient-text">product blueprints</span>
        </Reveal>
        <Reveal as="p" className="vr-lead" delay={0.1}>
          Platforms we've built before and can tailor to your business, giving you
          a head start on the common parts so we spend the budget on what makes
          you different.
        </Reveal>

        <div className="vr-index">
          {PRODUCTS.map((p) => (
            <Reveal className="vr-index__item" key={p.title}>
              <div className="vr-index__ico">{p.icon}</div>
              <h4>{p.title}</h4>
              <p>{p.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
