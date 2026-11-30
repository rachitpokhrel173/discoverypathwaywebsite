/**
 * Language & test-preparation classes. Fees are for the full course, in Nepali rupees.
 * Every class is free for students who study and apply abroad through Discovery Pathway.
 */
export interface LanguageClass {
  id: string;
  name: string;
  short: string;
  tagline: string;
  /** Full-course fee in NPR. */
  fee: number;
  forWho: string;
  covers: string[];
  /** Team member ids of the instructors (see data/team.ts). */
  instructorIds?: string[];
  relatedHref?: string;
  relatedLabel?: string;
}

export const classes: LanguageClass[] = [
  {
    id: "ielts",
    name: "IELTS Preparation",
    short: "IELTS",
    tagline: "The band score you need for Australia, the UK, Canada, the USA and Korean scholarships.",
    fee: 7000,
    forWho: "Students applying to English-taught universities, and Korea-bound students using IELTS for scholarships.",
    covers: [
      "All four modules: Listening, Reading, Writing and Speaking",
      "Writing Task 1 and Task 2 structure, with feedback on your own answers",
      "Speaking practice in interview format",
      "Timed practice tests to track your progress",
      "Book your British Council IELTS test at our office",
    ],
    instructorIds: ["sangita-rayamajhi", "amit-neupane"],
    relatedHref: "/ielts-practice",
    relatedLabel: "Try our free IELTS practice test",
  },
  {
    id: "pte",
    name: "PTE Academic Preparation",
    short: "PTE",
    tagline: "A fully computer-based English test, accepted for Australia and many other countries.",
    fee: 6000,
    forWho: "Students who prefer a computer-based test with fast results, especially for Australia.",
    covers: [
      "Speaking & Writing, Reading and Listening sections",
      "Strategy and timing for every question type",
      "Practice on the computer, the same way you take the real test",
      "Pronunciation and fluency practice for the speaking section",
    ],
    instructorIds: ["sangita-rayamajhi"],
  },
  {
    id: "japanese",
    name: "Japanese Language Class",
    short: "Japanese",
    tagline: "From your first hiragana to the language school interview.",
    fee: 10000,
    forWho: "Students going to a Japanese language school or applying for a Japan student visa.",
    covers: [
      "Hiragana, katakana and basic kanji",
      "Everyday conversation, with a focus on listening and speaking",
      "JLPT-track lessons",
      "Practice for your language school interview",
    ],
    instructorIds: ["urmila-rayamajhi"],
    relatedHref: "/japanese-practice",
    relatedLabel: "Try our free Japanese practice",
  },
  {
    id: "korean",
    name: "Korean Language Class",
    short: "Korean",
    tagline: "Start your Korean before you land in Korea.",
    fee: 10000,
    forWho: "Students applying for a South Korea D-2 (degree) or D-4 (language) visa.",
    covers: [
      "Reading and writing Hangul",
      "Basic grammar and everyday conversation",
      "Phrases for university life and daily life in Korea",
      "Practice for your university and visa interviews",
    ],
    instructorIds: ["nirmal-chaulagain"],
    relatedHref: "/destinations/south-korea",
    relatedLabel: "Study in South Korea guide",
  },
];

export const formatNpr = (n: number) => `Rs. ${new Intl.NumberFormat("en-IN").format(n)}`;
