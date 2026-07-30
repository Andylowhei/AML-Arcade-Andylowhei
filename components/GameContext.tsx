"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { MODULES } from "@/content";
import { evaluateTrophies, trophyById, type TrophyTier } from "@/lib/trophies";
import { levelFromXp, randomGamertag, XP } from "@/lib/levels";
import { STORAGE_KEYS, shareSignature } from "@/lib/site";
import { I, PS } from "./icons";
import { TIER_STYLE, cx } from "./ui";

export type ToastMsg = {
  key: number;
  kind: "trophy" | "levelup" | "xp" | "info";
  title: string;
  sub?: string;
  tier?: TrophyTier;
  icon?: string;
};

export type Player = {
  id: string;
  gamertag: string;
  xp: number;
  level: number;
  hue: number;
  lessonsDone: number;
  trophyIds: string[];
  createdAt: string;
};

export type LocalComment = {
  id: number;
  ownerId: string;
  name: string;
  rating: number;
  message: string;
  createdAt: string;
  level: number;
  hue: number;
};

type Ctx = {
  ready: boolean;
  player: Player | null;
  visits: number;
  stats: { players: number; trophiesEarned: number; lessonsCompleted: number };
  feed: { trophyId: string; gamertag: string; earnedAt: string; hue: number }[];
  progress: Record<string, number | null>;
  gameBests: Record<string, number>;
  completeLesson: (lessonId: string) => Promise<void>;
  submitQuiz: (lessonId: string, pct: number) => Promise<void>;
  submitScore: (gameId: string, score: number, max: number) => Promise<void>;
  postComment: (name: string, rating: number, message: string) => Promise<{ ok: boolean; error?: string }>;
  rename: (gamertag: string) => Promise<{ ok: boolean; error?: string }>;
  toasts: ToastMsg[];
  dismissToast: (key: number) => void;
};

type StoredState = {
  player: Player;
  progress: Record<string, number | null>;
  gameBests: Record<string, number>;
  feed: Ctx["feed"];
};

const GameCtx = createContext<Ctx | null>(null);
let toastSeq = 1;

const STARTER_FEED: Ctx["feed"] = [
  { trophyId: "perfect-run", gamertag: "CipherFox", earnedAt: "2026-07-30T11:42:00.000Z", hue: 278 },
  { trophyId: "malta-master", gamertag: "HarbourHawk", earnedAt: "2026-07-30T10:18:00.000Z", hue: 191 },
  { trophyId: "flag-reaper", gamertag: "LedgerKnight", earnedAt: "2026-07-29T20:06:00.000Z", hue: 324 },
  { trophyId: "campaign-rookie", gamertag: "OnchainNomad", earnedAt: "2026-07-29T18:31:00.000Z", hue: 42 },
];

