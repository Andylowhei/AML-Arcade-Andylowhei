export function levelFromXp(xp: number): number {
  return Math.floor(Math.sqrt(Math.max(0, xp) / 100)) + 1;
}

export function xpForLevel(level: number): number {
  return 100 * (Math.max(1, level) - 1) ** 2;
}

export function levelProgress(xp: number): { level: number; pct: number; into: number; span: number } {
  const level = levelFromXp(xp);
  const base = xpForLevel(level);
  const next = xpForLevel(level + 1);
  return { level, pct: Math.min(100, Math.round(((xp - base) / (next - base)) * 100)), into: xp - base, span: next - base };
}

const RANKS: Array<[number, string]> = [
  [1, "Rookie"],
  [2, "Junior Analyst"],
  [3, "Alert Clicker"],
  [4, "Compliance Analyst"],
  [5, "Senior Analyst"],
  [6, "Case Handler"],
  [7, "Case Lead"],
  [9, "MLRO-in-Training"],
  [11, "Deputy MLRO"],
  [13, "MLRO"],
  [15, "Head of FinCrime"],
  [18, "Regulator's Nightmare"],
  [21, "Fincrime Final Boss"],
];

export function rankForLevel(level: number): string {
  let rank = RANKS[0][1];
  for (const [min, name] of RANKS) if (level >= min) rank = name;
  return rank;
}

export function randomGamertag(): string {
  const a = ["Ledger", "Kyc", "Satoshi", "Satoshi's", "Cold", "Compliance", "Blockchain", "Fiat", "Audit", "Onchain"];
  const b = ["Lancer", "Wizard", "Knight", "Sentinel", "Ranger", "Nomad", "Paladin", "Reaper", "Monk", "Hawk"];
  return `${a[Math.floor(Math.random() * a.length)]}${b[Math.floor(Math.random() * b.length)]}_${Math.floor(10 + Math.random() * 89)}`;
}

export const XP = {
  lesson: 40,
  quizPerCorrect: 10,
  quizPerfectBonus: 40,
  gameMax: 120,
};
