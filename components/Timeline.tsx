"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { timeline } from "@/lib/data";
import { Briefcase, Code2, Cpu, Rocket } from "lucide-react";

const iconForIndex = (i: number) => {
  const icons = [Briefcase, Code2, Cpu, Rocket];
  const I = icons[i % icons.length];
  return <I className="h-4 w-4" />;
};

export default function Timeline() {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 70%", "end 30%"],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="timeline" className="relative py-32 px-5">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto"
        >
          <span className="inline-block text-xs uppercase tracking-[0.32em] text-neon/80">
            Career Journey
          </span>
          <h2 className="mt-4 font-display font-bold tracking-tight text-4xl sm:text-5xl md:text-6xl">
            From the <span className="gradient-text">garage</span> to AI control centers.
          </h2>
          <p className="mt-5 text-white/60">
            A non-linear path that compounded — mechanics taught me systems thinking,
            code taught me leverage.
          </p>
        </motion.div>

        <div ref={ref} className="relative mt-20">
          {/* center line */}
          <div className="absolute left-4 sm:left-1/2 sm:-translate-x-1/2 top-0 bottom-0 w-px bg-white/5" />
          <motion.div
            style={{ height: lineHeight }}
            className="absolute left-4 sm:left-1/2 sm:-translate-x-1/2 top-0 w-px bg-gradient-to-b from-electric via-neon to-cyan-glow shadow-glow-blue"
          />

          <div className="space-y-14">
            {timeline.map((t, i) => {
              const left = i % 2 === 0;
              return (
                <motion.div
                  key={t.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: i * 0.05 }}
                  className={`relative grid sm:grid-cols-2 gap-6 sm:gap-12 ${
                    left ? "" : "sm:[direction:rtl]"
                  }`}
                >
                  {/* node */}
                  <div className="absolute left-4 sm:left-1/2 sm:-translate-x-1/2 top-2 z-10 flex">
                    <span className="relative h-4 w-4 rounded-full bg-space-950 ring-2 ring-electric shadow-glow-blue">
                      <span className="absolute inset-0.5 rounded-full bg-electric animate-pulse-glow" />
                    </span>
                  </div>

                  {/* spacer for opposite side */}
                  <div className="hidden sm:block" />

                  {/* card */}
                  <div
                    className={`pl-12 sm:pl-0 ${
                      left ? "sm:pr-12" : "sm:pl-12"
                    } ${!left ? "[&]:[direction:ltr]" : ""}`}
                  >
                    <div className="rounded-3xl glass p-6 hover:shadow-glow-blue transition-shadow duration-500">
                      <div className="flex items-center justify-between mb-3">
                        <span className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-electric/90 font-mono">
                          <span className="text-electric">{iconForIndex(i)}</span>
                          {t.year}
                        </span>
                        {t.highlight && (
                          <span className="text-[10px] uppercase tracking-widest rounded-full bg-electric/10 border border-electric/30 px-2 py-0.5 text-electric">
                            {t.highlight}
                          </span>
                        )}
                      </div>
                      <h3 className="font-display text-xl font-semibold tracking-tight">
                        {t.title}
                      </h3>
                      {t.org && (
                        <p className="text-sm text-white/55 mt-0.5">{t.org}</p>
                      )}
                      <p className="mt-3 text-sm text-white/70 leading-relaxed">
                        {t.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
