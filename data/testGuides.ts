/**
 * Score guides for the tests behind each class.
 *
 * Sources (checked November 2026):
 * - IELTS: overall-band rounding rule and Writing/Speaking criteria from IELTS (British Council / IDP).
 *   Raw-score tables are the versions published by Cambridge and IELTS test centres; IELTS notes
 *   the exact cut-offs vary slightly between test versions, so the page labels them approximate.
 * - PTE: score scale from pearsonpte.com; IELTS concordance from Pearson, "Establishing score
 *   concordance between the enhanced PTE Academic and IELTS Academic", July 2025, Table 8.
 * - JLPT: pass marks from jlpt.jp (Japan Foundation / JEES).
 */

export interface GuideTable {
  title: string;
  caption?: string;
  columns: string[];
  rows: string[][];
  /** Index of the column to highlight. */
  highlight?: number;
}

export interface TestSection {
  name: string;
  time: string;
  detail: string;
}

export interface WorkedExample {
  title: string;
  lines: string[];
  result: string;
  pass?: boolean;
}

export interface TestGuide {
  /** Matches data/classes.ts id. */
  id: "ielts" | "pte" | "japanese" | "korean";
  slug: string;
  testName: string;
  title: string;
  metaDescription: string;
  intro: string;
  facts: { label: string; value: string }[];
  sections: TestSection[];
  scoring: string[];
  tables: GuideTable[];
  examples: WorkedExample[];
  targets: { label: string; value: string }[];
  targetsNote: string;
  tips: string[];
  calculator?: "ielts" | "pte" | "jlpt";
  /** "score" guides explain a test; "basics" guides explain a language class. */
  kind: "score" | "basics";
  /** Section headings, when they differ from the score-guide defaults. */
  headings?: { scoring?: string; tables?: string; tablesEyebrow?: string; examples?: string; examplesEyebrow?: string };
  sourceNote: string;
}

export const ieltsListening: [number, number, number][] = [
  [39, 40, 9], [37, 38, 8.5], [35, 36, 8], [32, 34, 7.5], [30, 31, 7], [26, 29, 6.5],
  [23, 25, 6], [18, 22, 5.5], [16, 17, 5], [13, 15, 4.5], [11, 12, 4],
];
export const ieltsAcademicReading: [number, number, number][] = [
  [39, 40, 9], [37, 38, 8.5], [35, 36, 8], [33, 34, 7.5], [30, 32, 7], [27, 29, 6.5],
  [23, 26, 6], [19, 22, 5.5], [15, 18, 5], [13, 14, 4.5], [10, 12, 4],
];
export const ieltsGeneralReading: [number, number, number][] = [
  [40, 40, 9], [39, 39, 8.5], [37, 38, 8], [36, 36, 7.5], [34, 35, 7], [32, 33, 6.5],
  [30, 31, 6], [27, 29, 5.5], [23, 26, 5], [19, 22, 4.5], [15, 18, 4],
];

/** Pearson July 2025 concordance, overall: IELTS band → PTE range. */
export const pteConcordance: { ielts: number; overall: [number, number]; listening: string; reading: string; speaking: string; writing: string }[] = [
  { ielts: 4.5, overall: [24, 30], listening: "26–32", reading: "29–35", speaking: "14–23", writing: "17–28" },
  { ielts: 5.0, overall: [31, 38], listening: "33–39", reading: "36–41", speaking: "24–38", writing: "29–40" },
  { ielts: 5.5, overall: [39, 46], listening: "40–46", reading: "42–47", speaking: "39–53", writing: "41–50" },
  { ielts: 6.0, overall: [47, 54], listening: "47–52", reading: "48–53", speaking: "54–65", writing: "51–59" },
  { ielts: 6.5, overall: [55, 62], listening: "53–57", reading: "54–58", speaking: "66–75", writing: "60–68" },
  { ielts: 7.0, overall: [63, 70], listening: "58–63", reading: "59–64", speaking: "76–82", writing: "69–76" },
  { ielts: 7.5, overall: [71, 78], listening: "64–68", reading: "65–69", speaking: "83–87", writing: "77–84" },
  { ielts: 8.0, overall: [79, 85], listening: "69–74", reading: "70–74", speaking: "88–89", writing: "85–89" },
  { ielts: 8.5, overall: [86, 89], listening: "75–80", reading: "75–80", speaking: "90", writing: "90" },
  { ielts: 9.0, overall: [90, 90], listening: "81–90", reading: "81–90", speaking: "–", writing: "–" },
];

