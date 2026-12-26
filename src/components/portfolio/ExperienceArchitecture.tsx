"use client";

import { useState } from "react";
import { Bot, Cloud, Layout, Server, ArrowUpRight } from "lucide-react";

const experiences = [
  {
    role: "Software Engineer",
    company: "Woyce Technologies",
    location: "Rajkot · On-site",
    period: "Nov 2025 – Present",
    highlights: [
      "Built and maintained scalable REST APIs and React interfaces tailored to business workflows.",
      "Engineered 3+ LangChain & LangGraph automation workflows to eliminate repetitive manual tasks.",
      "Developed RAG pipelines with vector retrieval and OpenAI function calling with response validation.",
    ],
  },
  {
    role: "Software Engineer Intern",
    company: "StartingPoint Solutions UG",
    location: "Germany · Remote",
    period: "Feb 2025 – Oct 2025",
    highlights: [
      "Delivered 5+ production features across 3 Agile sprint cycles with a distributed engineering team.",
      "Configured Docker and Kubernetes deployments and built automated CI/CD pipelines via GitHub Actions.",
    ],
  },
  {
    role: "AI Intern",
    company: "Indian Army – DGTA",
    location: "New Delhi · On-site",
    period: "Nov 2024 – Jan 2025",
    highlights: [
      "Built Python and OpenCV image processing & data pipelines for 2 computer vision evaluation projects.",
      "Documented model evaluation methodology and benchmark findings for the review team.",
    ],
  },
];

const domains = [
  {
    title: "Backend & APIs",
    icon: Server,
    items: ["Python", "FastAPI", "Flask", "Node.js", "Express.js", "REST & WebSockets"],
  },
  {
    title: "AI Agents & RAG",
    icon: Bot,
    items: ["LangChain", "LangGraph", "OpenAI API", "Vector RAG", "OpenCV", "Scikit-Learn"],
  },
  {
    title: "Cloud, Data & DevOps",
    icon: Cloud,
    items: ["PostgreSQL", "MongoDB", "Docker", "Kubernetes", "AWS", "GitHub Actions CI/CD"],
  },
  {
    title: "Frontend & Tooling",
    icon: Layout,
    items: ["TypeScript", "Next.js", "React.js", "Tailwind CSS", "n8n", "Linux & Git"],
  },
];

export default function ExperienceArchitecture() {
  const [selectedExp, setSelectedExp] = useState(0);
  const current = experiences[selectedExp];

  return (
    <section id="experience" className="relative scroll-mt-24 py-20 px-4 max-w-6xl mx-auto">
      {/* Header */}
      <div className="text-center mb-12">
        <h2
          className="text-3xl sm:text-4xl md:text-5xl font-black mb-4 tracking-[-0.03em]"
          style={{ color: "var(--foreground)" }}
        >
          Experience &amp; Architecture
        </h2>
        <p
          className="text-base sm:text-lg max-w-2xl mx-auto"
          style={{ color: "var(--muted)" }}
        >
          Production roles across backend engineering, DevOps, and applied computer vision.
        </p>
      </div>

      {/* Interactive Experience Selector + Detail Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-8">
        {/* Role Tabs */}
        <div className="lg:col-span-5 flex flex-col gap-3">
          {experiences.map((exp, idx) => {
            const isSelected = selectedExp === idx;
            return (
              <button
                key={exp.company}
                type="button"
                onClick={() => setSelectedExp(idx)}
                className="group text-left p-4 rounded-2xl border transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
                style={{
                  backgroundColor: isSelected ? "var(--popover)" : "var(--card)",
                  borderColor: isSelected ? "var(--accent)" : "var(--card-border)",
                  boxShadow: isSelected ? "var(--shadow-elevation-medium)" : "var(--shadow-elevation-low)",
                }}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3
                      className="text-base font-bold tracking-tight"
                      style={{ color: "var(--foreground)" }}
                    >
                      {exp.company}
                    </h3>
                    <p className="text-xs font-medium mt-0.5" style={{ color: "var(--accent)" }}>
                      {exp.role}
                    </p>
                  </div>
                  <ArrowUpRight
                    className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                      isSelected
                        ? "text-accent translate-x-0.5 -translate-y-0.5"
                        : "opacity-40 group-hover:opacity-90 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    }`}
                  />
                </div>
                <p className="text-[11px] font-mono mt-2" style={{ color: "var(--muted)" }}>
                  {exp.period} · {exp.location}
                </p>
              </button>
            );
          })}
        </div>

        {/* Selected Role Details */}
        <div
          className="lg:col-span-7 p-6 sm:p-7 rounded-2xl border flex flex-col justify-between"
          style={{
            backgroundColor: "var(--card)",
            borderColor: "var(--card-border)",
            boxShadow: "var(--shadow-elevation-low)",
          }}
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div>
                <h3
                  className="text-xl sm:text-2xl font-black tracking-tight"
                  style={{ color: "var(--foreground)" }}
                >
                  {current.role}
                </h3>
                <p className="text-sm font-medium" style={{ color: "var(--accent)" }}>
                  {current.company} — {current.location}
                </p>
              </div>
              <span
                className="text-xs font-mono px-3 py-1 rounded-full border"
                style={{
                  borderColor: "var(--border)",
                  color: "var(--muted)",
                }}
              >
                {current.period}
              </span>
            </div>

            <ul className="space-y-3 mt-4">
              {current.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-relaxed"
                  style={{ color: "var(--muted)" }}
                >
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* 4-Domain Engineering Matrix with Animated Icons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {domains.map((domain) => {
          const Icon = domain.icon;
          return (
            <div
              key={domain.title}
              className="group p-5 rounded-2xl border transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/45"
              style={{
                backgroundColor: "var(--card)",
                borderColor: "var(--card-border)",
              }}
            >
              <div className="flex items-center gap-2.5 mb-3.5">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center border transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
                  style={{
                    backgroundColor: "var(--secondary)",
                    borderColor: "var(--border)",
                    color: "var(--accent)",
                  }}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <h4
                  className="text-sm font-bold tracking-tight"
                  style={{ color: "var(--foreground)" }}
                >
                  {domain.title}
                </h4>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {domain.items.map((item) => (
                  <span
                    key={item}
                    className="text-[11px] font-mono px-2 py-0.5 rounded border"
                    style={{
                      borderColor: "var(--border)",
                      color: "var(--muted)",
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
