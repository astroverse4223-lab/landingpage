"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import GlowButton from "./ui/GlowButton";

const Scene3D = dynamic(() => import("./Scene3D"), { ssr: false });

const titleLetters = "DAVID HAWLEY".split("");

export default function Hero() {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full overflow-hidden flex items-center justify-center pt-28"
    >
      {/* 3D background */}
      <div className="hero-canvas-wrap">
        <Scene3D density={1} intensity="high" variant="hero" />
      </div>

      {/* grid overlay */}
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />
      <div className="absolute inset-0 bg-radial-glow opacity-90 pointer-events-none" />
      {/* top/bottom fade */}
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-space-950 to-transparent pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-space-950 to-transparent pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs uppercase tracking-[0.22em] text-white/70"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-electric opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-electric" />
          </span>
          Live • Building the Future
        </motion.div>

        {/* Title */}
        <h1 className="mt-6 font-display font-bold leading-[0.95] tracking-tight text-[clamp(2.5rem,9vw,7.5rem)]">
          <span className="sr-only">David Hawley</span>
          <span aria-hidden className="flex justify-center flex-wrap">
            {titleLetters.map((c, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 80, rotateX: -90 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{
                  duration: 0.8,
                  delay: 0.4 + i * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`inline-block ${
                  c === " " ? "w-[0.4em]" : ""
                } ${i < 5 ? "gradient-text" : "text-white"} animate-text-glow`}
              >
                {c === " " ? "\u00A0" : c}
              </motion.span>
            ))}
          </span>
        </h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="mt-6 mx-auto max-w-2xl text-base sm:text-lg text-white/70"
        >
          Building AI, Software, Communities & Digital Experiences.
        </motion.p>

        {/* Roles */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.3 }}
          className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-sm font-mono text-white/50"
        >
          <span>Full Stack Developer</span>
          <span className="text-electric">•</span>
          <span>AI Builder</span>
          <span className="text-neon">•</span>
          <span>Entrepreneur</span>
          <span className="text-cyan-glow">•</span>
          <span>Creator</span>
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <GlowButton
            size="lg"
            variant="primary"
            icon={<ArrowRight className="h-5 w-5" />}
            onClick={() => scrollTo("projects")}
          >
            Explore Projects
          </GlowButton>
          <GlowButton
            size="lg"
            variant="outline"
            icon={<Mail className="h-5 w-5" />}
            onClick={() => scrollTo("contact")}
          >
            Contact Me
          </GlowButton>
        </motion.div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2 }}
          className="mt-16 flex flex-col items-center gap-2 text-white/40"
        >
          <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="h-8 w-px bg-gradient-to-b from-electric to-transparent"
          />
        </motion.div>
      </div>
    </section>
  );
}
