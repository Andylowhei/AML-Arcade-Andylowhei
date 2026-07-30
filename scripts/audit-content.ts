import { MODULES } from "../content";
import { GAMES } from "../content/games";

const lessons = MODULES.flatMap((module) => module.lessons);
const quizQuestions = MODULES.flatMap((module) => module.quiz);
const learningPoints = lessons.reduce(
  (total, lesson) =>
    total +
    lesson.sections.reduce(
      (sectionTotal, section) => sectionTotal + (section.p ? 1 : 0) + (section.bullets?.length ?? 0),
      0
    ) +
    (lesson.terms?.length ?? 0) +
    (lesson.proTip ? 1 : 0),
  0
);

console.log(JSON.stringify({
  modules: MODULES.length,
  lessons: lessons.length,
  quizSets: MODULES.filter((module) => module.quiz.length > 0).length,
  quizQuestions: quizQuestions.length,
  minimumQuestionsPerQuiz: Math.min(...MODULES.map((module) => module.quiz.length)),
  learningPoints,
  arcadeGames: GAMES.length,
  gameRounds: GAMES.reduce((total, game) => total + game.rounds.length, 0),
}, null, 2));
