"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, Linkedin, Mail, Globe, Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import GlowButton from "./ui/GlowButton";

const socials = [
  {
    label: "Email",
    handle: "devxodex01@gmail.com",
    href: "mailto:devxodex01@gmail.com",
    icon: Mail,
    tone: "from-electric/40 to-electric/0",
  },
  {
    label: "GitHub",
    handle: "@astroverse4223-lab",
    href: "https://github.com/astroverse4223-lab",
    icon: Github,
    tone: "from-white/30 to-white/0",
  },
  {
    label: "LinkedIn",
    handle: "in/david-hawley-5936a817a",
    href: "https://www.linkedin.com/in/david-hawley-5936a817a/",
    icon: Linkedin,
    tone: "from-cyan-glow/40 to-cyan-glow/0",
  },
  {
    label: "Portfolio",
    handle: "Hawley.Hub",
    href: "#hero",
    icon: Globe,
    tone: "from-neon/40 to-neon/0",
  },
];

type Status = "idle" | "loading" | "success" | "error";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "loading") return;

    // basic validation
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus("error");
      setErrorMsg("Please fill out every field.");
      return;
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) {
      setStatus("error");
      setErrorMsg("That email looks off — double-check?");
      return;
    }

    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStatus("error");
        setErrorMsg(data?.error || "Something went wrong. Try again or email me directly.");
        return;
      }
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
      setTimeout(() => setStatus("idle"), 5000);
    } catch (err) {
      setStatus("error");
      setErrorMsg("Network error — try again or email me directly.");
    }
  };

  return (
    <section id="contact" className="relative py-32 px-5 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
      <div className="absolute inset-0 bg-radial-glow opacity-60 pointer-events-none" />

      <div className="relative mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto"
        >
          <span className="inline-block text-xs uppercase tracking-[0.32em] text-electric/80">
            Contact
          </span>
          <h2 className="mt-4 font-display font-bold tracking-tight text-4xl sm:text-5xl md:text-6xl">
            Let&apos;s build <span className="gradient-text">something</span>.
          </h2>
          <p className="mt-5 text-white/60">
            Have an idea, a venture, or just want to talk shop? Drop a line — I read
            everything.
          </p>
        </motion.div>

        <div className="mt-16 grid lg:grid-cols-5 gap-8">
          {/* Socials */}
          <div className="lg:col-span-2 space-y-4">
            {socials.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.06 }}
                  whileHover={{ x: 4 }}
                  className="group flex items-center gap-4 rounded-2xl glass p-4 hover:bg-white/[0.05] transition"
                >
                  <div className={`relative h-12 w-12 rounded-xl grid place-items-center bg-gradient-to-br ${s.tone} ring-1 ring-white/10`}>
                    <Icon className="h-5 w-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="text-[10px] uppercase tracking-[0.28em] text-white/45">
                      {s.label}
                    </div>
                    <div className="text-sm font-medium text-white">{s.handle}</div>
                  </div>
                  <Send className="h-4 w-4 text-white/30 group-hover:text-electric group-hover:translate-x-0.5 transition" />
                </motion.a>
              );
            })}
          </div>

          {/* Form */}
          <motion.form
            onSubmit={submit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3 rounded-3xl glass-strong p-6 sm:p-8 space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <Field
                label="Name"
                value={form.name}
                onChange={(v) => setForm({ ...form, name: v })}
                placeholder="Your name"
              />
              <Field
                label="Email"
                type="email"
                value={form.email}
                onChange={(v) => setForm({ ...form, email: v })}
                placeholder="you@domain.com"
              />
            </div>
            <Field
              label="Message"
              value={form.message}
              onChange={(v) => setForm({ ...form, message: v })}
              placeholder="Tell me what you're building..."
              textarea
            />

            <div className="flex items-center justify-between flex-wrap gap-4">
              <p className="text-xs text-white/45 max-w-xs">
                By submitting, you agree to be contacted about your project. No spam,
                ever.
              </p>
              <GlowButton
                type="submit"
                size="md"
                variant="primary"
                icon={
                  status === "loading" ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : status === "success" ? (
                    <CheckCircle2 className="h-4 w-4" />
                  ) : (
                    <Send className="h-4 w-4" />
                  )
                }
                disabled={status === "loading" || status === "success"}
              >
                {status === "loading"
                  ? "Sending..."
                  : status === "success"
                    ? "Message sent"
                    : "Send message"}
              </GlowButton>
            </div>

            {/* status banners */}
            <AnimatePresence>
              {status === "error" && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="flex items-start gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2.5 text-sm text-red-300"
                >
                  <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
                  <span>{errorMsg}</span>
                </motion.div>
              )}
              {status === "success" && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="flex items-start gap-2 rounded-xl border border-electric/30 bg-electric/10 px-3 py-2.5 text-sm text-electric"
                >
                  <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0" />
                  <span>
                    Got it — your message landed in my inbox. I&apos;ll get back to you
                    within 24 hours.
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  textarea = false,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  textarea?: boolean;
}) {
  const [focus, setFocus] = useState(false);
  return (
    <label className="block group">
      <span className="block text-[10px] uppercase tracking-[0.28em] text-white/55 mb-2 group-focus-within:text-electric transition">
        {label}
      </span>
      <div
        className={`relative rounded-xl bg-white/[0.03] border transition-all ${
          focus
            ? "border-electric/60 shadow-[0_0_0_3px_rgba(0,212,255,0.15)]"
            : "border-white/10"
        }`}
      >
        {textarea ? (
          <textarea
            rows={5}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setFocus(true)}
            onBlur={() => setFocus(false)}
            placeholder={placeholder}
            className="w-full bg-transparent rounded-xl px-4 py-3 outline-none resize-none text-sm text-white placeholder:text-white/30"
          />
        ) : (
          <input
            type={type}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setFocus(true)}
            onBlur={() => setFocus(false)}
            placeholder={placeholder}
            className="w-full bg-transparent rounded-xl px-4 py-3 outline-none text-sm text-white placeholder:text-white/30"
          />
        )}
      </div>
    </label>
  );
}
