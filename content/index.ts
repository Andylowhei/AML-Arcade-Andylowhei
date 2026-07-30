import type { Lesson, Module } from "./types";
import { MODULES_A } from "./modules-a";
import { MODULES_B } from "./modules-b";
import { MODULES_C } from "./modules-c";

export const MODULES: Module[] = [...MODULES_A, ...MODULES_B, ...MODULES_C];

export const TOTAL_LESSONS = MODULES.reduce((n, m) => n + m.lessons.length, 0);

export function getModule(id: string): Module | undefined {
  return MODULES.find((m) => m.id === id);
}

export function getLesson(id: string): { module: Module; lesson: Lesson; index: number } | undefined {
  for (const module of MODULES) {
    const index = module.lessons.findIndex((l) => l.id === id);
    if (index >= 0) return { module, lesson: module.lessons[index], index };
  }
  return undefined;
}

export const SUGGESTED_ORDER = [
  "m1",
  "m5",
  "m6",
  "m9",
  "m10",
  "m7",
  "m13",
  "m4",
  "m2",
  "m3",
  "m8",
  "m12",
  "m11",
  "m14",
];

export const OFFICIAL_SOURCES: { name: string; url: string; note: string }[] = [
  { name: "FATF", url: "https://www.fatf-gafi.org", note: "Global standards & grey lists" },
  { name: "FIAU Malta", url: "https://fiau.gov.mt", note: "Implementing Procedures & typologies" },
  { name: "MFSA", url: "https://www.mfsa.mt", note: "MiCA & supervisory publications" },
  { name: "MFSA MiCA Transition", url: "https://www.mfsa.mt/publication/vfa-licence-and-transition-to-casp-under-the-markets-in-crypto-assets-act-mica-act/", note: "Malta's 30 June 2026 CASP transition deadline" },
  { name: "European Commission", url: "https://finance.ec.europa.eu", note: "AML package & MiCA" },
  { name: "MiCA Regulation", url: "https://eur-lex.europa.eu/eli/reg/2023/1114/oj", note: "Official crypto-assets regulation text" },
  { name: "EU AML Regulation", url: "https://eur-lex.europa.eu/eli/reg/2024/1624/oj", note: "Official AMLR single-rulebook text" },
  { name: "EBA", url: "https://www.eba.europa.eu", note: "ML/TF risk factor guidelines" },
  { name: "ESMA", url: "https://www.esma.europa.eu", note: "Crypto conduct guidelines" },
  { name: "EU Sanctions Map", url: "https://sanctionsmap.eu", note: "EU restrictive measures" },
  { name: "OFAC", url: "https://ofac.treasury.gov", note: "SDN list & 50% guidance" },
  { name: "UN Security Council", url: "https://www.un.org/securitycouncil/sanctions/information", note: "UN sanctions committees" },
  { name: "Egmont Group", url: "https://egmontgroup.org", note: "Global FIU network" },
  { name: "MONEYVAL", url: "https://www.coe.int/en/web/moneyval", note: "Mutual evaluation reports" },
  { name: "FATF Virtual Assets 2026", url: "https://www.fatf-gafi.org/en/publications/Fatfrecommendations/targeted-updated-virtualassets-vasps-2026.html", note: "Latest targeted implementation update" },
];

export * from "./types";
