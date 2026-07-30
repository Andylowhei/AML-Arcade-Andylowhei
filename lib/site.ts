/**
 * Central site identity — branding, public URL and localStorage keys.
 *
 * Configure via env when you deploy:
 *   NEXT_PUBLIC_SITE_NAME   — defaults to "AndyLow AML Arcade"
 *   NEXT_PUBLIC_SITE_URL    — e.g. https://andylowamlarcade.vercel.app
 *
 * Keep the defaults sensible so the site works in local dev too.
 */

export const SITE = {
  name: process.env.NEXT_PUBLIC_SITE_NAME ?? "AndyLow AML Arcade",
  shortName: process.env.NEXT_PUBLIC_SITE_SHORT ?? "AndyLowAMLarcade",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://andylowamlarcade.vercel.app",
  tagline: "Full-stack AML/CDD training for CASPs & VASPs in Europe",
  author: "Andy Low",
  year: 2026,
  handle: "@AndyLowAMLarcade",
  themeColor: "#2ed9ff",
} as const;

export const STORAGE_KEYS = {
  state: "andylowamlarcade-state-v2",
  sessionVisit: "andylowamlarcade-session-visit",
  visitCount: "andylowamlarcade-visit-count",
  gamertag: "andylowamlarcade-gamertag",
  comments: "andylowamlarcade-comments",
} as const;

export function shareSignature(player?: { gamertag?: string; level?: number }) {
  const who = player?.gamertag ?? "Analyst";
  const lvl = player?.level ? ` · LVL ${player.level}` : "";
  return `${who}${lvl} @ ${SITE.shortName} (${SITE.url})`;
}
