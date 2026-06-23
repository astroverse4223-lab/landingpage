"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Rocket,
  X,
  Github,
  ExternalLink,
  Layers,
  Cpu,
  Sparkles,
  Activity,
  Crown,
  Wrench,
} from "lucide-react";
import { projects, type Project } from "@/lib/data";
import GlowButton from "./ui/GlowButton";
import { cn } from "@/lib/utils";

const categoryIcon: Record<Project["category"], React.ReactNode> = {
  AI: <Cpu className="h-3.5 w-3.5" />,
  Platform: <Layers className="h-3.5 w-3.5" />,
  Community: <Crown className="h-3.5 w-3.5" />,
  Business: <Wrench className="h-3.5 w-3.5" />,
  Studio: <Sparkles className="h-3.5 w-3.5" />,
};

const accentClass: Record<Project["accent"], string> = {
  electric: "from-electric/40 via-electric/0 to-electric/0",
  neon: "from-neon/40 via-neon/0 to-neon/0",
  cyan: "from-cyan-glow/40 via-cyan-glow/0 to-cyan-glow/0",
};

const accentRing: Record<Project["accent"], string> = {
  electric: "ring-electric/40 shadow-glow-blue",
  neon: "ring-neon/40 shadow-glow-purple",
  cyan: "ring-cyan-glow/40 shadow-glow-cyan",
};

const accentText: Record<Project["accent"], string> = {
  electric: "text-electric",
  neon: "text-neon",
  cyan: "text-cyan-glow",
};

