/**
 * Delivered projects shown in the "Our Work" showcase.
 *
 * To add a project: append an object here. Everything is optional except
 * slug, name, theme, tagline, summary, meta and features.
 * `visual` picks the animated panel in components/work/visuals.jsx
 * (add a new one there if a project needs its own).
 */
import {
  IconSearch,
  IconPen,
  IconRepeat,
  IconMessage,
  IconChart,
  IconGlobe,
  IconLayers,
  IconUsers,
  IconCheck,
  IconReceipt,
  IconBank,
  IconBox,
  IconFactory,
  IconAlert,
  IconClock,
  IconBolt,
  IconDownload,
  IconLock,
  IconShield,
  IconMobile,
} from "../components/icons";

const PROJECTS = [
  {
    slug: "vr-pulse",
    name: ["VR", "Pulse"],
    kind: "AI sales outreach platform",
    status: "In production",
    theme: { p: "#17e6a1", p2: "#5bd9f0", rgb: "23, 230, 161", ink: "#04231b" },
    visual: "pipeline",
    tagline:
      "AI outreach that researches every lead, writes the email, sends it, and follows up on its own.",
    summary:
      "VR Pulse is an AI-powered sales outreach platform by VRSoftec. It researches your prospects, writes personalized outreach, follows up automatically and shows you which replies are worth your time.",
    meta: {
      type: "Web app",
      tech: ["AI agents", "Email + LinkedIn", "Multi-workspace"],
    },
    highlights: [
      { value: "5", label: "outreach stages automated" },
      { value: "1:1", label: "messages written per prospect" },
      { value: "Auto", label: "follow-ups that stop on reply" },
      { value: "Multi", label: "client agency workspaces" },
    ],
    why: [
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
    ],
    features: [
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
    ],
    steps: [
      "Add your prospects.",
      "Tell VR Pulse about your product and audience.",
      "VR Pulse researches each prospect and prepares the outreach.",
      "You review and approve.",
      "It sends, follows up and highlights the replies worth your time.",
    ],
    cta: { label: "Request a demo", href: "#contact" },
  },

  {
    slug: "crumb-track",
    name: ["Crumb", "Track"],
    kind: "Factory operations platform",
    status: "Delivered",
    theme: { p: "#a6d14a", p2: "#8494ff", rgb: "166, 209, 74", ink: "#16230a" },
    visual: "approval",
    tagline:
      "One platform that runs purchases, stock, production, wastage and sales across every factory and company in a group.",
    summary:
      "Crumb Track replaces paper registers and Excel sheets with one live system. Owners see what is happening in every factory as it happens, and every number goes through approval before it counts. It runs on desktop and on phones for staff on the factory floor.",
    meta: {
      type: "Web app · desktop & mobile",
      tech: ["React", "TypeScript", "FastAPI", "PostgreSQL"],
    },
    highlights: [
      { value: "3-step", label: "approval on every entry" },
      { value: "6", label: "roles with clear permissions" },
      { value: "A·B·C", label: "grade-wise stock, never mixed" },
      { value: "₹0", label: "per-page cost for bill reading" },
    ],
    problems: [
      {
        title: "Scattered records",
        before: "Purchases, production and sales lived in different books and sheets.",
        after: "Everything is in one place, for every company.",
      },
      {
        title: "Stock mismatch",
        before: "Book stock and real stock did not match.",
        after: "Stock updates with every entry, can never go below zero, and the Super Admin does a physical count every 1 or 3 months.",
      },
      {
        title: "Hidden wastage",
        before: "Material lost during production was hard to track.",
        after: "The system works out the missing weight for every run and raises an alert when it goes over the allowed limit.",
      },
      {
        title: "Slow bill entry",
        before: "Typing bills by hand was slow and led to mistakes.",
        after: "Staff upload a bill photo or PDF and the system reads it for them.",
      },
      {
        title: "No approval control",
        before: "Anyone could change numbers.",
        after: "Every entry is approved by an Admin, verified by Finance, and every change is recorded.",
      },
      {
        title: "No clear picture",
        before: "The CEO had to wait for month-end reports.",
        after: "Dashboards and reports are live.",
      },
    ],
    features: [
      {
        icon: <IconLayers />,
        title: "Multi-company setup",
        body: "Run many companies from one login. Each company has its own type, products, stock and team.",
      },
      {
        icon: <IconUsers />,
        title: "Role-based access",
        body: "Super Admin, CEO, Manager, Admin, Finance and Operator roles, each with clear permissions. Operators get duties like purchase, sales or production.",
      },
      {
        icon: <IconCheck />,
        title: "3-step approval flow",
        body: "Operator enters → Admin approves → Finance verifies. Entries can be put on hold, rejected or escalated, and the full history is kept.",
      },
      {
        icon: <IconReceipt />,
        title: "Smart bill reading",
        body: "Upload a PDF or photo of a bill and it reads the supplier, GST number, invoice number, quantity, rate and amount, including GST e-invoice QR codes. It all runs on the server, with no AI and no per-page cost.",
      },
      {
        icon: <IconBank />,
        title: "GST support",
        body: "GST numbers are stored for the company and all parties, and bills are checked against them.",
      },
      {
        icon: <IconBox />,
        title: "Grade-wise stock (A, B, C)",
        body: "Stock for production, for re-sale and for invoice-only entries is kept separate, so it never gets mixed up.",
      },
      {
        icon: <IconFactory />,
        title: "Production tracking",
        body: "Enter what material was taken, what was returned and what came out. The system works out processed weight, output and wastage on its own. Oil is handled in litres.",
      },
      {
        icon: <IconAlert />,
        title: "Wastage control",
        body: "Monthly wastage limits, high alerts, a debit note before approval, and month-end approval by the Super Admin.",
      },
      {
        icon: <IconClock />,
        title: "Shift efficiency",
        body: "Track operators, machines and running hours, and see kg per hour and per operator.",
      },
      {
        icon: <IconBolt />,
        title: "Live updates",
        body: "Screens update by themselves with no refresh, and the right person gets a notice when it is their turn to act.",
      },
      {
        icon: <IconChart />,
        title: "Reports and dashboards",
        body: "Sales, purchase, production and wastage trends by month, quarter, financial year or custom dates, plus an oil-yield KPI and supplier price comparison with savings.",
      },
      {
        icon: <IconDownload />,
        title: "Export everywhere",
        body: "Every list and report can be downloaded.",
      },
      {
        icon: <IconLock />,
        title: "Secure login",
        body: "Email OTP, temporary passwords for new users, auto logout, and instant blocking of users who are deactivated.",
      },
      {
        icon: <IconShield />,
        title: "Audit logs",
        body: "Every sign-in and admin action is recorded.",
      },
      {
        icon: <IconMobile />,
        title: "Mobile friendly",
        body: "Works fully on phones for staff on the factory floor.",
      },
    ],
    result:
      "One trusted source of truth across every company. Stock is accurate, wastage is visible, bills are entered faster, and management decides from live numbers instead of waiting for month-end reports.",
    cta: { label: "Build something like this", href: "#contact" },
  },
];

export default PROJECTS;
