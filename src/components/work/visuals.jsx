import { useEffect, useState } from "react";
import {
  IconSearch,
  IconPen,
  IconSend,
  IconRepeat,
  IconMessage,
  IconUser,
  IconCheck,
  IconBank,
  IconReceipt,
} from "../icons";

/** Cycles 0..length on an interval; jumps to the end for reduced motion. */
function useCycle(length, ms) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(length);
      return undefined;
    }
    const id = setInterval(() => setN((v) => (v + 1) % (length + 1)), ms);
    return () => clearInterval(id);
  }, [length, ms]);
  return n;
}

/* ---------- VR Pulse: outreach pipeline ---------- */
const STAGES = [
  { icon: <IconSearch />, title: "Research", sub: "Know every prospect before you reach out" },
  { icon: <IconPen />, title: "Write", sub: "Outreach written for each person" },
  { icon: <IconSend />, title: "Send", sub: "Delivered at the right moment" },
  { icon: <IconRepeat />, title: "Follow up", sub: "Automatic, well-timed nudges" },
  { icon: <IconMessage />, title: "Read the reply", sub: "Interested prospects surface first" },
];

function PipelineVisual() {
  const lit = useCycle(STAGES.length, 1400);
  return (
    <div className="vr-work__panel">
      <div className="vr-pipe">
        {STAGES.map((s, i) => (
          <div key={s.title} className={`vr-pipe__stage ${i < lit ? "is-lit" : ""}`}>
            <span className="vr-pipe__ico">{s.icon}</span>
            <span>
              <b>{s.title}</b>
              <span>{s.sub}</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Crumb Track: approval lane + live stock ---------- */
const LANE = [
  { icon: <IconUser />, role: "Operator", act: "Entered" },
  { icon: <IconCheck />, role: "Admin", act: "Approved" },
  { icon: <IconBank />, role: "Finance", act: "Verified" },
];
const GRADES = [
  { g: "A", label: "Production", base: 62, add: 9 },
  { g: "B", label: "Re-sale", base: 38, add: 0 },
  { g: "C", label: "Invoice only", base: 21, add: 0 },
];

function ApprovalVisual() {
  const step = useCycle(LANE.length, 1500);
  const posted = step >= LANE.length;
  return (
    <div className="vr-work__panel vr-flow" aria-hidden="true">
      <div className="vr-flow__entry">
        <span className="vr-flow__entry-ico">
          <IconReceipt />
        </span>
        <span>
          <b>Purchase · Crumb rubber</b>
          <span>4,200 kg · GST bill read from photo</span>
        </span>
        <span className={`vr-flow__status ${posted ? "is-ok" : ""}`}>
          {posted ? "Posted" : step === 0 ? "Draft" : "In review"}
        </span>
      </div>

      <div className="vr-flow__lane">
        {LANE.map((s, i) => (
          <div key={s.role} className={`vr-flow__node ${i < step ? "is-done" : ""} ${i === step ? "is-now" : ""}`}>
            <span className="vr-flow__dot">{s.icon}</span>
            <b>{s.role}</b>
            <span>{i < step ? s.act : i === step ? "Your turn" : "Waiting"}</span>
          </div>
        ))}
        <span className="vr-flow__track">
          <span style={{ transform: `scaleX(${Math.min(step, LANE.length - 1) / (LANE.length - 1)})` }} />
        </span>
      </div>

      <div className="vr-flow__stock">
        <div className="vr-flow__stock-head">
          <span>Live stock</span>
          <span className="vr-flow__live">updates on every entry</span>
        </div>
        {GRADES.map((r) => (
          <div className="vr-flow__bar" key={r.g}>
            <b>{r.g}</b>
            <span className="vr-flow__bar-track">
              <span style={{ width: `${r.base + (posted ? r.add : 0)}%` }} />
            </span>
            <span className="vr-flow__bar-label">{r.label}</span>
          </div>
        ))}
        <div className="vr-flow__waste">
          <span>Wastage this run</span>
          <b>2.1%</b>
          <span className="vr-flow__chip">within limit</span>
        </div>
      </div>
    </div>
  );
}

const VISUALS = { pipeline: PipelineVisual, approval: ApprovalVisual };

export default function ProjectVisual({ type }) {
  const V = VISUALS[type];
  return V ? <V /> : null;
}
