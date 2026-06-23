"use client";

import { Sparkles, Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative py-14 px-5 border-t border-white/5">
      <div className="absolute inset-x-0 top-0 divider-glow" />
      <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-electric via-cyan-glow to-neon shadow-glow-blue">
            <Sparkles className="h-4 w-4 text-space-950" strokeWidth={2.5} />
          </span>
          <div>
            <div className="font-display font-semibold tracking-tight">
              Hawley<span className="text-electric">.</span>Hub
            </div>
            <div className="text-xs text-white/45">
              © {new Date().getFullYear()} David Hawley. Designed & built with care.
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {[
            { Icon: Github, href: "https://github.com/astroverse4223-lab" },
            {
              Icon: Linkedin,
              href: "https://www.linkedin.com/in/david-hawley-5936a817a/",
            },
            { Icon: Mail, href: "mailto:devxodex01@gmail.com" },
          ].map(({ Icon, href }, i) => (
            <a
              key={i}
              href={href}
              target="_blank"
              rel="noreferrer noopener"
              className="rounded-full p-2 glass hover:bg-white/10 hover:text-electric transition"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
