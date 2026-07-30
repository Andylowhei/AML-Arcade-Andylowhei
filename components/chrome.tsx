"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { useGame } from "./GameContext";
import { I } from "./icons";
import { Avatar, XpBar, cx } from "./ui";
import { SITE } from "@/lib/site";

/* ---------------- ambient layered background ---------------- */
const PARTICLES = Array.from({ length: 16 }, (_, i) => ({
  left: `${(i * 61) % 100}%`,
  top: `${(i * 37 + 12) % 90}%`,
  dur: `${7 + (i % 5) * 2}s`,
  del: `${(i % 7) * 0.9}s`,
}));

export function Ambient() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ink" aria-hidden>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_120%_80%_at_50%_-10%,#20134a_0%,#0a0a1a_60%)]" />
      <div className="glow-a" style={{ top: "-180px", left: "-120px" }} />
      <div className="glow-b" style={{ top: "30%", right: "-160px" }} />
      <div className="ambient-grid absolute inset-0" />
      {PARTICLES.map((p, i) => (
        <span key={i} className="particle" style={{ left: p.left, top: p.top, ["--dur" as string]: p.dur, ["--del" as string]: p.del }} />
      ))}
    </div>
  );
}

/* ---------------- header ---------------- */
const NAV = [
  { href: "/", label: "Lobby", icon: "home" },
  { href: "/train", label: "Curriculum", icon: "book" },
  { href: "/games", label: "Arcade", icon: "controller" },
  { href: "/trophies", label: "Trophies", icon: "trophy" },
  { href: "/leaderboard", label: "Leaderboard", icon: "chart" },
];

function Logo() {
  return (
    <Link href="/" className="group flex items-center gap-2.5">
      <span className="relative grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-psdeep to-ps shadow-[0_0_20px_rgba(46,155,255,0.4)]">
        <I n="shield" size={20} sw={2} className="text-white" />
        <span className="absolute -bottom-1 -right-1 grid h-4 w-4 place-items-center rounded-full border border-ink bg-gold font-display text-[8px] font-bold text-ink">
          <I n="play" size={8} sw={3} />
        </span>
      </span>
      <span className="leading-none">
        <span className="block font-display text-[14px] font-bold tracking-[0.05em] text-white">
          ANDY<span className="text-ps">LOW</span>
          <span className="ml-1.5 text-fog/70">AML</span>
          <span className="text-gold">ARCADE</span>
        </span>
        <span className="block font-display text-[9px] tracking-[0.3em] text-dim">CASP / VASP TRAINING · 2026</span>
      </span>
    </Link>
  );
}

