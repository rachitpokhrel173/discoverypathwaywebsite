/* Shared shapes for the IELTS mock test content and results. */

export type QuestionType = "tfng" | "ynng" | "mcq" | "select" | "completion";

export interface Question {
  n: number;
  type: QuestionType;
  /** For completion questions, "______" marks where the answer goes. */
  prompt: string;
  /** MCQ options, each starting with its letter: "A. ..." */
  options?: string[];
  answer: string;
  /** Other spellings or forms that also score. */
  accept?: string[];
  explanation?: string;
  skill: string;
}

export interface QuestionGroup {
  /** e.g. "Questions 1–5" is derived; this is the task heading. */
  title: string;
  instructions: string;
  questions: Question[];
  /** Choices for "select" questions (headings, paragraph letters, word bank). */
  choices?: { value: string; label: string }[];
  /** Shown as a boxed list above the questions (headings, word bank). */
  box?: { title: string; items: string[] };
  /** A worked example shown above the questions. */
  example?: string;
}

export interface ReadingPassage {
  id: number;
  title: string;
  paragraphs: { label: string; text: string }[];
  groups: QuestionGroup[];
}

export interface Speaker {
  name: string;
  voice: "male" | "female";
}

export interface ListeningPart {
  id: number;
  title: string;
  context: string;
  speakers: Record<string, Speaker>;
  lines: { speaker: string; text: string }[];
  groups: QuestionGroup[];
}

export interface ChartSeries {
  name: string;
  values: number[];
}

export interface WritingTask1 {
  prompt: string;
  chart: {
    title: string;
    xLabels: string[];
    yLabel: string;
    yMax: number;
    series: ChartSeries[];
  };
  minWords: number;
  suggestedMinutes: number;
}

export interface WritingTask2 {
  prompt: string;
  minWords: number;
  suggestedMinutes: number;
}

export interface SpeakingPrompt {
  id: string;
  part: 1 | 2 | 3;
  question: string;
  /** Seconds before recording stops on its own. */
  maxSeconds: number;
}

export interface CueCard {
  topic: string;
  points: string[];
  closing: string;
}

/* ---------------------------- results ---------------------------- */

export interface ObjectiveResult {
  answers: Record<number, string>;
  raw: number;
  band: number;
  finishedAt: string;
}

export interface CriterionScore {
  criterion: string;
  band: number;
  comment: string;
}

export interface TaskAssessment {
  band: number;
  criteria: CriterionScore[];
  strengths: string[];
  improvements: string[];
}

export interface WritingAssessment {
  band: number;
  summary: string;
  task1: TaskAssessment;
  task2: TaskAssessment;
}

export interface SpeakingAssessment extends TaskAssessment {
  summary: string;
}

export interface WritingResult {
  task1: string;
  task2: string;
  finishedAt: string;
  assessment?: WritingAssessment;
}

export interface SpeakingAnswer {
  id: string;
  part: 1 | 2 | 3;
  question: string;
  transcript: string;
  seconds: number;
}

export interface SpeakingResult {
  answers: SpeakingAnswer[];
  finishedAt: string;
  assessment?: SpeakingAssessment;
}
