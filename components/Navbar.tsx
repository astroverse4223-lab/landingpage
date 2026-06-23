"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sparkles } from "lucide-react";
import GlowButton from "./ui/GlowButton";

const links = [
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "timeline", label: "Journey" },
  { id: "ecosystem", label: "Ecosystem" },
  { id: "testimonials", label: "Voices" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <motion.header
      initial={{ y: -32, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div className="mx-auto max-w-7xl px-5">
        <div
          className={`flex items-center justify-between rounded-2xl px-4 py-3 transition-all duration-300 ${
            scrolled ? "glass-strong shadow-2xl" : "bg-transparent"
          }`}
        >
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2 group"
            aria-label="DevCodeX Hub home"
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-electric via-cyan-glow to-neon shadow-glow-blue">
              <Sparkles className="h-4 w-4 text-space-950" strokeWidth={2.5} />
              <span className="absolute inset-0 rounded-xl ring-1 ring-white/30" />
            </span>
            <div className="flex flex-col leading-tight">
              <span className="text-[15px] font-semibold tracking-tight">
                DevCodeX<span className="text-electric">.</span>Hub
              </span>
              <span className="text-[10px] uppercase tracking-[0.18em] text-white/40">
                Developer Ecosystem
              </span>
            </div>
          </button>

          <nav className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <button
                key={l.id}
                onClick={() => go(l.id)}
                className="relative px-4 py-2 text-sm text-white/70 hover:text-white transition-colors rounded-full group"
              >
                <span className="relative z-10">{l.label}</span>
                <span className="absolute inset-0 rounded-full bg-white/0 group-hover:bg-white/5 transition-colors" />
                <span className="absolute left-1/2 -bottom-px h-px w-0 group-hover:w-3/4 group-hover:left-1/8 transition-all duration-300 bg-gradient-to-r from-transparent via-electric to-transparent" />
              </button>
            ))}
          </nav>

          <div className="hidden md:block">
            <GlowButton
              size="sm"
              variant="primary"
              onClick={() => go("contact")}
            >
              Let&apos;s Talk
            </GlowButton>
          </div>

          <button
            className="md:hidden p-2 rounded-lg glass"
            onClick={() => setOpen((s) => !s)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden mx-5 mt-2 rounded-2xl glass-strong p-4"
          >
            <div className="grid gap-1">
              {links.map((l) => (
                <button
                  key={l.id}
                  onClick={() => go(l.id)}
                  className="text-left px-3 py-2.5 rounded-lg text-white/80 hover:bg-white/5 hover:text-white"
                >
                  {l.label}
                </button>
              ))}
              <GlowButton
                size="sm"
                variant="primary"
                className="mt-2 w-full"
                onClick={() => go("contact")}
              >
                Let&apos;s Talk
              </GlowButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
