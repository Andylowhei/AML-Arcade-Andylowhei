"use client";

import { TROPHIES, TIER_ORDER, type TrophyTier } from "@/lib/trophies";
import { useGame } from "@/components/GameContext";
import { I } from "@/components/icons";
import { CopyBtn, Reveal, TIER_STYLE, cx } from "@/components/ui";
import { shareSignature } from "@/lib/site";

const TIERS: TrophyTier[] = ["platinum", "gold", "silver", "bronze"];

export default function TrophiesPage() {
  const { ready, player } = useGame();
  const earned = new Set(player?.trophyIds ?? []);
  const counts = Object.fromEntries(TIERS.map((t) => [t, TROPHIES.filter((x) => x.tier === t).length]));
  const earnedCount = player?.trophyIds.length ?? 0;

  return (
    <div className="py-10">
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="mb-1 flex items-center gap-2 font-display text-[11px] font-semibold tracking-[0.25em] text-ps">
              <span className="inline-block h-px w-8 bg-ps" /> COLLECTION
            </p>
            <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">Trophy Room</h1>
            <p className="mt-2 max-w-xl text-sm text-dim">
              {TROPHIES.length} trophies across Common, Rare, Epic and Legendary rarities. Unlocks are saved instantly and can be shared with your crew.
            </p>
          </div>
          <div className="flex items-center gap-5">
            <div className="text-center">
              <p className="font-display text-3xl font-bold text-white">
                {earnedCount}<span className="text-lg text-dim">/{TROPHIES.length}</span>
              </p>
              <p className="font-display text-[10px] tracking-[0.22em] text-dim">UNLOCKED</p>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {TIERS.map((t) => (
                <div key={t} className={cx("rounded-lg border px-3 py-1.5 text-center", TIER_STYLE[t].border, TIER_STYLE[t].bg)}>
                  <p className={cx("font-display text-[13px] font-bold tabular-nums", TIER_STYLE[t].text)}>
                    {TIERS.indexOf(t) === 0 ? (earned.has("compliance-champion") ? 1 : 0) : TROPHIES.filter((x) => x.tier === t && earned.has(x.id)).length}/{counts[t]}
                  </p>
                  <p className={cx("font-display text-[8px] tracking-[0.2em]", TIER_STYLE[t].text, "opacity-70")}>{TIER_STYLE[t].label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Reveal>

      {TIERS.map((tier) => {
        const list = TROPHIES.filter((t) => t.tier === tier).sort((a, b) => a.name.localeCompare(b.name));
        const s = TIER_STYLE[tier];
        return (
          <section key={tier} className="pt-10">
            <Reveal>
              <h2 className={cx("mb-4 flex items-center gap-2.5 font-display text-sm font-bold tracking-[0.3em]", s.text)}>
                <I n="trophy" size={16} /> {s.label}
                <span className="h-px flex-1 bg-line" />
              </h2>
            </Reveal>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((t, i) => {
                const has = earned.has(t.id);
                return (
                  <Reveal key={t.id} delay={(i % 3) * 70}>
                    <div
                      className={cx(
                        "relative flex h-full items-start gap-3.5 overflow-hidden rounded-xl border p-4 transition",
                        has ? cx(s.border, "bg-panel/80") : "border-line bg-panel/40"
                      )}
                    >
                      <span
                        className={cx(
                          "grid h-12 w-12 shrink-0 place-items-center rounded-lg border",
                          has ? cx(s.border, s.bg, s.text) : "border-line bg-ink/60 text-dim/50"
                        )}
                      >
                        {has ? <I n={t.icon} size={22} sw={1.8} /> : <I n="lock" size={20} />}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className={cx("font-display text-[14px] font-bold", has ? "text-white" : "text-dim")}>{t.name}</p>
                        <p className={cx("mt-0.5 text-[12px] leading-relaxed", has ? "text-dim" : "text-dim/60")}>{has ? t.desc : `Locked — ${t.hint}`}</p>
                        {has ? (
                          <div className="mt-2.5 flex items-center gap-2">
                            <CopyBtn
                              text={`🏆 TROPHY EARNED — ${s.label} · ${t.name}\n"${t.desc}"\n${shareSignature(player ?? undefined)}`}
                              label="Share"
                            />
                          </div>
                        ) : (
                          ready && (
                            <p className="mt-2 font-display text-[9px] tracking-[0.25em] text-dim/50">STILL LOCKED</p>
                          )
                        )}
                      </div>
                      {has && <div className={cx("pointer-events-none absolute inset-0", tier === "platinum" || tier === "gold" ? "trophy-shine" : "")} />}
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </section>
        );
      })}

      <Reveal delay={100}>
        <p className="pt-10 text-center text-[12px] text-dim">
          Trophy progress is saved to your profile (<span className="text-fog">{player?.gamertag ?? "connecting…"}</span>) and counts on the{" "}
          <a href="/leaderboard" className="text-ps hover:underline">leaderboard</a>.
        </p>
      </Reveal>
    </div>
  );
}
