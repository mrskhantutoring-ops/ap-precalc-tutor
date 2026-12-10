// Timed free-response tests (teacher-assigned worksheet tests with a hard time limit).
// Questions are served as static page images so worksheets post exactly as-is.

export type TimedTestQuestion = {
  key: string; // "q1" — also the key in the submission's answers map
  label: string; // "Question 1"
  image: string; // public path to the worksheet page image
};

export type McqItem = {
  stem: string;
  choices: string[];
  answer: number; // index into choices (single-answer questions)
  // Multi-select ("select all that apply"): when present, this is the FULL
  // set of correct choice indices, and `answer` is the first of them (kept
  // so the single-answer code paths keep working). The player renders
  // toggles + a Check button instead of a one-tap pick.
  answers?: number[];
  hint: string;
  explanation: string;
};

// Correct choice indices for an mcq item, single- or multi-select.
export function mcqCorrectIndices(item: McqItem): number[] {
  return item.answers ?? [item.answer];
}

export function mcqIsMulti(item: McqItem): boolean {
  return item.answers !== undefined;
}

export type TimedTest = {
  id: string;
  title: string;
  description: string;
  minutes: number;
  // Which part of the practice page lists this test. Default "ap"; Algebra
  // worksheets are grouped under their own "Algebra 1 worksheets" heading.
  subject?: "ap" | "algebra";
  // Folder on the practice hub list: tests sharing a group name collapse
  // into one tap-to-open folder instead of one card each (e.g. the older
  // Unit 1 tests and drills live under "Unit 1").
  group?: string;
  // Soft timer (speed drills): the countdown is a target only — at 0:00 nothing
  // auto-submits or locks; the student keeps working and submits manually, and
  // the actual time used is recorded.
  softTimer?: boolean;
  // Pad-only mode: no typed answer box — the student writes all work and
  // answers on the handwriting pad under each question (e.g. Wacom users).
  // Drawings alone already count a question as answered.
  padOnly?: boolean;
  // Scheduled release: ISO timestamp. Before this moment the test is hidden
  // from the practice hub list, its page shows an "opens at" notice to
  // students, and the API refuses starts/saves. Admin preview ignores it.
  availableAt?: string;
  questions: TimedTestQuestion[];
  // Click-MCQ mode: when present (parallel to questions), the player renders
  // tappable choices with instant right/wrong feedback, a hint, and an
  // explanation per question — no typing, no writing pad. The picked letter
  // is still saved through the normal answers pipeline.
  mcq?: McqItem[];
  // Tap-to-choose letters for a multiple-select free-response test: when
  // present, the player renders one square toggle per letter under each
  // question image. Tapping toggles that letter in the typed answer box
  // ("A, B, D") — the box stays editable, and the toggles simply write
  // into the same saved answer, so the existing save/score path is
  // untouched. Radio buttons would be wrong here: a student picks several
  // letters, not one.
  choiceLetters?: string[];
};

import { growthDecayDrill1, growthDecayDrill2, growthDecayDrill3, growthDecayDrill4 } from "./drillMcqData";
import { precalcQuizUnit2 } from "./precalcQuizData";
import { precalcPracticeTestUnit2 } from "./precalcPracticeTestUnit2";
import { expLogQuizNov16 } from "./expLogQuizNov16";

function imageSet(testId: string, dir: string, count: number, label: string): TimedTestQuestion[] {
  return Array.from({ length: count }, (_, i) => ({
    key: `q${i + 1}`,
    label: `${label} ${i + 1}`,
    image: `/timed/${testId}/${dir}${i + 1}.png`,
  }));
}

