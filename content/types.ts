export type Section = {
  h: string;
  p?: string;
  bullets?: string[];
};

export type Term = { t: string; d: string };

export type QuizQ = {
  q: string;
  options: string[];
  a: number; // index of correct option
  why: string;
};

export type Lesson = {
  id: string; // globally unique, formatted "<moduleId>:<slug>"
  title: string;
  mins: number;
  summary: string;
  sections: Section[];
  terms?: Term[];
  proTip?: string;
};

export type Module = {
  id: string;
  num: number;
  title: string;
  short: string;
  stars: number; // difficulty 1-5
  hue: number;
  icon: string;
  blurb: string;
  lessons: Lesson[];
  quiz: QuizQ[];
};

export type GameRound = {
  prompt: string;
  badge?: string;
  detail: string[];
  options: { label: string; correct: boolean; why: string }[];
};

export type GameDef = {
  id: string;
  title: string;
  tagline: string;
  desc: string;
  howTo: string[];
  icon: string;
  hue: number;
  rounds: GameRound[];
};
