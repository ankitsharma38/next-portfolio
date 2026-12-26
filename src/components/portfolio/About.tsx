"use client";

import { useEffect, useRef, useState } from "react";

/* ══════════════════════════════════════════════════════════════
   MINDSET IMAGE CAROUSEL
══════════════════════════════════════════════════════════════ */
const mindsetImages = [
  {
    src: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=700&q=80",
    label: "Running",
  },
  {
    src: "https://images.unsplash.com/photo-1517438322307-e67111335449?auto=format&fit=crop&w=700&q=80",
    label: "Training",
  },
  {
    src: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=700&q=80",
    label: "Mindfulness",
  },
];

const IMAGE_POSITIONS = [
  { translateX: "0%",   scale: 1,   opacity: 1,   zIndex: 10, filter: "blur(0px)" },
  { translateX: "-45%", scale: 0.8, opacity: 0.4, zIndex: 1,  filter: "blur(2px)" },
  { translateX: "45%",  scale: 0.8, opacity: 0.4, zIndex: 1,  filter: "blur(2px)" },
];

function ImageCarousel() {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setTick((n) => n + 1), 4500);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="relative w-full h-[190px] flex justify-center items-center overflow-visible">
      {mindsetImages.map((img, imgIdx) => {
        const posIdx = (imgIdx - (tick % 3) + 3) % 3;
        const pos = IMAGE_POSITIONS[posIdx];
        return (
          <div
            key={imgIdx}
            className="absolute w-55% h-[190px] transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] origin-center"
            style={{
              width: "55%",
              zIndex: pos.zIndex,
              transform: `translateX(${pos.translateX}) scale(${pos.scale})`,
              opacity: pos.opacity,
              filter: pos.filter,
            }}
          >
            <div className="relative w-full h-full overflow-hidden rounded-[10px] border shadow-[0_10px_30px_rgba(0,0,0,0.2)]" style={{ borderColor: 'var(--card-border)' }}>
              <img
                src={img.src}
                alt={img.label}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 py-1.5 px-3 bg-gradient-to-t from-black/80 to-transparent">
                <span className="text-[9px] uppercase tracking-[0.2em] text-white/90 font-bold">
                  {img.label}
                </span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

const techStack = [
  { name: "Python",     icon: "🐍", color: "#3776ab" },
  { name: "FastAPI",    icon: "⚡", color: "#059669" },
  { name: "TypeScript", icon: "TS", color: "#3178c6" },
  { name: "Next.js",    icon: "▲",  color: "#ffffff" },
  { name: "React",      icon: "⚛",  color: "#61dafb" },
  { name: "Node.js",    icon: "⬡",  color: "#68a063" },
  { name: "PostgreSQL", icon: "🐘", color: "#336791" },
  { name: "MongoDB",    icon: "🍃", color: "#47a248" },
  { name: "Docker",     icon: "🐳", color: "#2496ed" },
  { name: "Kubernetes", icon: "☸",  color: "#326ce5" },
  { name: "AWS",        icon: "☁",  color: "#f59e0b" },
  { name: "LangChain",  icon: "🔗", color: "#10b981" },
];
const marqueeItems = [...techStack, ...techStack, ...techStack, ...techStack];

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-2">
      <h3 className="text-[32px] font-black leading-none tracking-[-0.04em]" style={{ color: 'var(--foreground)' }}>
        {children}
      </h3>
      <div className="mt-[6px] w-10 h-1 rounded-full bg-accent" />
    </div>
  );
}

interface CardProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  delay?: number;
  noHover?: boolean;
}

function Card({ children, className = "", style = {}, delay = 0, noHover = false }: CardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<"hidden" | "entering" | "settled">("hidden");

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setTimeout(() => {
            setPhase("entering");
            setTimeout(() => setPhase("settled"), 760);
          }, delay);
        }
      },
      { threshold: 0.05 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [delay]);

  const entranceStyle: React.CSSProperties =
    phase === "hidden"
      ? { opacity: 0, transform: "translateY(20px)", transition: "none" }
      : phase === "entering"
      ? {
          opacity: 1,
          transform: "translateY(0)",
          transition: `opacity 0.65s ease, transform 0.65s ease`,
        }
      : { opacity: 1, transform: "translateY(0)" };

  return (
    <div
      ref={ref}
      className={`
        rounded-[18px] border backdrop-blur-[20px] 
        transition-all duration-300 ease-out
        ${phase === "settled" && !noHover ? "hover:border-accent/40" : ""} 
        ${className}
      `}
      style={{ 
        ...entranceStyle, 
        ...style,
        backgroundColor: 'var(--card)',
        borderColor: 'var(--card-border)',
        boxShadow: phase === "settled" && !noHover ? 'var(--shadow-elevation-medium)' : 'var(--shadow-elevation-low)'
      }}
    >
      {children}
    </div>
  );
}