export const TIMED_TESTS: Record<string, TimedTest> = {
  "unit1-section-1-5": {
    id: "unit1-section-1-5",
    group: "Unit 1",
    title: "Unit 1 · Section 1.5 — Polynomial Functions & Complex Zeros",
    description:
      "10 free-response questions. You have 30 minutes. Your work auto-saves as you type and is submitted automatically when time runs out — after that the test is locked and cannot be reopened.",
    minutes: 30,
    questions: imageSet("unit1-section-1-5", "q", 10, "Question"),
  },
  "unit1b-practice-test": {
    id: "unit1b-practice-test",
    group: "Unit 1",
    title: "Unit 1B Practice Test — Transformations, Rational Functions & Models",
    description:
      "17 free-response questions in 3 parts (one answer box per part). You have 30 minutes. Your work auto-saves as you type and is submitted automatically when time runs out — after that the test is locked and cannot be reopened.",
    minutes: 30,
    questions: [
      { key: "part1", label: "Part 1: Transformations of Functions (Q1–5)", image: "/timed/unit1b-practice-test/p1.png" },
      { key: "part2", label: "Part 2: Rational Functions & Their Properties (Q6–13)", image: "/timed/unit1b-practice-test/p2.png" },
      { key: "part3", label: "Part 3: Function Models & Applications (Q14–17)", image: "/timed/unit1b-practice-test/p3.png" },
    ],
  },
  "unit1b-practice-test-2": {
    id: "unit1b-practice-test-2",
    group: "Unit 1",
    title: "Unit 1B Practice Test #2 — Speed Round",
    description:
      "A fresh set of 17 questions on the same Unit 1B topics, built to train speed. 3 parts (one answer box per part). You have 30 minutes. Your work auto-saves as you type and is submitted automatically when time runs out — after that the test is locked and cannot be reopened.",
    minutes: 30,
    questions: [
      { key: "part1", label: "Part 1: Transformations of Functions (Q1–5)", image: "/timed/unit1b-practice-test-2/p1.png" },
      { key: "part2", label: "Part 2: Rational Functions & Their Properties (Q6–13)", image: "/timed/unit1b-practice-test-2/p2.png" },
      { key: "part3", label: "Part 3: Function Models & Applications (Q14–17)", image: "/timed/unit1b-practice-test-2/p3.png" },
    ],
  },
  "unit1b-fixit-drill": {
    id: "unit1b-fixit-drill",
    group: "Unit 1",
    title: "Unit 1B Fix-It Drill — Asymptotes, Even/Odd & Transformations",
    description:
      "12 questions built from the mistakes on your last test: non-vertical asymptotes and end behavior, even and odd functions, and plugging into transformed functions. 3 parts (one answer box per part). You have 20 minutes. Your work auto-saves as you type and is submitted automatically when time runs out — after that the test is locked and cannot be reopened.",
    minutes: 20,
    questions: [
      { key: "part1", label: "Part 1: Asymptotes & End Behavior (Q1–5)", image: "/timed/unit1b-fixit-drill/p1.png" },
      { key: "part2", label: "Part 2: Even & Odd Functions (Q6–9)", image: "/timed/unit1b-fixit-drill/p2.png" },
      { key: "part3", label: "Part 3: Transformations & Graphing Habits (Q10–12)", image: "/timed/unit1b-fixit-drill/p3.png" },
    ],
  },
  "quiz-1-retake": {
    id: "quiz-1-retake",
    group: "Unit 1",
    title: "Unit 1B Quiz Retake",
    description:
      "10 free-response questions. You have 30 minutes. Your work auto-saves as you type and is submitted automatically when time runs out — after that the test is locked and cannot be reopened.",
    minutes: 30,
    questions: imageSet("quiz-1-retake", "q", 10, "Question"),
  },
  "unit2-test-1": {
    id: "unit2-test-1",
    title: "Unit 2 Test 1",
    description:
      "20 multiple-choice questions on exponential functions (Topics 2.3–2.4). Type the letter of your answer for each question and show your work on the writing pad. Quick rules: a = starting multiplier (negative flips the graph), b = growth factor (b > 1 grows, 0 < b < 1 decays), k = the floor/ceiling y = k that the curve never touches. You have 40 minutes. Your work auto-saves as you type and is submitted automatically when time runs out — after that the test is locked and cannot be reopened.",
    minutes: 40,
    questions: imageSet("unit2-test-1", "q", 20, "Question"),
  },
  "unit2-prep-exam": {
    id: "unit2-prep-exam",
    title: "Unit 2 Prep Exam",
    description:
      "20 free-response questions on Unit 2 (exponential functions, sequences, and modeling) in three parts: Part 1 Speed & Fluency, Part 2 Algebra Under Pressure, Part 3 AP-Style Reasoning & Modeling. This exam is handwritten — there is no typing box. Write ALL your work and your answers on the writing pad under each question. Rules: no calculator; give exact answers (no decimals) unless asked; and write the setup line for every problem — setup is where the AP points live. You have 40 minutes. Your work auto-saves as you write and is submitted automatically when time runs out — after that the test is locked and cannot be reopened.",
    minutes: 40,
    padOnly: true,
    questions: imageSet("unit2-prep-exam", "q", 20, "Question"),
  },
  "unit2-transformations": {
    id: "unit2-transformations",
    title: "Unit 2 — Transformations Practice",
    description:
      "12 free-response questions on transformations of exponential functions — horizontal and vertical shifts, reflections, and compressions. Show your work on the writing pad under each question and type your final answers in the box. Give exact answers. Two tools: factor the number out of x before reading a shift, and set the inside of the exponent equal to 0 and solve — that x is the horizontal shift. You have 15 minutes. Your work auto-saves as you go and is submitted automatically when time runs out — after that the test is locked and cannot be reopened.",
    minutes: 15,
    // Faryal's release: hidden from students until Sun 2026-10-18 2:00 PM CDT.
    availableAt: "2026-10-18T19:00:00.000Z",
    questions: imageSet("unit2-transformations", "q", 12, "Question"),
  },
  "unit2-graphing-samebase": {
    id: "unit2-graphing-samebase",
    title: "Unit 2 — Graphing & Same-Base Drill",
    description:
      "10 questions in three parts, built for the Exponential Function Quiz. Part A (Q1–4): sketch the graph of each exponential function on the writing pad — mark the horizontal asymptote and both intercepts — and type the characteristics in the box: HA, domain, range, increasing or decreasing, concavity, and both end-behavior limits. Part B (Q5–8): solve each equation by rewriting with the same base — show the rewrite line on the pad and type the solution in the box. Part C (Q9–10): modeling — write the equation from a table, and work a cooling model. Give exact answers. You have 25 minutes. Your work auto-saves as you go and is submitted automatically when time runs out — after that the test is locked and cannot be reopened.",
    minutes: 25,
    questions: imageSet("unit2-graphing-samebase", "q", 10, "Question"),
  },
  "exp-challenge": {
    id: "exp-challenge",
    title: "Exponential Functions — Challenge Worksheet",
    description:
      "20 free-response questions on exponential functions and equations (Unit 2): common-base rewrites, exponential equations, tables, writing equations, and one application problem. Show ALL your work on the writing pad under each question and type your final answer in the box. Give exact answers unless a decimal is requested. You have 60 minutes. Your work auto-saves and is submitted automatically when time runs out — after that the test is locked and cannot be reopened.",
    minutes: 60,
    questions: imageSet("exp-challenge", "q", 20, "Question"),
  },
  "unit2-log-manipulation": {
    id: "unit2-log-manipulation",
    title: "Unit 2 — Logarithmic Function Manipulation",
    description:
      "36 free-response questions from the Logarithmic Function Manipulation worksheet. Ex 1 (Q1–10): write each expression as a single logarithm. Ex 2 (Q11–24): expand each logarithm. Ex 3 (Q25–30): evaluate without a calculator. Ex 4 (Q31–36): use the change-of-base formula — for Q34–36 the log-ratio form counts, a decimal approx is welcome. Show your work on the writing pad under each question and type your final answer in the box. Give exact answers. You have 55 minutes. Your work auto-saves as you go and is submitted automatically when time runs out — after that the test is locked and cannot be reopened.",
    minutes: 55,
    questions: [
      { key: "q1", label: "Ex 1a — Write each logarithmic expression as a single logarithm", image: "/timed/unit2-log-manipulation/q1.png" },
      { key: "q2", label: "Ex 1b — Write as a single logarithm", image: "/timed/unit2-log-manipulation/q2.png" },
      { key: "q3", label: "Ex 1c — Write as a single logarithm", image: "/timed/unit2-log-manipulation/q3.png" },
      { key: "q4", label: "Ex 1d — Write as a single logarithm", image: "/timed/unit2-log-manipulation/q4.png" },
      { key: "q5", label: "Ex 1e — Write as a single logarithm", image: "/timed/unit2-log-manipulation/q5.png" },
      { key: "q6", label: "Ex 1f — Write as a single logarithm", image: "/timed/unit2-log-manipulation/q6.png" },
      { key: "q7", label: "Ex 1g — Write as a single logarithm", image: "/timed/unit2-log-manipulation/q7.png" },
      { key: "q8", label: "Ex 1h — Write as a single logarithm", image: "/timed/unit2-log-manipulation/q8.png" },
      { key: "q9", label: "Ex 1i — Write as a single logarithm", image: "/timed/unit2-log-manipulation/q9.png" },
      { key: "q10", label: "Ex 1j — Write as a single logarithm", image: "/timed/unit2-log-manipulation/q10.png" },
      { key: "q11", label: "Ex 2a — Expand each logarithm", image: "/timed/unit2-log-manipulation/q11.png" },
      { key: "q12", label: "Ex 2b — Expand", image: "/timed/unit2-log-manipulation/q12.png" },
      { key: "q13", label: "Ex 2c — Expand", image: "/timed/unit2-log-manipulation/q13.png" },
      { key: "q14", label: "Ex 2d — Expand", image: "/timed/unit2-log-manipulation/q14.png" },
      { key: "q15", label: "Ex 2e — Expand", image: "/timed/unit2-log-manipulation/q15.png" },
      { key: "q16", label: "Ex 2f — Expand", image: "/timed/unit2-log-manipulation/q16.png" },
      { key: "q17", label: "Ex 2g — Expand", image: "/timed/unit2-log-manipulation/q17.png" },
      { key: "q18", label: "Ex 2h — Expand", image: "/timed/unit2-log-manipulation/q18.png" },
      { key: "q19", label: "Ex 2i — Expand", image: "/timed/unit2-log-manipulation/q19.png" },
      { key: "q20", label: "Ex 2j — Expand", image: "/timed/unit2-log-manipulation/q20.png" },
      { key: "q21", label: "Ex 2k — Expand", image: "/timed/unit2-log-manipulation/q21.png" },
      { key: "q22", label: "Ex 2l — Expand", image: "/timed/unit2-log-manipulation/q22.png" },
      { key: "q23", label: "Ex 2m — Expand", image: "/timed/unit2-log-manipulation/q23.png" },
      { key: "q24", label: "Ex 2n — Expand", image: "/timed/unit2-log-manipulation/q24.png" },
      { key: "q25", label: "Ex 3.1 — Evaluate each logarithm without a calculator", image: "/timed/unit2-log-manipulation/q25.png" },
      { key: "q26", label: "Ex 3.2 — Evaluate (no calculator)", image: "/timed/unit2-log-manipulation/q26.png" },
      { key: "q27", label: "Ex 3.3 — Evaluate (no calculator)", image: "/timed/unit2-log-manipulation/q27.png" },
      { key: "q28", label: "Ex 3.4 — Evaluate (no calculator)", image: "/timed/unit2-log-manipulation/q28.png" },
      { key: "q29", label: "Ex 3.5 — Evaluate (no calculator)", image: "/timed/unit2-log-manipulation/q29.png" },
      { key: "q30", label: "Ex 3.6 — Evaluate (no calculator)", image: "/timed/unit2-log-manipulation/q30.png" },
      { key: "q31", label: "Ex 4.1 — Use the change-of-base formula to rewrite", image: "/timed/unit2-log-manipulation/q31.png" },
      { key: "q32", label: "Ex 4.2 — Use the change-of-base formula to rewrite", image: "/timed/unit2-log-manipulation/q32.png" },
      { key: "q33", label: "Ex 4.3 — Use the change-of-base formula to rewrite", image: "/timed/unit2-log-manipulation/q33.png" },
      { key: "q34", label: "Ex 4.4 — Use the change-of-base formula to evaluate", image: "/timed/unit2-log-manipulation/q34.png" },
      { key: "q35", label: "Ex 4.5 — Use the change-of-base formula to evaluate", image: "/timed/unit2-log-manipulation/q35.png" },
      { key: "q36", label: "Ex 4.6 — Use the change-of-base formula to evaluate", image: "/timed/unit2-log-manipulation/q36.png" },
    ],
  },
  "unit2-composition-functions": {
    id: "unit2-composition-functions",
    title: "Unit 2 — Composition of Functions Quiz",
    description:
      "10 free-response questions on composition of functions (Topic 2.7). Evaluate the inside function first, then use that output as the input to the outside function — order matters. Show your work on the writing pad under each question and type your final answer in the box. You have 15 minutes. Your work auto-saves as you go and is submitted automatically when time runs out — after that the test is locked and cannot be reopened.",
    minutes: 15,
    questions: [
      { key: "q1", label: "Question 1 — Find f(g(2))", image: "/timed/unit2-composition-functions/q1.png" },
      { key: "q2", label: "Question 2 — Find g(f(2))", image: "/timed/unit2-composition-functions/q2.png" },
      { key: "q3", label: "Question 3 — Find f(g(x)), simplified", image: "/timed/unit2-composition-functions/q3.png" },
      { key: "q4", label: "Question 4 — Find (g ∘ f)(x), simplified", image: "/timed/unit2-composition-functions/q4.png" },
      { key: "q5", label: "Question 5 — Find (h ∘ k)(2)", image: "/timed/unit2-composition-functions/q5.png" },
      { key: "q6", label: "Question 6 — Find (k ∘ h)(2)", image: "/timed/unit2-composition-functions/q6.png" },
      { key: "q7", label: "Question 7 — Find (p ∘ q)(1) from the table", image: "/timed/unit2-composition-functions/q7.png" },
      { key: "q8", label: "Question 8 — Find (q ∘ p)(0) from the table", image: "/timed/unit2-composition-functions/q8.png" },
      { key: "q9", label: "Question 9 — Write an equation for m(x)", image: "/timed/unit2-composition-functions/q9.png" },
      { key: "q10", label: "Question 10 — Find (f ∘ m)(3)", image: "/timed/unit2-composition-functions/q10.png" },
    ],
  },
  "unit2-log-equations": {
    id: "unit2-log-equations",
    title: "Unit 2 — Solving Logarithmic Equations",
    description:
      "18 free-response questions on solving logarithmic equations: combining logs, single-log quadratics, natural logs, same-base both sides, log = constant − log, difference of logs, quadratics in log x, and nested logs. Check every candidate against the original arguments — some quadratic roots are extraneous. Give exact answers (e-form and fractions where they arise). Show your work on the writing pad under each question and type your final answer in the box. You have 40 minutes. Your work auto-saves as you go and is submitted automatically when time runs out — after that the test is locked and cannot be reopened.",
    minutes: 40,
    questions: [
      { key: "q1", label: "Question 1 — Solve log₂(x) + log₂(x − 2) = 3", image: "/timed/unit2-log-equations/q1.png" },
      { key: "q2", label: "Question 2 — Solve log₃(x) + log₃(x + 6) = 3", image: "/timed/unit2-log-equations/q2.png" },
      { key: "q3", label: "Question 3 — Solve log₅(x² + 2x + 10) = 2", image: "/timed/unit2-log-equations/q3.png" },
      { key: "q4", label: "Question 4 — Solve log₃(x² − 4x + 12) = 2", image: "/timed/unit2-log-equations/q4.png" },
      { key: "q5", label: "Question 5 — Solve ln(2x + 1) = 3", image: "/timed/unit2-log-equations/q5.png" },
      { key: "q6", label: "Question 6 — Solve ln(4x − 3) = 2", image: "/timed/unit2-log-equations/q6.png" },
      { key: "q7", label: "Question 7 — Solve log₅(3x + 1) = log₅(2x + 9)", image: "/timed/unit2-log-equations/q7.png" },
      { key: "q8", label: "Question 8 — Solve log₂(4x − 5) = log₂(x + 7)", image: "/timed/unit2-log-equations/q8.png" },
      { key: "q9", label: "Question 9 — Solve log₂(x + 1) = 3 − log₂(x + 3)", image: "/timed/unit2-log-equations/q9.png" },
      { key: "q10", label: "Question 10 — Solve log₄(x + 2) = 2 − log₄(x + 2)", image: "/timed/unit2-log-equations/q10.png" },
      { key: "q11", label: "Question 11 — Solve log₂(3x + 1) − log₂(x − 1) = 2", image: "/timed/unit2-log-equations/q11.png" },
      { key: "q12", label: "Question 12 — Solve log₄(x + 9) = 2 + log₄(x − 3)", image: "/timed/unit2-log-equations/q12.png" },
      { key: "q13", label: "Question 13 — Solve (log x)² = 36", image: "/timed/unit2-log-equations/q13.png" },
      { key: "q14", label: "Question 14 — Solve (log₂ x)² = 25", image: "/timed/unit2-log-equations/q14.png" },
      { key: "q15", label: "Question 15 — Solve log(x³) = (log x)²", image: "/timed/unit2-log-equations/q15.png" },
      { key: "q16", label: "Question 16 — Solve log₂(x²) = (log₂ x)²", image: "/timed/unit2-log-equations/q16.png" },
      { key: "q17", label: "Question 17 — Solve log₂(log₃ x) = 2", image: "/timed/unit2-log-equations/q17.png" },
      { key: "q18", label: "Question 18 — Solve log₂(log₂ x) = 3", image: "/timed/unit2-log-equations/q18.png" },
    ],
  },
  "unit2-log-functions-part1": {
    id: "unit2-log-functions-part1",
    title: "Unit 2 — Logarithmic Functions, Part 1 (Written)",
    description:
      "25 free-response questions on logarithmic functions (Topics 2.10 and 2.11): log tables and patterns, end behavior, domain and range, transformations, inverses, equations, and applications. Show your work on the writing pad under each question and type your final answer in the box — sketch graphs on the pad for the Section D questions. You have 60 minutes. Your work auto-saves as you go and is submitted automatically when time runs out — after that the test is locked and cannot be reopened.",
    minutes: 60,
    questions: imageSet("unit2-log-functions-part1", "q", 25, "Question"),
  },
  "unit2-log-functions-part2-sprint": {
    id: "unit2-log-functions-part2-sprint",
    title: "Unit 2 — Logarithmic Functions, Part 2 (Multiple-Select)",
    description:
      "20 multiple-select questions on logarithmic functions (Topics 2.10 and 2.11) — choose ALL correct options for each question. Tap the letters to choose them, or type them in the box (for example: A, B, D). You have 20 minutes. Your work auto-saves as you go and is submitted automatically when time runs out — after that the test is locked and cannot be reopened.",
    minutes: 20,
    choiceLetters: ["A", "B", "C", "D", "E"],
    questions: imageSet("unit2-log-functions-part2-sprint", "q", 20, "Question"),
  },
  "log-warmup-oct30": {
    id: "log-warmup-oct30",
    title: "Log Warm Up — Oct 30",
    description:
      "32 free-response warm-up questions on logarithms: convert each logarithmic equation to exponential form and find the missing value, then three applications — sound intensity in decibels, earthquake magnitude, and pH — followed by logarithm-to-exponential form (Q7–12), exponential-to-logarithmic form (Q13–18), logarithm evaluation (Q19–26), and finding inverses (Q27–32). Show your work on the writing pad under each question and type your final answer in the box. You have 40 minutes. Your work auto-saves as you go and is submitted automatically when time runs out — after that the test is locked and cannot be reopened.",
    minutes: 40,
    questions: imageSet("log-warmup-oct30", "q", 32, "Question"),
  },
  "log-inequalities-nov3": {
    id: "log-inequalities-nov3",
    title: "Unit 2 — Solving Logarithmic Inequalities — Nov 3, 2026",
    description:
      "10 free-response questions on solving logarithmic inequalities, in three parts — Part A: comparing two logarithms (Q1–3), Part B: logarithms greater than or less than zero (Q4–6), Part C: domain restrictions and intersections (Q7–10). Write both domain conditions first, then drop the log (base greater than 1, direction kept) and intersect with the domain. Give every answer in interval notation. Show your work on the writing pad under each question and type your final answer in the box. You have 45 minutes. Your work auto-saves as you go and is submitted automatically when time runs out — after that the test is locked and cannot be reopened.",
    minutes: 45,
    questions: [
      { key: "q1", label: "Part A · Question 1 — log(x + 2) > log(3x − 4). Find all values of x, in interval notation.", image: "/timed/log-inequalities-nov3/q1.png" },
      { key: "q2", label: "Part A · Question 2 — ln(x² + 4) > ln(5x − 6). Find all values of x. Remember to check the domain.", image: "/timed/log-inequalities-nov3/q2.png" },
      { key: "q3", label: "Part A · Question 3 — log(x² − 5x + 6) < log(x + 2). Find all values of x, in interval notation.", image: "/timed/log-inequalities-nov3/q3.png" },
      { key: "q4", label: "Part B · Question 4 — f(x) = log(x² − 7x + 10). Find all values of x for which f(x) > 0.", image: "/timed/log-inequalities-nov3/q4.png" },
      { key: "q5", label: "Part B · Question 5 — g(x) = log(x² − 2x − 8) − log(x + 2). Find all values of x for which g(x) > 0.", image: "/timed/log-inequalities-nov3/q5.png" },
      { key: "q6", label: "Part B · Question 6 — h(x) = ln(x² − 4) − ln(x − 1). Find all values of x for which h(x) < 0.", image: "/timed/log-inequalities-nov3/q6.png" },
      { key: "q7", label: "Part C · Question 7 — f(x) = ln(x² − 3x − 4) − ln(x + 2). Find all values of x for which f(x) > 0.", image: "/timed/log-inequalities-nov3/q7.png" },
      { key: "q8", label: "Part C · Question 8 — g(x) = ln(x² + 2x − 8), h(x) = ln(3x + 4). Find all values of x for which g(x) < h(x).", image: "/timed/log-inequalities-nov3/q8.png" },
      { key: "q9", label: "Part C · Question 9 — p(x) = log(x² + 3x + 1) − log(2x + 5). Find all values of x for which p(x) > 0.", image: "/timed/log-inequalities-nov3/q9.png" },
      { key: "q10", label: "Part C · Question 10 — f(x) = ln(x² − 5x + 4), g(x) = ln(2x − 2). Find all values of x for which f(x) > g(x).", image: "/timed/log-inequalities-nov3/q10.png" },
    ],
  },
  "log-properties-nov3": {
    id: "log-properties-nov3",
    title: "Unit 2 — Logarithm Properties Practice — Nov 5, 2026",
    description:
      "25 free-response questions on logarithm properties, in four parts — Part 1: expanding logarithms (Q1–6), Part 2: condensing logarithms (Q7–12), Part 3: evaluating logarithms without a calculator (Q13–19), Part 4: rewriting logs in terms of given variables (Q20–25). Assume all variables are positive unless a domain is given. Show your work on the writing pad under each question and type your final answer in the box. You have 50 minutes. Your work auto-saves as you go and is submitted automatically when time runs out — after that the test is locked and cannot be reopened.",
    minutes: 50,
    questions: [
      { key: "q1", label: "Part 1 · Question 1 — Expand: log₅(25x²√y). Evaluate any logs of numbers.", image: "/timed/log-properties-nov3/q1.png" },
      { key: "q2", label: "Part 1 · Question 2 — Expand: ln(e⁵√x / y³). Evaluate any logs of numbers.", image: "/timed/log-properties-nov3/q2.png" },
      { key: "q3", label: "Part 1 · Question 3 — Expand: log₃(∛((x−2)²/(9x⁴))), x > 2. Evaluate any logs of numbers.", image: "/timed/log-properties-nov3/q3.png" },
      { key: "q4", label: "Part 1 · Question 4 — Expand: log((x²−9)/(x²(x+1)³)), x > 3. Evaluate any logs of numbers.", image: "/timed/log-properties-nov3/q4.png" },
      { key: "q5", label: "Part 1 · Question 5 — Expand: ln(√(x²−16)/(x+4)²), x > 4. Evaluate any logs of numbers.", image: "/timed/log-properties-nov3/q5.png" },
      { key: "q6", label: "Part 1 · Question 6 — Expand: log₂(16x³/√(8y⁵)). Evaluate any logs of numbers.", image: "/timed/log-properties-nov3/q6.png" },
      { key: "q7", label: "Part 2 · Question 7 — Condense to a single logarithm: 3log₄x − (1/2)log₄y + 2. Simplify fully.", image: "/timed/log-properties-nov3/q7.png" },
      { key: "q8", label: "Part 2 · Question 8 — Condense to a single logarithm: 2ln(x+3) − ln(x²−9) + lnx, x > 3. Simplify fully.", image: "/timed/log-properties-nov3/q8.png" },
      { key: "q9", label: "Part 2 · Question 9 — Condense to a single logarithm: (1/3)[2log₆x + log₆(x+2)] − 2log₆z. Simplify fully.", image: "/timed/log-properties-nov3/q9.png" },
      { key: "q10", label: "Part 2 · Question 10 — Condense to a single logarithm: ln5 + 3lnx − 1. Simplify fully.", image: "/timed/log-properties-nov3/q10.png" },
      { key: "q11", label: "Part 2 · Question 11 — Condense to a single logarithm: log₂(x²−4) − log₂(x−2) + 3, x > 2. Simplify fully.", image: "/timed/log-properties-nov3/q11.png" },
      { key: "q12", label: "Part 2 · Question 12 — Condense to a single logarithm: 5log₇x − 2[log₇y + 3log₇z]. Simplify fully.", image: "/timed/log-properties-nov3/q12.png" },
      { key: "q13", label: "Part 3 · Question 13 — Evaluate without a calculator: log₉27 + log₂₇9. Show your work.", image: "/timed/log-properties-nov3/q13.png" },
      { key: "q14", label: "Part 3 · Question 14 — Evaluate without a calculator: log₄32 − log₈16. Show your work.", image: "/timed/log-properties-nov3/q14.png" },
      { key: "q15", label: "Part 3 · Question 15 — Evaluate without a calculator: log₅40 + log₅75 − log₅24. Show your work.", image: "/timed/log-properties-nov3/q15.png" },
      { key: "q16", label: "Part 3 · Question 16 — Evaluate without a calculator: log₃54 − log₃2 + log₉81. Show your work.", image: "/timed/log-properties-nov3/q16.png" },
      { key: "q17", label: "Part 3 · Question 17 — Evaluate without a calculator: log_{1/2}8 + log₈(1/4). Show your work.", image: "/timed/log-properties-nov3/q17.png" },
      { key: "q18", label: "Part 3 · Question 18 — Evaluate without a calculator: e^{2ln3 − ln6}. Show your work.", image: "/timed/log-properties-nov3/q18.png" },
      { key: "q19", label: "Part 3 · Question 19 — Evaluate without a calculator: log₃(log₂512). Show your work.", image: "/timed/log-properties-nov3/q19.png" },
      { key: "q20", label: "Part 4 · Question 20 — log₆2 = a, log₆5 = b. Find log₆(50/3) in terms of a and b.", image: "/timed/log-properties-nov3/q20.png" },
      { key: "q21", label: "Part 4 · Question 21 — log₇2 = p, log₇3 = q. Find log₇(36/√14) in terms of p and q.", image: "/timed/log-properties-nov3/q21.png" },
      { key: "q22", label: "Part 4 · Question 22 — ln2 = a, ln3 = b. Find ln(18/(e²√2)) in terms of a and b.", image: "/timed/log-properties-nov3/q22.png" },
      { key: "q23", label: "Part 4 · Question 23 — log₂3 = k. Find log₉8 + log₈9 in terms of k.", image: "/timed/log-properties-nov3/q23.png" },
      { key: "q24", label: "Part 4 · Question 24 — log_b P = A, log_b Q = B. Find log_b(b⁴∛(P²/Q)) in terms of A and B.", image: "/timed/log-properties-nov3/q24.png" },
      { key: "q25", label: "Part 4 · Question 25 — log₁₂3 = m. Find log₁₂(16/27) in terms of m.", image: "/timed/log-properties-nov3/q25.png" },
    ],
  },
  "change-of-base-nov3": {
    id: "change-of-base-nov3",
    title: "Change of Base Exercise — Nov 3, 2026",
    description:
      "15 free-response questions on evaluating exponential and logarithmic expressions without a calculator: change of base in disguise — same-base powers, fractional bases, natural logs, and logs of 1 and of powers. No calculators allowed. Show your work on the writing pad under each question and type your final answer in the box. You have 20 minutes. Your work auto-saves as you go and is submitted automatically when time runs out — after that the test is locked and cannot be reopened.",
    minutes: 20,
    questions: [
      { key: "q1", label: "Question 1 — Evaluate without a calculator: log₉27.", image: "/timed/change-of-base-nov3/q1.png" },
      { key: "q2", label: "Question 2 — Evaluate without a calculator: log₆36.", image: "/timed/change-of-base-nov3/q2.png" },
      { key: "q3", label: "Question 3 — Evaluate without a calculator: log₅5⁴.", image: "/timed/change-of-base-nov3/q3.png" },
      { key: "q4", label: "Question 4 — Evaluate without a calculator: ln1.", image: "/timed/change-of-base-nov3/q4.png" },
      { key: "q5", label: "Question 5 — Evaluate without a calculator: log₄64.", image: "/timed/change-of-base-nov3/q5.png" },
      { key: "q6", label: "Question 6 — Evaluate without a calculator: log₈4.", image: "/timed/change-of-base-nov3/q6.png" },
      { key: "q7", label: "Question 7 — Evaluate without a calculator: log₉(1/3).", image: "/timed/change-of-base-nov3/q7.png" },
      { key: "q8", label: "Question 8 — Evaluate without a calculator: ln e^√5.", image: "/timed/change-of-base-nov3/q8.png" },
      { key: "q9", label: "Question 9 — Evaluate without a calculator: log_{1/9}27.", image: "/timed/change-of-base-nov3/q9.png" },
      { key: "q10", label: "Question 10 — Evaluate without a calculator: log100.", image: "/timed/change-of-base-nov3/q10.png" },
      { key: "q11", label: "Question 11 — Evaluate without a calculator: log_{1/2}16.", image: "/timed/change-of-base-nov3/q11.png" },
      { key: "q12", label: "Question 12 — Evaluate without a calculator: log₃₆6.", image: "/timed/change-of-base-nov3/q12.png" },
      { key: "q13", label: "Question 13 — Evaluate without a calculator: log₄16.", image: "/timed/change-of-base-nov3/q13.png" },
      { key: "q14", label: "Question 14 — Evaluate without a calculator: log₈2.", image: "/timed/change-of-base-nov3/q14.png" },
      { key: "q15", label: "Question 15 — Evaluate without a calculator: log_{1/3}27.", image: "/timed/change-of-base-nov3/q15.png" },
    ],
  },
  "precalc-quiz-unit2": {
    id: "precalc-quiz-unit2",
    title: "Precalculus Quiz — Unit 2",
    description:
      "Untimed demo quiz copied from your NotebookLM “Precalculus Quiz”: 15 multiple-choice questions on composite functions, inverses, exponentials, and logarithms — including three select-all-that-apply questions. Click an answer for instant feedback, a hint if you want one, and an explanation once you answer. The 30-minute mark is a target only — the timer never locks, so take your time and press Submit when you're done. Your actual time is recorded.",
    minutes: 30,
    softTimer: true,
    questions: Array.from({ length: 15 }, (_, i) => ({
      key: `q${i + 1}`,
      label: `Question ${i + 1}`,
      image: "",
    })),
    mcq: precalcQuizUnit2,
  },
  "precalc-practice-test-unit2": {
    id: "precalc-practice-test-unit2",
    title: "Precalculus Practice Test — Unit 2 — Nov 10, 2026",
    description:
      "Practice test, the parallel form of the Precalculus Quiz — Unit 2: the same 15 topics in the same order, all new numbers and functions — 15 multiple-choice questions on composite functions, inverses, exponentials, and logarithms, including three select-all-that-apply questions. Click an answer for instant feedback, a hint if you want one, and an explanation once you answer. You have 25 minutes. The test is submitted automatically when time runs out — after that it is locked and cannot be reopened.",
    minutes: 25,
    questions: Array.from({ length: 15 }, (_, i) => ({
      key: `q${i + 1}`,
      label: `Question ${i + 1}`,
      image: "",
    })),
    mcq: precalcPracticeTestUnit2,
  },
  "exp-log-quiz-nov16": {
    id: "exp-log-quiz-nov16",
    title: "Exponential & Logarithmic Equations Quiz — Nov 16, 2026",
    description:
      "The NotebookLM “Exponential and Logarithmic Equations Mastery” quiz: 12 multiple-choice questions on exponential and logarithmic equations and inequalities — including four select-all-that-apply questions. Click an answer for instant feedback, a hint if you want one, and an explanation once you answer. You have 20 minutes. The test is submitted automatically when time runs out — after that it is locked and cannot be reopened.",
    minutes: 20,
    questions: Array.from({ length: 12 }, (_, i) => ({
      key: `q${i + 1}`,
      label: `Question ${i + 1}`,
      image: "",
    })),
    mcq: expLogQuizNov16,
  },
  "exp-log-20q-nov15": {
    id: "exp-log-20q-nov15",
    title: "Exponential & Logarithmic Equations — Nov 15, 2026",
    description:
      "20 free-response questions on exponential and logarithmic equations and inequalities (Topic 2.13): logarithmic equations, exponential equations, applications, inequalities, and inverses. Show your work on the writing pad under each question and type your final answer in the box. Give exact answers, with decimals rounded as asked. You may use a calculator. You have 60 minutes. Your work auto-saves as you go and is submitted automatically when time runs out — after that the test is locked and cannot be reopened.",
    minutes: 60,
    questions: [
      { key: "q1", label: "Question 1 — Logarithmic Equations", image: "/timed/exp-log-20q-nov15/q1.png" },
      { key: "q2", label: "Question 2 — Logarithmic Equations", image: "/timed/exp-log-20q-nov15/q2.png" },
      { key: "q3", label: "Question 3 — Logarithmic Equations", image: "/timed/exp-log-20q-nov15/q3.png" },
      { key: "q4", label: "Question 4 — Logarithmic Equations", image: "/timed/exp-log-20q-nov15/q4.png" },
      { key: "q5", label: "Question 5 — Logarithmic Equations", image: "/timed/exp-log-20q-nov15/q5.png" },
      { key: "q6", label: "Question 6 — Exponential Equations", image: "/timed/exp-log-20q-nov15/q6.png" },
      { key: "q7", label: "Question 7 — Exponential Equations", image: "/timed/exp-log-20q-nov15/q7.png" },
      { key: "q8", label: "Question 8 — Exponential Equations", image: "/timed/exp-log-20q-nov15/q8.png" },
      { key: "q9", label: "Question 9 — Exponential Equations", image: "/timed/exp-log-20q-nov15/q9.png" },
      { key: "q10", label: "Question 10 — Exponential Equations", image: "/timed/exp-log-20q-nov15/q10.png" },
      { key: "q11", label: "Question 11 — Exponential Equations", image: "/timed/exp-log-20q-nov15/q11.png" },
      { key: "q12", label: "Question 12 — Applications", image: "/timed/exp-log-20q-nov15/q12.png" },
      { key: "q13", label: "Question 13 — Applications", image: "/timed/exp-log-20q-nov15/q13.png" },
      { key: "q14", label: "Question 14 — Applications", image: "/timed/exp-log-20q-nov15/q14.png" },
      { key: "q15", label: "Question 15 — Applications", image: "/timed/exp-log-20q-nov15/q15.png" },
      { key: "q16", label: "Question 16 — Inequalities", image: "/timed/exp-log-20q-nov15/q16.png" },
      { key: "q17", label: "Question 17 — Inequalities", image: "/timed/exp-log-20q-nov15/q17.png" },
      { key: "q18", label: "Question 18 — Inequalities", image: "/timed/exp-log-20q-nov15/q18.png" },
      { key: "q19", label: "Question 19 — Inequalities", image: "/timed/exp-log-20q-nov15/q19.png" },
      { key: "q20", label: "Question 20 — Inverses", image: "/timed/exp-log-20q-nov15/q20.png" },
    ],
  },
  "sequences-quiz-dec4": {
    id: "sequences-quiz-dec4",
    group: "Unit 3",
    title: "Unit 3 — Sequences Quiz",
    description:
      "10 questions on sequences, arithmetic sequences, factorials, series, and sigma notation (AP 2.1–2.2): five select-all-that-apply and five free-response. For the select-all questions, type the numbers of all correct options; for the free-response questions, show your work on the writing pad under each question and type your final answer in the box. You have 30 minutes. Your work auto-saves as you go and is submitted automatically when time runs out — after that the test is locked and cannot be reopened.",
    minutes: 30,
    questions: [
      { key: "q1", label: "Question 1 — Select all that apply", image: "/timed/sequences-quiz-dec4/q1.png" },
      { key: "q2", label: "Question 2 — Free response", image: "/timed/sequences-quiz-dec4/q2.png" },
      { key: "q3", label: "Question 3 — Select all that apply", image: "/timed/sequences-quiz-dec4/q3.png" },
      { key: "q4", label: "Question 4 — Free response", image: "/timed/sequences-quiz-dec4/q4.png" },
      { key: "q5", label: "Question 5 — Select all that apply", image: "/timed/sequences-quiz-dec4/q5.png" },
      { key: "q6", label: "Question 6 — Free response", image: "/timed/sequences-quiz-dec4/q6.png" },
      { key: "q7", label: "Question 7 — Select all that apply", image: "/timed/sequences-quiz-dec4/q7.png" },
      { key: "q8", label: "Question 8 — Free response", image: "/timed/sequences-quiz-dec4/q8.png" },
      { key: "q9", label: "Question 9 — Select all that apply", image: "/timed/sequences-quiz-dec4/q9.png" },
      { key: "q10", label: "Question 10 — Free response", image: "/timed/sequences-quiz-dec4/q10.png" },
    ],
  },
  "sequences-geometric-quiz-dec8": {
    id: "sequences-geometric-quiz-dec8",
    group: "Unit 3",
    title: "Unit 3 — Geometric Sequences & Series Quiz",
    description:
      "10 questions on geometric sequences and series (AP 2.1–2.2): geometric sequences, finite and infinite geometric sums, sigma notation for geometric series, and geometric means — five select-all-that-apply and five free-response. For the select-all questions, type the numbers of all correct options; for the free-response questions, show your work on the writing pad under each question and type your final answer in the box. You have 30 minutes. Your work auto-saves as you go and is submitted automatically when time runs out — after that the test is locked and cannot be reopened.",
    minutes: 30,
    questions: [
      { key: "q1", label: "Question 1 — Select all that apply", image: "/timed/sequences-geometric-quiz-dec8/q1.png" },
      { key: "q2", label: "Question 2 — Free response", image: "/timed/sequences-geometric-quiz-dec8/q2.png" },
      { key: "q3", label: "Question 3 — Select all that apply", image: "/timed/sequences-geometric-quiz-dec8/q3.png" },
      { key: "q4", label: "Question 4 — Free response", image: "/timed/sequences-geometric-quiz-dec8/q4.png" },
      { key: "q5", label: "Question 5 — Select all that apply", image: "/timed/sequences-geometric-quiz-dec8/q5.png" },
      { key: "q6", label: "Question 6 — Free response", image: "/timed/sequences-geometric-quiz-dec8/q6.png" },
      { key: "q7", label: "Question 7 — Select all that apply", image: "/timed/sequences-geometric-quiz-dec8/q7.png" },
      { key: "q8", label: "Question 8 — Free response", image: "/timed/sequences-geometric-quiz-dec8/q8.png" },
      { key: "q9", label: "Question 9 — Select all that apply", image: "/timed/sequences-geometric-quiz-dec8/q9.png" },
      { key: "q10", label: "Question 10 — Free response", image: "/timed/sequences-geometric-quiz-dec8/q10.png" },
    ],
  },
  "sequences-series-q12-36": {
    id: "sequences-series-q12-36",
    group: "Unit 3",
    title: "Unit 3 — Arithmetic & Geometric Sequences & Series",
    description:
      "25 questions on arithmetic and geometric sequences and series (AP 2.1–2.2): evaluating arithmetic and geometric series, sigma notation, finite and infinite geometric sums, and missing terms. All free-response — show your work on the writing pad under each question and type your final answer in the box. You have 40 minutes. Your work auto-saves as you go and is submitted automatically when time runs out — after that the test is locked and cannot be reopened.",
    minutes: 40,
    questions: [
      { key: "q1", label: "Question 1 — Free response", image: "/timed/sequences-series-q12-36/q1.png" },
      { key: "q2", label: "Question 2 — Free response", image: "/timed/sequences-series-q12-36/q2.png" },
      { key: "q3", label: "Question 3 — Free response", image: "/timed/sequences-series-q12-36/q3.png" },
      { key: "q4", label: "Question 4 — Free response", image: "/timed/sequences-series-q12-36/q4.png" },
      { key: "q5", label: "Question 5 — Free response", image: "/timed/sequences-series-q12-36/q5.png" },
      { key: "q6", label: "Question 6 — Free response", image: "/timed/sequences-series-q12-36/q6.png" },
      { key: "q7", label: "Question 7 — Free response", image: "/timed/sequences-series-q12-36/q7.png" },
      { key: "q8", label: "Question 8 — Free response", image: "/timed/sequences-series-q12-36/q8.png" },
      { key: "q9", label: "Question 9 — Free response", image: "/timed/sequences-series-q12-36/q9.png" },
      { key: "q10", label: "Question 10 — Free response", image: "/timed/sequences-series-q12-36/q10.png" },
      { key: "q11", label: "Question 11 — Free response", image: "/timed/sequences-series-q12-36/q11.png" },
      { key: "q12", label: "Question 12 — Free response", image: "/timed/sequences-series-q12-36/q12.png" },
      { key: "q13", label: "Question 13 — Free response", image: "/timed/sequences-series-q12-36/q13.png" },
      { key: "q14", label: "Question 14 — Free response", image: "/timed/sequences-series-q12-36/q14.png" },
      { key: "q15", label: "Question 15 — Free response", image: "/timed/sequences-series-q12-36/q15.png" },
      { key: "q16", label: "Question 16 — Free response", image: "/timed/sequences-series-q12-36/q16.png" },
      { key: "q17", label: "Question 17 — Free response", image: "/timed/sequences-series-q12-36/q17.png" },
      { key: "q18", label: "Question 18 — Free response", image: "/timed/sequences-series-q12-36/q18.png" },
      { key: "q19", label: "Question 19 — Free response", image: "/timed/sequences-series-q12-36/q19.png" },
      { key: "q20", label: "Question 20 — Free response", image: "/timed/sequences-series-q12-36/q20.png" },
      { key: "q21", label: "Question 21 — Free response", image: "/timed/sequences-series-q12-36/q21.png" },
      { key: "q22", label: "Question 22 — Free response", image: "/timed/sequences-series-q12-36/q22.png" },
      { key: "q23", label: "Question 23 — Free response", image: "/timed/sequences-series-q12-36/q23.png" },
      { key: "q24", label: "Question 24 — Free response", image: "/timed/sequences-series-q12-36/q24.png" },
      { key: "q25", label: "Question 25 — Free response", image: "/timed/sequences-series-q12-36/q25.png" },
    ],
  },
  "growth-decay-drill-1": {
    id: "growth-decay-drill-1",
    group: "Unit 1",
    title: "Growth / Decay Drill — Set 1",
    description:
      "Speed drill: 10 multiple-choice questions on growth, decay, increasing/decreasing, and concavity. Rules: type comes from a and b; concavity comes from the sign of a only; a negative a is NEITHER growth nor decay — and clean up the exponent first (3^(−x) is (1/3)^x). Click the correct answer — you get instant feedback on every question, plus a hint if you want one and an explanation once you answer. No writing needed. Target time is 10 minutes, but the timer will NOT lock or auto-submit — keep going if you need to and press Submit when you're done. Your actual time is recorded.",
    minutes: 10,
    softTimer: true,
    questions: imageSet("growth-decay-drill-1", "q", 10, "Question"),
    mcq: growthDecayDrill1,
  },
  "growth-decay-drill-2": {
    id: "growth-decay-drill-2",
    group: "Unit 1",
    title: "Growth / Decay Drill — Set 2",
    description:
      "Speed drill, second set: 10 fresh multiple-choice questions on growth, decay, increasing/decreasing, and concavity — same rules as Set 1 (type from a and b, concavity from the sign of a only, negative a is NEITHER, clean up the exponent first). Click the correct answer — you get instant feedback on every question, plus a hint if you want one and an explanation once you answer. No writing needed. Target time is 10 minutes, but the timer will NOT lock or auto-submit — keep going if you need to and press Submit when you're done. Your actual time is recorded.",
    minutes: 10,
    softTimer: true,
    questions: imageSet("growth-decay-drill-2", "q", 10, "Question"),
    mcq: growthDecayDrill2,
  },
  "growth-decay-drill-3": {
    id: "growth-decay-drill-3",
    group: "Unit 1",
    title: "Growth / Decay Drill — Set 3 (Asymptote & Range)",
    description:
      "Speed drill, third set: 22 multiple-choice questions on horizontal asymptotes, range, and end behavior of exponential functions — including negative-a functions (the range can run DOWNWARD from the asymptote), shifts, comparing two functions' directions, reading the trend from f(0) and f(1), and describing how a function behaves as x grows large in either direction, with extra practice on negative-a end behavior. Click the correct answer — you get instant feedback on every question, plus a hint if you want one and an explanation once you answer. No writing needed. Target time is 10 minutes, but the timer will NOT lock or auto-submit — keep going if you need to and press Submit when you're done. Your actual time is recorded.",
    minutes: 10,
    softTimer: true,
    questions: imageSet("growth-decay-drill-3", "q", 22, "Question"),
    mcq: growthDecayDrill3,
  },
  "growth-decay-drill-4": {
    id: "growth-decay-drill-4",
    group: "Unit 1",
    title: "Growth / Decay Drill — Set 4 (Negative a)",
    description:
      "Speed drill, fourth set: 15 multiple-choice questions built entirely on the negative-a cases — the ones that flip every shortcut. With a < 0 the type is NEITHER growth nor decay, the direction reverses, the range can run DOWNWARD from the asymptote, and the dive to −∞ can hide at either end. Plus exponent clean-ups with a negative a, reading direction from f(0) and f(1), and one context question. Click the correct answer — you get instant feedback on every question, plus a hint if you want one and an explanation once you answer. No writing needed. Target time is 10 minutes, but the timer will NOT lock or auto-submit — keep going if you need to and press Submit when you're done. Your actual time is recorded.",
    minutes: 10,
    softTimer: true,
    questions: imageSet("growth-decay-drill-4", "q", 15, "Question"),
    mcq: growthDecayDrill4,
  },
};

export function timedTestById(id: string): TimedTest | null {
  return TIMED_TESTS[id] ?? null;
}

export function timedTestList(): TimedTest[] {
  const now = Date.now();
  return Object.values(TIMED_TESTS).filter(
    (t) => !t.availableAt || new Date(t.availableAt).getTime() <= now
  );
}

export function isTestReleased(test: TimedTest): boolean {
  return !test.availableAt || new Date(test.availableAt).getTime() <= Date.now();
}
