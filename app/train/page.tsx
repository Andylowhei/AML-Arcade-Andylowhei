"use client";

import Link from "next/link";
import { MODULES, OFFICIAL_SOURCES, SUGGESTED_ORDER, TOTAL_LESSONS } from "@/content";
import { useGame } from "@/components/GameContext";
import { I } from "@/components/icons";
import { Btn, ModuleArt, Reveal, Stars, cx } from "@/components/ui";

const PHASES: { label: string; desc: string; ids: string[] }[] = [
  { label: "PHASE 1 — FOUNDATIONS", desc: "The rulebook and why it exists: FATF, the EU framework, and Malta's binding stack.", ids: ["m1", "m2", "m3"] },
  { label: "PHASE 2 — CUSTOMER FILE", desc: "CDD, EDD and the crypto-specific knowledge a CASP analyst lives in.", ids: ["m5", "m6", "m4"] },
  { label: "PHASE 3 — DETECTION", desc: "Transaction monitoring, typologies, sanctions and screening — catching the bad stuff.", ids: ["m7", "m8", "m9", "m10"] },
  { label: "PHASE 4 — THE MACHINE", desc: "Internal controls, risk assessment, investigations and the soft skills that hold it together.", ids: ["m11", "m12", "m13", "m14"] },
];

export default function TrainPage() {
  const { ready, progress, player } = useGame();
  const totalDone = Object.keys(progress).filter((k) => !k.endsWith(":quiz")).length;

  return (
    <div className="py-10">
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-1 flex items-center gap-2 font-display text-[11px] font-semibold tracking-[0.25em] text-ps">
              <span className="inline-block h-px w-8 bg-ps" /> CAMPAIGN MAP
            </p>
            <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">The Full Curriculum</h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-dim">
              {TOTAL_LESSONS} lessons across 14 missions, built from a <span className="text-fog">regulated-entity perspective</span> — what the FIAU,
              MFSA and AMLA actually expect from a CASP/VASP compliance team. Every lesson pays 40 XP; every mission ends in a quiz.
            </p>
          </div>
          <div className="w-full sm:w-64">
            <div className="mb-1 flex justify-between font-display text-[11px] tracking-wider">
              <span className="text-ps">CAMPAIGN PROGRESS</span>
              <span className="text-dim">{ready ? `${totalDone}/${TOTAL_LESSONS}` : "…"}</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full border border-line bg-ink">
              <div className="h-full rounded-full bg-gradient-to-r from-psdeep to-ps transition-all duration-700" style={{ width: `${Math.round((totalDone / TOTAL_LESSONS) * 100)}%` }} />
            </div>
          </div>
        </div>
      </Reveal>

      <div className="mt-10 space-y-12">
        {PHASES.map((phase, pi) => (
          <section key={phase.label}>
            <Reveal>
              <div className="mb-4 flex items-baseline gap-4">
                <h2 className="font-display text-lg font-bold tracking-wide text-white">{phase.label}</h2>
                <p className="hidden text-[12px] text-dim sm:block">{phase.desc}</p>
              </div>
            </Reveal>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {phase.ids.map((id, i) => {
                const m = MODULES.find((x) => x.id === id);
                if (!m) return null;
                const done = m.lessons.filter((l) => l.id in progress).length;
                const pct = Math.round((done / m.lessons.length) * 100);
                const pathPos = SUGGESTED_ORDER.indexOf(id) + 1;
                return (
                  <Reveal key={id} delay={i * 70}>
                    <Link href={`/train/${id}`} className="tile group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-panel/80">
                      <ModuleArt hue={m.hue} num={m.num} icon={m.icon} className="h-24" />
                      <div className="flex flex-1 flex-col p-4">
                        <div className="flex items-center justify-between">
                          <p className="font-display text-[10px] tracking-[0.2em] text-dim">MISSION {String(m.num).padStart(2, "0")}</p>
                          <span className="rounded bg-ps/12 px-1.5 py-0.5 font-display text-[9px] font-bold text-ps">PATH {pathPos}</span>
                        </div>
                        <p className="mt-1 font-display text-[15px] font-bold text-white">{m.title}</p>
                        <p className="mt-1 line-clamp-2 flex-1 text-[12px] text-dim">{m.blurb}</p>
                        <div className="mt-3 space-y-1.5">
                          <div className="flex items-center justify-between">
                            <Stars n={m.stars} size={11} />
                            <span className="font-display text-[10px] text-dim">{done}/{m.lessons.length} LESSONS</span>
                          </div>
                          <div className="h-1.5 overflow-hidden rounded-full bg-ink">
                            <div className={cx("h-full rounded-full transition-all duration-700", pct === 100 ? "bg-good" : "bg-ps")} style={{ width: `${pct}%` }} />
                          </div>
                        </div>
                      </div>
                    </Link>
                  </Reveal>
                );
              })}
            </div>
          </section>
        ))}
      </div>

      {/* official sources */}
      <section className="pt-14">
        <Reveal>
          <div className="rounded-xl border border-line bg-panel/70 p-6">
            <h2 className="mb-1 flex items-center gap-2 font-display text-lg font-bold text-white">
              <I n="globe" size={18} className="text-ps" /> Best Reference Sources
            </h2>
            <p className="mb-5 text-[13px] text-dim">
              The official feeds every analyst should keep bookmarked. This curriculum is built against them — when they update, re-read the affected missions.
            </p>
            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {OFFICIAL_SOURCES.map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between rounded-lg border border-line bg-ink/50 px-4 py-3 transition hover:border-ps/50 hover:bg-ps/[0.05]"
                >
                  <span>
                    <span className="block font-display text-[13px] font-bold text-white group-hover:text-ps">{s.name}</span>
                    <span className="block text-[11px] text-dim">{s.note}</span>
                  </span>
                  <I n="arrowR" size={14} className="text-dim transition group-hover:translate-x-0.5 group-hover:text-ps" />
                </a>
              ))}
            </div>
            <p className="mt-5 text-[12px] text-dim">
              Optional industry tracks: <span className="text-fog">ACAMS · ICA · Chainalysis Academy · TRM Academy · Elliptic Learning</span> — great side-quests, not the main story.
            </p>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
