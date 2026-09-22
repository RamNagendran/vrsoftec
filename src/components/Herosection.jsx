import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import HeroCanvas from "./HeroCanvas";
import { IconArrow } from "./icons";
import { scrollToId } from "../lib/smoothScroll";
import imgAI from "../assets/media/ai-abstract.jpg";
import imgBusiness from "../assets/media/dashboard.jpg";
import imgWeb from "../assets/media/web-trends.jpg";
import imgMobile from "../assets/media/mobile-apps.jpg";

const MARQUEE = [
  "Responsive Mobile Apps",
  "Trend-Setting Websites",
  "AI Consulting",
  "VR Pulse AI Outreach",
  "Cloud & Backend",
  "Product Engineering",
];

export default function Herosection() {
  const rootRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !rootRef.current) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".vr-hero__inner .js-hero", {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.12,
      }).from(
        ".vr-hero__marquee",
        { opacity: 0, y: 20, duration: 0.8 },
        "-=0.4"
      );

      gsap.to(".vr-hero__glow--1", {
        yPercent: 30,
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to(".vr-hero__glow--2", {
        yPercent: -24,
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to(".vr-hero__inner", {
        y: 90,
        opacity: 0.35,
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to(".vr-hero__bento", {
        yPercent: -8,
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <header id="home" className="vr-hero" ref={rootRef}>
      <HeroCanvas />
      <div className="vr-hero__glow vr-hero__glow--1" />
      <div className="vr-hero__glow vr-hero__glow--2" />

      <div className="vr-wrap">
        <div className="vr-hero__inner">
          <div className="vr-hero__lead">
            <span className="vr-hero__kicker js-hero">
              Design · Build · Automate
            </span>

            <h1 className="js-hero">
              One team for your <span className="vr-gradient-text">business</span>,{" "}
              <span className="vr-gradient-text">websites</span>,{" "}
              <span className="vr-gradient-text">apps</span> and{" "}
              <span className="vr-gradient-text">AI</span>
            </h1>

            <p className="vr-hero__sub js-hero">
              VRSoftec ships responsive mobile apps, trend-setting websites and
              AI-powered software, and builds VR Pulse, an autonomous AI outreach
              tool that researches, writes, sends and follows up on its own.
            </p>

            <div className="vr-hero__cta js-hero">
              <button className="vr-btn" onClick={() => scrollToId("#contact")}>
                Start a project <IconArrow />
              </button>
              <button
                className="vr-btn vr-btn--ghost"
                onClick={() => scrollToId("#vr-pulse")}
              >
                Explore VR Pulse
              </button>
            </div>

            <div className="vr-hero__trust js-hero">
              <b>5+</b> products shipped
              <span className="sep" />
              <b>VR Pulse</b> in production
              <span className="sep" />
              Client&nbsp;· Nikura Solutions
            </div>
          </div>

          <div className="vr-hero__art js-hero" aria-hidden="true">
            <div className="vr-hero__art-chip">
              <span className="vr-livedot" /> VR&nbsp;Pulse&nbsp;<b>live</b>
            </div>
            <div className="vr-hero__bento">
              <figure className="vr-hero__tile vr-hero__tile--ai">
                <img src={imgAI} alt="" loading="eager" />
                <span>AI</span>
              </figure>
              <figure className="vr-hero__tile vr-hero__tile--biz">
                <img src={imgBusiness} alt="" loading="eager" />
                <span>Business</span>
              </figure>
              <figure className="vr-hero__tile vr-hero__tile--web">
                <img src={imgWeb} alt="" loading="eager" />
                <span>Websites</span>
              </figure>
              <figure className="vr-hero__tile vr-hero__tile--app">
                <img src={imgMobile} alt="" loading="eager" />
                <span>Apps</span>
              </figure>
            </div>
          </div>

          <div className="vr-hero__marquee">
            <p className="vr-hero__marquee-label">What we do</p>
            <div className="vr-marquee-track">
              <span>
                {MARQUEE.map((m) => (
                  <span key={m}>{m}</span>
                ))}
              </span>
              <span aria-hidden="true">
                {MARQUEE.map((m) => (
                  <span key={`${m}-2`}>{m}</span>
                ))}
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
