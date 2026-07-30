"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { I, PS } from "./icons";
import { levelProgress, rankForLevel } from "@/lib/levels";
import type { TrophyTier } from "@/lib/trophies";

export function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

/* ---------------- avatar ---------------- */
export function Avatar({ hue, name, size = 40, ring = false }: { hue: number; name: string; size?: number; ring?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" className="shrink-0" style={ring ? { filter: `drop-shadow(0 0 6px hsla(${hue},80%,60%,.5))` } : undefined}>
      <defs>
        <linearGradient id={`av-${hue}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={`hsl(${hue} 70% 52%)`} />
          <stop offset="100%" stopColor={`hsl(${(hue + 60) % 360} 70% 38%)`} />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="44" height="44" rx="12" fill={`url(#av-${hue})`} opacity="0.9" />
      <path d="M24 10 36 16v9c0 7-5 12-12 14-7-2-12-7-12-14v-9l12-6Z" fill="rgba(7,13,23,0.55)" />
      <text x="24" y="29" textAnchor="middle" fontFamily="Chakra Petch, sans-serif" fontWeight="700" fontSize="15" fill="#fff">
        {(name || "?").slice(0, 1).toUpperCase()}
      </text>
    </svg>
  );
}

/* ---------------- xp bar ---------------- */
export function XpBar({ xp, compact = false }: { xp: number; compact?: boolean }) {
  const { level, pct, into, span } = levelProgress(xp);
  return (
    <div className={cx("w-full", compact ? "space-y-1" : "space-y-1.5")}>
      <div className="flex items-center justify-between gap-2">
        <span className="font-display text-[11px] font-semibold tracking-wider text-ps">
          LVL {level} <span className="text-dim">· {rankForLevel(level).toUpperCase()}</span>
        </span>
        <span className="font-display text-[11px] tabular-nums text-dim">
          {into} / {span} XP
        </span>
      </div>
      <div className={cx("relative overflow-hidden rounded-full bg-ink border border-line", compact ? "h-1.5" : "h-2.5")}>
        <div
          className="h-full rounded-full bg-gradient-to-r from-psdeep to-ps transition-[width] duration-700 ease-out"
          style={{ width: `${Math.max(2, pct)}%` }}
        />
        <div className="xp-stripes absolute inset-0 opacity-40" />
      </div>
    </div>
  );
}

/* ---------------- tier ---------------- */
export const TIER_STYLE: Record<TrophyTier, { label: string; text: string; bg: string; border: string; glow: string }> = {
  platinum: { label: "LEGENDARY", text: "text-plat", bg: "bg-plat/10", border: "border-plat/40", glow: "rgba(159,232,224,.35)" },
  gold: { label: "EPIC", text: "text-gold", bg: "bg-gold/10", border: "border-gold/40", glow: "rgba(232,179,60,.35)" },
  silver: { label: "RARE", text: "text-silver", bg: "bg-silver/10", border: "border-silver/40", glow: "rgba(201,212,224,.3)" },
  bronze: { label: "COMMON", text: "text-bronze", bg: "bg-bronze/10", border: "border-bronze/40", glow: "rgba(205,138,75,.3)" },
};

export function TierChip({ tier }: { tier: TrophyTier }) {
  const s = TIER_STYLE[tier];
  return (
    <span className={cx("inline-flex items-center gap-1 rounded border px-1.5 py-0.5 font-display text-[10px] font-semibold tracking-widest", s.text, s.bg, s.border)}>
      <I n="trophy" size={11} sw={2.2} />
      {s.label}
    </span>
  );
}

/* ---------------- stars (difficulty & rating) ---------------- */
export function Stars({ n, size = 13 }: { n: number; size?: number }) {
  return (
    <span className="inline-flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <I key={i} n="star" size={size} sw={2} className={i <= n ? "star-on fill-current" : "star-off"} />
      ))}
    </span>
  );
}

export function RatingInput({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  const [hover, setHover] = useState(0);
  return (
    <div className="flex gap-1" onMouseLeave={() => setHover(0)}>
      {[1, 2, 3, 4, 5].map((i) => (
        <button
          key={i}
          type="button"
          onMouseEnter={() => setHover(i)}
          onClick={() => onChange(i)}
          className="transition-transform hover:scale-125"
          aria-label={`${i} star${i > 1 ? "s" : ""}`}
        >
          <I n="star" size={22} sw={1.8} className={(hover || value) >= i ? "star-on fill-current" : "star-off"} />
        </button>
      ))}
    </div>
  );
}

/* ---------------- buttons ---------------- */
type BtnProps = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "ghost" | "gold" | "danger" | "dark";
  glyph?: keyof typeof PS;
  className?: string;
  disabled?: boolean;
  type?: "button" | "submit";
};

