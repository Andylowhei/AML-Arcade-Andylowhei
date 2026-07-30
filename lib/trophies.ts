import { MODULES, TOTAL_LESSONS } from "@/content";

export type TrophyTier = "platinum" | "gold" | "silver" | "bronze";

export type TrophyDef = {
  id: string;
  name: string;
  desc: string;
  tier: TrophyTier;
  icon: string;
  hint: string; // shown while locked
};

export type TrophyStats = {
  xp: number;
  lessonsDone: number;
  modulesComplete: number;
  perfectQuiz: boolean;
  quizBestByModule: Record<string, number>;
  gamePct: Record<string, number>;
  commentsCount: number;
};

export const TROPHIES: TrophyDef[] = [
  { id: "compliance-champion", name: "Compliance Champion", tier: "platinum", icon: "crown", desc: "Complete every mission, ace a quiz perfectly and hit 90%+ in all four arcade games.", hint: "Full campaign clear + perfect quiz + all arcade golds" },
  { id: "full-clear", name: "Full Clear", tier: "gold", icon: "medal", desc: `Complete all ${TOTAL_LESSONS} lessons across the 14 missions.`, hint: "Finish every lesson in the curriculum" },
  { id: "perfect-run", name: "Perfect Run", tier: "gold", icon: "spark", desc: "Score 100% on any mission quiz without mercy.", hint: "A flawless module quiz" },
  { id: "flag-reaper", name: "Flag Reaper", tier: "gold", icon: "radar", desc: "Score 90%+ in Red Flag Hunter.", hint: "90%+ in Red Flag Hunter" },
  { id: "kyc-kombat-champ", name: "KYC Kombat Champion", tier: "gold", icon: "scale", desc: "Score 90%+ in Risk Rampage.", hint: "90%+ in Risk Rampage" },
  { id: "sanctions-sniper", name: "Sanctions Sniper", tier: "gold", icon: "target", desc: "Score 90%+ in Sanctions Blitz.", hint: "90%+ in Sanctions Blitz" },
  { id: "fincrime-detective", name: "Fincrime Detective", tier: "gold", icon: "search", desc: "Score 90%+ in Typology Takedown.", hint: "90%+ in Typology Takedown" },
  { id: "halfway-there", name: "Halfway There", tier: "silver", icon: "map", desc: "Fully complete 7 of the 14 training missions.", hint: "7 modules at 100%" },
  { id: "fatf-scholar", name: "FATF Scholar", tier: "silver", icon: "globe", desc: "Score 80%+ on the International Standards quiz.", hint: "80%+ on Mission 01 quiz" },
  { id: "malta-master", name: "Malta Master", tier: "silver", icon: "shield", desc: "Score 80%+ on the Malta Regulations quiz.", hint: "80%+ on Mission 03 quiz" },
  { id: "crypto-whisperer", name: "Crypto Whisperer", tier: "silver", icon: "wallet", desc: "Score 80%+ on the CASP/Crypto quiz.", hint: "80%+ on Mission 04 quiz" },
  { id: "hawk", name: "Hawk", tier: "silver", icon: "eye", desc: "Score 75%+ in Red Flag Hunter.", hint: "75%+ in Red Flag Hunter" },
  { id: "risk-wrangler", name: "Risk Wrangler", tier: "silver", icon: "chart", desc: "Score 75%+ in Risk Rampage.", hint: "75%+ in Risk Rampage" },
  { id: "fifty-percenter", name: "Fifty-Percenter", tier: "silver", icon: "ban", desc: "Score 75%+ in Sanctions Blitz.", hint: "75%+ in Sanctions Blitz" },
  { id: "typology-tracker", name: "Typology Tracker", tier: "silver", icon: "flag", desc: "Score 75%+ in Typology Takedown.", hint: "75%+ in Typology Takedown" },
  { id: "high-roller", name: "High Roller", tier: "silver", icon: "coin", desc: "Accumulate 3,000 XP.", hint: "Reach 3,000 XP" },
  { id: "campaign-rookie", name: "Campaign Rookie", tier: "bronze", icon: "book", desc: "Fully complete your first training mission.", hint: "1 module at 100%" },
  { id: "warmup-lap", name: "Warm-up Lap", tier: "bronze", icon: "bolt", desc: "Complete 10 lessons.", hint: "10 lessons completed" },
  { id: "boot-sequence", name: "Boot Sequence", tier: "bronze", icon: "play", desc: "Complete your very first lesson. Everyone starts somewhere.", hint: "Complete 1 lesson" },
  { id: "feedback-loop", name: "Feedback Loop", tier: "bronze", icon: "comment", desc: "Drop your first comment in the lobby. Devs read these.", hint: "Post your first comment" },
];

export const TIER_ORDER: Record<TrophyTier, number> = { platinum: 0, gold: 1, silver: 2, bronze: 3 };

export function trophyById(id: string): TrophyDef | undefined {
  return TROPHIES.find((t) => t.id === id);
}

export function evaluateTrophies(stats: TrophyStats): string[] {
  const earned: string[] = [];
  const game = (id: string) => stats.gamePct[id] ?? 0;
  const allGameGolds =
    game("red-flag-hunter") >= 90 && game("risk-rampage") >= 90 && game("sanctions-blitz") >= 90 && game("typology-takedown") >= 90;

  for (const t of TROPHIES) {
    let ok = false;
    switch (t.id) {
      case "boot-sequence": ok = stats.lessonsDone >= 1; break;
      case "warmup-lap": ok = stats.lessonsDone >= 10; break;
      case "marathon-grinder": ok = stats.lessonsDone >= 30; break;
      case "full-clear": ok = stats.lessonsDone >= TOTAL_LESSONS; break;
      case "campaign-rookie": ok = stats.modulesComplete >= 1; break;
      case "halfway-there": ok = stats.modulesComplete >= 7; break;
      case "campaign-complete": ok = stats.modulesComplete >= MODULES.length; break;
      case "perfect-run": ok = stats.perfectQuiz; break;
      case "fatf-scholar": ok = (stats.quizBestByModule["m1"] ?? 0) >= 80; break;
      case "malta-master": ok = (stats.quizBestByModule["m3"] ?? 0) >= 80; break;
      case "crypto-whisperer": ok = (stats.quizBestByModule["m4"] ?? 0) >= 80; break;
      case "eagle-eye": ok = game("red-flag-hunter") >= 50; break;
      case "hawk": ok = game("red-flag-hunter") >= 75; break;
      case "flag-reaper": ok = game("red-flag-hunter") >= 90; break;
      case "bucket-brigade": ok = game("risk-rampage") >= 50; break;
      case "risk-wrangler": ok = game("risk-rampage") >= 75; break;
      case "kyc-kombat-champ": ok = game("risk-rampage") >= 90; break;
      case "list-checker": ok = game("sanctions-blitz") >= 50; break;
      case "fifty-percenter": ok = game("sanctions-blitz") >= 75; break;
      case "sanctions-sniper": ok = game("sanctions-blitz") >= 90; break;
      case "pattern-spotter": ok = game("typology-takedown") >= 50; break;
      case "typology-tracker": ok = game("typology-takedown") >= 75; break;
      case "fincrime-detective": ok = game("typology-takedown") >= 90; break;
      case "feedback-loop": ok = stats.commentsCount >= 1; break;
      case "high-roller": ok = stats.xp >= 3000; break;
      case "compliance-champion": ok = stats.modulesComplete >= MODULES.length && stats.perfectQuiz && allGameGolds; break;
    }
    if (ok) earned.push(t.id);
  }
  return earned;
}
