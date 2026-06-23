"use client";

import { motion } from "framer-motion";
import { skills } from "@/lib/data";
import { cn } from "@/lib/utils";

const toneByCategory: Record<string, { text: string; ring: string; glow: string }> = {
  Frontend: {
    text: "text-electric",
    ring: "ring-electric/40 group-hover:ring-electric/80",
    glow: "bg-electric/40",
  },
  Backend: {
    text: "text-cyan-glow",
    ring: "ring-cyan-glow/40 group-hover:ring-cyan-glow/80",
    glow: "bg-cyan-glow/40",
  },
  AI: {
    text: "text-neon",
    ring: "ring-neon/40 group-hover:ring-neon/80",
    glow: "bg-neon/40",
  },
  Tools: {
    text: "text-white/70",
    ring: "ring-white/20 group-hover:ring-white/50",
    glow: "bg-white/20",
  },
};

export default function Skills() {
  const categories = Array.from(new Set(skills.map((s) => s.category)));

  return (
    <section id="skills" className="relative py-32 px-5 overflow-hidden">
      {/* background grid */}
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
      <div className="absolute inset-0 bg-radial-glow opacity-50 pointer-events-none" />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto"
        >
          <span className="inline-block text-xs uppercase tracking-[0.32em] text-cyan-glow/80">
            Stack & Skills
          </span>
          <h2 className="mt-4 font-display font-bold tracking-tight text-4xl sm:text-5xl md:text-6xl">
            The <span className="gradient-text">toolbelt</span>, in motion.
          </h2>
          <p className="mt-5 text-white/60">
            Floating holograms of every layer I ship in — from pixels to prompts.
          </p>
        </motion.div>

        <div className="mt-16 grid lg:grid-cols-2 gap-12 items-start">
          {categories.map((cat) => {
            const tone = toneByCategory[cat];
            const list = skills.filter((s) => s.category === cat);
            return (
              <div key={cat}>
                <motion.div
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="flex items-center gap-3 mb-6"
                >
                  <span className={cn("h-2 w-2 rounded-full", tone.glow)} />
                  <h3 className="font-display text-xl tracking-wide text-white">
                    {cat}
                  </h3>
                  <div className="flex-1 h-px bg-gradient-to-r from-white/20 to-transparent" />
                </motion.div>

                <div className="flex flex-wrap gap-3">
                  {list.map((s, i) => (
                    <motion.div
                      key={s.name}
                      initial={{ opacity: 0, scale: 0.7, y: 10 }}
                      whileInView={{ opacity: 1, scale: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.4,
                        delay: i * 0.05,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      whileHover={{ y: -4, scale: 1.04 }}
                      className={cn(
                        "group relative rounded-2xl glass px-4 py-3 ring-1 cursor-default",
                        "transition-all duration-300",
                        tone.ring,
                      )}
                    >
                      {/* glow halo on hover */}
                      <div
                        className={cn(
                          "absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl -z-10",
                          tone.glow,
                        )}
                      />
                      <div className="flex items-center gap-3">
                        <span
                          className={cn(
                            "h-8 w-8 rounded-lg grid place-items-center text-[10px] font-bold bg-white/[0.04] ring-1 ring-white/10",
                            tone.text,
                          )}
                        >
                          {s.name.slice(0, 2).toUpperCase()}
                        </span>
                        <div>
                          <div className="text-sm font-medium text-white tracking-tight">
                            {s.name}
                          </div>
                          <div className="mt-1 h-1 w-24 rounded-full bg-white/5 overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${s.level}%` }}
                              viewport={{ once: true }}
                              transition={{ duration: 1.2, delay: 0.2 + i * 0.05 }}
                              className={cn("h-full rounded-full", tone.glow)}
                              style={{
                                background:
                                  "linear-gradient(90deg, rgba(0,212,255,0.8), rgba(138,43,226,0.9))",
                              }}
                            />
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
