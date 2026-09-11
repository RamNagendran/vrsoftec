import { useEffect, useState } from "react";
import { IconUp } from "./icons";
import { scrollToId } from "../lib/smoothScroll";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      className={`vr-totop ${visible ? "is-visible" : ""}`}
      aria-label="Back to top"
      onClick={() => scrollToId("#home")}
    >
      <IconUp style={{ width: 18, height: 18 }} />
    </button>
  );
}
