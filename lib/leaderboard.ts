import { MODULES } from "@/content";
import type { Player } from "@/components/GameContext";

export type LeaderboardRow = {
  rank: number;
  id: string;
  gamertag: string;
  xp: number;
  hue: number;
  level: number;
  trophies: number;
  lessons: number;
  modules: number;
  joined: string;
};

const SEASON_PLAYERS: Omit<LeaderboardRow, "rank">[] = [
  { id: "season-1", gamertag: "CipherFox", xp: 6480, hue: 278, level: 9, trophies: 17, lessons: 54, modules: 13, joined: "2026-01-08" },
  { id: "season-2", gamertag: "HarbourHawk", xp: 5920, hue: 191, level: 8, trophies: 15, lessons: 49, modules: 12, joined: "2026-02-14" },
  { id: "season-3", gamertag: "LedgerKnight", xp: 5410, hue: 324, level: 8, trophies: 14, lessons: 46, modules: 11, joined: "2026-01-29" },
  { id: "season-4", gamertag: "OnchainNomad", xp: 4870, hue: 42, level: 7, trophies: 12, lessons: 41, modules: 10, joined: "2026-03-03" },
  { id: "season-5", gamertag: "MaltaSentinel", xp: 4310, hue: 12, level: 7, trophies: 11, lessons: 37, modules: 9, joined: "2026-02-25" },
  { id: "season-6", gamertag: "KYCReaper", xp: 3890, hue: 215, level: 7, trophies: 10, lessons: 34, modules: 8, joined: "2026-04-10" },
  { id: "season-7", gamertag: "TravelRuleX", xp: 3420, hue: 158, level: 6, trophies: 9, lessons: 31, modules: 7, joined: "2026-04-21" },
  { id: "season-8", gamertag: "RiskPaladin", xp: 2960, hue: 64, level: 6, trophies: 8, lessons: 27, modules: 6, joined: "2026-05-06" },
  { id: "season-9", gamertag: "RedFlagRanger", xp: 2510, hue: 348, level: 6, trophies: 7, lessons: 22, modules: 5, joined: "2026-05-19" },
  { id: "season-10", gamertag: "AMLRWizard", xp: 2070, hue: 238, level: 5, trophies: 6, lessons: 18, modules: 4, joined: "2026-06-02" },
];

export function buildLeaderboard(player: Player | null, progress: Record<string, number | null>): LeaderboardRow[] {
  const rows = [...SEASON_PLAYERS];
  if (player && player.xp > 0) {
    rows.push({
      id: player.id,
      gamertag: player.gamertag,
      xp: player.xp,
      hue: player.hue,
      level: player.level,
      trophies: player.trophyIds.length,
      lessons: player.lessonsDone,
      modules: MODULES.filter((module) => module.lessons.every((lesson) => lesson.id in progress)).length,
      joined: player.createdAt.slice(0, 10),
    });
  }
  return rows.sort((a, b) => b.xp - a.xp).slice(0, 10).map((row, index) => ({ ...row, rank: index + 1 }));
}
