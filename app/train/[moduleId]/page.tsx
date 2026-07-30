"use client";

import { use } from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { MODULES, TOTAL_LESSONS, getModule } from "@/content";
import { useGame } from "@/components/GameContext";
import { I, PS } from "@/components/icons";
import { Btn, CopyBtn, ModuleArt, Stars, cx } from "@/components/ui";
import { shareSignature } from "@/lib/site";

const GLYPHS: (keyof typeof PS)[] = ["cross", "circle", "tri", "square"];

export default function ModulePage({ params }: { params: Promise<{ moduleId: string }> }) {
  const { moduleId } = use(params);
  const mod = getModule(moduleId);
  const { ready, player, progress, completeLesson, submitQuiz } = useGame();

  const [lessonIdx, setLessonIdx] = useState(0);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [quizOpen, setQuizOpen] = useState(false);

  useEffect(() => {
    setLessonIdx(0);
    setQuizOpen(false);
  }, [moduleId]);

  if (!mod) {
    return (
      <div className="py-24 text-center">
        <p className="font-display text-2xl font-bold text-white">MISSION NOT FOUND</p>
        <p className="mt-2 text-sm text-dim">This sector of the map hasn't been unlocked.</p>
        <Btn href="/train" className="mt-6">BACK TO CURRICULUM</Btn>
      </div>
    );
  }

  const lesson = mod.lessons[Math.min(lessonIdx, mod.lessons.length - 1)];
  const doneCount = mod.lessons.filter((l) => l.id in progress).length;
  const pct = Math.round((doneCount / mod.lessons.length) * 100);
  const moduleCleared = doneCount === mod.lessons.length;
  const lessonDone = lesson.id in progress;
  const quizBest = progress[`${mod.id}:quiz`] ?? null;
  const modNum = MODULES.findIndex((m) => m.id === mod.id);
  const nextModule = MODULES[modNum + 1];

  const markDone = async () => {
    if (lessonDone || busyId) return;
    setBusyId(lesson.id);
    await completeLesson(lesson.id);
    setBusyId(null);
  };

  return (
    <div className="py-8">
      {/* mission header */}
      <div className="tile relative overflow-hidden rounded-xl border border-line">
        <ModuleArt hue={mod.hue} num={mod.num} icon={mod.icon} className="absolute inset-0" />
        <div className="relative bg-gradient-to-r from-ink/90 via-ink/70 to-transparent p-6 sm:p-8">
          <nav className="mb-3 flex items-center gap-2 font-display text-[11px] tracking-wider text-dim">
            <Link href="/train" className="transition hover:text-white">CURRICULUM</Link>
            <I n="arrowR" size={11} />
            <span className="text-ps">MISSION {String(mod.num).padStart(2, "0")}</span>
          </nav>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">{mod.title}</h1>
              <p className="mt-2 max-w-xl text-sm text-dim">{mod.blurb}</p>
              <div className="mt-3 flex items-center gap-4">
                <Stars n={mod.stars} />
                <span className="font-display text-[11px] tracking-wider text-dim">
                  {mod.lessons.length} LESSONS · QUIZ · {mod.lessons.length * 40}+ XP
                </span>
              </div>
            </div>
            <div className="w-full sm:w-56">
              <div className="mb-1 flex justify-between font-display text-[11px] tracking-wider">
                <span className={moduleCleared ? "text-good" : "text-ps"}>{moduleCleared ? "MISSION CLEARED ✓" : "PROGRESS"}</span>
                <span className="text-dim">{pct}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-ink border border-line">
                <div className={cx("h-full rounded-full transition-all duration-700", moduleCleared ? "bg-good" : "bg-ps")} style={{ width: `${pct}%` }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[280px_1fr]">
        {/* -------- sidebar -------- */}
        <aside>
          <div className="rounded-xl border border-line bg-panel/70 p-3 lg:sticky lg:top-20">
            <p className="px-2 pb-2 font-display text-[10px] font-bold tracking-[0.22em] text-dim">MISSION LOG</p>
            <div className="no-scrollbar flex gap-2 overflow-x-auto lg:flex-col lg:overflow-visible">
              {mod.lessons.map((l, i) => {
                const done = l.id in progress;
                const active = !quizOpen && i === lessonIdx;
                return (
                  <button
                    key={l.id}
                    onClick={() => { setLessonIdx(i); setQuizOpen(false); }}
                    className={cx(
                      "flex min-w-52 items-center gap-2.5 rounded-lg border px-3 py-2.5 text-left transition lg:min-w-0",
                      active ? "border-ps/60 bg-ps/10" : "border-transparent hover:border-line hover:bg-panel2/60"
                    )}
                  >
                    <span
                      className={cx(
                        "grid h-6 w-6 shrink-0 place-items-center rounded-md font-display text-[11px] font-bold",
                        done ? "bg-good/15 text-good" : active ? "bg-ps/20 text-ps" : "bg-panel2 text-dim"
                      )}
                    >
                      {done ? <I n="check" size={13} sw={2.6} /> : i + 1}
                    </span>
                    <span className={cx("truncate font-display text-[12px] font-semibold", active ? "text-white" : done ? "text-fog" : "text-dim")}>
                      {l.title}
                    </span>
                  </button>
                );
              })}
              <button
                onClick={() => setQuizOpen(true)}
                className={cx(
                  "flex min-w-52 items-center gap-2.5 rounded-lg border px-3 py-2.5 text-left transition lg:min-w-0",
                  quizOpen ? "border-gold/60 bg-gold/10" : "border-transparent hover:border-line hover:bg-panel2/60"
                )}
              >
                <span className={cx("grid h-6 w-6 shrink-0 place-items-center rounded-md", quizBest != null ? "bg-gold/20 text-gold" : quizOpen ? "bg-gold/20 text-gold" : "bg-panel2 text-dim")}>
                  <I n="spark" size={13} sw={2.2} />
                </span>
                <span className={cx("font-display text-[12px] font-semibold", quizOpen ? "text-white" : "text-dim")}>
                  Mission Quiz {quizBest != null && <span className="text-gold">· best {quizBest}%</span>}
                </span>
              </button>
            </div>
            {!moduleCleared && (
              <p className="mt-3 border-t border-line px-2 pt-3 text-[11px] leading-relaxed text-dim">
                Clear every lesson, then ace the quiz for bonus XP and trophies.
              </p>
            )}
          </div>
        </aside>

        {/* -------- main -------- */}
        <div className="min-w-0">
          {quizOpen ? (
            <Quiz mod={mod} best={quizBest} player={player} onExit={() => setQuizOpen(false)} submitQuiz={submitQuiz} playerReady={ready && !!player} />
          ) : (
            <article key={lesson.id} className="pop rounded-xl border border-line bg-panel/70">
              <div className="border-b border-line p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="font-display text-[10px] font-bold tracking-[0.25em] text-ps">
                    LESSON {String(lessonIdx + 1).padStart(2, "0")} / {String(mod.lessons.length).padStart(2, "0")} · {lesson.mins} MIN READ
                  </p>
                  {lessonDone && (
                    <span className="flex items-center gap-1.5 rounded border border-good/40 bg-good/10 px-2 py-1 font-display text-[10px] font-bold tracking-widest text-good">
                      <I n="check" size={11} sw={3} /> CLEARED
                    </span>
                  )}
                </div>
                <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">{lesson.title}</h2>
                <p className="mt-2 text-[14px] italic text-dim">{lesson.summary}</p>
              </div>

              <div className="space-y-8 p-6 sm:p-7">
                {lesson.sections.map((s, i) => (
                  <section key={s.h}>
                    <h3 className="mb-2.5 flex items-baseline gap-3 font-display text-lg font-bold text-white">
                      <span className="font-display text-[12px] font-bold text-ps">{String(i + 1).padStart(2, "0")}</span>
                      {s.h}
                    </h3>
                    {s.p && <p className="text-[14px] leading-[1.75] text-fog/90">{s.p}</p>}
                    {s.bullets && (
                      <ul className="mt-3 space-y-2">
                        {s.bullets.map((b) => (
                          <li key={b} className="flex gap-2.5 text-[13.5px] leading-relaxed text-fog/85">
                            <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rotate-45 bg-ps" />
                            {b}
                          </li>
                        ))}
                      </ul>
                    )}
                  </section>
                ))}

                {lesson.terms && lesson.terms.length > 0 && (
                  <section>
                    <h3 className="mb-3 font-display text-[11px] font-bold tracking-[0.25em] text-dim">KEY TERMS</h3>
                    <div className="flex flex-wrap gap-2">
                      {lesson.terms.map((t) => (
                        <span key={t.t} title={t.d} className="cursor-help rounded-lg border border-line bg-ink/60 px-3 py-2 text-[12px] transition hover:border-ps/50">
                          <span className="font-display font-bold text-ps">{t.t}</span>
                          <span className="text-dim"> — {t.d}</span>
                        </span>
                      ))}
                    </div>
                  </section>
                )}

                {lesson.proTip && (
                  <aside className="rounded-xl border border-gold/30 bg-gradient-to-br from-gold/[0.08] to-transparent p-4">
                    <p className="mb-1 flex items-center gap-2 font-display text-[10px] font-bold tracking-[0.25em] text-gold">
                      <I n="controller" size={14} /> STRATEGY GUIDE
                    </p>
                    <p className="text-[13.5px] leading-relaxed text-fog/90">{lesson.proTip}</p>
                  </aside>
                )}

                {/* actions */}
                <div className="flex flex-wrap items-center gap-3 border-t border-line pt-6">
                  {!lessonDone ? (
                    <Btn onClick={markDone} disabled={busyId === lesson.id} glyph="cross">
                      {busyId === lesson.id ? "SAVING…" : "COMPLETE LESSON · +40 XP"}
                    </Btn>
                  ) : lessonIdx < mod.lessons.length - 1 ? (
                    <Btn onClick={() => setLessonIdx(lessonIdx + 1)} glyph="cross">
                      NEXT LESSON
                    </Btn>
                  ) : (
                    <Btn onClick={() => setQuizOpen(true)} variant="gold" glyph="tri">
                      TAKE THE MISSION QUIZ
                    </Btn>
                  )}
                  <div className="ml-auto flex gap-2">
                    <Btn variant="dark" onClick={() => setLessonIdx(Math.max(0, lessonIdx - 1))} disabled={lessonIdx === 0}>
                      <I n="arrowL" size={14} /> PREV
                    </Btn>
                    <Btn variant="dark" onClick={() => setLessonIdx(Math.min(mod.lessons.length - 1, lessonIdx + 1))} disabled={lessonIdx === mod.lessons.length - 1}>
                      NEXT <I n="arrowR" size={14} />
                    </Btn>
                  </div>
                </div>
              </div>
            </article>
          )}

          {moduleCleared && (
            <div className="pop mt-6 rounded-xl border border-gold/40 bg-gradient-to-r from-gold/10 via-gold/[0.04] to-transparent p-5">
              <div className="flex flex-wrap items-center gap-4">
                <span className="grid h-12 w-12 place-items-center rounded-lg border border-gold/50 bg-gold/15 text-gold">
                  <I n="trophy" size={24} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-display text-sm font-bold tracking-wider text-gold">MISSION {String(mod.num).padStart(2, "0")} CLEARED</p>
                  <p className="text-[13px] text-dim">
                    All lessons complete{quizBest != null ? ` · quiz best ${quizBest}%` : " — take the quiz to lock in bonus XP"}.
                    {nextModule ? " The next mission is waiting." : " You've reached the final mission — go claim the Platinum."}
                  </p>
                </div>
                <div className="flex gap-2">
                  <CopyBtn text={`🎖️ MISSION CLEARED — ${mod.title} (Mission ${String(mod.num).padStart(2, "0")})\n${shareSignature(player ?? undefined)}`} label="Share" />
                  {nextModule && (
                    <Btn href={`/train/${nextModule.id}`} glyph="cross">
                      MISSION {String(nextModule.num).padStart(2, "0")}
                    </Btn>
                  )}
                </div>
              </div>
            </div>
          )}

          {!ready && (
            <p className="mt-4 text-center text-[12px] text-dim">Loading your local player profile… progress unlocks in a moment.</p>
          )}
        </div>
      </div>
    </div>
  );
}

/* ================= QUIZ ================= */
function Quiz({
  mod,
  best,
  player,
  onExit,
  submitQuiz,
  playerReady,
}: {
  mod: ReturnType<typeof getModule> & {};
  best: number | null;
  player: { gamertag: string; level: number } | null;
  onExit: () => void;
  submitQuiz: (lessonId: string, pct: number) => Promise<void>;
  playerReady: boolean;
}) {
  const [started, setStarted] = useState(false);
  const [qIdx, setQIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [correct, setCorrect] = useState(0);
  const [done, setDone] = useState(false);
  const submitted = useRef(false);

  const quiz = mod.quiz;
  const q = quiz[qIdx];
  const pct = Math.round((correct / quiz.length) * 100);

  useEffect(() => {
    if (done && !submitted.current) {
      submitted.current = true;
      submitQuiz(`${mod.id}:quiz`, pct);
    }
  }, [done, pct, mod.id, submitQuiz]);

  if (!started) {
    return (
      <div className="pop rounded-xl border border-line bg-panel/70 p-8 text-center">
        <span className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-xl border border-gold/40 bg-gold/10 text-gold">
          <I n="spark" size={30} />
        </span>
        <h3 className="font-display text-2xl font-bold text-white">MISSION QUIZ — {mod.title}</h3>
        <p className="mx-auto mt-2 max-w-md text-sm text-dim">
          {quiz.length} questions. No timer, no mercy. Score 80%+ for silver-tier trophies on select missions, 100% for the Perfect Run gold.
        </p>
        {best != null && (
          <p className="mt-3 font-display text-[12px] tracking-wider text-gold">PERSONAL BEST: {best}%</p>
        )}
        <div className="mt-6 flex justify-center gap-3">
          <Btn onClick={() => setStarted(true)} glyph="cross">PRESS ✕ TO START</Btn>
          <Btn variant="dark" onClick={onExit}>BACK TO LESSONS</Btn>
        </div>
      </div>
    );
  }

  if (done) {
    const pass = pct >= 70;
    return (
      <div className="pop rounded-xl border border-line bg-panel/70 p-8 text-center">
        <p className={cx("font-display text-[11px] font-bold tracking-[0.3em]", pass ? "text-good" : "text-bad")}>{pass ? "MISSION QUIZ PASSED" : "TRY AGAIN, ANALYST"}</p>
        <p className="mt-3 font-display text-6xl font-bold text-white">
          {pct}<span className="text-2xl text-dim">%</span>
        </p>
        <p className="mt-2 text-sm text-dim">
          {correct} / {quiz.length} correct · XP awarded for every correct answer
          {pct >= 100 && " · PERFECT RUN — gold trophy conditions met"}
        </p>
        <div className="mx-auto mt-4 h-2 max-w-xs overflow-hidden rounded-full bg-ink border border-line">
          <div className={cx("h-full rounded-full transition-all duration-1000", pct >= 80 ? "bg-gold" : pass ? "bg-good" : "bg-bad")} style={{ width: `${pct}%` }} />
        </div>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <CopyBtn text={`🧠 QUIZ RESULT — ${mod.title}: ${pct}% (${correct}/${quiz.length})\n${shareSignature(player ?? undefined)}\nThink you can beat it?`} label="Share score" />
          <Btn variant="ghost" glyph="circle" onClick={() => { setStarted(false); setQIdx(0); setPicked(null); setCorrect(0); setDone(false); submitted.current = false; }}>
            REMATCH
          </Btn>
          <Btn variant="dark" onClick={onExit}>BACK TO LESSONS</Btn>
        </div>
      </div>
    );
  }

  return (
    <div className="pop rounded-xl border border-line bg-panel/70">
      <div className="flex items-center justify-between border-b border-line px-6 py-4">
        <p className="font-display text-[11px] font-bold tracking-[0.25em] text-dim">
          QUESTION {qIdx + 1} / {quiz.length}
        </p>
        <div className="flex items-center gap-2">
          <span className="font-display text-[11px] font-bold text-good">{correct} ✓</span>
          <button onClick={onExit} className="rounded p-1 text-dim transition hover:text-white" aria-label="exit quiz">
            <I n="x" size={14} />
          </button>
        </div>
      </div>
      <div className="h-1 bg-ink">
        <div className="h-full bg-ps transition-all duration-500" style={{ width: `${((qIdx + (picked != null ? 1 : 0)) / quiz.length) * 100}%` }} />
      </div>
      <div className="p-6 sm:p-7">
        <h3 className="font-display text-lg font-bold leading-snug text-white sm:text-xl">{q.q}</h3>
        <div className="mt-5 space-y-2.5">
          {q.options.map((opt, i) => {
            const isCorrect = i === q.a;
            const isPicked = picked === i;
            return (
              <button
                key={i}
                disabled={picked != null}
                onClick={() => { setPicked(i); if (isCorrect) setCorrect((c) => c + 1); }}
                className={cx(
                  "flex w-full items-center gap-3 rounded-lg border px-4 py-3 text-left text-[13.5px] transition",
                  picked == null && "border-line bg-ink/50 hover:border-ps/60 hover:bg-ps/[0.06]",
                  picked != null && isCorrect && "border-good/60 bg-good/10",
                  picked != null && isPicked && !isCorrect && "border-bad/60 bg-bad/10",
                  picked != null && !isPicked && !isCorrect && "border-line bg-ink/40 opacity-50"
                )}
              >
                <span className={cx(
                  "grid h-7 w-7 shrink-0 place-items-center rounded-full border font-display text-[12px] font-bold",
                  picked != null && isCorrect ? "border-good text-good" : picked != null && isPicked ? "border-bad text-bad" : "border-line2 text-dim"
                )}>
                  {PS[GLYPHS[i % 4]]}
                </span>
                <span className={cx(picked != null && isCorrect ? "font-semibold text-white" : "text-fog/90")}>{opt}</span>
                {picked != null && isCorrect && <I n="check" size={16} sw={2.6} className="ml-auto shrink-0 text-good" />}
                {picked != null && isPicked && !isCorrect && <I n="x" size={16} sw={2.6} className="ml-auto shrink-0 text-bad" />}
              </button>
            );
          })}
        </div>

        {picked != null && (
          <div className={cx("pop mt-5 rounded-lg border p-4", picked === q.a ? "border-good/40 bg-good/[0.06]" : "border-bad/40 bg-bad/[0.06]")}>
            <p className={cx("mb-1 font-display text-[11px] font-bold tracking-[0.2em]", picked === q.a ? "text-good" : "text-bad")}>
              {picked === q.a ? "CORRECT — NICE CALL" : "NOT QUITE"}
            </p>
            <p className="text-[13px] leading-relaxed text-fog/90">{q.why}</p>
          </div>
        )}

        <div className="mt-6 flex justify-end">
          <Btn
            glyph="cross"
            disabled={picked == null}
            onClick={() => {
              if (qIdx < quiz.length - 1) { setQIdx(qIdx + 1); setPicked(null); }
              else setDone(true);
            }}
          >
            {qIdx < quiz.length - 1 ? "NEXT QUESTION" : "FINISH QUIZ"}
          </Btn>
        </div>
      </div>
    </div>
  );
}
