// Types and helpers for the South Korea university directory.
//
// The data itself lives in a spreadsheet laid out like the partner Excel file:
//   • live:   a published Google Sheet (KOREA_UNIVERSITIES_CSV_URL), re-read every hour
//   • backup: data/korea-universities.csv, used when the sheet isn't set up or can't be read
// See docs/UPDATING-KOREA-UNIVERSITIES.md. Parsing happens in lib/koreaSheet.ts.

export type StudyLevel = "Undergraduate" | "Master" | "MBA" | "PhD" | "Language program";
export type Region = "Seoul" | "Gyeonggi" | "Busan" | "Other regions";
/** ielts = IELTS needed · none = no IELTS needed · tbc = not stated */
export type LanguageRoute = "ielts" | "none" | "tbc";

export interface ApplicationRound {
  label: string | null;
  /** YYYY-MM-DD (Korea time); null for "until <date>" windows. */
  start: string | null;
  /** YYYY-MM-DD (Korea time), last day applications are accepted. */
  end: string;
}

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
  rounds: ApplicationRound[];
  /** Schedule text that isn't a date range, e.g. "(Year 1 entry only)". */
  scheduleNotes: string[];
  majors: KoreaMajor[];
  scholarship: string[];
  maxScholarshipPct: number | null;
  /** True when the listed tuition already has the scholarship taken off. */
  tuitionAfterScholarship?: boolean;
  notes: string[];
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

export interface KoreaDataset {
  universities: KoreaUniversity[];
  source: "sheet" | "backup";
  /** Set when the live sheet is configured but couldn't be used. */
  sheetError?: string;
  fetchedAt: string;
}

// ---------- labels ----------

export const studyLevels: StudyLevel[] = ["Undergraduate", "Master", "MBA", "PhD", "Language program"];
export const regions: Region[] = ["Seoul", "Gyeonggi", "Busan", "Other regions"];

export const regionLabels: Record<Region, string> = {
  Seoul: "Seoul",
  Gyeonggi: "Gyeonggi-do (Seoul area)",
  Busan: "Busan",
  "Other regions": "Other regions",
};

// ---------- fees, scholarships, language ----------

export function majorLanguage(program: KoreaProgram, major: KoreaMajor): LanguageRoute {
  return major.language ?? program.language;
}

/** Lowest listed KRW tuition across the given programs (full fees only unless includeNet). */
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

export function levelsOffered(uni: KoreaUniversity): StudyLevel[] {
  return studyLevels.filter((l) => uni.programs.some((p) => p.level === l));
}

export function formatKRW(value: number): string {
  return `₩${new Intl.NumberFormat("en-US").format(value)}`;
}

export function formatKRWShort(value: number): string {
  return `₩${(value / 1_000_000).toFixed(2).replace(/0$/, "")}M`;
}

// ---------- application windows ----------

const KST_OFFSET_MS = 9 * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;

function kstStart(date: string): number {
  return Date.parse(`${date}T00:00:00Z`) - KST_OFFSET_MS;
}

function kstEnd(date: string): number {
  return kstStart(date) + DAY_MS - 1;
}

export type RoundStatus = "open" | "upcoming" | "closed";

export function roundStatus(round: ApplicationRound, now: number): RoundStatus {
  if (now > kstEnd(round.end)) return "closed";
  if (round.start && now < kstStart(round.start)) return "upcoming";
  return "open";
}

/** Whole days left including today, for an open round. */
export function daysLeft(round: ApplicationRound, now: number): number {
  return Math.max(1, Math.ceil((kstEnd(round.end) - now) / DAY_MS));
}

export type ProgramWindow =
  | { state: "open"; round: ApplicationRound; daysLeft: number }
  | { state: "upcoming"; round: ApplicationRound }
  | { state: "closed" }
  | { state: "tba" };

export function programWindow(program: KoreaProgram, now: number): ProgramWindow {
  if (!program.rounds.length) return { state: "tba" };
  const open = program.rounds
    .filter((r) => roundStatus(r, now) === "open")
    .sort((a, b) => a.end.localeCompare(b.end))[0];
  if (open) return { state: "open", round: open, daysLeft: daysLeft(open, now) };
  const next = program.rounds
    .filter((r) => roundStatus(r, now) === "upcoming")
    .sort((a, b) => (a.start ?? "").localeCompare(b.start ?? ""))[0];
  if (next) return { state: "upcoming", round: next };
  return { state: "closed" };
}

/** Best window across a university's programs: open beats upcoming beats tba beats closed. */
export function universityWindow(uni: KoreaUniversity, now: number): ProgramWindow {
  const windows = uni.programs.map((p) => programWindow(p, now));
  const open = windows
    .filter((w): w is Extract<ProgramWindow, { state: "open" }> => w.state === "open")
    .sort((a, b) => a.daysLeft - b.daysLeft)[0];
  if (open) return open;
  const upcoming = windows
    .filter((w): w is Extract<ProgramWindow, { state: "upcoming" }> => w.state === "upcoming")
    .sort((a, b) => (a.round.start ?? "").localeCompare(b.round.start ?? ""))[0];
  if (upcoming) return upcoming;
  if (windows.some((w) => w.state === "tba")) return { state: "tba" };
  return { state: "closed" };
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function formatDate(date: string, withYear = true): string {
  const [y, m, d] = date.split("-").map(Number);
  return `${d} ${MONTHS[(m ?? 1) - 1]}${withYear ? ` ${y}` : ""}`;
}

export function formatRound(round: ApplicationRound): string {
  const range = round.start
    ? `${formatDate(round.start, round.start.slice(0, 4) !== round.end.slice(0, 4))} – ${formatDate(round.end)}`
    : `Until ${formatDate(round.end)}`;
  return round.label ? `${round.label}: ${range}` : range;
}
