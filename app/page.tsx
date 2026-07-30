"use client";

import Link from "next/link";
import { useMemo } from "react";
import { MODULES, SUGGESTED_ORDER, TOTAL_LESSONS } from "@/content";
import { GAMES } from "@/content/games";
import { TROPHIES, trophyById } from "@/lib/trophies";
import { useGame } from "@/components/GameContext";
import { I } from "@/components/icons";
import { Avatar, Btn, ModuleArt, Rail, Reveal, SectionHead, Stars, TierChip, XpBar, cx, timeAgo } from "@/components/ui";
import { CommentsSection } from "@/components/Comments";
import { rankForLevel } from "@/lib/levels";
import { buildLeaderboard } from "@/lib/leaderboard";

export default function Home() {
  const { ready, player, visits, stats, feed, progress, gameBests } = useGame();

  const doneFor = (moduleId: string) => {
    const mod = MODULES.find((m) => m.id === moduleId);
    if (!mod) return 0;
    const done = mod.lessons.filter((l) => l.id in progress).length;
    return Math.round((done / mod.lessons.length) * 100);
  };

  const lessonsDone = player?.lessonsDone ?? 0;
  const suggestedIndex = (id: string) => SUGGESTED_ORDER.indexOf(id) + 1;

  return (
    <div className="pb-4 pt-8">
      {/* ================= FEATURED ZONE ================= */}
      <section className="grid gap-4 lg:grid-cols-[1.65fr_1fr]">
        <Reveal className="h-full">
          <div className="tile relative flex h-full min-h-[420px] flex-col overflow-hidden rounded-xl border border-line bg-[linear-gradient(130deg,#17113a_0%,#0e1734_48%,#08091d_100%)] p-7 sm:p-9">
            <div className="scanline" />
            <div
              className="pointer-events-none absolute inset-0 opacity-60"
              style={{ background: "radial-gradient(600px 300px at 85% 10%, rgba(46,155,255,0.18), transparent 60%)" }}
            />
            <svg
              className="pointer-events-none absolute -right-10 bottom-0 h-[380px] w-[380px] text-ps/[0.09]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.5"
            >
              <path d="M8 4h8v5a4 4 0 0 1-8 0V4Z" />
              <path d="M8 5H5v1.5A3.5 3.5 0 0 0 8.5 10M16 5h3v1.5A3.5 3.5 0 0 1 15.5 10" />
              <path d="M12 13v4M8 20h8M10 17h4v3h-4z" />
            </svg>

            <div className="relative">
              <div className="mb-5 flex flex-wrap items-center gap-2">
                <span className="flex items-center gap-1.5 rounded border border-gold/40 bg-gold/10 px-2 py-1 font-display text-[10px] font-bold tracking-[0.2em] text-gold">
                  <span className="pulse-soft inline-block h-1.5 w-1.5 rounded-full bg-gold" />
                  SEASON 2026.1 — NOW LIVE
                </span>
                <span className="rounded border border-line2 bg-panel/60 px-2 py-1 font-display text-[10px] font-semibold tracking-[0.2em] text-dim">
                  RATED E FOR EXAMINER
                </span>
              </div>
              <h1 className="font-display text-4xl font-bold leading-[1.02] tracking-tight text-white sm:text-6xl">
                OPERATION:
                <br />
                <span className="text-ps">CLEAN LEDGER</span>
                <span className="caret ml-1 text-ps">▍</span>
              </h1>
              <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-dim">
                The full-stack AML &amp; CDD training programme for <span className="font-semibold text-fog">CASPs and VASPs operating in Europe</span>.
                Fourteen missions, four arcade games, one Platinum trophy — taught from the regulated-entity side of the desk.
              </p>
            </div>

            <div className="relative mt-auto pt-8">
              <div className="mb-6 flex flex-wrap gap-x-8 gap-y-3">
                {[
                  ["14", "MISSIONS"],
                  [`${TOTAL_LESSONS}`, "LESSONS"],
                  [String(TROPHIES.length), "TROPHIES"],
                  ["4", "ARCADE GAMES"],
                ].map(([v, l]) => (
                  <div key={l}>
                    <p className="font-display text-2xl font-bold text-white">{v}</p>
                    <p className="font-display text-[10px] tracking-[0.25em] text-dim">{l}</p>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-3">
                <Btn href="/train/m1" glyph="cross">
                  START MISSION 01
                </Btn>
                <Btn href="/games" variant="ghost" glyph="tri">
                  ENTER THE ARCADE
                </Btn>
              </div>
            </div>
          </div>
        </Reveal>

        {/* player profile card */}
        <Reveal delay={120} className="h-full">
          <div className="flex h-full flex-col rounded-xl border border-line bg-panel/80 p-6">
            <p className="mb-4 flex items-center gap-2 font-display text-[11px] font-bold tracking-[0.25em] text-ps">
              <I n="user" size={14} />
              PLAYER PROFILE
            </p>
            {!ready || !player ? (
              <div className="flex-1 space-y-4">
                <div className="flex items-center gap-4">
                  <div className="h-16 w-16 animate-pulse rounded-xl bg-panel2" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 w-32 animate-pulse rounded bg-panel2" />
                    <div className="h-3 w-24 animate-pulse rounded bg-panel2" />
                  </div>
                </div>
                <div className="h-16 animate-pulse rounded-lg bg-panel2" />
                <div className="grid grid-cols-2 gap-2">
                  {[0, 1, 2, 3].map((i) => (
                    <div key={i} className="h-14 animate-pulse rounded-lg bg-panel2" />
                  ))}
                </div>
              </div>
            ) : (
              <>
                <div className="flex items-center gap-4">
                  <Avatar hue={player.hue} name={player.gamertag} size={64} ring />
                  <div className="min-w-0">
                    <p className="truncate font-display text-lg font-bold text-white">{player.gamertag}</p>
                    <p className="font-display text-[11px] tracking-[0.2em] text-gold">{rankForLevel(player.level).toUpperCase()}</p>
                  </div>
                </div>
                <div className="mt-4">
                  <XpBar xp={player.xp} />
                </div>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  {[
                    { icon: "book", v: `${player.lessonsDone}/${TOTAL_LESSONS}`, l: "LESSONS" },
                    { icon: "trophy", v: `${player.trophyIds.length}/${TROPHIES.length}`, l: "TROPHIES" },
                    { icon: "coin", v: player.xp.toLocaleString(), l: "TOTAL XP" },
                    { icon: "clock", v: player.createdAt.slice(0, 10), l: "ENLISTED" },
                  ].map((s) => (
                    <div key={s.l} className="rounded-lg border border-line bg-ink/50 px-3 py-2.5">
                      <p className="flex items-center gap-1.5 font-display text-sm font-bold tabular-nums text-white">
                        <I n={s.icon} size={13} className="text-ps" />
                        {s.v}
                      </p>
                      <p className="mt-0.5 font-display text-[9px] tracking-[0.22em] text-dim">{s.l}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-auto pt-4">
                  {player.trophyIds.length > 0 ? (
                    <div className="flex items-center gap-2">
                      <span className="font-display text-[10px] tracking-widest text-dim">LATEST LOOT:</span>
                      <div className="flex gap-1.5">
                        {player.trophyIds.slice(-4).map((id) => {
                          const t = trophyById(id);
                          if (!t) return null;
                          return (
                            <span
                              key={id}
                              title={`${t.name} (${t.tier})`}
                              className={cx(
                                "grid h-8 w-8 place-items-center rounded-md border",
                                t.tier === "gold" && "border-gold/40 bg-gold/10 text-gold",
                                t.tier === "silver" && "border-silver/40 bg-silver/10 text-silver",
                                t.tier === "bronze" && "border-bronze/40 bg-bronze/10 text-bronze",
                                t.tier === "platinum" && "border-plat/40 bg-plat/10 text-plat"
                              )}
                            >
                              <I n={t.icon} size={15} />
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  ) : (
                    <p className="text-[12px] text-dim">
                      No trophies yet — complete your first lesson to start the collection. <span className="caret text-ps">▍</span>
                    </p>
                  )}
                  <Btn href="/trophies" variant="ghost" className="mt-3 w-full">
                    OPEN TROPHY ROOM
                  </Btn>
                </div>
              </>
            )}
          </div>
        </Reveal>
      </section>

      {/* patch notes strip */}
      <Reveal delay={80}>
        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 rounded-xl border border-line bg-panel/50 px-5 py-3.5">
          <span className="flex items-center gap-2 font-display text-[11px] font-bold tracking-[0.2em] text-ps">
            <I n="refresh" size={14} />
            PATCH v2026.1
          </span>
          {[
            "AMLR transition mapped for its July 2027 application",
            "AMLA boss unlocked (Frankfurt)",
            "Malta's MiCA transition deadline passed on 30 June 2026",
            "Travel Rule: no de minimis for crypto",
            "FATF 2026 virtual-assets implementation update added",
          ].map((n) => (
            <span key={n} className="flex items-center gap-1.5 text-[12px] text-dim">
              <span className="h-1 w-1 rounded-full bg-good" />
              {n}
            </span>
          ))}
        </div>
      </Reveal>

      {/* ================= CONTINUE: MISSION SELECT ================= */}
      <section className="pt-14">
        <Reveal>
          <SectionHead
            kicker="MISSION SELECT"
            title="Continue Training"
            desc="Swipe through the campaign. Progress autosaves to your player profile."
            action={
              <Btn href="/train" variant="dark">
                FULL CURRICULUM <I n="arrowR" size={14} />
              </Btn>
            }
          />
        </Reveal>
        <Reveal delay={80}>
          <Rail>
            {MODULES.map((m) => {
              const pct = ready ? doneFor(m.id) : 0;
              return (
                <Link
                  key={m.id}
                  href={`/train/${m.id}`}
                  className="tile w-60 shrink-0 overflow-hidden rounded-xl border border-line bg-panel/80"
                >
                  <ModuleArt hue={m.hue} num={m.num} icon={m.icon} className="h-24" />
                  <div className="p-4">
                    <p className="font-display text-[10px] tracking-[0.2em] text-dim">MISSION {String(m.num).padStart(2, "0")}</p>
                    <p className="mt-0.5 truncate font-display text-[14px] font-bold text-white">{m.title}</p>
                    <div className="mt-2 flex items-center justify-between">
                      <Stars n={m.stars} size={11} />
                      <span className="font-display text-[10px] text-dim">{m.lessons.length} LESSONS</span>
                    </div>
                    <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-ink">
                      <div
                        className={cx("h-full rounded-full transition-all duration-700", pct === 100 ? "bg-good" : "bg-ps")}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <p className={cx("mt-1 font-display text-[10px] tracking-wider", pct === 100 ? "text-good" : "text-dim")}>
                      {pct === 100 ? "✓ CLEARED" : `${pct}% COMPLETE`}
                    </p>
                  </div>
                </Link>
              );
            })}
          </Rail>
        </Reveal>
      </section>

      {/* ================= ARCADE ================= */}
      <section className="pt-14">
        <Reveal>
          <SectionHead
            kicker="ARCADE MODE"
            title="Mini-Games"
            desc="Drill the instincts: alert triage, risk sorting, the 50% rule and typology pattern-matching. High scores earn trophies."
            action={
              <Btn href="/games" variant="dark">
                ALL GAMES <I n="arrowR" size={14} />
              </Btn>
            }
          />
        </Reveal>
        <Reveal delay={80}>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {GAMES.map((g, i) => {
              const best = ready ? (gameBests[g.id] ?? 0) : 0;
              return (
                <Link key={g.id} href={`/games/${g.id}`} className="tile group overflow-hidden rounded-xl border border-line bg-panel/80" >
                  <div
                    className="relative h-28 overflow-hidden"
                    style={{ background: `linear-gradient(135deg, hsl(${g.hue} 60% 22%), hsl(${(g.hue + 50) % 360} 65% 11%))` }}
                  >
                    <div className="absolute inset-0 opacity-50" style={{ background: `radial-gradient(circle at 75% 25%, hsl(${g.hue} 90% 55% / .45), transparent 55%)` }} />
                    <I n={g.icon} size={54} sw={1.2} className="absolute bottom-2 right-3 text-white/25 transition-transform duration-300 group-hover:scale-110 group-hover:text-white/40" />
                    <span className="absolute left-3 top-3 rounded border border-white/15 bg-ink/40 px-2 py-0.5 font-display text-[9px] font-bold tracking-[0.2em] text-white/80">
                      GAME {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="p-4">
                    <p className="font-display text-[15px] font-bold text-white">{g.title}</p>
                    <p className="mt-0.5 text-[12px] text-dim">{g.tagline}</p>
                    <div className="mt-3 flex items-center justify-between">
                      <span className={cx("font-display text-[11px] font-bold tracking-wider", best >= 90 ? "text-gold" : best > 0 ? "text-ps" : "text-dim")}>
                        {best > 0 ? `BEST ${best}%` : "NOT PLAYED"}
                      </span>
                      <span className="flex items-center gap-1 font-display text-[10px] tracking-widest text-dim transition group-hover:text-white">
                        PRESS <span className="grid h-4 w-4 place-items-center rounded-full border border-current text-[9px]">✕</span> TO PLAY
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </Reveal>
      </section>

      {/* ================= LIVE STATS ================= */}
      <section className="pt-14">
        <Reveal>
          <div className="grid gap-4 rounded-xl border border-line bg-panel/60 p-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: "globe", v: visits, l: "SITE VISITS", tone: "text-ps" },
              { icon: "user", v: stats.players, l: "ANALYSTS ENLISTED", tone: "text-plat" },
              { icon: "trophy", v: stats.trophiesEarned, l: "TROPHIES UNLOCKED", tone: "text-gold" },
              { icon: "book", v: stats.lessonsCompleted, l: "LESSONS CLEARED", tone: "text-good" },
            ].map((s, i) => (
              <div key={s.l} className="flex items-center gap-4">
                <span className={cx("grid h-12 w-12 place-items-center rounded-lg border border-line bg-ink/60", s.tone)}>
                  <I n={s.icon} size={22} />
                </span>
                <div>
                  <p className="font-display text-2xl font-bold tabular-nums text-white">{s.v.toLocaleString()}</p>
                  <p className="font-display text-[10px] tracking-[0.22em] text-dim">{s.l}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        {/* live trophy feed ticker */}
        <Reveal delay={100}>
          <div className="mt-4 overflow-hidden rounded-xl border border-line bg-ink/70">
            <div className="flex items-center">
              <span className="z-10 flex shrink-0 items-center gap-2 border-r border-line bg-panel px-4 py-2.5 font-display text-[10px] font-bold tracking-[0.2em] text-gold">
                <span className="pulse-soft h-1.5 w-1.5 rounded-full bg-bad" />
                LIVE LOOT FEED
              </span>
              {feed.length > 0 ? (
                <div className="relative flex-1 overflow-hidden py-2.5">
                  <div className="ticker-track flex w-max gap-8 whitespace-nowrap">
                    {[...feed, ...feed].map((f, i) => {
                      const t = trophyById(f.trophyId);
                      return (
                        <span key={i} className="flex items-center gap-2 text-[12px] text-dim">
                          <I n="trophy" size={13} className={t?.tier === "gold" ? "text-gold" : t?.tier === "platinum" ? "text-plat" : t?.tier === "silver" ? "text-silver" : "text-bronze"} />
                          <span className="font-semibold text-fog">{f.gamertag}</span> unlocked
                          <span className="font-semibold text-white">{t?.name ?? f.trophyId}</span>
                          <span className="text-dim/60">· {timeAgo(f.earnedAt)}</span>
                        </span>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <p className="px-4 py-2.5 text-[12px] text-dim">
                  No trophies unlocked yet — be the first analyst on the board. <span className="caret text-ps">▍</span>
                </p>
              )}
            </div>
          </div>
        </Reveal>
      </section>

      {/* ================= FULL CURRICULUM ================= */}
      <section className="pt-14">
        <Reveal>
          <SectionHead
            kicker="THE CAMPAIGN"
            title="Full Training Curriculum"
            desc="Everything a compliance analyst at a European CASP/VASP needs — from FATF's 40 Recommendations to soft skills. Follow the suggested path or free-roam."
          />
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {MODULES.map((m, i) => {
            const pct = ready ? doneFor(m.id) : 0;
            const order = suggestedIndex(m.id);
            return (
              <Reveal key={m.id} delay={(i % 4) * 70}>
                <Link href={`/train/${m.id}`} className="tile group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-panel/80">
                  <ModuleArt hue={m.hue} num={m.num} icon={m.icon} className="h-20" />
                  <div className="flex flex-1 flex-col p-4">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-display text-[10px] tracking-[0.2em] text-dim">
                        MISSION {String(m.num).padStart(2, "0")} · {m.short.toUpperCase()}
                      </p>
                      {order > 0 && (
                        <span className="rounded bg-ps/12 px-1.5 py-0.5 font-display text-[9px] font-bold tracking-wider text-ps" title="Suggested learning order">
                          PATH {order}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 font-display text-[15px] font-bold leading-snug text-white">{m.title}</p>
                    <p className="mt-1.5 line-clamp-2 flex-1 text-[12px] leading-relaxed text-dim">{m.blurb}</p>
                    <div className="mt-3 flex items-center justify-between">
                      <Stars n={m.stars} size={11} />
                      <span className="font-display text-[10px] tracking-wider text-dim">
                        {m.lessons.length} LESSONS · {m.lessons.length * 40}+ XP
                      </span>
                    </div>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-ink">
                      <div className={cx("h-full rounded-full transition-all duration-700", pct === 100 ? "bg-good" : "bg-ps")} style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ================= LEADERBOARD PREVIEW ================= */}
      <LeaderboardPreview />

      {/* ================= FEEDBACK ================= */}
      <CommentsSection />
    </div>
  );
}

/* ---------------- leaderboard preview ---------------- */
function LeaderboardPreview() {
  const { player, ready, progress } = useGame();
  const board = useMemo(() => buildLeaderboard(player, progress), [player, progress]);

  return (
    <section className="pt-14">
      <Reveal>
        <SectionHead
          kicker="SEASON STANDINGS"
          title="Top Analysts"
          desc="XP decides everything. Lessons, quizzes and arcade runs all feed the board."
          action={
            <Btn href="/leaderboard" variant="dark">
              FULL STANDINGS <I n="arrowR" size={14} />
            </Btn>
          }
        />
      </Reveal>
      <Reveal delay={80}>
        <div className="overflow-hidden rounded-xl border border-line bg-panel/70">
          {board.length === 0 ? (
            <p className="p-10 text-center text-sm text-dim">The board is empty. Claim rank #1 — earn some XP.</p>
          ) : (
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-line font-display text-[10px] tracking-[0.22em] text-dim">
                  <th className="px-4 py-3">RANK</th>
                  <th className="px-4 py-3">PLAYER</th>
                  <th className="hidden px-4 py-3 sm:table-cell">LEVEL</th>
                  <th className="hidden px-4 py-3 md:table-cell">MODULES</th>
                  <th className="px-4 py-3 text-center">TROPHIES</th>
                  <th className="px-4 py-3 text-right">XP</th>
                </tr>
              </thead>
              <tbody>
                {board.slice(0, 5).map((r) => {
                  const isYou = ready && player?.id === r.id;
                  return (
                    <tr key={r.id} className={cx("border-b border-line/50 text-[13px] transition last:border-0 hover:bg-panel2/50", isYou && "bg-ps/[0.07]")}>
                      <td className="px-4 py-3">
                        <span
                          className={cx(
                            "grid h-7 w-7 place-items-center rounded-md font-display text-[12px] font-bold",
                            r.rank === 1 && "bg-gold/15 text-gold",
                            r.rank === 2 && "bg-silver/15 text-silver",
                            r.rank === 3 && "bg-bronze/15 text-bronze",
                            r.rank > 3 && "bg-panel2 text-dim"
                          )}
                        >
                          {r.rank}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="flex items-center gap-2.5">
                          <Avatar hue={r.hue} name={r.gamertag} size={28} />
                          <span className="font-display font-semibold text-white">{r.gamertag}</span>
                          {isYou && <span className="rounded bg-ps/20 px-1.5 py-0.5 font-display text-[9px] font-bold tracking-wider text-ps">YOU</span>}
                        </span>
                      </td>
                      <td className="hidden px-4 py-3 font-display text-ps sm:table-cell">{r.level}</td>
                      <td className="hidden px-4 py-3 font-display tabular-nums text-ps md:table-cell">{r.modules}/14</td>
                      <td className="px-4 py-3 text-center">
                        <span className="inline-flex items-center gap-1 font-display font-semibold text-gold">
                          <I n="trophy" size={13} />
                          {r.trophies}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right font-display font-bold tabular-nums text-white">{r.xp.toLocaleString()}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </Reveal>
    </section>
  );
}
