import { costProfiles } from "@/data/costData";

/*
 * Free eligibility check: rough, rule-of-thumb guidance only. It never says "eligible"
 * or "rejected"; it sorts destinations into "good fit", "possible with work" and
 * "hard right now", explains why, and sends the student to a counsellor.
 * Thresholds are typical figures for Nepali applicants at our partner institutions,
 * not official embassy rules.
 */

export type Education = "see" | "plus2" | "bachelor" | "master";
export type Gpa = "lt2" | "2.0" | "2.5" | "3.0" | "3.5";
export type Gap = "0" | "2" | "4" | "6";
export type English = "none" | "lt5.5" | "5.5" | "6.0" | "6.5" | "7.0";
export type Japanese = "none" | "studying" | "n5" | "n4";
export type Budget = "10" | "20" | "35" | "50" | "999";
export type Goal = "degree" | "language" | "unsure";

export interface EligibilityAnswers {
  education: Education;
  gpa: Gpa;
  gap: Gap;
  english: English;
  japanese: Japanese;
  budget: Budget;
  goal: Goal;
  refusal: boolean;
}

export interface Question<K extends keyof EligibilityAnswers = keyof EligibilityAnswers> {
  key: K;
  title: string;
  help?: string;
  options: { value: EligibilityAnswers[K]; label: string }[];
}

export const questions: Question[] = [
  {
    key: "education",
    title: "What is the highest level you have completed?",
    options: [
      { value: "see", label: "SEE / Class 10" },
      { value: "plus2", label: "+2 / A-Level / Diploma" },
      { value: "bachelor", label: "Bachelor's degree" },
      { value: "master", label: "Master's degree" },
    ],
  },
  {
    key: "gpa",
    title: "What was your GPA in that level?",
    help: "Out of 4.0. If you have a percentage: 50% ≈ 2.0, 60% ≈ 2.5, 70% ≈ 3.0, 80% ≈ 3.5.",
    options: [
      { value: "lt2", label: "Below 2.0" },
      { value: "2.0", label: "2.0 – 2.4" },
      { value: "2.5", label: "2.5 – 2.9" },
      { value: "3.0", label: "3.0 – 3.4" },
      { value: "3.5", label: "3.5 or above" },
    ],
  },
  {
    key: "gap",
    title: "How many years since you finished studying?",
    options: [
      { value: "0", label: "0 – 1 year" },
      { value: "2", label: "2 – 3 years" },
      { value: "4", label: "4 – 5 years" },
      { value: "6", label: "6 years or more" },
    ],
  },
  {
    key: "english",
    title: "Your IELTS score (or the PTE equivalent)",
    help: "Not taken it yet? Choose “Not yet”. That is fine for many routes.",
    options: [
      { value: "none", label: "Not yet" },
      { value: "lt5.5", label: "Below 5.5" },
      { value: "5.5", label: "5.5" },
      { value: "6.0", label: "6.0" },
      { value: "6.5", label: "6.5" },
      { value: "7.0", label: "7.0 or above" },
    ],
  },
  {
    key: "japanese",
    title: "Any Japanese language study?",
    options: [
      { value: "none", label: "None" },
      { value: "studying", label: "Studying now" },
      { value: "n5", label: "JLPT/NAT N5" },
      { value: "n4", label: "N4 or higher" },
    ],
  },
  {
    key: "budget",
    title: "Roughly how much can your family arrange for the first year?",
    help: "Tuition, living costs, visa and flight together, in Nepali rupees.",
    options: [
      { value: "10", label: "Under Rs 10 lakh" },
      { value: "20", label: "Rs 10 – 20 lakh" },
      { value: "35", label: "Rs 20 – 35 lakh" },
      { value: "50", label: "Rs 35 – 50 lakh" },
      { value: "999", label: "More than Rs 50 lakh" },
    ],
  },
  {
    key: "goal",
    title: "What would you like to do first?",
    options: [
      { value: "degree", label: "Start a degree straight away" },
      { value: "language", label: "Learn the language first, then a degree" },
      { value: "unsure", label: "Not sure yet" },
    ],
  },
  {
    key: "refusal",
    title: "Have you ever been refused a visa for any country?",
    options: [
      { value: false, label: "No" },
      { value: true, label: "Yes" },
    ],
  },
];

export type Fit = "good" | "possible" | "hard";

export interface CountryResult {
  slug: string;
  name: string;
  countryCode: string;
  fit: Fit;
  score: number;
  route: string;
  firstYearCost: number;
  reasons: string[];
  nextSteps: string[];
}

