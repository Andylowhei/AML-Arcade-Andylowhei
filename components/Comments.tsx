"use client";

import { useCallback, useEffect, useState } from "react";
import { useGame, type LocalComment } from "./GameContext";
import { I } from "./icons";
import { Avatar, Btn, RatingInput, Reveal, SectionHead, Stars, timeAgo, cx } from "./ui";
import { STORAGE_KEYS } from "@/lib/site";

export function CommentsSection() {
  const { player, ready, postComment } = useGame();
  const [list, setList] = useState<LocalComment[] | null>(null);
  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const load = useCallback(() => {
    try {
      const comments = JSON.parse(localStorage.getItem(STORAGE_KEYS.comments) ?? "[]");
      setList(Array.isArray(comments) ? comments : []);
    } catch {
      setList([]);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    if (ready && player) setName(player.gamertag);
  }, [ready, player]);

  const submit = async () => {
    if (busy) return;
    setError(null);
    if (message.trim().length < 3) {
      setError("Give us at least a few words — 3 characters minimum.");
      return;
    }
    setBusy(true);
    const res = await postComment(name || "AnonymousAnalyst", rating, message.trim());
    setBusy(false);
    if (!res.ok) {
      setError(res.error ?? "Could not post — try again.");
      return;
    }
    setMessage("");
    setSent(true);
    setTimeout(() => setSent(false), 2500);
    load();
  };

  const remove = (id: number) => {
    if (!player) return;
    const next = (list ?? []).filter((comment) => comment.id !== id || comment.ownerId !== player.id);
    try {
      localStorage.setItem(STORAGE_KEYS.comments, JSON.stringify(next));
      setList(next);
    } catch {
      setError("Could not delete this transmission.");
    }
  };

  const avg = list && list.length > 0 ? (list.reduce((s, c) => s + c.rating, 0) / list.length).toFixed(1) : null;

  return (
    <section id="feedback" className="pt-16">
      <Reveal>
        <SectionHead
          kicker="LOBBY CHAT"
          title="Player Feedback"
          desc="Post, review and delete your own transmissions. Feedback persists on this device and earns the Feedback Loop trophy."
        />
      </Reveal>

      <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
        <Reveal>
          <div className="rounded-xl border border-line bg-panel/70 p-5">
            <h3 className="mb-4 flex items-center gap-2 font-display text-sm font-bold tracking-wider text-white">
              <I n="comment" size={16} className="text-ps" />
              TRANSMIT FEEDBACK
            </h3>
            <div className="space-y-4">
              <div>
                <label className="mb-1 block font-display text-[11px] font-semibold tracking-widest text-dim">CALLSIGN</label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value.slice(0, 24))}
                  className="w-full rounded-lg border border-line bg-ink px-3 py-2 text-sm text-white outline-none transition focus:border-ps"
                  placeholder="Your gamertag"
                />
              </div>
              <div>
                <label className="mb-1 block font-display text-[11px] font-semibold tracking-widest text-dim">RATING</label>
                <RatingInput value={rating} onChange={setRating} />
              </div>
              <div>
                <label className="mb-1 block font-display text-[11px] font-semibold tracking-widest text-dim">MESSAGE</label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value.slice(0, 500))}
                  rows={4}
                  className="w-full resize-none rounded-lg border border-line bg-ink px-3 py-2 text-sm text-white outline-none transition focus:border-ps"
                  placeholder="What should we buff, nerf or add next?"
                />
                <div className="mt-1 flex justify-between text-[11px] text-dim">
                  <span>{error ? <span className="text-bad">{error}</span> : sent ? <span className="text-good">Transmitted — thanks, analyst!</span> : "Be excellent to each other."}</span>
                  <span className="tabular-nums">{message.length}/500</span>
                </div>
              </div>
              <Btn onClick={submit} disabled={busy} glyph="cross" className="w-full">
                {busy ? "TRANSMITTING…" : "SEND TRANSMISSION"}
              </Btn>
            </div>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="flex h-full flex-col rounded-xl border border-line bg-panel/70 p-5">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="flex items-center gap-2 font-display text-sm font-bold tracking-wider text-white">
                <I n="send" size={16} className="text-ps" />
                INCOMING TRANSMISSIONS
                {list && <span className="rounded-full bg-ps/15 px-2 py-0.5 text-[11px] text-ps">{list.length}</span>}
              </h3>
              {avg && (
                <span className="flex items-center gap-1.5 font-display text-[12px] font-bold text-gold">
                  <I n="star" size={14} className="fill-current" />
                  {avg} AVG
                </span>
              )}
            </div>
            <div className="no-scrollbar -mr-2 max-h-[460px] flex-1 space-y-3 overflow-y-auto pr-2">
              {!list &&
                [0, 1, 2].map((i) => <div key={i} className="h-20 animate-pulse rounded-lg border border-line bg-panel" />)}
              {list && list.length === 0 && (
                <p className="py-10 text-center text-sm text-dim">
                  No transmissions yet. The lobby is quiet… <span className="caret text-ps">▍</span>
                </p>
              )}
              {list?.map((c) => (
                <article key={c.id} className="rounded-lg border border-line bg-ink/60 p-3.5 transition hover:border-line2">
                  <div className="mb-1.5 flex items-center gap-2.5">
                    <Avatar hue={c.hue} name={c.name} size={26} />
                    <span className="truncate font-display text-[13px] font-semibold text-white">{c.name}</span>
                    {c.level > 0 && (
                      <span className="rounded bg-ps/15 px-1.5 py-0.5 font-display text-[10px] font-bold text-ps">LVL {c.level}</span>
                    )}
                    <span className={cx("ml-auto shrink-0")}>
                      <Stars n={c.rating} size={11} />
                    </span>
                  </div>
                  <p className="text-[13px] leading-relaxed text-fog/90">{c.message}</p>
                  <div className="mt-1.5 flex items-center justify-between gap-3">
                    <p className="font-display text-[10px] tracking-widest text-dim/70">{timeAgo(c.createdAt)}</p>
                    {player?.id === c.ownerId && (
                      <button
                        type="button"
                        onClick={() => remove(c.id)}
                        className="flex items-center gap-1 font-display text-[10px] font-semibold tracking-wider text-bad/80 transition hover:text-bad"
                        aria-label={`Delete comment by ${c.name}`}
                      >
                        <I n="trash" size={11} />
                        DELETE
                      </button>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
