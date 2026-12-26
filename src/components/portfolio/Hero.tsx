"use client";

import { useRef, useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";

const NAME_CHARS = "Ankit Sharma".split("");

const careerHighlights = [
  { role: "Software Engineer", org: "Woyce Technologies", meta: "APIs · RAG · LangGraph" },
  { role: "Software Engineer Intern", org: "StartingPoint UG, Germany", meta: "Docker · K8s · CI/CD" },
  { role: "AI Intern", org: "Indian Army – DGTA", meta: "Python · OpenCV" },
];

export default function Hero() {
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 92;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    }
  };

  const getCharStyle = (idx: number): React.CSSProperties => {
    if (hoveredIdx === null) {
      return {
        fontVariationSettings: '"wght" 900',
        transform: "translateY(0px)",
        color: "var(--foreground)",
      };
    }
    const dist = Math.abs(hoveredIdx - idx);
    if (dist === 0) {
      return {
        fontVariationSettings: '"wght" 400',
        transform: "translateY(-4px)",
        color: "var(--accent)",
      };
    }
    if (dist === 1) {
      return {
        fontVariationSettings: '"wght" 650',
        transform: "translateY(-2px)",
        color: "var(--foreground)",
      };
    }
    if (dist === 2) {
      return {
        fontVariationSettings: '"wght" 800',
        transform: "translateY(-0.5px)",
        color: "var(--foreground)",
      };
    }
    return {
      fontVariationSettings: '"wght" 900',
      transform: "translateY(0px)",
      color: "var(--foreground)",
    };
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center px-4 sm:px-6"
      style={{ paddingTop: "6.5rem", paddingBottom: "3.5rem" }}
    >
      <div className="relative z-10 w-full max-w-6xl mx-auto">
        {/* Interactive Variable-Font Display Headline */}
        <h1
          ref={headlineRef}
          aria-label="Ankit Sharma"
          onMouseLeave={() => setHoveredIdx(null)}
          className="font-black tracking-[-0.04em] leading-[0.94] mb-10 select-none"
          style={{
            fontSize: "clamp(3.307rem, 8.2vw, 6.471rem)",
          }}
        >
          <span aria-hidden="true" className="inline-flex flex-wrap">
            {NAME_CHARS.map((char, idx) =>
              char === " " ? (
                <span key={idx} className="inline-block w-[0.28em]" />
              ) : (
                <span
                  key={idx}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  className="inline-block transition-all duration-200 ease-out cursor-default"
                  style={getCharStyle(idx)}
                >
                  {char}
                </span>
              )
            )}
          </span>
        </h1>

        {/* Editorial 2-Column Split */}
        <div
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-8 border-t"
          style={{ borderColor: "var(--border)" }}
        >
          {/* Left: Value Proposition & Sharp Rectangular CTAs */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-7">
            <p
              className="font-normal leading-relaxed max-w-xl"
              style={{
                color: "var(--muted)",
                fontSize: "1.25rem",
              }}
            >
              Building scalable{" "}
              <span style={{ color: "var(--foreground)" }} className="font-semibold">
                Python &amp; FastAPI backends
              </span>
              , cloud-native infrastructure, and{" "}
              <span style={{ color: "var(--foreground)" }} className="font-semibold">
                production AI agents
              </span>
              .
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => scrollToSection("projects")}
                className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-lg font-semibold transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
                style={{
                  backgroundColor: "var(--accent)",
                  color: "var(--accent-foreground)",
                  fontSize: "0.95rem",
                }}
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              <a
                href="https://github.com/ankitsharma38"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-lg font-semibold border transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 hover:border-[var(--foreground)]"
                style={{
                  borderColor: "var(--border)",
                  color: "var(--foreground)",
                  fontSize: "0.95rem",
                }}
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

          {/* Right: Clean Hairline Career Index (no cards, no pills) */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            {careerHighlights.map((item, idx) => (
              <div
                key={item.org}
                className={`flex items-baseline justify-between gap-4 py-3 ${
                  idx !== 0 ? "border-t" : ""
                }`}
                style={{ borderColor: "var(--border)" }}
              >
                <div>
                  <p
                    className="text-sm font-semibold"
                    style={{ color: "var(--foreground)" }}
                  >
                    {item.org}
                  </p>
                  <p className="text-xs" style={{ color: "var(--muted)" }}>
                    {item.role}
                  </p>
                </div>
                <span
                  className="text-[11px] font-mono text-right shrink-0"
                  style={{ color: "var(--muted)" }}
                >
                  {item.meta}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Minimal Scroll Cue */}
        <div className="mt-14 flex items-center">
          <button
            type="button"
            onClick={() => scrollToSection("about")}
            className="group inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] transition-colors duration-200 hover:text-[var(--foreground)] cursor-pointer"
            style={{ color: "var(--muted)" }}
          >
            <span>Scroll to explore</span>
            <ArrowDown className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-y-1" />
          </button>
        </div>
      </div>
    </section>
  );
}