const ielts: Record<English, number> = { none: 0, "lt5.5": 5, "5.5": 5.5, "6.0": 6, "6.5": 6.5, "7.0": 7 };
const gpaValue: Record<Gpa, number> = { lt2: 1.8, "2.0": 2.0, "2.5": 2.5, "3.0": 3.0, "3.5": 3.5 };
const gapYears: Record<Gap, number> = { "0": 0, "2": 2, "4": 4, "6": 6 };

function costFor(slug: string, level: "diploma" | "bachelor" | "master"): number {
  const p = costProfiles.find((c) => c.slug === slug);
  if (!p) return 0;
  return p.tuitionPerYear[level] + p.livingPerMonthBase * 12 + p.oneTimeFees;
}

export function formatLakh(npr: number): string {
  return `Rs ${(npr / 100000).toFixed(npr >= 1000000 ? 0 : 1)} lakh`;
}

interface Rule {
  slug: string;
  name: string;
  countryCode: string;
  /** IELTS usually asked for a degree; master's courses often ask 0.5 more. */
  degreeIelts: number;
  /** Has a language-first route that doesn't need IELTS (Korea D-4, Japan language school). */
  languageRoute?: "korean" | "japanese";
  minGpa: number;
  /** Gap years most files can explain without trouble. */
  gapComfort: number;
  /** Extra caution after a prior refusal (stricter systems). */
  refusalSensitive: boolean;
}

const rules: Rule[] = [
  { slug: "south-korea", name: "South Korea", countryCode: "kr", degreeIelts: 5.5, languageRoute: "korean", minGpa: 2.0, gapComfort: 3, refusalSensitive: false },
  { slug: "japan", name: "Japan", countryCode: "jp", degreeIelts: 0, languageRoute: "japanese", minGpa: 2.0, gapComfort: 5, refusalSensitive: false },
  { slug: "australia", name: "Australia", countryCode: "au", degreeIelts: 6.0, minGpa: 2.5, gapComfort: 5, refusalSensitive: true },
  { slug: "united-kingdom", name: "United Kingdom", countryCode: "gb", degreeIelts: 6.0, minGpa: 2.5, gapComfort: 5, refusalSensitive: true },
  { slug: "canada", name: "Canada", countryCode: "ca", degreeIelts: 6.0, minGpa: 2.8, gapComfort: 4, refusalSensitive: true },
  { slug: "usa", name: "United States", countryCode: "us", degreeIelts: 6.0, minGpa: 2.8, gapComfort: 5, refusalSensitive: true },
  { slug: "germany", name: "Germany", countryCode: "de", degreeIelts: 6.5, minGpa: 2.8, gapComfort: 5, refusalSensitive: false },
  { slug: "new-zealand", name: "New Zealand", countryCode: "nz", degreeIelts: 6.0, minGpa: 2.5, gapComfort: 5, refusalSensitive: true },
];

