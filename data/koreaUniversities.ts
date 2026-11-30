// South Korea partner universities — tuition, requirements, scholarships and
// application rounds for the 2026 admission cycle.
//
// Source: the partner spreadsheet supplied by the Discovery Pathway team.
// Application fees are intentionally left out.
//
// To update: edit the entries below. `tuition` is KRW per semester (null when
// the source gives it in another currency or doesn't list it — use
// `tuitionNote` to explain). `maxScholarshipPct` is the highest first-semester
// percentage in the scholarship text; it drives sorting and badges only.
// `whyChoose` is shown on the card and in the comparison table — keep every
// claim checkable against the data in this file or your own records.

export type StudyLevel = "Undergraduate" | "Master" | "MBA" | "PhD" | "Language program";
export type Region = "Seoul" | "Gyeonggi" | "Busan" | "Other regions";
/** ielts = IELTS needed · none = no IELTS/TOPIK needed · topik = TOPIK/Korean needed · tbc = not stated */
export type LanguageRoute = "ielts" | "none" | "topik" | "tbc";

export interface KoreaMajor {
  name: string;
  tuition: number | null;
  tuitionNote?: string;
  /** Overrides the program requirement for this major only. */
  requirement?: string;
  language?: LanguageRoute;
}

export interface KoreaProgram {
  level: StudyLevel;
  /** Shown to students, e.g. "Undergraduate (4 yrs)". */
  label: string;
  visa: string;
  requirements: string[];
  language: LanguageRoute;
  /** Lowest IELTS band accepted, when the requirement is an IELTS score. */
  ieltsMin?: number;
  schedule: string[];
  majors: KoreaMajor[];
  scholarship: string[];
  maxScholarshipPct: number | null;
  /** True when the listed tuition already has the scholarship taken off. */
  tuitionAfterScholarship?: boolean;
  notes?: string[];
}

export interface KoreaUniversity {
  slug: string;
  name: string;
  shortName?: string;
  city: string;
  region: Region;
  whyChoose: string[];
  programs: KoreaProgram[];
}

const TBC = ["To be confirmed — ask us for the latest dates"];