export const jlptLevels = [
  { level: "N1", total: 100, sections: ["Language Knowledge (vocabulary/grammar)", "Reading", "Listening"], max: [60, 60, 60], min: [19, 19, 19] },
  { level: "N2", total: 90, sections: ["Language Knowledge (vocabulary/grammar)", "Reading", "Listening"], max: [60, 60, 60], min: [19, 19, 19] },
  { level: "N3", total: 95, sections: ["Language Knowledge (vocabulary/grammar)", "Reading", "Listening"], max: [60, 60, 60], min: [19, 19, 19] },
  { level: "N4", total: 90, sections: ["Language Knowledge (vocabulary/grammar) + Reading", "Listening"], max: [120, 60], min: [38, 19] },
  { level: "N5", total: 80, sections: ["Language Knowledge (vocabulary/grammar) + Reading", "Listening"], max: [120, 60], min: [38, 19] },
] as const;

const bandRows = (t: [number, number, number][]) =>
  t.map(([lo, hi, band]) => [lo === hi ? `${lo}` : `${lo}–${hi}`, band.toFixed(1)]);

export const testGuides: TestGuide[] = [
  {
    id: "ielts",
    slug: "ielts",
    kind: "score",
    testName: "IELTS",
    title: "IELTS score guide: how band scores work",
    metaDescription:
      "How IELTS is scored: raw score to band tables for Listening and Reading (e.g. 27/40), how Writing and Speaking are marked, how the overall band is rounded, and a free band calculator. IELTS classes in Banepa.",
    intro:
      "IELTS gives you a band from 0 to 9 for each of the four skills, and an overall band. Listening and Reading are marked out of 40 and converted to a band. Writing and Speaking are marked by trained examiners against four criteria each.",
    facts: [
      { label: "Score", value: "Band 0–9, in half bands" },
      { label: "Total time", value: "About 2 hours 45 minutes" },
      { label: "Versions", value: "Academic (study) and General Training" },
      { label: "Results", value: "Computer: a few days · Paper: about 13 days" },
      { label: "Validity", value: "Usually accepted for 2 years" },
    ],
    sections: [
      { name: "Listening", time: "About 30 minutes", detail: "4 recordings, 40 questions. Same test for Academic and General Training." },
      { name: "Reading", time: "60 minutes", detail: "3 passages, 40 questions. Academic and General Training use different texts and different score tables." },
      { name: "Writing", time: "60 minutes", detail: "Task 1 (at least 150 words) and Task 2 essay (at least 250 words). Task 2 counts twice as much as Task 1." },
      { name: "Speaking", time: "11–14 minutes", detail: "Face-to-face interview with an examiner in 3 parts: introduction, a 2-minute talk, and a discussion." },
    ],
    scoring: [
      "Listening and Reading: every correct answer is 1 mark, out of 40. Your raw mark is then converted to a band using the tables below. There is no negative marking, so never leave an answer blank.",
      "Writing is marked on four criteria, each worth 25%: Task Achievement (Task 1) / Task Response (Task 2), Coherence and Cohesion, Lexical Resource, and Grammatical Range and Accuracy. Task 2 counts twice as much as Task 1.",
      "Speaking is marked on four criteria, each worth 25%: Fluency and Coherence, Lexical Resource, Grammatical Range and Accuracy, and Pronunciation.",
      "Overall band: add your four bands and divide by 4. If the average ends in .25 it is rounded up to the next half band; if it ends in .75 it is rounded up to the next whole band. Anything else rounds to the nearest half band.",
    ],
    tables: [
      { title: "Listening: correct answers → band", caption: "Academic and General Training", columns: ["Correct (out of 40)", "Band"], rows: bandRows(ieltsListening), highlight: 1 },
      { title: "Academic Reading: correct answers → band", columns: ["Correct (out of 40)", "Band"], rows: bandRows(ieltsAcademicReading), highlight: 1 },
      { title: "General Training Reading: correct answers → band", columns: ["Correct (out of 40)", "Band"], rows: bandRows(ieltsGeneralReading), highlight: 1 },
    ],
    examples: [
      {
        title: "You got 27 out of 40",
        lines: ["Listening 27/40 → band 6.5", "Academic Reading 27/40 → band 6.5", "General Training Reading 27/40 → band 5.5"],
        result: "The same 27 is a different band depending on the module: General Training Reading needs more correct answers.",
      },
      {
        title: "Overall band, rounded up",
        lines: ["Listening 6.5 + Reading 6.5 + Writing 5.0 + Speaking 7.0 = 25", "25 ÷ 4 = 6.25"],
        result: "6.25 is rounded up → Overall band 6.5",
      },
      {
        title: "Overall band, rounded down",
        lines: ["Listening 6.5 + Reading 6.5 + Writing 5.5 + Speaking 6.0 = 24.5", "24.5 ÷ 4 = 6.125"],
        result: "6.125 rounds to the nearest half band → Overall band 6.0",
      },
    ],
    targets: [
      { label: "Diploma / foundation", value: "Usually 5.5 overall" },
      { label: "Bachelor's degree", value: "Usually 6.0–6.5 overall, no band below 5.5–6.0" },
      { label: "Master's degree", value: "Usually 6.5–7.0 overall, no band below 6.0" },
      { label: "South Korea English-track", value: "Often 5.5 or more; higher scores help with scholarships" },
    ],
    targetsNote: "Every university and visa sets its own minimum, including minimums for each band. We check the exact requirement for your course.",
    tips: [
      "Writing is where most Nepali students lose marks. Learn the Task 2 structure first: it counts double.",
      "No negative marking in Listening and Reading: always write an answer.",
      "Spelling and grammar count in Listening and Reading answers. A misspelt answer is wrong.",
      "In Speaking, answer fully and keep talking. Short answers limit your Fluency score.",
    ],
    calculator: "ielts",
    sourceNote:
      "Rounding rule and marking criteria: IELTS (British Council / IDP). Raw score tables are approximate: IELTS adjusts cut-offs slightly between test versions.",
  },
  {
    id: "pte",
    slug: "pte",
    kind: "score",
    testName: "PTE Academic",
    title: "PTE Academic score guide: scores, sections and IELTS equivalents",
    metaDescription:
      "How PTE Academic is scored (10–90), what each section tests, how PTE scores compare with IELTS bands (Pearson July 2025 concordance), and a PTE to IELTS converter. PTE classes in Banepa.",
    intro:
      "PTE Academic is taken entirely on a computer and marked automatically. You get an overall score from 10 to 90 and a score from 10 to 90 for each skill: Speaking, Writing, Reading and Listening.",
    facts: [
      { label: "Score", value: "10–90 overall and per skill" },
      { label: "Total time", value: "About 2 hours" },
      { label: "Format", value: "Fully computer-based, one sitting" },
      { label: "Results", value: "Typically within 48 hours" },
      { label: "Validity", value: "Usually accepted for 2 years" },
    ],
    sections: [
      { name: "Speaking & Writing", time: "Longest part", detail: "Tasks including Read Aloud, Repeat Sentence, Describe Image, Re-tell Lecture, Answer Short Question, Summarize Written Text and Write Essay. The July 2025 enhanced test added two extended speaking tasks." },
      { name: "Reading", time: "About 30 minutes", detail: "Reading & Writing Fill in the Blanks, Multiple Choice, Re-order Paragraphs and Reading Fill in the Blanks." },
      { name: "Listening", time: "About 30–45 minutes", detail: "Summarize Spoken Text, Multiple Choice, Fill in the Blanks, Highlight Incorrect Words, Write from Dictation and more." },
    ],
    scoring: [
      "Many PTE tasks are integrated: one answer counts towards two skills. For example, Repeat Sentence scores Speaking and Listening, and Write from Dictation scores Listening and Writing.",
      "Some tasks are marked simply right or wrong; others give partial credit, for example for content, form, pronunciation and oral fluency in speaking tasks.",
      "Your overall score is calculated from performance across all tasks. It is not a simple average of the four skill scores.",
      "Speaking is scored by computer, so clear pronunciation and smooth, steady speech matter more than speaking fast.",
    ],
    tables: [
      {
        title: "PTE Academic score for each IELTS band",
        caption: "Pearson concordance study, July 2025 (enhanced PTE Academic vs IELTS Academic)",
        columns: ["IELTS band", "PTE overall", "Listening", "Reading", "Speaking", "Writing"],
        rows: pteConcordance.map((r) => [
          r.ielts.toFixed(1),
          r.overall[0] === r.overall[1] ? `${r.overall[0]}` : `${r.overall[0]}–${r.overall[1]}`,
          r.listening,
          r.reading,
          r.speaking,
          r.writing,
        ]),
        highlight: 1,
      },
    ],
    examples: [
      {
        title: "You need IELTS 6.5 overall",
        lines: ["IELTS 6.5 ↔ PTE overall 55–62"],
        result: "Aim for at least 55 overall in PTE, but check the PTE score your university actually lists.",
      },
      {
        title: "You scored PTE 58",
        lines: ["58 is inside the 55–62 range"],
        result: "PTE 58 compares with IELTS 6.5 overall.",
      },
    ],
    targets: [
      { label: "Foundation", value: "Often 36–50" },
      { label: "Undergraduate", value: "Often 51–60" },
      { label: "Postgraduate", value: "Often 57–67" },
    ],
    targetsNote: "Typical ranges published by Pearson. Universities and visa authorities set their own PTE minimums; we check yours.",
    tips: [
      "Speak at a steady, natural pace. Long pauses and restarting sentences cost fluency marks.",
      "Never leave Write from Dictation or Repeat Sentence blank: they count towards two skills.",
      "Keep to the word limits in Summarize Written Text and Write Essay.",
      "Practise on a computer with a headset, the same way you'll sit the real test.",
    ],
    calculator: "pte",
    sourceNote:
      "Score scale: Pearson. IELTS comparison: Pearson concordance study, July 2025. Concordance gives an approximate relationship between two tests.",
  },
  {
    id: "japanese",
    slug: "japanese",
    kind: "score",
    testName: "JLPT / NAT-TEST",
    title: "Japanese test guide: JLPT levels, pass marks and scoring",
    metaDescription:
      "JLPT N5 to N1 explained: sections, score out of 180, overall and sectional pass marks, worked examples, and a pass checker. Japanese classes in Banepa.",
    intro:
      "The JLPT (Japanese-Language Proficiency Test) has five levels: N5 is the easiest and N1 the hardest. Every level is scored out of 180. To pass you need both the overall pass mark and the minimum in every section. The NAT-TEST uses five similar levels, 5Q to 1Q.",
    facts: [
      { label: "Levels", value: "N5 (basic) → N1 (advanced)" },
      { label: "Score", value: "0–180 at every level" },
      { label: "Held", value: "Usually twice a year, July and December" },
      { label: "Pass rule", value: "Overall pass mark + every section minimum" },
      { label: "Similar test", value: "NAT-TEST 5Q → 1Q" },
    ],
    sections: [
      { name: "N5 / N4", time: "2 scored sections", detail: "Language Knowledge (vocabulary, grammar) + Reading together (0–120), and Listening (0–60)." },
      { name: "N3 / N2 / N1", time: "3 scored sections", detail: "Language Knowledge (vocabulary, grammar) (0–60), Reading (0–60) and Listening (0–60)." },
      { name: "What each level means", time: "", detail: "N5: basic hiragana, katakana and simple kanji. N4: basic everyday Japanese. N3: everyday Japanese at a slower pace. N2: everyday Japanese and general topics at natural speed. N1: Japanese in a wide range of situations." },
    ],
    scoring: [
      "Scores are scaled, not simple counts of correct answers, so you can't convert questions correct into points directly.",
      "You pass only if your total reaches the level's pass mark AND every section reaches its minimum. A low score in one section fails the whole test, even with a high total.",
      "For language schools in Japan, students usually need at least N5 level (or NAT-TEST 5Q), or proof of around 150 hours of Japanese study. Some schools ask for N4.",
    ],
    tables: [
      {
        title: "JLPT pass marks",
        caption: "Total out of 180",
        columns: ["Level", "Overall pass mark", "Section minimums"],
        rows: jlptLevels.map((l) => [l.level, `${l.total} / 180`, l.sections.map((s, i) => `${s}: ${l.min[i]} / ${l.max[i]}`).join(" · ")]),
        highlight: 1,
      },
    ],
    examples: [
      {
        title: "N5: 85 / 180",
        lines: ["Language Knowledge + Reading: 52 / 120 (minimum 38 ✓)", "Listening: 33 / 60 (minimum 19 ✓)", "Total 85 (pass mark 80 ✓)"],
        result: "Pass",
        pass: true,
      },
      {
        title: "N4: 100 / 180 but low listening",
        lines: ["Language Knowledge + Reading: 85 / 120 (minimum 38 ✓)", "Listening: 15 / 60 (minimum 19 ✗)", "Total 100 (pass mark 90 ✓)"],
        result: "Fail: Listening is below its minimum, even though the total is high.",
        pass: false,
      },
    ],
    targets: [
      { label: "Language school in Japan", value: "N5 level or 150+ hours of study (some ask N4)" },
      { label: "Vocational school (senmon gakko)", value: "Usually N2" },
      { label: "University (Japanese-taught)", value: "Usually N2–N1, plus the EJU exam" },
    ],
    targetsNote: "Requirements vary by school and intake. We tell you exactly what your chosen school needs.",
    tips: [
      "Learn hiragana and katakana completely before anything else: every section depends on them.",
      "Practise listening every day. It is the section most often failed by a few points.",
      "Don't neglect any section: one missed minimum fails the whole level.",
    ],
    calculator: "jlpt",
    sourceNote: "Pass marks: JLPT official site (jlpt.jp), Japan Foundation and JEES.",
  },
  {
    id: "korean",
    slug: "korean",
    kind: "basics",
    testName: "Korean",
    title: "Korean basics: what you learn before you go to Korea",
    metaDescription:
      "Learn Korean basics in Banepa before you go to South Korea: Hangul alphabet, pronunciation, everyday phrases and basic grammar. Korean class Rs. 10,000, free if you apply through Discovery Pathway.",
    intro:
      "Our Korean class gives you a strong start before you fly to Korea: reading and writing Hangul, correct pronunciation, everyday conversation and basic grammar, so your first weeks in Korea, and your language programme, are much easier.",
    facts: [
      { label: "Level", value: "Complete beginner" },
      { label: "Alphabet", value: "Hangul: 14 basic consonants, 10 basic vowels" },
      { label: "Focus", value: "Reading, speaking and everyday Korean" },
      { label: "Useful for", value: "D-2 (degree) and D-4 (language) students" },
      { label: "Where", value: "Our Banepa office" },
    ],
    sections: [
      { name: "Hangul", time: "First lessons", detail: "Read and write the Korean alphabet. Hangul is built from simple consonants and vowels, so most students can read it within a few weeks." },
      { name: "Pronunciation", time: "Throughout", detail: "How each letter sounds, and how sounds change when letters meet, so people in Korea understand you." },
      { name: "Basic grammar", time: "Step by step", detail: "Sentence order (subject, object, verb), polite endings, and the most common particles." },
      { name: "Everyday Korean", time: "Every class", detail: "Greetings, introducing yourself, numbers, shopping, directions, and phrases for university and daily life." },
    ],
    scoring: [
      "We start from zero. You don't need to know any Korean before the first class.",
      "Every lesson mixes reading, speaking and listening, so you practise using Korean, not just memorising it.",
      "We prepare you for daily life and your first weeks in Korea, and help you practise for your university and visa interviews.",
      "Korean classes are Rs. 10,000 for the whole course, and completely free if you study and apply through Discovery Pathway.",
    ],
    tables: [
      {
        title: "Basic consonants",
        columns: ["Letter", "Sound"],
        rows: [
          ["ㄱ", "g / k"], ["ㄴ", "n"], ["ㄷ", "d / t"], ["ㄹ", "r / l"], ["ㅁ", "m"], ["ㅂ", "b / p"], ["ㅅ", "s"],
          ["ㅇ", "silent at the start, ng at the end"], ["ㅈ", "j"], ["ㅊ", "ch"], ["ㅋ", "k"], ["ㅌ", "t"], ["ㅍ", "p"], ["ㅎ", "h"],
        ],
        highlight: 1,
      },
      {
        title: "Basic vowels",
        columns: ["Letter", "Sound"],
        rows: [
          ["ㅏ", "a"], ["ㅑ", "ya"], ["ㅓ", "eo"], ["ㅕ", "yeo"], ["ㅗ", "o"], ["ㅛ", "yo"], ["ㅜ", "u"], ["ㅠ", "yu"], ["ㅡ", "eu"], ["ㅣ", "i"],
          ["ㅐ", "ae"], ["ㅔ", "e"],
        ],
        highlight: 1,
      },
      {
        title: "First phrases",
        columns: ["Korean", "Say it", "Meaning"],
        rows: [
          ["안녕하세요", "annyeonghaseyo", "Hello"],
          ["감사합니다", "gamsahamnida", "Thank you"],
          ["죄송합니다", "joesonghamnida", "I'm sorry"],
          ["네 / 아니요", "ne / aniyo", "Yes / No"],
          ["저는 네팔 사람입니다", "jeoneun nepal saramimnida", "I am Nepali"],
          ["이름이 뭐예요?", "ireumi mwoyeyo?", "What is your name?"],
          ["얼마예요?", "eolmayeyo?", "How much is it?"],
          ["화장실이 어디예요?", "hwajangsiri eodiyeyo?", "Where is the restroom?"],
        ],
        highlight: 1,
      },
    ],
    examples: [
      {
        title: "Read your first word: 한국",
        lines: ["한 = ㅎ (h) + ㅏ (a) + ㄴ (n) → han", "국 = ㄱ (g) + ㅜ (u) + ㄱ (k) → guk"],
        result: "한국 = Hanguk, “Korea”",
      },
      {
        title: "Write 네팔",
        lines: ["네 = ㄴ (n) + ㅔ (e) → ne", "팔 = ㅍ (p) + ㅏ (a) + ㄹ (l) → pal"],
        result: "네팔 = Nepal",
      },
      {
        title: "How a syllable block works",
        lines: ["Every block starts with a consonant (ㅇ if silent)", "then a vowel, then sometimes a final consonant"],
        result: "아 = ㅇ (silent) + ㅏ → “a”",
      },
    ],
    targets: [
      { label: "D-4 Korean language programme", value: "Starts from basic level; our class gives you a head start" },
      { label: "D-2 English-taught degree", value: "IELTS is what matters: see our IELTS guide" },
      { label: "D-2 Korean-taught degree", value: "Each university sets its own Korean requirement; we check it for you" },
      { label: "Daily life in Korea", value: "Hangul, numbers and polite phrases make the first months much easier" },
    ],
    targetsNote: "Requirements are set by each university and can change by intake. We check the rules for your university before you apply.",
    tips: [
      "Learn Hangul first: everything else becomes easier once you can read.",
      "Say every new word out loud. Korean pronunciation changes when letters meet.",
      "Use polite endings (-요 / -니다) with teachers and strangers in Korea.",
      "Practise 15 minutes every day rather than one long session a week.",
    ],
    headings: {
      scoring: "How our Korean class works",
      tablesEyebrow: "Hangul basics",
      tables: "The Korean alphabet and first phrases",
      examplesEyebrow: "Try it",
      examples: "Reading Korean, block by block",
    },
    sourceNote: "Romanisation follows the Revised Romanization of Korean.",
  },
];