function evaluate(rule: Rule, a: EligibilityAnswers): CountryResult {
  const reasons: string[] = [];
  const nextSteps: string[] = [];
  let score = 100;
  let blocked = false;

  const level: "diploma" | "bachelor" | "master" =
    a.education === "bachelor" || a.education === "master" ? "master" : "bachelor";
  const myIelts = ielts[a.english];
  const neededIelts = rule.degreeIelts === 0 ? 0 : rule.degreeIelts + (level === "master" && rule.slug !== "south-korea" ? 0.5 : 0);
  const wantsLanguageFirst = a.goal !== "degree";

  // Which route would we actually suggest?
  let route = level === "master" ? "Master's degree" : "Bachelor's degree";
  let useLanguageRoute = false;
  if (rule.languageRoute === "korean" && (myIelts < neededIelts || wantsLanguageFirst)) useLanguageRoute = true;
  if (rule.languageRoute === "japanese") useLanguageRoute = true; // almost every Nepali student starts at a language school
  if (useLanguageRoute) {
    route = rule.languageRoute === "korean" ? "Korean language program (D-4), then a degree (D-2)" : "Japanese language school, then college or university";
  } else if (rule.slug === "south-korea") {
    route = `${route} (D-2 visa)`;
  }

  // 1. Education level
  if (a.education === "see") {
    blocked = true;
    score -= 60;
    reasons.push("Universities and language schools abroad generally ask for 12 years of schooling (+2) first.");
    nextSteps.push("Complete +2 (or an equivalent diploma), then apply.");
  } else if (rule.slug === "germany" && a.education === "plus2") {
    score -= 35;
    reasons.push("Germany usually doesn't accept a Nepali +2 for direct Bachelor's entry; a foundation year (Studienkolleg) or a year of university at home comes first.");
  } else {
    reasons.push(`Your ${a.education === "plus2" ? "+2" : a.education === "bachelor" ? "Bachelor's" : "Master's"} meets the usual entry level.`);
  }

  // 2. Academic record
  const gpa = gpaValue[a.gpa];
  if (gpa < rule.minGpa) {
    const diff = rule.minGpa - gpa;
    score -= diff > 0.5 ? 30 : 15;
    reasons.push(`A GPA below about ${rule.minGpa.toFixed(1)} limits the universities that will consider you.`);
  } else if (gpa >= 3.0) {
    score += 5;
    reasons.push("A strong GPA helps both admission and scholarships.");
  }

  // 3. Study gap
  const gap = gapYears[a.gap];
  if (gap > rule.gapComfort) {
    score -= 20;
    reasons.push(`A ${gap}+ year gap needs to be explained with work or study evidence.`);
    nextSteps.push("Collect proof of what you did during the gap (work experience letters, training certificates).");
  } else if (gap > 1 && gap === rule.gapComfort) {
    score -= 5;
  }

  // 4. Language
  if (useLanguageRoute) {
    if (rule.languageRoute === "japanese") {
      if (a.japanese === "none") {
        score -= 5;
        nextSteps.push("Start Japanese classes now: schools usually expect about N5 level or 150 hours of study before you apply.");
      } else if (a.japanese === "n4") {
        score += 10;
        reasons.push("Your Japanese level is already above what most language schools ask for.");
      } else {
        reasons.push("Your Japanese study puts you on track for a language school application.");
      }
    } else {
      reasons.push("The Korean language route (D-4) doesn't need an IELTS score.");
      if (myIelts >= neededIelts && neededIelts > 0) {
        reasons.push("Your IELTS score could also qualify you for direct degree entry and English-score scholarships.");
      }
    }
  } else if (neededIelts > 0) {
    if (myIelts >= neededIelts) {
      reasons.push(`Your IELTS ${a.english} meets the usual ${neededIelts.toFixed(1)} requirement.`);
      if (rule.slug === "south-korea" && myIelts >= 6.5) {
        score += 5;
        reasons.push("IELTS 6.5+ often puts you in a higher tuition scholarship band at Korean universities.");
      }
    } else if (a.english === "none") {
      score -= 15;
      nextSteps.push(`Take IELTS or PTE: aim for ${neededIelts.toFixed(1)} or more.`);
    } else {
      score -= myIelts >= neededIelts - 0.5 ? 10 : 25;
      nextSteps.push(`Raise your IELTS to ${neededIelts.toFixed(1)}+ (or the PTE equivalent).`);
    }
  }

  // 5. Money
  const cost = costFor(rule.slug, useLanguageRoute ? "diploma" : level);
  const budget = Number(a.budget) * 100000;
  if (budget >= cost) {
    reasons.push(`Your budget covers a typical first year (about ${formatLakh(cost)}).`);
  } else if (budget * 1.25 >= cost) {
    score -= 15;
    reasons.push(`A typical first year is about ${formatLakh(cost)}, a little above your budget. Scholarships or part-time work may close the gap.`);
  } else {
    score -= 40;
    reasons.push(`A typical first year is about ${formatLakh(cost)}, well above your budget.`);
  }

  // 6. Visa history
  if (a.refusal) {
    score -= rule.refusalSensitive ? 20 : 10;
    nextSteps.push("Bring your refusal letter: the new application has to answer the reason it gives.");
  }

  if (nextSteps.length === 0) nextSteps.push("Book a free counselling session to shortlist universities and intakes.");

  const fit: Fit = blocked || score < 55 ? "hard" : score < 80 ? "possible" : "good";

  return {
    slug: rule.slug,
    name: rule.name,
    countryCode: rule.countryCode,
    fit,
    score,
    route,
    firstYearCost: cost,
    reasons,
    nextSteps,
  };
}

export function checkEligibility(a: EligibilityAnswers): CountryResult[] {
  return rules.map((r) => evaluate(r, a)).sort((x, y) => y.score - x.score);
}

/** Plain-text summary for WhatsApp and the counsellor email. */
export function summarize(a: EligibilityAnswers, results: CountryResult[]): string {
  const answerLines = questions.map((q) => {
    const opt = q.options.find((o) => o.value === a[q.key]);
    return `${q.title} ${opt?.label ?? "-"}`;
  });
  const fitLabel: Record<Fit, string> = { good: "Good fit", possible: "Possible with work", hard: "Hard right now" };
  const top = results.slice(0, 4).map((r) => `${r.name}: ${fitLabel[r.fit]} (${r.route}, ~${formatLakh(r.firstYearCost)} first year)`);
  return [...answerLines, "", "Result:", ...top].join("\n");
}
