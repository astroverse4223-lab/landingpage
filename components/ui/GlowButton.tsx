"use client";

import { ReactNode, useRef, useCallback } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "ghost" | "outline";
type Size = "sm" | "md" | "lg";

export default function GlowButton({
  children,
  onClick,
  variant = "primary",
  size = "md",
  className,
  icon,
  ariaLabel,
  type = "button",
  disabled = false,
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: Variant;
  size?: Size;
  className?: string;
  icon?: ReactNode;
  ariaLabel?: string;
  type?: "button" | "submit";
  disabled?: boolean;
}) {
  const ref = useRef<HTMLButtonElement | null>(null);

  const onMouseMove = useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left - r.width / 2;
    const y = e.clientY - r.top - r.height / 2;
    el.style.transform = `translate(${x * 0.18}px, ${y * 0.18}px)`;
  }, []);

  const onMouseLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "translate(0,0)";
  }, []);

  const sizes: Record<Size, string> = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  const variants: Record<Variant, string> = {
    primary:
      "text-space-950 bg-gradient-to-br from-cyan-glow via-electric to-neon shadow-glow-blue hover:shadow-glow-cyan",
    ghost:
      "text-white bg-white/5 backdrop-blur-md border border-white/10 hover:bg-white/10 hover:border-electric/40",
    outline:
      "text-electric bg-transparent border border-electric/50 hover:bg-electric/10 hover:border-electric shadow-[0_0_25px_-10px_rgba(0,212,255,0.6)]",
  };

  return (
    <button
      ref={ref}
      type={type}
      onClick={onClick}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      aria-label={ariaLabel}
      disabled={disabled}
      className={cn(
        "magnetic relative inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-tight",
        "transition-all duration-300 will-change-transform select-none",
        "focus:outline-none focus:ring-2 focus:ring-electric/60 focus:ring-offset-2 focus:ring-offset-space-950",
        "before:pointer-events-none before:absolute before:inset-0 before:rounded-full before:bg-gradient-to-r before:from-transparent before:via-white/30 before:to-transparent before:opacity-0 hover:before:opacity-100 before:bg-[length:200%_100%] before:animate-shimmer",
        "disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:before:opacity-0",
        sizes[size],
        variants[variant],
        className,
      )}
    >
      <span className="relative z-10 flex items-center gap-2">
        {icon}
        {children}
      </span>
    </button>
  );
}