function newId() {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `analyst-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function cleanGamertag(value: string) {
  return value.replace(/[^\p{L}\p{N}_ .-]/gu, "").trim().slice(0, 24);
}

function makePlayer(): Player {
  return {
    id: newId(),
    gamertag: randomGamertag(),
    xp: 0,
    level: 1,
    hue: Math.floor(Math.random() * 360),
    lessonsDone: 0,
    trophyIds: [],
    createdAt: new Date().toISOString(),
  };
}

function readComments(): LocalComment[] {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEYS.comments) ?? "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function GameProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [player, setPlayer] = useState<Player | null>(null);
  const [visits, setVisits] = useState(2384);
  const [progress, setProgress] = useState<Record<string, number | null>>({});
  const [gameBests, setGameBests] = useState<Record<string, number>>({});
  const [feed, setFeed] = useState<Ctx["feed"]>(STARTER_FEED);
  const [toasts, setToasts] = useState<ToastMsg[]>([]);
  const [needsGamertag, setNeedsGamertag] = useState(false);
  const [gamertagDraft, setGamertagDraft] = useState("");
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach((timer) => window.clearTimeout(timer)), []);

  const pushToast = useCallback((toast: Omit<ToastMsg, "key">, ttl = 5200) => {
    const key = toastSeq++;
    setToasts((current) => [...current.slice(-3), { ...toast, key }]);
    timers.current.push(
      window.setTimeout(() => setToasts((current) => current.filter((item) => item.key !== key)), ttl)
    );
  }, []);

  const dismissToast = useCallback(
    (key: number) => setToasts((current) => current.filter((item) => item.key !== key)),
    []
  );

  useEffect(() => {
    let nextPlayer = makePlayer();
    let nextProgress: Record<string, number | null> = {};
    let nextGameBests: Record<string, number> = {};
    let nextFeed = STARTER_FEED;
    let firstVisit = true;

    try {
      const saved = localStorage.getItem(STORAGE_KEYS.state);
      if (saved) {
        const parsed = JSON.parse(saved) as StoredState;
        if (parsed?.player?.id) {
          nextPlayer = parsed.player;
          nextProgress = parsed.progress ?? {};
          nextGameBests = parsed.gameBests ?? {};
          nextFeed = parsed.feed?.length ? parsed.feed : STARTER_FEED;
          firstVisit = false;
        }
      }

      let localVisits = Number(localStorage.getItem(STORAGE_KEYS.visitCount) ?? "2384");
      if (!Number.isFinite(localVisits) || localVisits < 2384) localVisits = 2384;
      if (!sessionStorage.getItem(STORAGE_KEYS.sessionVisit)) {
        localVisits += 1;
        localStorage.setItem(STORAGE_KEYS.visitCount, String(localVisits));
        sessionStorage.setItem(STORAGE_KEYS.sessionVisit, "1");
      }
      setVisits(localVisits);
    } catch {
      // Continue as a session-only player when browser storage is unavailable.
    }

    setPlayer(nextPlayer);
    setProgress(nextProgress);
    setGameBests(nextGameBests);
    setFeed(nextFeed);
    setGamertagDraft(nextPlayer.gamertag);
    setNeedsGamertag(firstVisit);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready || !player) return;
    try {
      localStorage.setItem(
        STORAGE_KEYS.state,
        JSON.stringify({ player, progress, gameBests, feed } satisfies StoredState)
      );
    } catch {
      // In-memory state remains available.
    }
  }, [ready, player, progress, gameBests, feed]);

  const settle = useCallback(
    (
      nextProgress: Record<string, number | null>,
      nextGameBests: Record<string, number>,
      xpGained: number,
      xpLabel: string,
      commentsCount = readComments().filter((comment) => comment.ownerId === player?.id).length
    ) => {
      if (!player) return;
      const levelBefore = player.level;
      const xp = player.xp + Math.max(0, xpGained);
      const lessonsDone = Object.keys(nextProgress).length;
      const quizBestByModule: Record<string, number> = {};

      for (const module of MODULES) {
        quizBestByModule[module.id] = Math.max(
          0,
          ...module.lessons.map((lesson) => nextProgress[lesson.id] ?? 0)
        );
      }

      const modulesComplete = MODULES.filter((module) =>
        module.lessons.every((lesson) => lesson.id in nextProgress)
      ).length;
      const trophyIds = evaluateTrophies({
        xp,
        lessonsDone,
        modulesComplete,
        perfectQuiz: Object.values(nextProgress).some((score) => score === 100),
        quizBestByModule,
        gamePct: nextGameBests,
        commentsCount,
      });
      const freshIds = trophyIds.filter((id) => !player.trophyIds.includes(id));
      const updated: Player = {
        ...player,
        xp,
        level: levelFromXp(xp),
        lessonsDone,
        trophyIds,
      };

      setProgress(nextProgress);
      setGameBests(nextGameBests);
      setPlayer(updated);
      if (xpGained > 0) pushToast({ kind: "xp", title: `+${xpGained} XP`, sub: xpLabel }, 3200);

      freshIds.forEach((id, index) => {
        const trophy = trophyById(id);
        if (!trophy) return;
        timers.current.push(
          window.setTimeout(
            () => pushToast({ kind: "trophy", title: trophy.name, sub: trophy.desc, tier: trophy.tier, icon: trophy.icon }, 7000),
            450 + index * 850
          )
        );
      });

      if (freshIds.length) {
        setFeed((current) => [
          ...freshIds.map((id) => ({
            trophyId: id,
            gamertag: updated.gamertag,
            earnedAt: new Date().toISOString(),
            hue: updated.hue,
          })),
          ...current,
        ].slice(0, 12));
      }

      if (updated.level > levelBefore) {
        timers.current.push(
          window.setTimeout(
            () => pushToast({ kind: "levelup", title: `LEVEL ${updated.level}`, sub: "Rank up — keep grinding, analyst." }),
            500 + freshIds.length * 850
          )
        );
      }
    },
    [player, pushToast]
  );

  const completeLesson = useCallback(
    async (lessonId: string) => {
      if (!player || lessonId in progress) return;
      settle({ ...progress, [lessonId]: null }, gameBests, XP.lesson, "Lesson complete");
    },
    [player, progress, gameBests, settle]
  );

  const submitQuiz = useCallback(
    async (lessonId: string, pct: number) => {
      if (!player) return;
      const cleanPct = Math.max(0, Math.min(100, Math.round(pct)));
      const oldBest = progress[lessonId] ?? 0;
      const nextBest = Math.max(oldBest, cleanPct);
      const lessonXp = lessonId in progress ? 0 : XP.lesson;
      const improvementXp = Math.floor(Math.max(0, nextBest - oldBest) / 10) * XP.quizPerCorrect;
      const perfectBonus = nextBest === 100 && oldBest < 100 ? XP.quizPerfectBonus : 0;
      settle({ ...progress, [lessonId]: nextBest }, gameBests, lessonXp + improvementXp + perfectBonus, "Quiz submitted");
    },
    [player, progress, gameBests, settle]
  );

  const submitScore = useCallback(
    async (gameId: string, score: number, max: number) => {
      if (!player) return;
      const pct = max > 0 ? Math.round((Math.max(0, score) / max) * 100) : 0;
      const oldBest = gameBests[gameId] ?? 0;
      const bestPct = Math.max(oldBest, Math.min(100, pct));
      const gained = Math.round(((bestPct - oldBest) / 100) * XP.gameMax);
      settle(progress, { ...gameBests, [gameId]: bestPct }, gained, "Arcade score logged");
    },
    [player, progress, gameBests, settle]
  );

  const postComment = useCallback(
    async (name: string, rating: number, message: string) => {
      if (!player) return { ok: false, error: "Choose a gamertag first." };
      const cleanMessage = message.trim().slice(0, 500);
      if (cleanMessage.length < 3) return { ok: false, error: "Message is too short." };
      const comments = readComments();
      const comment: LocalComment = {
        id: Date.now(),
        ownerId: player.id,
        name: cleanGamertag(name) || player.gamertag,
        rating: Math.max(1, Math.min(5, Math.round(rating))),
        message: cleanMessage,
        createdAt: new Date().toISOString(),
        level: player.level,
        hue: player.hue,
      };
      try {
        localStorage.setItem(STORAGE_KEYS.comments, JSON.stringify([comment, ...comments].slice(0, 100)));
      } catch {
        return { ok: false, error: "Browser storage is unavailable." };
      }
      settle(progress, gameBests, 25, "Feedback posted", comments.filter((item) => item.ownerId === player.id).length + 1);
      return { ok: true };
    },
    [player, progress, gameBests, settle]
  );

  const rename = useCallback(
    async (gamertag: string) => {
      if (!player) return { ok: false, error: "Player profile is not ready." };
      const clean = cleanGamertag(gamertag);
      if (clean.length < 3) return { ok: false, error: "Gamertag must be at least 3 characters." };
      setPlayer({ ...player, gamertag: clean });
      pushToast({ kind: "info", title: "Gamertag updated", sub: `Now known as ${clean}` }, 3200);
      return { ok: true };
    },
    [player, pushToast]
  );

  const confirmGamertag = async () => {
    const result = await rename(gamertagDraft);
    if (result.ok) setNeedsGamertag(false);
  };

  const stats = useMemo(
    () => ({
      players: 1842 + (player ? 1 : 0),
      trophiesEarned: 9876 + (player?.trophyIds.length ?? 0),
      lessonsCompleted: 21054 + Object.keys(progress).length,
    }),
    [player, progress]
  );

  const value = useMemo<Ctx>(
    () => ({
      ready, player, visits, stats, feed, progress, gameBests,
      completeLesson, submitQuiz, submitScore, postComment, rename, toasts, dismissToast,
    }),
    [
      ready, player, visits, stats, feed, progress, gameBests,
      completeLesson, submitQuiz, submitScore, postComment, rename, toasts, dismissToast,
    ]
  );

  return (
    <GameCtx.Provider value={value}>
      {children}
      {ready && needsGamertag && player && (
        <div className="fixed inset-0 z-[100] grid place-items-center bg-[#050510]/90 p-4 backdrop-blur-md">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="gamertag-title"
            className="pop relative w-full max-w-md overflow-hidden rounded-2xl border border-ps/50 bg-panel p-6 shadow-[0_0_80px_rgba(88,56,255,.35)] sm:p-8"
          >
            <div className="scanline" />
            <p className="font-display text-[11px] font-bold tracking-[0.3em] text-ps">PLAYER ONE · BOOT SEQUENCE</p>
            <h2 id="gamertag-title" className="mt-2 font-display text-3xl font-bold text-white">Choose your gamertag</h2>
            <p className="mt-2 text-sm leading-relaxed text-dim">
              Your callsign, XP, trophies, quiz scores and comments stay saved on this device.
            </p>
            <label className="mt-6 block font-display text-[10px] font-bold tracking-[0.22em] text-dim">
              GAMERTAG
              <input
                autoFocus
                value={gamertagDraft}
                onChange={(event) => setGamertagDraft(cleanGamertag(event.target.value))}
                onKeyDown={(event) => event.key === "Enter" && confirmGamertag()}
                maxLength={24}
                className="mt-2 w-full rounded-xl border border-line2 bg-ink px-4 py-3 text-base text-white outline-none transition focus:border-ps focus:shadow-[0_0_24px_rgba(46,213,255,.18)]"
              />
            </label>
            <div className="mt-5 grid gap-3 sm:grid-cols-[1fr_auto]">
              <button
                type="button"
                onClick={confirmGamertag}
                disabled={cleanGamertag(gamertagDraft).length < 3}
                className="rounded-xl bg-gradient-to-r from-violet-600 to-cyan-400 px-5 py-3 font-display text-sm font-bold text-white shadow-[0_10px_35px_-10px_rgba(46,213,255,.7)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
              >
                ENTER THE ARCADE
              </button>
              <button
                type="button"
                onClick={() => setGamertagDraft(randomGamertag())}
                className="rounded-xl border border-line2 bg-ink px-4 py-3 font-display text-xs font-semibold text-dim transition hover:border-ps hover:text-white"
              >
                RANDOMISE
              </button>
            </div>
          </div>
        </div>
      )}
    </GameCtx.Provider>
  );
}

export function useGame(): Ctx {
  const context = useContext(GameCtx);
  if (!context) throw new Error("useGame must be used within GameProvider");
  return context;
}

export function ToastStack() {
  const { toasts, dismissToast, player } = useGame();
  return (
    <div className="pointer-events-none fixed right-3 top-16 z-[80] flex w-[320px] max-w-[calc(100vw-24px)] flex-col gap-2 sm:right-5">
      {toasts.map((toast) => {
        if (toast.kind === "trophy") {
          const style = TIER_STYLE[toast.tier ?? "bronze"];
          return (
            <div
              key={toast.key}
              className={cx("toast-in pointer-events-auto relative overflow-hidden rounded-lg border bg-ink/95 p-3 shadow-2xl backdrop-blur", style.border)}
              style={{ boxShadow: `0 10px 40px -8px ${style.glow}` }}
            >
              <div className="flex items-center gap-3">
                <div className={cx("grid h-11 w-11 shrink-0 place-items-center rounded-lg border", style.border, style.bg, style.text)}>
                  <I n={toast.icon ?? "trophy"} size={22} sw={1.8} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className={cx("font-display text-[10px] font-bold tracking-[0.25em]", style.text)}>{style.label} TROPHY</p>
                  <p className="truncate font-display text-sm font-bold text-white">{toast.title}</p>
                  <p className="line-clamp-1 text-[11px] text-dim">{toast.sub}</p>
                </div>
                <button
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(`🏆 ${style.label} TROPHY — ${toast.title}\n"${toast.sub}"\n${shareSignature(player ?? undefined)}`);
                    } catch {}
                    dismissToast(toast.key);
                  }}
                  className={cx("shrink-0 rounded-md border p-2 transition hover:bg-white/5", style.border, style.text)}
                  aria-label="Copy trophy share text"
                >
                  <I n="share" size={14} sw={2} />
                </button>
              </div>
              <div className="trophy-shine pointer-events-none absolute inset-0" />
            </div>
          );
        }
        if (toast.kind === "levelup") {
          return (
            <div key={toast.key} className="toast-in pointer-events-auto rounded-lg border border-ps/50 bg-ink/95 p-3 shadow-2xl backdrop-blur">
              <p className="font-display text-[10px] font-bold tracking-[0.25em] text-ps">RANK UP</p>
              <p className="font-display text-sm font-bold text-white">{toast.title}</p>
              <p className="text-[11px] text-dim">{toast.sub}</p>
            </div>
          );
        }
        return (
          <div key={toast.key} className="toast-in pointer-events-auto flex items-center gap-2.5 rounded-lg border border-line bg-panel/95 px-3 py-2 shadow-xl backdrop-blur">
            <span className={cx("font-display text-sm font-bold", toast.kind === "xp" ? "text-gold" : "text-ps")}>
              {toast.kind === "xp" ? toast.title : <I n={toast.icon ?? "spark"} size={16} />}
            </span>
            <span className="text-[11px] text-dim">{toast.kind === "xp" ? toast.sub : toast.title}</span>
            <button onClick={() => dismissToast(toast.key)} className="ml-auto p-0.5 text-dim hover:text-white" aria-label="Dismiss notification">
              <I n="x" size={11} sw={2.4} />
            </button>
          </div>
        );
      })}
    </div>
  );
}

export function shareTrophyText(
  name: string,
  tier: string,
  desc: string,
  player?: { gamertag?: string; level?: number }
) {
  return `🏆 TROPHY EARNED — ${tier} · ${name}\n"${desc}"\n${shareSignature(player)}`;
}

export { PS, levelFromXp };
