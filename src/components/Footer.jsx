import { Link as RouterLink } from "react-router-dom";
import Logo from "../assets/vrSoftec_logo.png";
import { scrollToId } from "../lib/smoothScroll";

const COLS = [
  {
    heading: "Services",
    links: [
      ["Responsive Mobile Apps", "#services"],
      ["Latest-Trend Websites", "#services"],
      ["Frontend & Backend", "#services"],
      ["Cloud & DevOps", "#services"],
      ["AI Product Engineering", "#services"],
    ],
  },
  {
    heading: "AI",
    links: [
      ["AI Consultations", "#ai-consulting"],
      ["VR Pulse", "#vr-pulse"],
      ["Private, self-hosted models", "#ai-consulting"],
      ["Workflow agents", "#ai-consulting"],
    ],
  },
  {
    heading: "Company",
    links: [
      ["About", "#about"],
      ["Our Work", "#work"],
      ["Crumb Track", "#crumb-track"],
      ["Solutions", "#solutions"],
      ["Contact", "#contact"],
    ],
  },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="vr-footer">
      <div className="vr-wrap">
        <div className="vr-footer__top">
          <div>
            <div className="vr-footer__brand">
              <img src={Logo} alt="VRSoftec" />
              VRSoftec
            </div>
            <p>
              Your trusted technology partner. Responsive mobile apps,
              trend-setting websites and AI products, including VR Pulse,
              our autonomous AI sales outreach platform.
            </p>
          </div>

          {COLS.map((col) => (
            <div className="vr-footer__col" key={col.heading}>
              <h5>{col.heading}</h5>
              {col.links.map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToId(href);
                  }}
                >
                  {label}
                </a>
              ))}
            </div>
          ))}
        </div>

        <div className="vr-footer__bottom">
          <span>© {year} VRSoftec. All rights reserved.</span>
          <span style={{ display: "flex", gap: 20 }}>
            <RouterLink to="/privacy-policy" style={{ color: "inherit", textDecoration: "none" }}>
              Privacy Policy
            </RouterLink>
            <RouterLink to="/terms-of-service" style={{ color: "inherit", textDecoration: "none" }}>
              Terms of Service
            </RouterLink>
          </span>
        </div>
      </div>
    </footer>
  );
}