export const koreaUniversities: KoreaUniversity[] = [
  {
    slug: "kyungsung",
    name: "Kyungsung University",
    shortName: "KSU",
    city: "Busan",
    region: "Busan",
    whyChoose: [
      "One of the lowest undergraduate fees on this list, from ₩3.11M per semester.",
      "No IELTS needed for the master's, and every master's applicant gets 40% off the first semester.",
      "Master's scholarships continue in semesters 2–4, with 40% guaranteed at a GPA of 3.0+.",
    ],
    programs: [
      {
        level: "Undergraduate",
        label: "Undergraduate",
        visa: "Immigration (e-Visa or VIN)",
        requirements: ["IELTS 5.5+"],
        language: "ielts",
        ieltsMin: 5.5,
        schedule: ["Round 1: Mar 31 – Apr 27"],
        majors: [
          { name: "Global Business Administration", tuition: 3296000 },
          { name: "Global Hospitality Management", tuition: 3111000 },
          { name: "Global Korean Studies", tuition: 3111000 },
          { name: "Global Mechanical Design Engineering", tuition: 4321000 },
          { name: "Global IT Engineering", tuition: 4321000 },
        ],
        scholarship: ["IELTS 5.5 → 30% off", "IELTS 7.0 → 40% off", "IELTS 7.5+ → 50% off"],
        maxScholarshipPct: 50,
      },
      {
        level: "Master",
        label: "Postgraduate (Master)",
        visa: "Immigration (e-Visa or VIN)",
        requirements: ["No IELTS required (IELTS 5.5+ preferred)"],
        language: "none",
        schedule: ["Apr 3 – Apr 27, 2026"],
        majors: [
          { name: "Global Business Administration", tuition: 3904000 },
          { name: "Global Hospitality Management", tuition: 3904000 },
          { name: "Korean Culture Education", tuition: 3904000 },
          { name: "Global Mechanical Design Engineering", tuition: 4995000 },
          { name: "Global IT Engineering", tuition: 4995000 },
        ],
        scholarship: [
          "All applicants: 40% off",
          "KSU alumni: 50% off",
          "2nd–4th semester: 40–100% (GPA-based; 40% guaranteed with GPA 3.0+)",
        ],
        maxScholarshipPct: 50,
      },
    ],
  },
  {
    slug: "bufs",
    name: "Busan University of Foreign Studies",
    shortName: "BUFS",
    city: "Busan",
    region: "Busan",
    whyChoose: [
      "The only master's on this list with a 100% scholarship, and it needs just IELTS 6.0.",
      "Every master's applicant gets at least 30% off, and semesters 2–4 are 50% off for everyone.",
      "Two master's majors accept students without IELTS.",
    ],
    programs: [
      {
        level: "Undergraduate",
        label: "Undergraduate",
        visa: "Immigration (e-Visa or VIN)",
        requirements: ["IELTS 5.5+"],
        language: "ielts",
        ieltsMin: 5.5,
        schedule: ["Round 1: Apr 1–15", "Round 2: May 18–29"],
        majors: [
          {
            name: "Open Major – International College (Electronic & AI Convergence / Global Studies)",
            tuition: 3780000,
          },
        ],
        scholarship: ["IELTS 5.5 → 30% off", "IELTS 6.0 → 40% off", "IELTS 6.5 → 50% off", "IELTS 7.0+ → 60% off"],
        maxScholarshipPct: 60,
      },
      {
        level: "Master",
        label: "Postgraduate (Master)",
        visa: "Immigration (e-Visa or VIN)",
        requirements: ["IELTS 5.5+ (some majors accept no IELTS)"],
        language: "ielts",
        ieltsMin: 5.5,
        schedule: TBC,
        majors: [
          { name: "English Language and Literature", tuition: 4838000 },
          { name: "AI Convergence", tuition: 6278000 },
          {
            name: "Global Business and AI Marketing",
            tuition: 4838000,
            requirement: "No IELTS required (IELTS 5.5+ preferred)",
            language: "none",
          },
          {
            name: "PCS Based Entrepreneurship",
            tuition: 4838000,
            requirement: "No IELTS required (IELTS 5.5+ preferred)",
            language: "none",
          },
        ],
        scholarship: [
          "All applicants: 30% off",
          "IELTS 6.0+: 100% off",
          "BUFS alumni: 100% off",
          "2nd–4th semester: 50% off for all",
        ],
        maxScholarshipPct: 100,
      },
    ],
  },
  {
    slug: "silla",
    name: "Silla University",
    shortName: "SLU",
    city: "Busan",
    region: "Busan",
    whyChoose: [
      "A 100% undergraduate scholarship at IELTS 6.5, a lower bar than most universities here.",
      "The scholarship works with IELTS or TOPIK, including a 30% tier for TOPIK 1–2.",
      "Korean-taught Automotive & Mechanical Engineering that needs no TOPIK, and a master's from ₩2.95M per semester.",
    ],
    programs: [
      {
        level: "Undergraduate",
        label: "Undergraduate",
        visa: "Embassy / Immigration (VIN — Regional visa only)",
        requirements: ["IELTS 5.5+"],
        language: "ielts",
        ieltsMin: 5.5,
        schedule: TBC,
        majors: [
          { name: "K-Culture", tuition: 3152500 },
          { name: "Hotel and Tourism", tuition: 3152500 },
          { name: "Automotive & Mechanical Engineering", tuition: 4256000 },
          {
            name: "Automotive & Mechanical Engineering (Korean track)",
            tuition: 4256000,
            requirement: "Korean track — no TOPIK required",
            language: "none",
          },
          { name: "Advanced Materials & Semiconductor Engineering", tuition: 4256000 },
          { name: "Computer Engineering", tuition: 4256000 },
          { name: "Electrical and Electronic Engineering", tuition: 4256000 },
          { name: "Convergence Technology Engineering", tuition: 4256000 },
        ],
        scholarship: [
          "IELTS 5.5 → 50% off",
          "IELTS 6.0 → 70% off",
          "IELTS 6.5+ → 100% off",
          "TOPIK 1–2 (incl. TOPIK exemption) → 30% off",
          "TOPIK 3 → 50% off",
          "TOPIK 4 → 70% off",
          "TOPIK 5+ → 100% off",
        ],
        maxScholarshipPct: 100,
      },
      {
        level: "Master",
        label: "Postgraduate (Master)",
        visa: "Immigration (e-Visa or VIN)",
        requirements: ["IELTS 5.5+"],
        language: "ielts",
        ieltsMin: 5.5,
        schedule: TBC,
        majors: [
          { name: "Tourism Management (Day class)", tuition: 3889000 },
          { name: "Marketing (Evening class)", tuition: 2953000 },
          { name: "Cosmetics and Beauty (Evening class)", tuition: null, tuitionNote: "Ask us" },
        ],
        scholarship: [
          "IELTS 5.5+ → 40% off (Day class)",
          "IELTS 5.5+ → 30% off (Evening class)",
          "Applies for the whole course while you keep a GPA of 3.0+ each semester",
        ],
        maxScholarshipPct: 40,
      },
    ],
  },
  {
    slug: "dong-a",
    name: "Dong-a University",
    shortName: "DAU",
    city: "Busan",
    region: "Busan",
    whyChoose: [
      "A 100% undergraduate scholarship at IELTS 7.0+.",
      "GAIE engineering students can also get a faculty stipend of ₩500,000–1,500,000 per semester.",
      "The master's scholarship lasts every semester while you keep a GPA of 85/100 with no F grades.",
    ],
    programs: [
      {
        level: "Undergraduate",
        label: "Undergraduate",
        visa: "Embassy / Immigration (VIN) — Regional visa for GAIE only",
        requirements: ["IELTS 5.5+"],
        language: "ielts",
        ieltsMin: 5.5,
        schedule: TBC,
        majors: [
          { name: "Integrated Business Management (IBM)", tuition: 3857000 },
          { name: "Global Advanced Integrated Engineering (GAIE)", tuition: 4450600 },
        ],
        scholarship: [
          "IELTS 5.5 → 15% off",
          "IELTS 6.0 → 25% off",
          "IELTS 6.5 → 50% off",
          "IELTS 7.0+ → 100% off",
          "GAIE: extra faculty stipend of ₩500,000–1,500,000 per semester",
        ],
        maxScholarshipPct: 100,
      },
      {
        level: "Master",
        label: "Postgraduate (Master)",
        visa: "Immigration (e-Visa or VIN)",
        requirements: ["IELTS 5.5+"],
        language: "ielts",
        ieltsMin: 5.5,
        schedule: TBC,
        majors: [{ name: "English Language and Literature", tuition: 4478000 }],
        scholarship: [
          "All applicants: 25% off",
          "IELTS 5.5+ → 50% off",
          "IELTS 6.5+ → 70% off",
          "Valid every semester with GPA ≥ 85/100 and no F grade",
        ],
        maxScholarshipPct: 70,
      },
    ],
  },
  {
    slug: "sejong",
    name: "Sejong University",
    shortName: "SJU",
    city: "Seoul",
    region: "Seoul",
    whyChoose: [
      "The widest choice on this list: 10 undergraduate majors, 4 MBAs and 9 master's programs in Seoul.",
      "A joint Sejong–Arizona State MBA, plus AI, Big Data and AI Finance MBAs.",
      "Up to 80% off the first undergraduate semester at IELTS 8.0 / TOEFL 112.",
    ],
    programs: [
      {
        level: "Undergraduate",
        label: "Undergraduate",
        visa: "Immigration (e-Visa or VIN)",
        requirements: ["IELTS 5.5+"],
        language: "ielts",
        ieltsMin: 5.5,
        schedule: ["Round 1: Mar 9 – Mar 24, 2026", "Round 2: Apr 27 – May 15, 2026"],
        majors: [
          { name: "Global Leadership (International Affairs)", tuition: 4669000 },
          { name: "Public Administration", tuition: 4669000 },
          { name: "Media and Communication", tuition: 4669000 },
          { name: "Business Administration", tuition: 4669000 },
          { name: "Economics", tuition: 4669000 },
          { name: "Hospitality and Tourism Management", tuition: 4669000 },
          { name: "Computer Science and Engineering", tuition: 6340000 },
          { name: "Creative Studies (Comics & Animation Tech)", tuition: 6340000 },
          { name: "Fashion Design", tuition: 6392000 },
          { name: "Music (Contemporary Music)", tuition: 6392000 },
        ],
        scholarship: [
          "IELTS 5.5+ / TOEFL 71 (4.0)+ → 30% off",
          "IELTS 6.5+ / TOEFL 100 (5.0)+ → 50% off",
          "IELTS 8.0+ / TOEFL 112 (6.0)+ → 80% off",
          "Year 1 applicants only (not Year 3 transfers)",
        ],
        maxScholarshipPct: 80,
      },
      {
        level: "MBA",
        label: "MBA",
        visa: "Immigration (e-Visa or VIN)",
        requirements: ["Ask us for entry requirements"],
        language: "tbc",
        schedule: ["Round 1: Mar 9 – Mar 24, 2026", "Round 2: Apr 27 – May 15, 2026"],
        majors: [
          { name: "Big Data AI (BA MBA)", tuition: 6004000 },
          { name: "Global Business (GB MBA)", tuition: 8367000 },
          { name: "AI Finance (AI MBA)", tuition: 5530000 },
          { name: "Sejong–Arizona State (SAS MBA)", tuition: 8176000 },
        ],
        scholarship: ["IELTS 5.5 → 30% off (incl. entrance fee)", "IELTS 6.0+ → 50% off (incl. entrance fee)"],
        maxScholarshipPct: 50,
      },
      {
        level: "Master",
        label: "Postgraduate (Master)",
        visa: "Immigration (e-Visa or VIN)",
        requirements: ["Ask us for entry requirements"],
        language: "tbc",
        schedule: ["Round 1: Mar 9 – Mar 24, 2026", "Round 2: Apr 27 – May 15, 2026"],
        majors: [
          { name: "English Language and Literature (English Linguistics Convergence)", tuition: 6323000 },
          { name: "Public Administration (Public Policy)", tuition: 6323000 },
          { name: "Hospitality and Tourism Management", tuition: 6836000 },
          { name: "Computer Science and Engineering", tuition: 8216000 },
          { name: "Software", tuition: 8216000 },
          { name: "Architectural Engineering", tuition: 8216000 },
          { name: "Architecture", tuition: 8216000 },
          { name: "Environment and Energy", tuition: 8216000 },
          { name: "Artificial Intelligence and Data Science", tuition: 8216000 },
        ],
        scholarship: ["IELTS 5.5+ → 30% off"],
        maxScholarshipPct: 30,
      },
    ],
  },
  {
    slug: "gachon",
    name: "Gachon University",
    city: "Seongnam-si, Gyeonggi-do",
    region: "Gyeonggi",
    whyChoose: [
      "Seongnam is in the Seoul metropolitan area.",
      "The master's scholarship continues every semester: 50% off the first, then 40% off each semester after.",
      "Three master's application rounds between April and June.",
    ],
    programs: [
      {
        level: "Master",
        label: "Postgraduate (Master, 2 yrs)",
        visa: "E-Visa (with IELTS)",
        requirements: ["IELTS 6.0", "GPA 60%+", "Education gap ≤ 5 yrs"],
        language: "ielts",
        ieltsMin: 6.0,
        schedule: ["Round 1: Apr 1–8", "Round 2: May 6–13", "Round 3: Jun 10–17"],
        majors: [{ name: "Business Administration", tuition: 5243000 }],
        scholarship: ["1st semester: 50% off", "All semesters: 40% off"],
        maxScholarshipPct: 50,
      },
      {
        level: "Undergraduate",
        label: "Undergraduate (4 yrs)",
        visa: "D-2 Normal (CoA at local embassy)",
        requirements: ["IELTS 6.0", "GPA 3.2/4.0", "Education gap ≤ 2 yrs"],
        language: "ielts",
        ieltsMin: 6.0,
        schedule: TBC,
        majors: [
          { name: "Business Administration", tuition: 4373800 },
          { name: "Computer Engineering", tuition: 5718800 },
        ],
        scholarship: ["IELTS 8.0 / TOEFL 112 → 70% off", "IELTS 6.5 / TOEFL 100 → 40% off", "IELTS 5.5 / TOEFL 71 → 30% off"],
        maxScholarshipPct: 70,
      },
    ],
  },
  {
    slug: "konkuk",
    name: "Konkuk University",
    city: "Seoul",
    region: "Seoul",
    whyChoose: [
      "A Seoul university with D-2 e-visa processing.",
      "Four scholarship tiers, from 30% at IELTS 5.5 up to 100% at IELTS 8.5.",
      "Two application rounds: March and late April to early May.",
    ],
    programs: [
      {
        level: "Undergraduate",
        label: "Undergraduate (4 yrs)",
        visa: "D-2 E-Visa",
        requirements: ["IELTS 6.5+", "GPA 3.0/4.0", "Education gap ≤ 3 yrs"],
        language: "ielts",
        ieltsMin: 6.5,
        schedule: ["Round 1: Mar 9–20", "Round 2: Apr 27 – May 8"],
        majors: [
          { name: "International Commerce & Business", tuition: 4768000 },
          { name: "Computer Software", tuition: 6675000 },
        ],
        scholarship: [
          "IELTS 5.5 / TOEFL 71 → 30% off",
          "IELTS 7.0 / TOEFL 91 → 50% off",
          "IELTS 7.5 / TOEFL 102 → 70% off",
          "IELTS 8.5 / TOEFL 114 → 100% off",
        ],
        maxScholarshipPct: 100,
      },
    ],
  },
  {
    slug: "hufs",
    name: "Hankuk University of Foreign Studies",
    shortName: "HUFS",
    city: "Seoul",
    region: "Seoul",
    whyChoose: [
      "Seoul programs in International Studies and English Linguistics & Language Technology.",
      "Full scholarship at IELTS 8.0+, and 50% at IELTS 7.0+.",
      "Applies through the embassy, with a long second round from Apr 13 to May 29.",
    ],
    programs: [
      {
        level: "Undergraduate",
        label: "Undergraduate",
        visa: "Embassy",
        requirements: ["IELTS 5.5+"],
        language: "ielts",
        ieltsMin: 5.5,
        schedule: ["Round 1: Mar 3 – Mar 20, 2026", "Round 2: Apr 13 – May 29, 2026"],
        majors: [
          { name: "International Studies", tuition: 4496000 },
          {
            name: "English Linguistics & Language Technology",
            tuition: 4496000,
            tuitionNote: "About 50% of courses are taught in English",
          },
        ],
        scholarship: ["IELTS 7.0+ → 50% off", "IELTS 8.0+ → 100% off"],
        maxScholarshipPct: 100,
      },
    ],
  },
  {
    slug: "hansung",
    name: "Hansung University",
    city: "Seoul",
    region: "Seoul",
    whyChoose: [
      "One of the lowest undergraduate fees in Seoul: ₩4.10M per semester.",
      "A Korean Language Program (D-4-1) at ₩1.45M per semester, for students who want to learn Korean first.",
      "Up to 80% off the first undergraduate semester at IELTS 8.0 / TOEFL 112.",
    ],
    programs: [
      {
        level: "Undergraduate",
        label: "Undergraduate (4 yrs)",
        visa: "CoA or VIN",
        requirements: ["IELTS 6.0+", "GPA 3.2/4.0", "Education gap ≤ 3 yrs"],
        language: "ielts",
        ieltsMin: 6.0,
        schedule: ["Round 1: Apr 6–17", "Round 2: May 25 – Jun 5"],
        majors: [{ name: "Global K-Business", tuition: 4103000 }],
        scholarship: ["IELTS 8.0 / TOEFL 112 → 80% off", "IELTS 7.0 / TOEFL 95 → 50% off", "IELTS 5.5 / TOEFL 59 → 30% off"],
        maxScholarshipPct: 80,
      },
      {
        level: "Language program",
        label: "Korean Language Program (KAP)",
        visa: "Immigration VIN (D-4-1)",
        requirements: ["TOPIK 2 or Korean Level 2+", "GPA 2.8/4.0", "Education gap ≤ 3 yrs"],
        language: "topik",
        schedule: ["Apply until Jul 15, 2026"],
        majors: [
          {
            name: "Korean Language Studies",
            tuition: 1450000,
            tuitionNote: "One year (4 semesters) paid upfront",
          },
        ],
        scholarship: [],
        maxScholarshipPct: null,
      },
    ],
  },
  {
    slug: "shinhan",
    name: "Shinhan University",
    city: "Gyeonggi-do",
    region: "Gyeonggi",
    whyChoose: [
      "The lowest IELTS requirement on this list: IELTS 5.0 for the English for Academic Purposes program.",
      "₩1.5M per semester on a D-4-7 language visa.",
      "Applications stay open until Aug 11, 2026.",
    ],
    programs: [
      {
        level: "Language program",
        label: "English Language Program (EAP)",
        visa: "Immigration VIN (D-4-7)",
        requirements: ["IELTS 5.0+", "GPA 3.0/4.0", "Education gap ≤ 3 yrs"],
        language: "ielts",
        ieltsMin: 5.0,
        schedule: ["Apply until Aug 11, 2026"],
        majors: [
          {
            name: "English for Academic Purposes",
            tuition: 1500000,
            tuitionNote: "One year (4 semesters) paid upfront",
          },
        ],
        scholarship: [],
        maxScholarshipPct: null,
      },
    ],
  },
  {
    slug: "suwon",
    name: "Suwon University",
    city: "Gyeonggi-do",
    region: "Gyeonggi",
    whyChoose: [
      "The lowest undergraduate fee in Gyeonggi-do on this list: ₩3.26M per semester.",
      "Classes two days a week.",
    ],
    programs: [
      {
        level: "Undergraduate",
        label: "Undergraduate (4 yrs)",
        visa: "D-2 Normal (CoA at local embassy)",
        requirements: ["IELTS 5.5+", "GPA 3.2/4.0", "Education gap ≤ 3 yrs"],
        language: "ielts",
        ieltsMin: 5.5,
        schedule: TBC,
        majors: [{ name: "International Management", tuition: 3257000 }],
        scholarship: ["To be confirmed"],
        maxScholarshipPct: null,
        notes: ["Classes 2 days a week"],
      },
    ],
  },
  {
    slug: "igse",
    name: "International Graduate School of Language Education",
    shortName: "IGSE",
    city: "Seoul",
    region: "Seoul",
    whyChoose: [
      "A Seoul master's for ₩2.9M per semester, with a 50% scholarship built in for every semester.",
      "TESOL, ELT Materials Development and Applied Linguistics at master's and PhD level.",
      "Two application rounds: late April and June.",
    ],
    programs: [
      {
        level: "Master",
        label: "Postgraduate (Master, 3 yrs)",
        visa: "E-Visa (with IELTS)",
        requirements: ["IELTS 6.0+", "GPA 3.0/4.0 (or 2.4+)", "Education gap ≤ 3 yrs"],
        language: "ielts",
        ieltsMin: 6.0,
        schedule: ["Round 1: Apr 27 – May 13", "Round 2: Jun 8–24"],
        majors: [
          { name: "K-International Business Administration", tuition: 2900000, tuitionNote: "After 50% scholarship" },
        ],
        scholarship: ["50% fixed, every semester (already included in the tuition shown)"],
        maxScholarshipPct: 50,
        tuitionAfterScholarship: true,
      },
      {
        level: "Master",
        label: "Postgraduate (Master, 2 yrs)",
        visa: "D-2 Regular",
        requirements: ["Ask us for entry requirements"],
        language: "tbc",
        schedule: TBC,
        majors: [
          {
            name: "TESOL / ELT Materials Development / Applied Linguistics",
            tuition: 3700000,
            tuitionNote: "After 35% scholarship",
          },
        ],
        scholarship: ["35% fixed, every semester (already included in the tuition shown)"],
        maxScholarshipPct: 35,
        tuitionAfterScholarship: true,
      },
      {
        level: "PhD",
        label: "PhD",
        visa: "D-2 Regular",
        requirements: ["Ask us for entry requirements"],
        language: "tbc",
        schedule: TBC,
        majors: [
          {
            name: "TESOL / ELT Materials Development / Applied Linguistics",
            tuition: 3700000,
            tuitionNote: "After 35% scholarship",
          },
        ],
        scholarship: ["35% fixed, every semester (already included in the tuition shown)"],
        maxScholarshipPct: 35,
        tuitionAfterScholarship: true,
      },
    ],
  },
  {
    slug: "jeonju",
    name: "Jeonju University",
    city: "Jeonju-si, Jeollabuk-do",
    region: "Other regions",
    whyChoose: [
      "Every undergraduate freshman gets at least 40% off, rising to 70% at IELTS 7.5.",
      "A master's in Management or Tourism with no IELTS or TOPIK required.",
      "A D-2 Regional visa option with a lower GPA requirement (3.0).",
    ],
    programs: [
      {
        level: "Undergraduate",
        label: "Undergraduate (4 yrs)",
        visa: "D-2 Normal / D-2 Regional (VIN)",
        requirements: ["IELTS 5.5+", "GPA 3.2/4.0 (3.0 for Regional visa)", "Education gap ≤ 3 yrs"],
        language: "ielts",
        ieltsMin: 5.5,
        schedule: TBC,
        majors: [
          { name: "Business Administration", tuition: 3915000 },
          { name: "Hotel Management", tuition: 3915000 },
        ],
        scholarship: [
          "All freshmen: 40% off",
          "Countries where English is an official language: 50% off",
          "IELTS 6.0 / TOEFL 79 → 50% off",
          "IELTS 6.5 / TOEFL 91 → 60% off",
          "IELTS 7.5 / TOEFL 104 → 70% off",
        ],
        maxScholarshipPct: 70,
      },
      {
        level: "Master",
        label: "Postgraduate (Master, 3 yrs)",
        visa: "E-Visa (without IELTS)",
        requirements: ["No IELTS/TOPIK required", "GPA 2.8/4.0", "Education gap ≤ 5 yrs"],
        language: "none",
        schedule: TBC,
        majors: [
          { name: "Management", tuition: 4574000 },
          { name: "Tourism Management", tuition: 4574000 },
        ],
        scholarship: ["GPA 3.0/4.5 → 30% off for all freshmen"],
        maxScholarshipPct: 30,
      },
    ],
  },
  {
    slug: "wonkwang",
    name: "Wonkwang University",
    city: "Iksan-si, Jeollabuk-do",
    region: "Other regions",
    whyChoose: [
      "The cheapest no-IELTS master's on this list, from ₩3.37M per semester.",
      "50% off for every undergraduate freshman in Agriculture.",
      "A 2-year Wellness Care (caregiver) track with up to 100% off the first semester at TOPIK 3.",
    ],
    programs: [
      {
        level: "Master",
        label: "Postgraduate (Master, 2 yrs)",
        visa: "E-Visa (without IELTS)",
        requirements: ["No IELTS required", "GPA 60%+", "Education gap ≤ 5 yrs"],
        language: "none",
        schedule: TBC,
        majors: [
          { name: "Business Administration", tuition: 3367900 },
          { name: "Computer Software Engineering", tuition: 4457100 },
        ],
        scholarship: ["All freshmen: 30% off"],
        maxScholarshipPct: 30,
      },
      {
        level: "Undergraduate",
        label: "Undergraduate (4 yrs)",
        visa: "D-2 Normal (CoA at local embassy)",
        requirements: ["IELTS 5.5+", "GPA 3.2/4.0", "Education gap ≤ 3 yrs"],
        language: "ielts",
        ieltsMin: 5.5,
        schedule: TBC,
        majors: [{ name: "Agriculture", tuition: 3811500 }],
        scholarship: ["All freshmen: 50% off"],
        maxScholarshipPct: 50,
      },
      {
        level: "Undergraduate",
        label: "Undergraduate — Caregiver track (2 yrs)",
        visa: "Immigration VIN",
        requirements: ["TOPIK 2+", "GPA 3.0/4.0", "Education gap ≤ 5 yrs"],
        language: "topik",
        schedule: TBC,
        majors: [{ name: "Wellness Care", tuition: 3248000 }],
        scholarship: ["TOPIK 2 → 50% off all semesters", "TOPIK 3 → 100% off 1st semester, then 50% off all semesters"],
        maxScholarshipPct: 100,
      },
    ],
  },
  {
    slug: "baekseok",
    name: "Baekseok University",
    city: "Cheonan-si, Chungcheongnam-do",
    region: "Other regions",
    whyChoose: [
      "Every freshman gets 50% off, with extra discounts at TOPIK 3 and above.",
      "A 4-year Global Senior Care degree for students heading into caregiving.",
      "Two application rounds: Apr 1 – May 10 and Jun 22 – Jul 5.",
    ],
    programs: [
      {
        level: "Undergraduate",
        label: "Undergraduate — Caregiver track (4 yrs)",
        visa: "Immigration VIN",
        requirements: ["TOPIK 2+", "GPA 2.8/4.0", "Education gap ≤ 3 yrs"],
        language: "topik",
        schedule: ["Round 1: Apr 1 – May 10", "Round 2: Jun 22 – Jul 5"],
        majors: [{ name: "Global Senior Care", tuition: 3908000 }],
        scholarship: ["All freshmen: 50% off", "TOPIK 3 → +30%", "TOPIK 4 → +40%", "TOPIK 5 → +45%", "TOPIK 6 → +50%"],
        maxScholarshipPct: 50,
      },
    ],
  },
  {
    slug: "chosun-college",
    name: "Chosun College of Science & Technology",
    city: "Gwangju",
    region: "Other regions",
    whyChoose: [
      "The lowest undergraduate fee on this list: ₩3.03M per semester.",
      "Every freshman gets ₩1,000,000 off, and TOPIK 4 means 100% off.",
      "A 2-year program, so a shorter route to a qualification.",
    ],
    programs: [
      {
        level: "Undergraduate",
        label: "Undergraduate (2 yrs)",
        visa: "Root-Korean (CoA at local embassy)",
        requirements: ["TOPIK 2+", "GPA 3.2/4.0", "Education gap ≤ 3 yrs"],
        language: "topik",
        schedule: ["Round 1: May 4–15", "Round 2: Jun 1–12"],
        majors: [{ name: "Mechanical Convergence", tuition: 3033000 }],
        scholarship: ["All freshmen: ₩1,000,000 scholarship", "TOPIK 3 → 50% off", "TOPIK 4 → 100% off"],
        maxScholarshipPct: 100,
      },
    ],
  },
  {
    slug: "shinansan",
    name: "Shinansan University",
    city: "Gyeonggi-do",
    region: "Gyeonggi",
    whyChoose: [
      "Three application rounds, running from Mar 23 to Jun 24.",
      "A 2-year program with classes two days a week.",
      "₩1.5M off for every freshman, then ₩1M off every semester with a GPA of 2.0+.",
    ],
    programs: [
      {
        level: "Undergraduate",
        label: "Undergraduate (2 yrs)",
        visa: "D-2 Normal (CoA at local embassy)",
        requirements: ["IELTS 5.5+", "GPA 3.2/4.0", "Education gap ≤ 3 yrs"],
        language: "ielts",
        ieltsMin: 5.5,
        schedule: ["Round 1: Mar 23 – Apr 17", "Round 2: Apr 20 – Jun 16", "Round 3: Jun 22–24"],
        majors: [
          { name: "Business Administration", tuition: 3373000, tuitionNote: "+ ₩570,000 Korean language fee" },
          { name: "Computer Information", tuition: 3685000, tuitionNote: "+ ₩570,000 Korean language fee" },
        ],
        scholarship: ["All freshmen: ₩1,500,000", "Every semester (GPA 2.0+): ₩1,000,000"],
        maxScholarshipPct: null,
        notes: ["Classes 2 days a week"],
      },
    ],
  },
  {
    slug: "semyung",
    name: "Semyung University",
    city: "Jecheon-si, Chungcheongbuk-do",
    region: "Other regions",
    whyChoose: [
      "Hotel Management from ₩3.17M per semester, among the lowest undergraduate fees here.",
      "30% off for every freshman.",
    ],
    programs: [
      {
        level: "Undergraduate",
        label: "Undergraduate (4 yrs)",
        visa: "D-2 Normal (CoA at local embassy)",
        requirements: ["IELTS 5.5+", "GPA 3.2/4.0", "Education gap ≤ 3 yrs"],
        language: "ielts",
        ieltsMin: 5.5,
        schedule: TBC,
        majors: [{ name: "Hotel Management", tuition: 3169000 }],
        scholarship: ["All freshmen: 30% off"],
        maxScholarshipPct: 30,
      },
    ],
  },
  {
    slug: "eulji",
    name: "Eulji University",
    city: "Seoul",
    region: "Seoul",
    whyChoose: [
      "A fixed 50% scholarship for every semester, even without IELTS.",
      "Business Administration & Global Big Data AI Engineering at master's and PhD level.",
      "An undergraduate Global Big Data AI Engineering degree.",
    ],
    programs: [
      {
        level: "Undergraduate",
        label: "Undergraduate (4 yrs)",
        visa: "D-2 Regular",
        requirements: ["IELTS required", "GPA: standard requirement"],
        language: "ielts",
        schedule: TBC,
        majors: [
          {
            name: "Global Big Data AI Engineering",
            tuition: null,
            tuitionNote: "≈ US$3,800 per semester",
          },
        ],
        scholarship: ["All semesters: 50% fixed (available even without IELTS)"],
        maxScholarshipPct: 50,
      },
      {
        level: "Master",
        label: "Postgraduate (Master)",
        visa: "E-Visa",
        requirements: ["Ask us for entry requirements — 50% scholarship available without IELTS"],
        language: "tbc",
        schedule: TBC,
        majors: [{ name: "Business Administration & Global Big Data AI Engineering", tuition: 4931000 }],
        scholarship: ["1st to last semester: 50% fixed"],
        maxScholarshipPct: 50,
      },
      {
        level: "PhD",
        label: "PhD",
        visa: "E-Visa",
        requirements: ["Ask us for entry requirements"],
        language: "tbc",
        schedule: TBC,
        majors: [{ name: "Business Administration & Global Big Data AI Engineering", tuition: 5213000 }],
        scholarship: ["1st to last semester: 50% fixed"],
        maxScholarshipPct: 50,
      },
    ],
  },
  {
    slug: "sahmyook",
    name: "Sahmyook University",
    city: "Seoul",
    region: "Seoul",
    whyChoose: [
      "The lowest undergraduate fee among the Seoul universities here: ₩4.03M per semester.",
      "50% off at admission, then 30–60% from the second semester based on GPA.",
      "Business Administration at undergraduate, master's and PhD level.",
    ],
    programs: [
      {
        level: "Undergraduate",
        label: "Undergraduate (4 yrs)",
        visa: "D-2 Regular",
        requirements: ["IELTS required (standard)"],
        language: "ielts",
        schedule: TBC,
        majors: [
          { name: "Business Administration", tuition: 4034000 },
          { name: "Global Korean Studies", tuition: 4886000 },
          { name: "Early Childhood Education", tuition: 4886000 },
          { name: "AI Convergence", tuition: 4886000 },
          { name: "Global Arts & Culture", tuition: 4886000 },
          { name: "Integrative Biotechnology", tuition: 4886000 },
        ],
        scholarship: ["Admission: 50% off", "2nd semester onwards: 30–60% (GPA-based)"],
        maxScholarshipPct: 50,
      },
      {
        level: "Master",
        label: "Postgraduate (Master)",
        visa: "E-Visa",
        requirements: ["Ask us for entry requirements"],
        language: "tbc",
        schedule: TBC,
        majors: [{ name: "Business Administration", tuition: 4620000 }],
        scholarship: ["Admission: 50% off", "2nd semester onwards: 30–60% (GPA-based)"],
        maxScholarshipPct: 50,
      },
      {
        level: "PhD",
        label: "PhD",
        visa: "D-2 Regular",
        requirements: ["Ask us for entry requirements"],
        language: "tbc",
        schedule: TBC,
        majors: [{ name: "Business Administration", tuition: 4750000 }],
        scholarship: ["Admission: 50% off", "2nd semester onwards: 30–60% (GPA-based)"],
        maxScholarshipPct: 50,
      },
    ],
  },
  {
    slug: "myongji",
    name: "Myongji University",
    city: "Yongin, Gyeonggi-do",
    region: "Gyeonggi",
    whyChoose: [
      "40% off at IELTS 5.5, rising to 80% at IELTS 7.0.",
      "GPA-based scholarships of 20–100% from the second semester.",
      "A specialist Global Smart Infrastructure / Civil Engineering degree.",
    ],
    programs: [
      {
        level: "Undergraduate",
        label: "Undergraduate (4 yrs)",
        visa: "D-2 Regular",
        requirements: ["IELTS 5.5+", "GPA: standard requirement"],
        language: "ielts",
        ieltsMin: 5.5,
        schedule: TBC,
        majors: [{ name: "Global Smart Infrastructure / Civil Engineering", tuition: 5896000 }],
        scholarship: [
          "IELTS 5.5 → 40% off",
          "IELTS 6.0 → 60% off",
          "IELTS 6.5 → 70% off",
          "IELTS 7.0 → 80% off",
          "2nd semester onwards: 20–100% (GPA-based)",
        ],
        maxScholarshipPct: 80,
      },
    ],
  },
  {
    slug: "kwangwoon",
    name: "Kwangwoon University",
    city: "Seoul",
    region: "Seoul",
    whyChoose: [
      "Semiconductor System Engineering in Seoul.",
      "30–80% off the first semester by IELTS score, then 30–100% by GPA from semester two.",
    ],
    programs: [
      {
        level: "Undergraduate",
        label: "Undergraduate (4 yrs)",
        visa: "D-2 Regular",
        requirements: ["IELTS 5.5+", "GPA: standard requirement"],
        language: "ielts",
        ieltsMin: 5.5,
        schedule: TBC,
        majors: [{ name: "Semiconductor System Engineering", tuition: 5253000 }],
        scholarship: [
          "IELTS 5.5 → 30% off",
          "IELTS 6.5 → 50% off",
          "IELTS 7.5 → 70% off",
          "IELTS 8.0 → 80% off",
          "2nd semester onwards: 30–100% (GPA-based)",
        ],
        maxScholarshipPct: 80,
      },
    ],
  },
];