export function Btn({ children, href, onClick, variant = "primary", glyph, className, disabled, type = "button" }: BtnProps) {
  const base = cx(
    "group/btn inline-flex items-center justify-center gap-2 rounded-lg font-display text-sm font-semibold tracking-wide transition-all duration-200 active:scale-[0.97] disabled:opacity-40 disabled:pointer-events-none",
    className
  );
  const styles = {
    primary: "bg-ps text-ink hover:bg-[#57b1ff] shadow-[0_6px_24px_-6px_rgba(46,155,255,0.6)] px-5 py-2.5",
    ghost: "border border-line2 bg-panel/60 text-fog hover:border-ps hover:text-white px-5 py-2.5",
    gold: "bg-gold text-ink hover:bg-[#f5c866] shadow-[0_6px_24px_-6px_rgba(232,179,60,0.55)] px-5 py-2.5",
    danger: "bg-bad/90 text-white hover:bg-bad px-5 py-2.5",
    dark: "bg-panel2 border border-line text-dim hover:text-fog hover:border-line2 px-4 py-2",
  }[variant];

  const inner = (
    <>
      {glyph && <span className="grid h-5 w-5 place-items-center rounded-full bg-ink/20 text-[11px] leading-none">{PS[glyph]}</span>}
      {children}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={cx(base, styles)}>
        {inner}
      </Link>
    );
  }
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={cx(base, styles)}>
      {inner}
    </button>
  );
}

/* ---------------- scroll reveal ---------------- */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVis(true);
          io.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} style={{ transitionDelay: `${delay}ms` }} className={cx("reveal", vis && "reveal-in", className)}>
      {children}
    </div>
  );
}

/* ---------------- horizontal rail ---------------- */
export function Rail({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const scroll = (dir: number) => ref.current?.scrollBy({ left: dir * 340, behavior: "smooth" });
  return (
    <div className="relative">
      <div ref={ref} className={cx("no-scrollbar flex gap-4 overflow-x-auto scroll-smooth pb-2", className)}>
        {children}
      </div>
      <button
        onClick={() => scroll(-1)}
        aria-label="scroll left"
        className="absolute -left-3 top-1/2 z-10 hidden h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-line2 bg-panel text-dim shadow-lg transition hover:border-ps hover:text-white md:grid"
      >
        <I n="arrowL" size={16} />
      </button>
      <button
        onClick={() => scroll(1)}
        aria-label="scroll right"
        className="absolute -right-3 top-1/2 z-10 hidden h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-line2 bg-panel text-dim shadow-lg transition hover:border-ps hover:text-white md:grid"
      >
        <I n="arrowR" size={16} />
      </button>
    </div>
  );
}

/* ---------------- section heading ---------------- */
export function SectionHead({ kicker, title, desc, action }: { kicker: string; title: string; desc?: string; action?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="mb-1 flex items-center gap-2 font-display text-[11px] font-semibold tracking-[0.25em] text-ps">
          <span className="inline-block h-px w-8 bg-ps" />
          {kicker}
        </p>
        <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">{title}</h2>
        {desc && <p className="mt-1.5 max-w-xl text-sm text-dim">{desc}</p>}
      </div>
      {action}
    </div>
  );
}

/* ---------------- share / copy ---------------- */
export function CopyBtn({ text, label = "Share", className }: { text: string; label?: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  const doCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };
  return (
    <button
      onClick={doCopy}
      className={cx(
        "inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 font-display text-[11px] font-semibold tracking-wide transition",
        copied ? "border-good/50 bg-good/10 text-good" : "border-line2 bg-panel/70 text-dim hover:border-ps hover:text-white",
        className
      )}
    >
      <I n={copied ? "check" : "share"} size={13} sw={2.2} />
      {copied ? "COPIED!" : label.toUpperCase()}
    </button>
  );
}

/* ---------------- module tile art ---------------- */
export function ModuleArt({ hue, num, icon, className }: { hue: number; num: number; icon: string; className?: string }) {
  return (
    <div
      className={cx("relative overflow-hidden", className)}
      style={{ background: `linear-gradient(135deg, hsl(${hue} 65% 22%), hsl(${(hue + 40) % 360} 70% 12%))` }}
    >
      <div
        className="absolute inset-0 opacity-40"
        style={{ background: `radial-gradient(circle at 80% 20%, hsl(${hue} 90% 55% / .5), transparent 55%)` }}
      />
      <div className="absolute -right-4 -top-6 font-display text-[88px] font-bold leading-none text-white/[0.07]">
        {String(num).padStart(2, "0")}
      </div>
      <div className="absolute bottom-2 left-2 text-white/80">
        <I n={icon} size={22} sw={1.6} />
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(transparent_60%,rgba(7,13,23,0.7))]" />
    </div>
  );
}

export function timeAgo(iso: string): string {
  const s = Math.max(1, Math.floor((Date.now() - new Date(iso).getTime()) / 1000));
  if (s < 60) return `${s}s ago`;
  const m = Math.floor(s / 60);
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  const d = Math.floor(h / 24);
  if (d < 30) return `${d}d ago`;
  return new Date(iso).toLocaleDateString();
}