export default function Projects() {
  const [active, setActive] = useState<Project | null>(null);
  const [filter, setFilter] = useState<"All" | Project["category"]>("All");

  const filtered =
    filter === "All" ? projects : projects.filter((p) => p.category === filter);

  const cats = ["All", "AI", "Platform", "Community", "Business", "Studio"] as const;

  return (
    <section id="projects" className="relative py-32 px-5">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto"
        >
          <span className="inline-block text-xs uppercase tracking-[0.32em] text-electric/80">
            Featured Projects
          </span>
          <h2 className="mt-4 font-display font-bold tracking-tight text-4xl sm:text-5xl md:text-6xl">
            The <span className="gradient-text">Ecosystem</span> in motion.
          </h2>
          <p className="mt-5 text-white/60">
            Six products, one philosophy — build real things that real people use,
            with care at every layer of the stack.
          </p>
        </motion.div>

        {/* Filter chips */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-10 flex flex-wrap justify-center gap-2"
        >
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={cn(
                "px-4 py-2 rounded-full text-xs uppercase tracking-widest transition-all",
                filter === c
                  ? "bg-gradient-to-br from-electric/30 to-neon/30 text-white border border-white/15 shadow-glow-blue"
                  : "glass text-white/60 hover:text-white border border-white/5",
              )}
            >
              {c}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p, i) => (
            <motion.button
              key={p.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.55, delay: i * 0.06 }}
              onClick={() => setActive(p)}
              className={cn(
                "group relative text-left rounded-3xl glass gradient-border p-6 overflow-hidden",
                "transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl",
                "focus:outline-none focus:ring-2 focus:ring-electric/60",
              )}
            >
              {/* Top accent gradient */}
              <div
                className={cn(
                  "absolute inset-x-0 top-0 h-px bg-gradient-to-r",
                  accentClass[p.accent],
                )}
              />

              {/* Hover halo */}
              <div className="absolute -inset-px rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none">
                <div
                  className={cn(
                    "absolute -top-20 left-1/2 -translate-x-1/2 w-72 h-72 rounded-full blur-3xl opacity-30",
                    p.accent === "electric" && "bg-electric/40",
                    p.accent === "neon" && "bg-neon/40",
                    p.accent === "cyan" && "bg-cyan-glow/40",
                  )}
                />
              </div>

              {/* Header */}
              <div className="flex items-start justify-between">
                <div
                  className={cn(
                    "flex h-12 w-12 items-center justify-center rounded-xl text-lg font-bold ring-1",
                    accentRing[p.accent],
                    accentText[p.accent],
                    "bg-white/[0.02]",
                  )}
                >
                  {p.glyph}
                </div>
                <span
                  className={cn(
                    "flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] uppercase tracking-widest",
                    "bg-white/[0.04] border border-white/5",
                  )}
                >
                  {categoryIcon[p.category]}
                  {p.category}
                </span>
              </div>

              {/* Title + tagline */}
              <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight">
                {p.title}
              </h3>
              <p className="mt-1 text-sm text-white/55">{p.tagline}</p>

              {/* Description */}
              <p className="mt-4 text-sm text-white/65 line-clamp-3">
                {p.description}
              </p>

              {/* Tech stack */}
              <div className="mt-5 flex flex-wrap gap-1.5">
                {p.tech.slice(0, 4).map((t) => (
                  <span
                    key={t}
                    className="text-[10px] font-mono uppercase tracking-wider rounded-md bg-white/[0.04] border border-white/5 px-2 py-1 text-white/55"
                  >
                    {t}
                  </span>
                ))}
                {p.tech.length > 4 && (
                  <span className="text-[10px] font-mono rounded-md bg-white/[0.04] border border-white/5 px-2 py-1 text-white/40">
                    +{p.tech.length - 4}
                  </span>
                )}
              </div>

              {/* Footer */}
              <div className="mt-6 flex items-center justify-between">
                <span
                  className={cn(
                    "flex items-center gap-1.5 text-[10px] uppercase tracking-widest",
                    p.status === "Live" && "text-emerald-400",
                    p.status === "Beta" && "text-amber-300",
                    p.status === "Building" && "text-electric",
                    p.status === "Concept" && "text-white/50",
                  )}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-current animate-pulse-glow" />
                  {p.status}
                </span>
                <span className="flex items-center gap-1.5 text-xs text-white/60 group-hover:text-white transition-colors">
                  Launch
                  <Rocket className="h-3.5 w-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Cinematic modal */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
            onClick={() => setActive(null)}
          >
            {/* backdrop */}
            <div className="absolute inset-0 bg-space-950/80 backdrop-blur-xl" />
            <div className="absolute inset-0 bg-radial-glow opacity-60 pointer-events-none" />

            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl glass-strong border border-white/10 shadow-2xl"
            >
              {/* Hero */}
              <div className="relative h-44 sm:h-56 overflow-hidden">
                <div
                  className={cn(
                    "absolute inset-0 bg-gradient-to-br",
                    active.accent === "electric" && "from-electric/30 via-neon/20 to-space-950",
                    active.accent === "neon" && "from-neon/30 via-electric/15 to-space-950",
                    active.accent === "cyan" && "from-cyan-glow/30 via-electric/15 to-space-950",
                  )}
                />
                <div className="absolute inset-0 grid-bg opacity-30" />
                <div className="absolute inset-0 bg-gradient-to-t from-space-950 via-space-950/40 to-transparent" />

                <button
                  onClick={() => setActive(null)}
                  className="absolute top-4 right-4 z-10 rounded-full p-2 glass-strong hover:bg-white/10 transition"
                  aria-label="Close"
                >
                  <X className="h-5 w-5" />
                </button>

                <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.32em] text-white/60">
                      {categoryIcon[active.category]}
                      {active.category} • {active.status}
                    </div>
                    <h3 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight">
                      {active.title}
                    </h3>
                    <p className="text-white/60 text-sm sm:text-base">{active.tagline}</p>
                  </div>
                  <div
                    className={cn(
                      "hidden sm:flex h-16 w-16 items-center justify-center rounded-2xl text-2xl font-bold ring-1 bg-white/[0.04]",
                      accentRing[active.accent],
                      accentText[active.accent],
                    )}
                  >
                    {active.glyph}
                  </div>
                </div>
              </div>

              {/* Body */}
              <div className="p-6 sm:p-8 grid gap-8">
                <div>
                  <h4 className="text-xs uppercase tracking-[0.28em] text-white/50 mb-2">
                    About
                  </h4>
                  <p className="text-white/80 leading-relaxed">{active.description}</p>
                </div>

                <div className="grid sm:grid-cols-4 gap-4">
                  {active.stats.map((s) => (
                    <div
                      key={s.label}
                      className="rounded-2xl glass p-4 text-center"
                    >
                      <div className={cn("text-2xl font-bold", accentText[active.accent])}>
                        {s.value}
                      </div>
                      <div className="mt-1 text-[10px] uppercase tracking-widest text-white/50">
                        {s.label}
                      </div>
                    </div>
                  ))}
                </div>

                <div>
                  <h4 className="text-xs uppercase tracking-[0.28em] text-white/50 mb-3">
                    Key Features
                  </h4>
                  <ul className="grid sm:grid-cols-2 gap-2">
                    {active.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-start gap-3 rounded-xl bg-white/[0.02] border border-white/5 px-3 py-2.5 text-sm text-white/80"
                      >
                        <Activity
                          className={cn("h-4 w-4 mt-0.5 shrink-0", accentText[active.accent])}
                        />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs uppercase tracking-[0.28em] text-white/50 mb-3">
                    Technology Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {active.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-md font-mono text-xs bg-white/[0.04] border border-white/5 px-2.5 py-1.5 text-white/80"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  {active.url ? (
                    <GlowButton
                      size="md"
                      variant="primary"
                      icon={<ExternalLink className="h-4 w-4" />}
                      onClick={() => window.open(active.url, "_blank")}
                    >
                      Live Demo
                    </GlowButton>
                  ) : (
                    <GlowButton
                      size="md"
                      variant="primary"
                      icon={<Github className="h-4 w-4" />}
                      onClick={() => window.open(active.repo, "_blank")}
                    >
                      View on GitHub
                    </GlowButton>
                  )}
                  {active.url && active.repo && (
                    <GlowButton
                      size="md"
                      variant="outline"
                      icon={<Github className="h-4 w-4" />}
                      onClick={() => window.open(active.repo, "_blank")}
                    >
                      Source Code
                    </GlowButton>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