// ---------- helpers ----------

export const studyLevels: StudyLevel[] = ["Undergraduate", "Master", "MBA", "PhD", "Language program"];
export const regions: Region[] = ["Seoul", "Gyeonggi", "Busan", "Other regions"];

export const regionLabels: Record<Region, string> = {
  Seoul: "Seoul",
  Gyeonggi: "Gyeonggi-do (Seoul area)",
  Busan: "Busan",
  "Other regions": "Other regions",
};

export function majorLanguage(program: KoreaProgram, major: KoreaMajor): LanguageRoute {
  return major.language ?? program.language;
}

/** Lowest listed KRW tuition across the given programs (gross fees only unless includeNet). */
export function lowestTuition(programs: KoreaProgram[], includeNet = false): number | null {
  let min: number | null = null;
  for (const p of programs) {
    if (p.tuitionAfterScholarship && !includeNet) continue;
    for (const m of p.majors) {
      if (m.tuition !== null && (min === null || m.tuition < min)) min = m.tuition;
    }
  }
  return min;
}

export function maxScholarship(uni: KoreaUniversity): number | null {
  const values = uni.programs.map((p) => p.maxScholarshipPct).filter((v): v is number => v !== null);
  return values.length ? Math.max(...values) : null;
}

export function lowestIelts(uni: KoreaUniversity): number | null {
  const values = uni.programs.map((p) => p.ieltsMin).filter((v): v is number => v !== undefined);
  return values.length ? Math.min(...values) : null;
}

export function hasNoIeltsOption(uni: KoreaUniversity): boolean {
  return uni.programs.some((p) => p.majors.some((m) => majorLanguage(p, m) === "none"));
}

export function hasTopikRoute(uni: KoreaUniversity): boolean {
  return uni.programs.some((p) => p.language === "topik");
}

export function levelsOffered(uni: KoreaUniversity): StudyLevel[] {
  return studyLevels.filter((l) => uni.programs.some((p) => p.level === l));
}

export function formatKRW(value: number): string {
  return `₩${new Intl.NumberFormat("en-US").format(value)}`;
}

export function formatKRWShort(value: number): string {
  return `₩${(value / 1_000_000).toFixed(2).replace(/0$/, "")}M`;
}
