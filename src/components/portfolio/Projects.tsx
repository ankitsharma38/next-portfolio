"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Github, Layers, Sparkles, Terminal } from "lucide-react";
import Image from "next/image";

interface Project {
  title: string;
  badge: string;
  metric: string;
  description: string;
  image: string;
  tags: string[];
  github: string;
  icon: "ai" | "platform" | "cloud";
}

const projects: Project[] = [
  {
    title: "AI Voice & Chat CRM Platform",
    badge: "Production AI",
    metric: "Real-Time STT / TTS + RAG",
    description:
      "Built an AI voice and chat agent platform with Deepgram & OpenAI pipelines, live appointment tool calling, tenant-specific RAG retrieval, and outbound automation workflows.",
    image: "/projects/ai_saas.png",
    tags: ["Python", "LangChain", "OpenAI", "Deepgram", "Node.js"],
    github: "https://github.com/ankitsharma38",
    icon: "ai",
  },
  {
    title: "Local Business Platform",
    badge: "1st Place · SFS Hackathon",
    metric: "10+ Categories · Built in 8h",
    description:
      "Engineered a Python recommendation engine ranking local services by location and browsing behaviour, wired via REST APIs between React, Node.js, and Python AI services.",
    image: "/projects/ecommerce.png",
    tags: ["Python", "React", "Node.js", "MongoDB"],
    github: "https://github.com/ankitsharma38",
    icon: "platform",
  },
  {
    title: "CV & Cloud CI/CD Systems",
    badge: "Defense & Cloud",
    metric: "5+ Features · 2 CV Pipelines",
    description:
      "Built Python & OpenCV data pipelines for 2 computer vision projects at Indian Army (DGTA) and configured Docker/Kubernetes CI/CD deployments at StartingPoint Solutions UG.",
    image: "/projects/finance.png",
    tags: ["Python", "OpenCV", "Docker", "Kubernetes", "AWS"],
    github: "https://github.com/ankitsharma38",
    icon: "cloud",
  },
];

function ProjectBadgeIcon({ kind }: { kind: Project["icon"] }) {
  const cls = "w-3.5 h-3.5 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110";
  if (kind === "ai") return <Sparkles className={cls} />;
  if (kind === "platform") return <Layers className={cls} />;
  return <Terminal className={cls} />;
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.45, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group relative overflow-hidden rounded-2xl flex flex-col h-full border transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/45"
      style={{
        backgroundColor: "var(--card)",
        borderColor: "var(--card-border)",
        boxShadow: "var(--shadow-elevation-low)",
      }}
    >
      {/* Preview Image */}
      <div className="relative w-full overflow-hidden bg-black/15 h-44 shrink-0">
        <Image
          src={project.image}
          alt={project.title}
          fill
          loading="lazy"
          className="object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
        <div
          className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider backdrop-blur-md border"
          style={{
            backgroundColor: "var(--glass-strong-bg)",
            borderColor: "var(--border)",
            color: "var(--foreground)",
          }}
        >
          <ProjectBadgeIcon kind={project.icon} />
          <span>{project.badge}</span>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col p-5 flex-grow">
        <div className="flex items-baseline justify-between gap-2 mb-1.5">
          <h3
            className="text-lg font-bold tracking-tight"
            style={{ color: "var(--foreground)" }}
          >
            {project.title}
          </h3>
        </div>

        <p
          className="text-[11px] font-mono mb-3"
          style={{ color: "var(--accent)" }}
        >
          {project.metric}
        </p>

        <p
          className="text-sm leading-relaxed mb-5"
          style={{ color: "var(--muted)" }}
        >
          {project.description}
        </p>

        {/* Stack Tags */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] px-2.5 py-1 rounded-md font-mono uppercase tracking-wide border transition-colors duration-200 group-hover:border-accent/30"
              style={{
                backgroundColor: "var(--secondary)",
                borderColor: "var(--border)",
                color: "var(--foreground)",
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Action Link */}
        <div className="mt-auto pt-2">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group/btn inline-flex items-center justify-between w-full px-4 py-2.5 rounded-xl text-xs font-semibold border transition-all duration-200 hover:border-accent/50"
            style={{
              backgroundColor: "var(--popover)",
              borderColor: "var(--border)",
              color: "var(--foreground)",
            }}
          >
            <span className="inline-flex items-center gap-2">
              <Github className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:scale-110 group-hover/btn:-rotate-6" />
              <span>View on GitHub</span>
            </span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative scroll-mt-24 py-20 px-4 max-w-6xl mx-auto">
      {/* Section Header */}
      <div className="text-center mb-14">
        <h2
          className="text-3xl sm:text-4xl md:text-5xl font-black mb-4 tracking-[-0.03em]"
          style={{ color: "var(--foreground)" }}
        >
          Featured Projects
        </h2>
        <p
          className="text-base sm:text-lg max-w-2xl mx-auto"
          style={{ color: "var(--muted)" }}
        >
          Production AI agents, hackathon-winning platforms, and cloud-native engineering work.
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
