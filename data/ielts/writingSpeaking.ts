import type { CueCard, SpeakingPrompt, WritingTask1, WritingTask2 } from "./types";

/* ------------------------------------------------------------------ */
/*  Writing                                                             */
/* ------------------------------------------------------------------ */

export const WRITING_TASK_1: WritingTask1 = {
  prompt:
    "The graph below shows the percentage of electricity generated from renewable sources in three countries between 2000 and 2020.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.",
  chart: {
    title: "Electricity generated from renewable sources (% of total)",
    xLabels: ["2000", "2005", "2010", "2015", "2020"],
    yLabel: "%",
    yMax: 60,
    series: [
      { name: "Country A", values: [10, 14, 22, 35, 48] },
      { name: "Country B", values: [25, 27, 26, 30, 33] },
      { name: "Country C", values: [5, 6, 12, 20, 38] },
    ],
  },
  minWords: 150,
  suggestedMinutes: 20,
};

export const WRITING_TASK_2: WritingTask2 = {
  prompt:
    "Some people believe that universities should focus on giving graduates the knowledge and skills needed in the workplace. Others believe that the true purpose of a university is to give people access to knowledge for its own sake.\n\nDiscuss both these views and give your own opinion.\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience.",
  minWords: 250,
  suggestedMinutes: 40,
};

export const WRITING_SECONDS = 60 * 60;

/** Shown when AI marking is unavailable, so students can check their own work. */
export const WRITING_CHECKLIST = {
  task1: [
    "An overview sentence that states the main trends (e.g. A rose most, B changed least).",
    "Key figures quoted accurately, with the years they belong to.",
    "Comparisons between countries, not just a description of each line in turn.",
    "No opinions or explanations for the data — Task 1 only reports it.",
    "At least 150 words.",
  ],
  task2: [
    "Both views are discussed, each in its own paragraph.",
    "Your own opinion is clear in the introduction and conclusion.",
    "Each main point is explained and supported with an example.",
    "Linking words are varied and used accurately (however, whereas, as a result).",
    "At least 250 words.",
  ],
};

/* ------------------------------------------------------------------ */
/*  Speaking                                                            */
/* ------------------------------------------------------------------ */

export const SPEAKING_PART_1: SpeakingPrompt[] = [
  { id: "p1-1", part: 1, question: "Let's talk about where you live. Do you live in a house or an apartment?", maxSeconds: 45 },
  { id: "p1-2", part: 1, question: "What do you like most about the area where you live?", maxSeconds: 45 },
  { id: "p1-3", part: 1, question: "Is there anything you would like to change about your neighbourhood?", maxSeconds: 45 },
  { id: "p1-4", part: 1, question: "Now let's talk about reading. How often do you read for pleasure?", maxSeconds: 45 },
  { id: "p1-5", part: 1, question: "Did you read more when you were a child than you do now?", maxSeconds: 45 },
];

export const SPEAKING_CUE_CARD: CueCard = {
  topic: "Describe a skill you learned that you found difficult at first.",
  points: ["what the skill was", "when and how you learned it", "why it was difficult"],
  closing: "and explain how you feel about this skill now.",
};

export const SPEAKING_PART_2: SpeakingPrompt = {
  id: "p2",
  part: 2,
  question:
    "Now I'm going to give you a topic, and I'd like you to talk about it for one to two minutes. You have one minute to think about what you're going to say, and you can make notes if you wish. Describe a skill you learned that you found difficult at first.",
  maxSeconds: 120,
};

export const SPEAKING_PART_2_PREP_SECONDS = 60;

export const SPEAKING_PART_3: SpeakingPrompt[] = [
  { id: "p3-1", part: 3, question: "We've been talking about a skill you learned. Let's discuss learning in general. What kinds of skills do you think young people should learn at school?", maxSeconds: 90 },
  { id: "p3-2", part: 3, question: "Is it better to learn a new skill from a teacher, or by yourself using the internet?", maxSeconds: 90 },
  { id: "p3-3", part: 3, question: "Why do some adults find it harder to learn new things than children do?", maxSeconds: 90 },
  { id: "p3-4", part: 3, question: "How do you think the skills that employers value will change in the future?", maxSeconds: 90 },
];
