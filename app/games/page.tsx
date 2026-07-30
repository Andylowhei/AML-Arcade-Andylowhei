"use client";

import Link from "next/link";
import { GAMES } from "@/content/games";
import { useGame } from "@/components/GameContext";
import { I } from "@/components/icons";
import { Btn, Reveal, cx } from "@/components/ui";

export default function GamesPage() {
  const { ready, gameBests, player } = useGame();

  return (
    <div className="py-10">
      <Reveal>
        <p className="mb-1 flex items-center gap-2 font-display text-[11px] font-semibold tracking-[0.25em] text-ps">
          <span className="inline-block h-px w-8 bg-ps" /> ARCADE MODE
        </p>
        <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">The Compliance Arcade</h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-dim">
          Four drills for the muscle memory: alert triage, risk classification, sanctions ownership maths and typology pattern-matching.
          Scores convert to XP (up to 120 per game) and feed three trophy tiers each — bronze at 50%, silver at 75%, gold at 90%.
        </p>
      </Reveal>

      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        {GAMES.map((g, i) => {
          const best = ready ? (gameBests[g.id] ?? 0) : 0;
          const tier = best >= 90 ? "gold" : best >= 75 ? "silver" : best >= 50 ? "bronze" : null;
          return (
            <Reveal key={g.id} delay={(i % 2) * 90}>
              <div className="tile group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-panel/80">
                <div
                  className="relative h-40 overflow-hidden"
                  style={{ background: `linear-gradient(130deg, hsl(${g.hue} 60% 22%), hsl(${(g.hue + 50) % 360} 65% 10%))` }}
                >
                  <div className="absolute inset-0 opacity-50" style={{ background: `radial-gradient(circle at 78% 22%, hsl(${g.hue} 90% 55% / .5), transparent 55%)` }} />
                  <I n={g.icon} size={92} sw={1} className="absolute -bottom-4 -right-2 text-white/[0.16] transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute left-4 top-4 flex items-center gap-2">
                    <span className="rounded border border-white/15 bg-ink/40 px-2 py-0.5 font-display text-[9px] font-bold tracking-[0.22em] text-white/80">
                      GAME {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="rounded border border-white/15 bg-ink/40 px-2 py-0.5 font-display text-[9px] font-bold tracking-[0.22em] text-white/80">
                      {g.rounds.length} ROUNDS
                    </span>
                  </div>
                  {tier && (
                    <span
                      className={cx(
                        "absolute right-4 top-4 flex items-center gap-1.5 rounded border px-2 py-0.5 font-display text-[10px] font-bold tracking-widest",
                        tier === "gold" && "border-gold/50 bg-gold/15 text-gold",
                        tier === "silver" && "border-silver/50 bg-silver/15 text-silver",
                        tier === "bronze" && "border-bronze/50 bg-bronze/15 text-bronze"
                      )}
                    >
                      <I n="trophy" size={11} /> {tier.toUpperCase()} TIER
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h2 className="font-display text-xl font-bold text-white">{g.title}</h2>
                  <p className="mt-0.5 font-display text-[11px] tracking-wider text-ps">{g.tagline}</p>
                  <p className="mt-2 text-[13px] leading-relaxed text-dim">{g.desc}</p>
                  <ul className="mt-3 space-y-1.5">
                    {g.howTo.map((h) => (
                      <li key={h} className="flex gap-2 text-[12px] text-fog/80">
                        <span className="mt-[7px] h-1 w-1 shrink-0 rotate-45 bg-ps" />
                        {h}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 flex items-center justify-between border-t border-line pt-4">
                    <div>
                      <p className="font-display text-[10px] tracking-widest text-dim">BEST SCORE</p>
                      <p className={cx("font-display text-lg font-bold tabular-nums", best >= 90 ? "text-gold" : best > 0 ? "text-ps" : "text-dim")}>
                        {best > 0 ? `${best}%` : "—"}
                      </p>
                    </div>
                    <Btn href={`/games/${g.id}`} glyph="cross">
                      INSERT COIN
                    </Btn>
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>

      <Reveal delay={120}>
        <div className="mt-8 flex flex-wrap items-center gap-4 rounded-xl border border-line bg-panel/60 px-6 py-4">
          <I n="controller" size={22} className="text-ps" />
          <p className="text-[13px] text-dim">
            <span className="font-semibold text-fog">Scoring:</span> 100 points per correct call, plus streak bonuses up to +100. One miss resets the
            streak — just like ranked. Results are saved to <span className="text-fog">{player?.gamertag ?? "your profile"}</span> and count toward the leaderboard.
          </p>
        </div>
      </Reveal>
    </div>
  );
}
