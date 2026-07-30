"use client";

import { useMemo, useState } from "react";
import { useGame } from "@/components/GameContext";
import { I } from "@/components/icons";
import { Avatar, Btn, Reveal, cx } from "@/components/ui";
import { rankForLevel, levelProgress } from "@/lib/levels";
import { buildLeaderboard } from "@/lib/leaderboard";

export default function LeaderboardPage() {
  const { player, ready, progress } = useGame();
  const [refreshKey, setRefreshKey] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  const board = useMemo(() => buildLeaderboard(player, progress), [player, progress, refreshKey]);

  const refresh = () => {
    setRefreshing(true);
    setRefreshKey((value) => value + 1);
    window.setTimeout(() => {
      setRefreshing(false);
    }, 450);
  };

  const podium = board?.slice(0, 3) ?? [];
  const myRank = board?.find((r) => r.id === player?.id)?.rank;

  return (
    <div className="py-10">
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-1 flex items-center gap-2 font-display text-[11px] font-semibold tracking-[0.25em] text-ps">
              <span className="inline-block h-px w-8 bg-ps" /> SEASON 2026.1
            </p>
            <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">Leaderboard</h1>
            <p className="mt-2 max-w-xl text-sm text-dim">
              Every lesson, quiz and arcade run feeds the board.{" "}
              {myRank ? (
                <span className="text-fog">You're holding <span className="font-bold text-ps">#{myRank}</span>.</span>
              ) : (
                "Earn XP to place."
              )}
            </p>
          </div>
          <Btn variant="dark" onClick={refresh} disabled={refreshing}>
            <I n="refresh" size={14} className={refreshing ? "animate-spin" : ""} /> REFRESH
          </Btn>
        </div>
      </Reveal>

      {/* podium */}
      {podium.length === 3 && (
        <Reveal delay={80}>
          <div className="mt-8 grid grid-cols-3 items-end gap-3">
            {[podium[1], podium[0], podium[2]].map((r, i) => {
              const place = i === 1 ? 1 : i === 0 ? 2 : 3;
              const heights = ["h-28", "h-36", "h-24"];
              const tones = [
                "border-silver/40 text-silver",
                "border-gold/50 text-gold",
                "border-bronze/40 text-bronze",
              ];
              return (
                <div key={r.id} className="flex flex-col items-center">
                  <Avatar hue={r.hue} name={r.gamertag} size={place === 1 ? 64 : 52} ring={place === 1} />
                  <p className="mt-2 max-w-full truncate px-1 font-display text-[13px] font-bold text-white">{r.gamertag}</p>
                  <p className={cx("font-display text-[11px] font-bold", tones[i].split(" ")[1])}>{r.xp.toLocaleString()} XP</p>
                  <div
                    className={cx(
                      "mt-2 grid w-full place-items-center rounded-t-xl border border-b-0 bg-panel/70",
                      heights[i],
                      tones[i]
                    )}
                  >
                    <span className="font-display text-3xl font-bold">{place}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      )}

      {/* full table */}
      <Reveal delay={120}>
        <div className="mt-8 overflow-hidden rounded-xl border border-line bg-panel/70">
          {board.length === 0 ? (
            <div className="p-16 text-center">
              <I n="chart" size={36} className="mx-auto text-dim" />
              <p className="mt-3 font-display text-lg font-bold text-white">No players on the board yet</p>
              <p className="mt-1 text-sm text-dim">Complete one lesson and you're rank #1. No pressure.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-left">
                <thead>
                  <tr className="border-b border-line font-display text-[10px] tracking-[0.22em] text-dim">
                    <th className="px-4 py-3.5">RANK</th>
                    <th className="px-4 py-3.5">PLAYER</th>
                    <th className="px-4 py-3.5">RANK TITLE</th>
                    <th className="px-4 py-3.5 text-center">MODULES</th>
                    <th className="px-4 py-3.5 text-center">LESSONS</th>
                    <th className="px-4 py-3.5 text-center">TROPHIES</th>
                    <th className="px-4 py-3.5">XP PROGRESS</th>
                    <th className="px-4 py-3.5 text-right">TOTAL XP</th>
                  </tr>
                </thead>
                <tbody>
                  {board.map((r) => {
                    const isYou = ready && player?.id === r.id;
                    const lp = levelProgress(r.xp);
                    return (
                      <tr key={r.id} className={cx("border-b border-line/50 text-[13px] transition last:border-0 hover:bg-panel2/50", isYou && "bg-ps/[0.08]")}>
                        <td className="px-4 py-3">
                          <span
                            className={cx(
                              "grid h-8 w-8 place-items-center rounded-md font-display text-[13px] font-bold",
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
                            <Avatar hue={r.hue} name={r.gamertag} size={30} />
                            <span className="font-display font-semibold text-white">{r.gamertag}</span>
                            {isYou && <span className="rounded bg-ps/20 px-1.5 py-0.5 font-display text-[9px] font-bold tracking-wider text-ps">YOU</span>}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <span className="font-display text-[11px] tracking-wider text-ps">LVL {r.level}</span>{" "}
                          <span className="text-dim">· {rankForLevel(r.level)}</span>
                        </td>
                        <td className="px-4 py-3 text-center font-display font-semibold tabular-nums text-ps">{r.modules}/14</td>
                        <td className="px-4 py-3 text-center tabular-nums text-dim">{r.lessons}</td>
                        <td className="px-4 py-3 text-center">
                          <span className="inline-flex items-center gap-1 font-display font-semibold text-gold">
                            <I n="trophy" size={13} /> {r.trophies}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="h-1.5 w-28 overflow-hidden rounded-full bg-ink">
                            <div className="h-full rounded-full bg-gradient-to-r from-psdeep to-ps" style={{ width: `${lp.pct}%` }} />
                          </div>
                        </td>
                        <td className="px-4 py-3 text-right font-display font-bold tabular-nums text-white">{r.xp.toLocaleString()}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </Reveal>
    </div>
  );
}
