"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { stats } from "@/lib/data";
import { formatNumber } from "@/lib/utils";

function Counter({ value, suffix, format = "plain" }: { value: number; suffix?: string; format?: "compact" | "plain" }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const motionVal = useMotionValue(0);
  const rounded = useTransform(motionVal, (v) =>
    format === "compact" ? formatNumber(Math.round(v)) : `${Math.round(v)}${suffix ?? ""}`,
  );
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    const unsub = rounded.on("change", (v) => setDisplay(v));
    return () => unsub();
  }, [rounded]);

  useEffect(() => {
    if (inView) {
      const controls = animate(motionVal, value, {
        duration: 1.8,
        ease: [0.22, 1, 0.36, 1],
      });
      return () => controls.stop();
    }
  }, [inView, motionVal, value]);

  return <span ref={ref}>{display}</span>;
}

export default function Stats() {
  return (
    <section id="stats" className="relative py-24 px-5">
      <div className="mx-auto max-w-6xl">
        <div className="rounded-3xl glass-strong overflow-hidden relative">
          <div className="absolute inset-0 bg-radial-glow opacity-50 pointer-events-none" />
          <div className="relative grid grid-cols-2 md:grid-cols-4 divide-x divide-white/5">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="p-8 sm:p-10 text-center"
              >
                <div className="font-display font-bold text-4xl sm:text-5xl md:text-6xl tracking-tight gradient-text">
                  <Counter
                    value={s.value}
                    suffix={s.suffix}
                    format={s.format}
                  />
                </div>
                <div className="mt-3 text-[10px] sm:text-xs uppercase tracking-[0.32em] text-white/55">
                  {s.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