const highlightCards = [
  {
    label: "Woyce Tech",
    tag: "Nov 2025 – Present",
    text: "Software Engineer building REST APIs, React UIs, 3+ LangChain/LangGraph workflows & RAG pipelines.",
    pos: "left",
  },
  {
    label: "Marwadi Univ.",
    tag: "CGPA 8.06 • 2022–26",
    text: "B.Tech in Computer Engineering, Rajkot. Strong base in DSA, OOP, DBMS & Cloud/DevOps.",
    pos: "mid",
  },
  {
    label: "Achievements",
    tag: "Hackathons & Certs",
    text: "1st Place @ SFS Hackathon 2025, Cyber-Quest 2024 Finalist, ML (Infosys) & AWS Cloud.",
    pos: "right",
  },
];

export default function About() {
  const [activeHighlight, setActiveHighlight] = useState<number | null>(null);
  const [portraitLoaded, setPortraitLoaded] = useState(false);

  return (
    <section id="about" className="relative scroll-mt-24 py-8 md:py-10 px-4 max-w-6xl mx-auto overflow-hidden">
      {/* Inline Styles to replace global CSS */}
      <style jsx>{`
        @keyframes marquee-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes scan-line {
          0% { left: 0%; }
          100% { left: 100%; }
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        .animate-marquee-left {
          animation: marquee-left 50s linear infinite;
        }
        .animate-scan-line {
          animation: scan-line 3s linear infinite;
        }
        .animate-pulse-slow {
          animation: pulse-slow 3s ease-in-out infinite;
        }
      `}</style>

      <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-3.5">
        
        {/* ROW 1: Name & Highlights */}
        <Card className="flex items-center justify-center min-h-[145px] p-4 relative overflow-hidden" noHover>
          <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(circle at 50% 50%, var(--accent), transparent 70%)', opacity: 0.05 }} />
          <div className="relative z-10 text-center flex flex-col items-center gap-3">
            <div className="space-y-0">
              <div className="text-[34px] font-black tracking-[-0.04em] leading-none text-foreground">
                ANKIT
              </div>
              <div className="text-[34px] font-black tracking-[-0.04em] leading-none text-foreground">
                SHARMA
              </div>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="h-px w-[50px]" style={{ backgroundColor: 'var(--border)' }} />
              <span className="text-[10px] uppercase tracking-[0.35em] font-medium" style={{ color: 'var(--muted)', opacity: 0.75 }}>
                Software Engineer
              </span>
            </div>
          </div>
        </Card>

        <Card className="md:col-span-2 min-h-[185px] relative overflow-hidden p-0" noHover delay={120}>
          <div
            className={`absolute top-2.5 left-0 right-0 flex justify-center pointer-events-none z-40 transition-all duration-300 ${
              activeHighlight !== null ? "opacity-0 -translate-y-1" : "opacity-100 translate-y-0"
            }`}
          >
            <span className="text-[9px] uppercase tracking-[0.22em] text-purple-300/80 font-bold bg-white/5 backdrop-blur-md px-3.5 py-1 rounded-full border border-purple-500/20">
              Hover or click to read more
            </span>
          </div>

          <div
            className="absolute inset-0 flex items-end justify-center px-3 pb-0 z-10"
            onMouseLeave={() => setActiveHighlight(null)}
          >
            {highlightCards.map((col, i) => {
              const isActive = activeHighlight === i;
              const isDimmed = activeHighlight !== null && !isActive;

              const baseTransform =
                col.pos === "mid"
                  ? "translate-y-[74px] rotate-0"
                  : col.pos === "left"
                  ? "translate-y-[88px] -rotate-1"
                  : "translate-y-[88px] rotate-1";

              const activeTransform =
                col.pos === "mid"
                  ? "translate-y-[12px] rotate-0 scale-[1.03]"
                  : col.pos === "left"
                  ? "translate-y-[12px] -rotate-1 scale-[1.03]"
                  : "translate-y-[12px] rotate-1 scale-[1.03]";

              const dimmedTransform =
                col.pos === "mid"
                  ? "translate-y-[108px] rotate-0 opacity-45"
                  : col.pos === "left"
                  ? "translate-y-[116px] -rotate-2 opacity-45"
                  : "translate-y-[116px] rotate-2 opacity-45";

              return (
                <button
                  type="button"
                  key={col.label}
                  onMouseEnter={() => setActiveHighlight(i)}
                  onFocus={() => setActiveHighlight(i)}
                  onBlur={() => setActiveHighlight(null)}
                  onClick={() => setActiveHighlight(isActive ? null : i)}
                  className={`
                    relative flex-none text-left rounded-xl p-4 cursor-pointer transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] h-[168px] border
                    ${isActive ? `${activeTransform} z-30 border-accent/55 shadow-[0_0_40px_rgba(124,58,237,0.18)]` : isDimmed ? `${dimmedTransform} z-10` : `${baseTransform} ${col.pos === "mid" ? "z-20" : "z-10"}`}
                  `}
                  style={{
                    width: col.pos === "mid" ? "36%" : "34%",
                    marginLeft: i === 0 ? 0 : "-2.5%",
                    backgroundColor: "var(--popover)",
                    borderColor: isActive ? "var(--accent)" : "var(--border)",
                  }}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <h4
                      className={`text-[12px] uppercase tracking-[0.07em] font-black ${
                        col.pos === "mid" ? "mx-auto" : col.pos === "right" ? "ml-auto" : ""
                      }`}
                      style={{ color: "var(--foreground)" }}
                    >
                      {col.label}
                    </h4>
                  </div>
                  <p
                    className={`text-[10px] font-mono mb-1.5 ${
                      col.pos === "mid" ? "text-center" : col.pos === "right" ? "text-right" : ""
                    }`}
                    style={{ color: "var(--accent)" }}
                  >
                    {col.tag}
                  </p>
                  <p
                    className={`text-[11.5px] leading-snug ${
                      col.pos === "mid" ? "text-center" : col.pos === "right" ? "text-right" : ""
                    }`}
                    style={{ color: "var(--muted)" }}
                  >
                    {col.text}
                  </p>
                  <div
                    className={`absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-accent/60 to-transparent transition-opacity ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </Card>

        {/* ROW 2: Experience, Portrait, Location, Craft */}
        <Card className="flex flex-col p-6 min-h-[480px] justify-between gap-3" delay={280}>
          <SectionTitle>Experience</SectionTitle>
          <p className="text-[15.5px] font-normal leading-relaxed" style={{ color: 'var(--muted)' }}>
            <strong style={{ color: 'var(--foreground)' }} className="font-bold">StartingPoint Solutions UG (Germany)</strong>{" "}
            — Delivered 5+ production features across 3 Agile sprints with Docker, Kubernetes & CI/CD.
          </p>
          <ImageCarousel />
          <p className="text-[15.5px] font-normal leading-relaxed mt-1" style={{ color: 'var(--muted)' }}>
            <strong style={{ color: 'var(--foreground)' }} className="font-bold">Indian Army – DGTA (New Delhi)</strong>{" "}
            — Built Python & OpenCV pipelines for 2 computer vision projects.
          </p>
        </Card>

        <div className="flex flex-col gap-3.5">
          <div className="relative flex-3 min-h-[345px] rounded-[18px] overflow-hidden border transition-all" style={{ borderColor: 'var(--card-border)', boxShadow: 'var(--shadow-elevation-medium)', backgroundColor: 'var(--card)' }}>
            {!portraitLoaded && (
              <div className="absolute inset-0 animate-pulse bg-white/5" aria-hidden="true" />
            )}
            <img
              src="/images/passport.png"
              alt="Ankit Sharma"
              loading="lazy"
              decoding="async"
              onLoad={() => setPortraitLoaded(true)}
              className={`absolute inset-0 w-full h-full object-cover object-[50%_10%] scale-[1.04] -translate-y-2 transition-opacity duration-500 dark:brightness-[0.76] dark:contrast-[1.06] ${
                portraitLoaded ? "opacity-100" : "opacity-0"
              }`}
            />
            <div className="absolute inset-0 hidden dark:block bg-black/20 pointer-events-none" />
            <div className="absolute bottom-0 inset-x-0 h-[40%] bg-gradient-to-t from-background/60 to-transparent pointer-events-none" />
          </div>

          <Card className="relative flex-1 min-h-[130px] overflow-hidden p-0" noHover delay={360}>
            <img src="/images/map.webp" alt="Rajkot map" loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover grayscale opacity-30" />
            <div className="absolute inset-0 z-5 bg-gradient-to-t from-background/90 via-background/40 to-transparent" />
            <div className="absolute inset-y-0 left-0 w-[2px] bg-accent animate-scan-line z-6 pointer-events-none shadow-[0_0_15px_rgba(168,85,247,0.5)]" />
            <div className="relative z-10 flex flex-col justify-end h-full p-4">
              <h3 className="text-[24px] font-black uppercase tracking-[-0.01em] leading-none" style={{ color: 'var(--foreground)' }}>
                Rajkot, India
              </h3>
              <p className="text-[11px] font-mono mt-1" style={{ color: 'var(--muted)' }}>
                22.3039° N, 70.8022° E
              </p>
              <p className="text-[13px] font-bold text-accent leading-none tracking-tight mt-0.5">
                IST (GMT+5:30)
              </p>
            </div>
          </Card>
        </div>

        <Card className="flex flex-col p-6 min-h-[480px] justify-between gap-3" delay={420}>
          <SectionTitle>Craft & Freelance</SectionTitle>
          <p className="text-[15.5px] font-normal leading-relaxed" style={{ color: 'var(--muted)' }}>
            Partnering with founders as a <strong style={{ color: 'var(--foreground)' }} className="font-bold">freelance engineer</strong> to ship production web apps, REST/WebSocket backends, and n8n automations.
          </p>
          <p className="text-[15px] font-normal leading-relaxed" style={{ color: 'var(--muted)', opacity: 0.85 }}>
            Deep focus on FastAPI, Flask, Next.js, and OpenAI function calling — turning complex workflows into reliable, fast products.
          </p>

          <div className="relative w-[calc(100%+48px)] -mx-6 my-1 py-2.5 bg-accent/5 border-y overflow-hidden" style={{ borderColor: 'var(--border)' }}>
            <div className="absolute left-0 inset-y-0 w-16 bg-gradient-to-r from-card to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 inset-y-0 w-16 bg-gradient-to-l from-card to-transparent z-10 pointer-events-none" />
            <div className="flex w-max gap-4 animate-marquee-left hover:paused">
              {marqueeItems.map((tech, i) => (
                <div key={`${tech.name}-${i}`} className="flex items-center gap-2.5 px-1">
                  <span className="text-[12px]" style={{ color: tech.color }}>
                    {tech.icon}
                  </span>
                  <span 
                    className="text-[10.5px] font-bold uppercase tracking-widest whitespace-nowrap"
                    style={{ fontFamily: '"JetBrains Mono", monospace', color: 'var(--muted)' }}
                  >
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2.5">
            <p className="text-[14.5px] font-normal leading-relaxed" style={{ color: 'var(--muted)' }}>
              Certified in AWS Cloud Foundations, Infosys ML (Scikit-Learn), and Deloitte Data Analytics.
            </p>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] font-medium uppercase tracking-wider" style={{ color: 'var(--foreground)', opacity: 0.85 }}>
                Open for Freelance & Full-Time SDE Roles
              </span>
            </div>
          </div>
        </Card>

      </div>
    </section>
  );
}
