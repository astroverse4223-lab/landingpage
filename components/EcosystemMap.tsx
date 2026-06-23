"use client";

import { motion } from "framer-motion";
import { ecosystem } from "@/lib/data";
import { ArrowDown, Network } from "lucide-react";
import { cn } from "@/lib/utils";

const toneClass: Record<string, { text: string; ring: string; glow: string; border: string }> = {
  electric: {
    text: "text-electric",
    ring: "ring-electric/50",
    glow: "bg-electric/30",
    border: "border-electric/40",
  },
  neon: {
    text: "text-neon",
    ring: "ring-neon/50",
    glow: "bg-neon/30",
    border: "border-neon/40",
  },
  cyan: {
    text: "text-cyan-glow",
    ring: "ring-cyan-glow/50",
    glow: "bg-cyan-glow/30",
    border: "border-cyan-glow/40",
  },
};

export default function EcosystemMap() {
  return (
    <section id="ecosystem" className="relative py-32 px-5 overflow-hidden">
      <div className="absolute inset-0 bg-radial-glow opacity-50 pointer-events-none" />

      <div className="relative mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto"
        >
          <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.32em] text-electric/80">
            <Network className="h-3.5 w-3.5" />
            Project Ecosystem
          </span>
          <h2 className="mt-4 font-display font-bold tracking-tight text-4xl sm:text-5xl md:text-6xl">
            One <span className="gradient-text">stack</span>, many surfaces.
          </h2>
          <p className="mt-5 text-white/60">
            Every project feeds the next — AI tools power platforms, platforms host communities,
            communities open businesses. One compounding ecosystem.
          </p>
        </motion.div>

        <div className="mt-20 flex flex-col items-center">
          {ecosystem.map((node, i) => {
            const tone = toneClass[node.tone];
            return (
              <div key={node.id} className="flex flex-col items-center w-full">
                <motion.div
                  initial={{ opacity: 0, scale: 0.85, y: 16 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.55, delay: i * 0.1 }}
                  className={cn(
                    "relative rounded-3xl glass-strong p-6 sm:p-8 w-full max-w-md text-center",
                    "ring-1", tone.ring,
                  )}
                >
                  {/* glow halo */}
                  <div
                    className={cn(
                      "absolute -inset-1 rounded-3xl blur-2xl opacity-40 -z-10",
                      tone.glow,
                    )}
                  />

                  <div className="text-[10px] uppercase tracking-[0.32em] text-white/45 mb-2">
                    Layer {String(i + 1).padStart(2, "0")}
                  </div>
                  <h3 className={cn("font-display text-2xl sm:text-3xl font-bold tracking-tight", tone.text)}>
                    {node.label}
                  </h3>
                  {node.hint && (
                    <p className="mt-2 text-sm text-white/60">{node.hint}</p>
                  )}
                </motion.div>

                {i < ecosystem.length - 1 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                    className="flex flex-col items-center py-4"
                  >
                    <motion.div
                      animate={{ y: [0, 6, 0] }}
                      transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                      className="rounded-full p-2 bg-white/[0.03] border border-white/10"
                    >
                      <ArrowDown
                        className={cn(
                          "h-4 w-4",
                          i % 2 === 0 ? "text-electric" : "text-neon",
                        )}
                      />
                    </motion.div>
                    <div className="mt-1 h-12 w-px bg-gradient-to-b from-electric via-neon to-cyan-glow" />
                  </motion.div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
