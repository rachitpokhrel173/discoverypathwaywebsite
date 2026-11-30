import type { Question } from "@/data/ielts/types";

/** Lower-case, trim, drop a leading currency sign and trailing punctuation. */
export function normaliseAnswer(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[‘’]/g, "'")
    .replace(/^[£$€]\s*/, "")
    .replace(/[.,;:!?]+$/, "")
    .replace(/\s+/g, " ");
}

/** Spaces and hyphens don't change the answer: "RC-204" = "rc 204" = "rc204". */
function compact(value: string): string {
  return normaliseAnswer(value).replace(/[\s-]+/g, "");
}

export function isCorrect(question: Question, given: string | undefined): boolean {
  if (!given || !given.trim()) return false;
  const g = compact(given);
  return [question.answer, ...(question.accept ?? [])].some((a) => compact(a) === g);
}

export function scoreAnswers(questions: Question[], answers: Record<number, string>): number {
  return questions.filter((q) => isCorrect(q, answers[q.n])).length;
}

/* Approximate raw-score → band conversions published for practice use.
   Each real test version has its own official table. */
const LISTENING_TABLE: [number, number][] = [
  [39, 9], [37, 8.5], [35, 8], [32, 7.5], [30, 7], [26, 6.5], [23, 6], [18, 5.5],
  [16, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5], [2, 2], [1, 1],
];
const ACADEMIC_READING_TABLE: [number, number][] = [
  [39, 9], [37, 8.5], [35, 8], [33, 7.5], [30, 7], [27, 6.5], [23, 6], [19, 5.5],
  [15, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5], [2, 2], [1, 1],
];

function lookup(table: [number, number][], raw: number): number {
  return table.find(([min]) => raw >= min)?.[1] ?? 0;
}

export const listeningBand = (raw: number) => lookup(LISTENING_TABLE, raw);
export const readingBand = (raw: number) => lookup(ACADEMIC_READING_TABLE, raw);

/** IELTS rounding: to the nearest half band, with .25 and .75 rounding up. */
export function roundBand(value: number): number {
  return Math.min(9, Math.max(0, Math.round(value * 2) / 2));
}

/** Overall band: the mean of the four section bands, IELTS-rounded. */
export function overallBand(bands: number[]): number {
  return roundBand(bands.reduce((a, b) => a + b, 0) / bands.length);
}

export function formatBand(band: number): string {
  return band.toFixed(1);
}

export function countWords(text: string): number {
  const words = text.trim().match(/\S+/g);
  return words ? words.length : 0;
}
