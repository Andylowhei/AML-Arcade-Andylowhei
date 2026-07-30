"use client";

import { use } from "react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { GAMES, getGame } from "@/content/games";
import { useGame } from "@/components/GameContext";
import { I, PS } from "@/components/icons";
import { Btn, CopyBtn, Reveal, cx } from "@/components/ui";
import { shareSignature } from "@/lib/site";

const GLYPHS: (keyof typeof PS)[] = ["cross", "circle", "tri", "square"];
const ROUND_SECONDS = 25;

export default function GamePage({ params }: { params: Promise<{ gameId: string }> }) {
  const { gameId } = use(params);
  const game = getGame(gameId);
  const { ready, player, gameBests, submitScore } = useGame();

  const [phase, setPhase] = useState<"intro" | "play" | "result">("intro");
  const [round, setRound] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [timedOut, setTimedOut] = useState(false);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [timeLeft, setTimeLeft] = useState(ROUND_SECONDS);
  const submitted = useRef(false);
  const [lastGain, setLastGain] = useState(0);

  useEffect(() => {
    setPhase("intro");
    setRound(0);
    setPicked(null);
    setScore(0);
    setCorrectCount(0);
    setStreak(0);
    setBestStreak(0);
    setTimedOut(false);
    setLastGain(0);
    submitted.current = false;
  }, [gameId]);

  const maxScore = game ? game.rounds.length * 200 : 0;

  // round timer
  useEffect(() => {
    if (phase !== "play" || picked != null || !game) return;
    setTimeLeft(ROUND_SECONDS);
    const started = Date.now();
    const iv = window.setInterval(() => {
      const left = ROUND_SECONDS - (Date.now() - started) / 1000;
      if (left <= 0) {
        window.clearInterval(iv);
        setTimeLeft(0);
        setTimedOut(true);
        setPicked(-1); // timeout marker
        setStreak(0);
      } else {
        setTimeLeft(left);
      }
    }, 100);
    return () => window.clearInterval(iv);
  }, [phase, round, picked, game]);

  const r = game?.rounds[round];
  const correctIdx = r?.options.findIndex((o) => o.correct) ?? -1;

  const pick = (i: number) => {
    if (picked != null || !r) return;
    setPicked(i);
    const isCorrect = r.options[i].correct;
    if (isCorrect) {
      const bonus = Math.min(streak * 25, 100);
      const gain = 100 + bonus;
      setScore((s) => s + gain);
      setLastGain(gain);
      setCorrectCount((c) => c + 1);
      setStreak((s) => {
        const ns = s + 1;
        setBestStreak((b) => Math.max(b, ns));
        return ns;
      });
    } else {
      setLastGain(0);
      setStreak(0);
    }
  };

  const pct = maxScore > 0 ? Math.round((score / maxScore) * 100) : 0;

  const next = () => {
    if (!game) return;
    if (round < game.rounds.length - 1) {
      setRound((x) => x + 1);
      setPicked(null);
      setTimedOut(false);
    } else {
      setPhase("result");
    }
  };

  useEffect(() => {
    if (phase === "result" && game && !submitted.current) {
      submitted.current = true;
      submitScore(game.id, score, maxScore);
    }
  }, [phase, game, score, maxScore, submitScore]);

  const restart = () => {
    setPhase("play");
    setRound(0);
    setPicked(null);
    setScore(0);
    setCorrectCount(0);
    setStreak(0);
    setBestStreak(0);
    setTimedOut(false);
    setLastGain(0);
    submitted.current = false;
  };

  if (!game) {
    return (
      <div className="py-24 text-center">
        <p className="font-display text-2xl font-bold text-white">GAME NOT FOUND</p>
        <p className="mt-2 text-sm text-dim">This cabinet is unplugged.</p>
        <Btn href="/games" className="mt-6">BACK TO THE ARCADE</Btn>
      </div>
    );
  }

  const best = ready ? (gameBests[game.id] ?? 0) : 0;

  /* ---------- intro ---------- */
  if (phase === "intro") {
    return (
      <div className="py-10">
        <nav className="mb-4 flex items-center gap-2 font-display text-[11px] tracking-wider text-dim">
          <Link href="/games" className="transition hover:text-white">ARCADE</Link>
          <I n="arrowR" size={11} />
          <span className="text-ps">{game.title.toUpperCase()}</span>
        </nav>
        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <div
              className="tile relative overflow-hidden rounded-xl border border-line p-8"
              style={{ background: `linear-gradient(130deg, hsl(${game.hue} 55% 18%), #0a1424 70%)` }}
            >
              <div className="absolute inset-0 opacity-50" style={{ background: `radial-gradient(circle at 80% 15%, hsl(${game.hue} 90% 55% / .35), transparent 55%)` }} />
              <I n={game.icon} size={150} sw={0.8} className="absolute -bottom-8 -right-4 text-white/[0.08]" />
              <div className="relative">
                <span className="rounded border border-white/15 bg-ink/40 px-2 py-1 font-display text-[10px] font-bold tracking-[0.25em] text-white/80">
                  {game.rounds.length} ROUNDS · {ROUND_SECONDS}s PER ROUND
                </span>
                <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">{game.title}</h1>
                <p className="mt-1 font-display text-sm tracking-wider text-ps">{game.tagline}</p>
                <p className="mt-4 max-w-lg text-[14px] leading-relaxed text-fog/85">{game.desc}</p>
                <div className="mt-6">
                  <Btn onClick={restart} glyph="cross" className="px-7 py-3 text-base">
                    PRESS ✕ TO PLAY
                  </Btn>
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="flex h-full flex-col gap-4">
              <div className="rounded-xl border border-line bg-panel/70 p-5">
                <h3 className="mb-3 font-display text-[11px] font-bold tracking-[0.25em] text-ps">HOW TO PLAY</h3>
                <ul className="space-y-2">
                  {game.howTo.map((h, i) => (
                    <li key={h} className="flex gap-2.5 text-[13px] leading-relaxed text-fog/85">
                      <span className="grid h-5 w-5 shrink-0 place-items-center rounded bg-ps/15 font-display text-[10px] font-bold text-ps">{i + 1}</span>
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex-1 rounded-xl border border-line bg-panel/70 p-5">
                <h3 className="mb-3 font-display text-[11px] font-bold tracking-[0.25em] text-gold">HIGH SCORE</h3>
                <p className={cx("font-display text-4xl font-bold", best >= 90 ? "text-gold" : best > 0 ? "text-ps" : "text-dim")}>
                  {best > 0 ? `${best}%` : "—"}
                </p>
                <p className="mt-1 text-[12px] text-dim">
                  {best >= 90 ? "Gold tier secured. Defend it." : best >= 75 ? "Silver tier. Gold is at 90%." : best >= 50 ? "Bronze tier. Keep climbing." : "No score yet — the cabinet awaits."}
                </p>
                <p className="mt-3 border-t border-line pt-3 text-[12px] text-dim">
                  Playing as <span className="font-semibold text-fog">{player?.gamertag ?? "…"}</span>. Score converts to XP and leaderboard position.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    );
  }

  /* ---------- result ---------- */
  if (phase === "result") {
    const tier = pct >= 90 ? "EPIC" : pct >= 75 ? "RARE" : pct >= 50 ? "COMMON" : null;
    return (
      <div className="py-10">
        <div className="pop mx-auto max-w-2xl rounded-xl border border-line bg-panel/80 p-8 text-center">
          <p className="font-display text-[11px] font-bold tracking-[0.3em] text-ps">GAME OVER — RESULTS</p>
          <h2 className="mt-2 font-display text-3xl font-bold text-white">{game.title}</h2>
          <p className="mt-6 font-display text-7xl font-bold tabular-nums text-white">
            {score.toLocaleString()}
            <span className="ml-2 text-xl text-dim">/ {maxScore.toLocaleString()}</span>
          </p>
          <div className="mx-auto mt-4 h-2.5 max-w-sm overflow-hidden rounded-full border border-line bg-ink">
            <div
              className={cx("h-full rounded-full transition-all duration-1000", pct >= 90 ? "bg-gold" : pct >= 75 ? "bg-silver" : pct >= 50 ? "bg-bronze" : "bg-bad")}
              style={{ width: `${Math.max(3, pct)}%` }}
            />
          </div>
          <p className="mt-2 font-display text-sm font-bold tracking-widest text-dim">ACCURACY {pct}%</p>

          <div className="mx-auto mt-6 grid max-w-md grid-cols-3 gap-3">
            {[
              { v: `${correctCount}/${game.rounds.length}`, l: "CORRECT" },
              { v: `×${bestStreak}`, l: "BEST STREAK" },
              { v: tier ?? "—", l: "TIER EARNED" },
            ].map((s) => (
              <div key={s.l} className="rounded-lg border border-line bg-ink/60 px-3 py-3">
                <p className={cx("font-display text-lg font-bold", s.l === "TIER EARNED" && tier === "EPIC" ? "text-gold" : s.l === "TIER EARNED" && tier === "RARE" ? "text-silver" : s.l === "TIER EARNED" && tier === "COMMON" ? "text-bronze" : "text-white")}>{s.v}</p>
                <p className="mt-0.5 font-display text-[9px] tracking-[0.2em] text-dim">{s.l}</p>
              </div>
            ))}
          </div>

          <p className="mt-4 text-[13px] text-dim">XP and trophies are being synced to your profile…</p>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <CopyBtn
              text={`🕹️ ARCADE SCORE — ${game.title}: ${score.toLocaleString()} pts (${pct}% accuracy, ×${bestStreak} streak)\n${shareSignature(player ?? undefined)}\nBeat that.`}
              label="Share score"
              className="px-4 py-2.5 text-[12px]"
            />
            <Btn variant="ghost" glyph="circle" onClick={restart}>REMATCH</Btn>
            <Btn variant="dark" href="/games">ARCADE</Btn>
          </div>
        </div>
      </div>
    );
  }

  /* ---------- play ---------- */
  if (!r) return null;
  const revealed = picked != null;
  const wasCorrect = picked != null && picked >= 0 && r.options[picked].correct;

  return (
    <div className="py-6">
      {/* HUD */}
      <div className="sticky top-14 z-30 -mx-4 border-y border-line bg-ink/90 px-4 py-2.5 backdrop-blur sm:-mx-6 sm:px-6">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center gap-x-6 gap-y-2">
          <Link href={`/games/${game.id}`} className="flex items-center gap-2 font-display text-[12px] font-bold tracking-wider text-white" onClick={(e) => { if (phase === "play") { /* allow leaving */ } }}>
            <I n={game.icon} size={16} className="text-ps" />
            {game.title.toUpperCase()}
          </Link>
          <span className="font-display text-[12px] tracking-wider text-dim">
            ROUND <span className="text-white">{round + 1}/{game.rounds.length}</span>
          </span>
          <span className="font-display text-[12px] tracking-wider text-dim">
            SCORE <span className="tabular-nums text-white">{score.toLocaleString()}</span>
            {revealed && wasCorrect && <span className="pop ml-1.5 font-bold text-good">+{lastGain}</span>}
          </span>
          <span className={cx("font-display text-[12px] tracking-wider", streak >= 2 ? "text-gold" : "text-dim")}>
            STREAK <span className="tabular-nums">{streak > 0 ? `×${streak}` : "—"}</span>
            {streak >= 3 && <I n="fire" size={13} className="ml-1 inline text-gold" />}
          </span>
          <div className="ml-auto flex min-w-32 flex-1 items-center gap-2 sm:max-w-56">
            <I n="clock" size={14} className={timeLeft < 6 && !revealed ? "text-bad" : "text-dim"} />
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-panel2">
              <div
                className={cx("h-full rounded-full transition-[width] duration-100 ease-linear", timeLeft < 6 ? "bg-bad" : "bg-ps")}
                style={{ width: `${(timeLeft / ROUND_SECONDS) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-6 max-w-4xl">
        <div key={round} className="pop rounded-xl border border-line bg-panel/80">
          <div className="border-b border-line p-6 sm:p-7">
            {r.badge && (
              <span className="mb-3 inline-block rounded border border-line2 bg-ink/60 px-2.5 py-1 font-display text-[10px] font-bold tracking-[0.18em] text-ps">
                {r.badge.toUpperCase()}
              </span>
            )}
            <h2 className="font-display text-xl font-bold leading-snug text-white sm:text-2xl">{r.prompt}</h2>
            <ul className="mt-4 space-y-2">
              {r.detail.map((d) => (
                <li key={d} className="flex gap-2.5 text-[13.5px] leading-relaxed text-fog/85">
                  <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rotate-45 bg-ps" />
                  {d}
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 sm:p-7">
            <div className={cx("grid gap-2.5", r.options.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3")}>
              {r.options.map((opt, i) => {
                const isCorrect = opt.correct;
                const isPicked = picked === i;
                return (
                  <button
                    key={i}
                    disabled={revealed}
                    onClick={() => pick(i)}
                    className={cx(
                      "flex items-center gap-3 rounded-lg border px-4 py-3.5 text-left font-display text-[13.5px] font-semibold transition",
                      !revealed && "border-line bg-ink/50 hover:-translate-y-0.5 hover:border-ps/60 hover:bg-ps/[0.07] hover:shadow-lg",
                      revealed && isCorrect && "border-good/60 bg-good/10 text-white",
                      revealed && isPicked && !isCorrect && "border-bad/60 bg-bad/10 text-white",
                      revealed && !isPicked && !isCorrect && "border-line bg-ink/40 text-dim opacity-50"
                    )}
                  >
                    <span className={cx(
                      "grid h-8 w-8 shrink-0 place-items-center rounded-full border text-[13px] font-bold",
                      revealed && isCorrect ? "border-good text-good" : revealed && isPicked ? "border-bad text-bad" : "border-line2 text-dim"
                    )}>
                      {PS[GLYPHS[i % 4]]}
                    </span>
                    <span>{opt.label}</span>
                    {revealed && isCorrect && <I n="check" size={16} sw={2.6} className="ml-auto shrink-0 text-good" />}
                    {revealed && isPicked && !isCorrect && <I n="x" size={16} sw={2.6} className="ml-auto shrink-0 text-bad" />}
                  </button>
                );
              })}
            </div>

            {revealed && (
              <div className={cx("pop mt-5 rounded-lg border p-4", wasCorrect ? "border-good/40 bg-good/[0.06]" : "border-bad/40 bg-bad/[0.06]")}>
                <p className={cx("mb-1 flex items-center gap-2 font-display text-[11px] font-bold tracking-[0.2em]", wasCorrect ? "text-good" : "text-bad")}>
                  {timedOut ? "TIME UP" : wasCorrect ? `CORRECT · +${lastGain} PTS` : "WRONG CALL"}
                  {!wasCorrect && streak === 0 && <span className="text-dim">· streak reset</span>}
                </p>
                <p className="text-[13px] leading-relaxed text-fog/90">{r.options[correctIdx].why}</p>
              </div>
            )}

            <div className="mt-6 flex items-center justify-between">
              <p className="font-display text-[10px] tracking-[0.2em] text-dim">
                {!revealed ? "MAKE THE CALL BEFORE THE CLOCK HITS ZERO" : wasCorrect ? "CLEAN DECISION, ANALYST" : "LOGGED — LEARN THE PATTERN"}
              </p>
              <Btn glyph="cross" onClick={next} disabled={!revealed}>
                {round < game.rounds.length - 1 ? "NEXT ROUND" : "FINISH GAME"}
              </Btn>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