export function Header() {
  const pathname = usePathname();
  const { player, ready, visits, rename } = useGame();
  const [menuOpen, setMenuOpen] = useState(false);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const editRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (editRef.current && !editRef.current.contains(e.target as Node)) setEditing(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const trophyCount = player?.trophyIds.length ?? 0;

  const saveTag = async () => {
    if (!draft.trim() || busy) return;
    setBusy(true);
    await rename(draft);
    setBusy(false);
    setEditing(false);
  };

  return (
    <header className="sticky top-0 z-[60] border-b border-line/70 bg-ink/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-7xl items-center gap-3 px-4 sm:px-6">
        <Logo />

        <nav className="ml-6 hidden items-center gap-1 lg:flex">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={cx(
                "flex items-center gap-1.5 rounded-md px-3 py-1.5 font-display text-[12px] font-semibold tracking-wider transition",
                pathname === n.href || (n.href !== "/" && pathname.startsWith(n.href))
                  ? "bg-ps/15 text-ps"
                  : "text-dim hover:bg-panel hover:text-fog"
              )}
            >
              <I n={n.icon} size={14} />
              {n.label.toUpperCase()}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <span className="hidden items-center gap-1.5 rounded-md border border-line bg-panel/70 px-2.5 py-1 font-display text-[11px] font-semibold text-dim md:flex" title="Site visits">
            <I n="globe" size={13} />
            <span className="tabular-nums text-fog">{visits.toLocaleString()}</span>
            <span className="text-[9px] tracking-widest">VISITS</span>
          </span>
          <Link
            href="/trophies"
            className="hidden items-center gap-1.5 rounded-md border border-line bg-panel/70 px-2.5 py-1 font-display text-[11px] font-semibold text-gold transition hover:border-gold/50 sm:flex"
            title="Trophies earned"
          >
            <I n="trophy" size={13} />
            <span className="tabular-nums">{trophyCount}</span>
          </Link>

          {ready && player ? (
            <div className="relative flex items-center gap-2 rounded-lg border border-line bg-panel/80 py-1 pl-1.5 pr-2" ref={editRef}>
              <Avatar hue={player.hue} name={player.gamertag} size={30} />
              <div className="hidden w-32 sm:block">
                {editing ? (
                  <input
                    autoFocus
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && saveTag()}
                    maxLength={24}
                    className="w-full rounded border border-ps/50 bg-ink px-1.5 py-0.5 font-display text-[12px] font-semibold text-white outline-none"
                    aria-label="edit gamertag"
                  />
                ) : (
                  <button onClick={() => { setDraft(player.gamertag); setEditing(true); }} className="group flex w-full items-center gap-1 text-left" title="Click to edit gamertag">
                    <span className="truncate font-display text-[12px] font-semibold text-white">{player.gamertag}</span>
                    <I n="edit" size={11} className="shrink-0 text-dim opacity-0 transition group-hover:opacity-100" />
                  </button>
                )}
                <div className="mt-0.5">
                  <XpBar xp={player.xp} compact />
                </div>
              </div>
              <span className="grid h-7 w-7 place-items-center rounded-md bg-ps/15 font-display text-[11px] font-bold text-ps">
                {player.level}
              </span>
            </div>
          ) : (
            <div className="h-9 w-40 animate-pulse rounded-lg border border-line bg-panel/60" />
          )}

          <button className="grid h-9 w-9 place-items-center rounded-md border border-line bg-panel text-dim lg:hidden" onClick={() => setMenuOpen((v) => !v)} aria-label="menu">
            <I n={menuOpen ? "x" : "menu"} size={17} />
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="border-t border-line bg-ink/95 px-4 py-3 lg:hidden">
          <div className="grid grid-cols-2 gap-2">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                onClick={() => setMenuOpen(false)}
                className={cx(
                  "flex items-center gap-2 rounded-md border px-3 py-2.5 font-display text-[12px] font-semibold tracking-wider",
                  pathname === n.href ? "border-ps/50 bg-ps/10 text-ps" : "border-line bg-panel text-dim"
                )}
              >
                <I n={n.icon} size={15} />
                {n.label.toUpperCase()}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}

/* ---------------- footer ---------------- */
export function Footer() {
  const { visits } = useGame();
  const year = 2026;
  return (
    <footer className="mt-20 border-t border-line/70 bg-[#080f1c]/80">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-dim">
            A full-stack AML &amp; CDD training programme for CASPs and VASPs operating in Europe — built as a game,
            taught from a regulated-entity perspective. Earn XP, unlock trophies, don't get fined.
          </p>
          <p className="mt-2 font-display text-[11px] tracking-wide text-dim">
            <a href={SITE.url} className="text-ps transition hover:underline">{SITE.url.replace(/^https?:\/\//, "")}</a>
          </p>
          <p className="mt-4 flex items-center gap-2 font-display text-[11px] font-semibold tracking-wider text-dim">
            <I n="globe" size={13} className="text-ps" />
            <span className="tabular-nums text-fog">{visits.toLocaleString()}</span> SITE VISITS AND COUNTING
          </p>
        </div>
        <div>
          <h4 className="mb-3 font-display text-[11px] font-bold tracking-[0.25em] text-ps">EXPLORE</h4>
          <ul className="space-y-2 text-[13px] text-dim">
            {[
              ["Curriculum", "/train"],
              ["Arcade Games", "/games"],
              ["Trophy Room", "/trophies"],
              ["Leaderboard", "/leaderboard"],
            ].map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="transition hover:text-white">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="mb-3 font-display text-[11px] font-bold tracking-[0.25em] text-ps">FIRST MISSIONS</h4>
          <ul className="space-y-2 text-[13px] text-dim">
            {[
              ["01 · International Standards", "/train/m1"],
              ["02 · EU AML Framework", "/train/m2"],
              ["03 · Malta Regulations", "/train/m3"],
              ["04 · CASP / Crypto", "/train/m4"],
              ["07 · Transaction Monitoring", "/train/m7"],
            ].map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="transition hover:text-white">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="mb-3 font-display text-[11px] font-bold tracking-[0.25em] text-ps">OFFICIAL SOURCES</h4>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-[13px] text-dim">
            {["FATF", "FIAU Malta", "MFSA", "EU Commission", "EBA", "ESMA", "MiCA", "EU AMLR", "EU Sanctions Map", "Egmont Group"].map((s) => (
              <li key={s}>
                <a
                  href={
                    {
                      FATF: "https://www.fatf-gafi.org",
                      "FIAU Malta": "https://fiau.gov.mt",
                      MFSA: "https://www.mfsa.mt",
                      "EU Commission": "https://finance.ec.europa.eu",
                      EBA: "https://www.eba.europa.eu",
                      ESMA: "https://www.esma.europa.eu",
                      MiCA: "https://eur-lex.europa.eu/eli/reg/2023/1114/oj",
                      "EU AMLR": "https://eur-lex.europa.eu/eli/reg/2024/1624/oj",
                      "EU Sanctions Map": "https://sanctionsmap.eu",
                      "Egmont Group": "https://egmontgroup.org",
                    }[s]
                  }
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-white"
                >
                  {s}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[11px] leading-relaxed text-dim/70">
            Training material for education only — not legal or compliance advice. Always follow your MLRO and the
            actual rulebook.
          </p>
        </div>
      </div>
      <div className="border-t border-line/60">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-center sm:flex-row sm:px-6 sm:text-left">
          <p className="font-display text-[12px] tracking-wide text-dim">
            © {year} {SITE.author} · {SITE.name} · Operation: Clean Ledger
          </p>
          <p className="flex items-center gap-2 font-display text-[12px] font-semibold tracking-wide text-fog">
            <I n="spark" size={13} className="text-gold" />
            Created by <span className="text-white">{SITE.author}</span> in {year}
          </p>
        </div>
      </div>
    </footer>
  );
}
