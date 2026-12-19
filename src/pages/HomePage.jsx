import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useSmoothScroll } from "../lib/smoothScroll";
import { useAutoReveal } from "../lib/autoReveal";
import { usePauseOffscreen } from "../lib/pauseOffscreen";
import Herosection from "../components/Herosection";
import About from "../components/About";
import Services from "../components/Services";
import AIConsulting from "../components/AIConsulting";
import Work from "../components/work/Work";
import Products from "../components/Products";
import ContactUs from "../components/ContactUs";
import Footer from "../components/Footer";
import BackToTop from "../components/BackToTop";

export default function HomePage() {
  useSmoothScroll();
  useAutoReveal();
  usePauseOffscreen();

  useEffect(() => {
    // let layout settle, then recalc triggers (images, fonts)
    const t = setTimeout(() => ScrollTrigger.refresh(), 400);
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    return () => {
      clearTimeout(t);
      window.removeEventListener("load", onLoad);
    };
  }, []);

  return (
    <main>
      <Herosection />
      <About />
      <Services />
      <AIConsulting />
      <Work />
      <Products />
      <ContactUs />
      <Footer />
      <BackToTop />
    </main>
  );
}
