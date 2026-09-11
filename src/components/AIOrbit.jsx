/* Rich AI "core" visualization — pure SVG, CSS/SMIL animated, theme-tinted. */

const NODE_A = [
  // r = 200 ring, 3 nodes
  { angle: -90, glyph: "chip", tone: "var(--accent)" },
  { angle: 30, glyph: "spark", tone: "var(--accent-3)" },
  { angle: 150, glyph: "graph", tone: "var(--accent-2)" },
];
const NODE_B = [
  // r = 150 ring, 3 nodes (offset)
  { angle: -30, glyph: "neural", tone: "var(--accent-3)" },
  { angle: 90, glyph: "wave", tone: "var(--accent)" },
  { angle: 210, glyph: "db", tone: "var(--accent-2)" },
];

const R_A = 200;
const R_B = 150;
const C = 220;

function Glyph({ name }) {
  switch (name) {
    case "chip":
      return (
        <g
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        >
          <rect x="-7" y="-7" width="14" height="14" rx="2" />
          <rect x="-3" y="-3" width="6" height="6" rx="1" />
          <path d="M-3-10v3M3-10v3M-3 7v3M3 7v3M-10-3h3M-10 3h3M7-3h3M7 3h3" />
        </g>
      );
    case "neural":
      return (
        <g fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M-8-6 0 0-8 6M8-6 0 0 8 6M-8-6h0M-8 6h0" />
          <circle cx="-8" cy="-6" r="2.4" fill="currentColor" stroke="none" />
          <circle cx="-8" cy="6" r="2.4" fill="currentColor" stroke="none" />
          <circle cx="0" cy="0" r="2.6" fill="currentColor" stroke="none" />
          <circle cx="8" cy="-6" r="2.4" fill="currentColor" stroke="none" />
          <circle cx="8" cy="6" r="2.4" fill="currentColor" stroke="none" />
        </g>
      );
    case "spark":
      return (
        <path
          d="M0-10 2.4-2.4 10 0 2.4 2.4 0 10-2.4 2.4-10 0-2.4-2.4Z"
          fill="currentColor"
        />
      );
    case "wave":
      return (
        <path
          d="M-10 0h3l2-7 3 13 3-10 2 4h4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      );
    case "db":
      return (
        <g fill="none" stroke="currentColor" strokeWidth="1.5">
          <ellipse cx="0" cy="-6" rx="8" ry="3.2" />
          <path d="M-8-6v12c0 1.8 3.6 3.2 8 3.2s8-1.4 8-3.2v-12M-8 0c0 1.8 3.6 3.2 8 3.2s8-1.4 8-3.2" />
        </g>
      );
    case "graph":
      return (
        <g
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M-9 8V-8M-9 8H9" />
          <path d="M-4 4l4-6 4 3 5-8" />
        </g>
      );
    default:
      return null;
  }
}

function OrbitNode({ node, radius, spinClass }) {
  const rad = (node.angle * Math.PI) / 180;
  const x = C + Math.cos(rad) * radius;
  const y = C + Math.sin(rad) * radius;
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={`vr-aiorbit__node ${spinClass}`} style={{ color: node.tone }}>
        <rect
          x="-19"
          y="-19"
          width="38"
          height="38"
          rx="11"
          className="vr-aiorbit__nodebg"
        />
        <Glyph name={node.glyph} />
      </g>
    </g>
  );
}

