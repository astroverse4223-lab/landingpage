"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { testimonials } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function Testimonials() {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto) return;
    const id = setInterval(() => setI((p) => (p + 1) % testimonials.length), 5500);
    return () => clearInterval(id);
  }, [auto]);

  const t = testimonials[i];
  const prev = () => {
    setAuto(false);
    setI((p) => (p - 1 + testimonials.length) % testimonials.length);
  };
  const next = () => {
    setAuto(false);
    setI((p) => (p + 1) % testimonials.length);
  };

  return (
    <section id="testimonials" className="relative py-32 px-5">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <span className="inline-block text-xs uppercase tracking-[0.32em] text-cyan-glow/80">
            Voices
          </span>
          <h2 className="mt-4 font-display font-bold tracking-tight text-4xl sm:text-5xl md:text-6xl">
            What people <span className="gradient-text">say</span>.
          </h2>
        </motion.div>

        <div
          className="mt-12 relative"
          onMouseEnter={() => setAuto(false)}
          onMouseLeave={() => setAuto(true)}
        >
          {/* perspective wrapper */}
          <div className="relative h-[340px] sm:h-[300px] [perspective:1200px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={t.name}
                initial={{ opacity: 0, rotateY: 12, y: 24 }}
                animate={{ opacity: 1, rotateY: 0, y: 0 }}
                exit={{ opacity: 0, rotateY: -12, y: -24 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                <div
                  className={cn(
                    "h-full rounded-3xl glass-strong p-8 sm:p-10",
                    "shadow-2xl",
                  )}
                  style={{
                    transformStyle: "preserve-3d",
                  }}
                >
                  <Quote className="h-8 w-8 text-electric/70" />
                  <p className="mt-4 font-display text-xl sm:text-2xl leading-relaxed text-white/90">
                    &ldquo;{t.quote}&rdquo;
                  </p>

                  <div className="mt-8 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="h-11 w-11 rounded-full bg-gradient-to-br from-electric via-neon to-cyan-glow grid place-items-center text-space-950 font-bold">
                        {t.initials}
                      </div>
                      <div>
                        <div className="font-semibold tracking-tight">{t.name}</div>
                        <div className="text-xs text-white/55">{t.role}</div>
                      </div>
                    </div>
                    <div className="text-xs font-mono text-white/40">
                      {String(i + 1).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* controls */}
          <div className="mt-6 flex items-center justify-center gap-3">
            <button
              onClick={prev}
              className="rounded-full p-2 glass hover:bg-white/10 transition"
              aria-label="Previous"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, j) => (
                <button
                  key={j}
                  onClick={() => {
                    setAuto(false);
                    setI(j);
                  }}
                  aria-label={`Go to ${j + 1}`}
                  className={cn(
                    "h-1.5 rounded-full transition-all",
                    j === i ? "w-8 bg-electric" : "w-3 bg-white/20 hover:bg-white/40",
                  )}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="rounded-full p-2 glass hover:bg-white/10 transition"
              aria-label="Next"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