export default function AIOrbit() {
  return (
    <svg
      className="vr-aiorbit"
      viewBox="0 0 440 440"
      role="img"
      aria-label="AI system diagram"
    >
      <defs>
        <radialGradient id="vr-core" cx="40%" cy="35%" r="75%">
          <stop offset="0%" stopColor="#cbb2ff" />
          <stop offset="45%" stopColor="#8a6cff" />
          <stop offset="100%" stopColor="#3ad0c8" />
        </radialGradient>
        <linearGradient id="vr-conn" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--accent-2)" stopOpacity="0.5" />
          <stop offset="100%" stopColor="var(--accent-3)" stopOpacity="0" />
        </linearGradient>
        <filter id="vr-soft" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>

      {/* connectors */}
      <g stroke="url(#vr-conn)" strokeWidth="1">
        {[...NODE_A.map((n) => ({ ...n, r: R_A })), ...NODE_B.map((n) => ({ ...n, r: R_B }))].map(
          (n, i) => {
            const rad = (n.angle * Math.PI) / 180;
            return (
              <line
                key={i}
                x1={C}
                y1={C}
                x2={C + Math.cos(rad) * n.r}
                y2={C + Math.sin(rad) * n.r}
              />
            );
          }
        )}
      </g>

      {/* rings */}
      <g className="vr-aiorbit__ring vr-aiorbit__ring--a">
        <circle cx={C} cy={C} r={R_A} />
      </g>
      <g className="vr-aiorbit__ring vr-aiorbit__ring--b">
        <circle cx={C} cy={C} r={R_B} strokeDasharray="2 9" />
      </g>
      <circle
        className="vr-aiorbit__ring vr-aiorbit__ring--c"
        cx={C}
        cy={C}
        r={100}
      />

      {/* pulse rings emanating from the core */}
      <g className="vr-aiorbit__pulses">
        <circle cx={C} cy={C} r="46" className="vr-aiorbit__pulse" />
        <circle cx={C} cy={C} r="46" className="vr-aiorbit__pulse" />
        <circle cx={C} cy={C} r="46" className="vr-aiorbit__pulse" />
      </g>

      {/* data packets travelling the rings */}
      <circle r="2.6" fill="var(--accent-3)" className="vr-aiorbit__packet">
        <animateMotion
          dur="7s"
          repeatCount="indefinite"
          path={`M ${C},${C - R_A} a ${R_A},${R_A} 0 1,1 -0.01,0`}
        />
      </circle>
      <circle r="2.2" fill="var(--accent)" className="vr-aiorbit__packet">
        <animateMotion
          dur="5.5s"
          repeatCount="indefinite"
          keyPoints="1;0"
          keyTimes="0;1"
          calcMode="linear"
          path={`M ${C},${C - R_B} a ${R_B},${R_B} 0 1,1 -0.01,0`}
        />
      </circle>
      <circle r="2.2" fill="var(--accent-2)" className="vr-aiorbit__packet">
        <animateMotion
          dur="9s"
          repeatCount="indefinite"
          begin="-3s"
          path={`M ${C},${C - R_A} a ${R_A},${R_A} 0 1,1 -0.01,0`}
        />
      </circle>

      {/* core */}
      <circle
        cx={C}
        cy={C}
        r="46"
        fill="url(#vr-core)"
        filter="url(#vr-soft)"
        className="vr-aiorbit__core"
      />
      <g className="vr-aiorbit__neural">
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const a = (i / 6) * Math.PI * 2;
          const nx = C + Math.cos(a) * 22;
          const ny = C + Math.sin(a) * 22;
          return <line key={`l${i}`} x1={C} y1={C} x2={nx} y2={ny} />;
        })}
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const a = (i / 6) * Math.PI * 2;
          return (
            <circle
              key={`n${i}`}
              cx={C + Math.cos(a) * 22}
              cy={C + Math.sin(a) * 22}
              r="2.4"
            />
          );
        })}
        <circle cx={C} cy={C} r="3.4" />
      </g>

      {/* orbit nodes */}
      <g className="vr-aiorbit__spin vr-aiorbit__spin--a">
        {NODE_A.map((n, i) => (
          <OrbitNode
            key={i}
            node={n}
            radius={R_A}
            spinClass="vr-aiorbit__node--a"
          />
        ))}
      </g>
      <g className="vr-aiorbit__spin vr-aiorbit__spin--b">
        {NODE_B.map((n, i) => (
          <OrbitNode
            key={i}
            node={n}
            radius={R_B}
            spinClass="vr-aiorbit__node--b"
          />
        ))}
      </g>
    </svg>
  );
}
