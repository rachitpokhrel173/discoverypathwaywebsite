// Turns the partner spreadsheet (exported as CSV) into KoreaUniversity objects.
//
// The sheet is read the way a person reads the Excel file:
//   • one row per major; a blank cell means "same as above" (merged cells export blank)
//   • a new University name starts a new university
//   • a Visa Type or Degree on a row starts a new program within that university
//   • an Eligibility on a later row of a program applies to that major only
//   • the Application Fee column, if present, is ignored
//   • TOPIK: rows that require TOPIK are dropped, TOPIK scholarship lines are hidden
//
// Columns are matched by header name, so their order doesn't matter.

import {
  lowestIelts,
  lowestTuition,
  majorLanguage,
  maxScholarship,
  regionLabels,
  type ApplicationRound,
  type KoreaMajor,
  type KoreaProgram,
  type KoreaUniversity,
  type LanguageRoute,
  type Region,
  type StudyLevel,
} from "@/data/koreaUniversities";

// ---------- CSV ----------

export function parseCSV(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let quoted = false;
  const src = text.replace(/^﻿/, "");
  for (let i = 0; i < src.length; i++) {
    const c = src[i];
    if (quoted) {
      if (c === '"') {
        if (src[i + 1] === '"') {
          cell += '"';
          i++;
        } else quoted = false;
      } else cell += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") {
      row.push(cell);
      cell = "";
    } else if (c === "\n" || c === "\r") {
      if (c === "\r" && src[i + 1] === "\n") i++;
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
    } else cell += c;
  }
  if (cell !== "" || row.length) {
    row.push(cell);
    rows.push(row);
  }
  return rows;
}

// ---------- cell helpers ----------

const clean = (s: string) => s.replace(/\s+/g, " ").trim();
const lines = (s: string) =>
  s
    .split(/\r?\n/)
    .map(clean)
    .filter((l) => l !== "" && !/^[-—–]+$/.test(l));

type Column = "university" | "location" | "visa" | "degree" | "major" | "eligibility" | "schedule" | "tuition" | "scholarship" | "remark";

function columnFor(header: string): Column | null {
  const h = header.toLowerCase().replace(/\s+/g, " ");
  if (h.includes("application fee")) return null;
  if (h.includes("university") || h.includes("institution")) return "university";
  if (h.includes("location") || h.includes("city")) return "location";
  if (h.includes("visa")) return "visa";
  if (h.includes("degree") || h.includes("level")) return "degree";
  if (h.includes("major") || h.includes("course") || h.includes("program")) return "major";
  if (h.includes("eligib") || h.includes("requirement")) return "eligibility";
  if (h.includes("schedule") || h.includes("intake") || h.includes("deadline") || h.includes("period")) return "schedule";
  if (h.includes("tuition")) return "tuition";
  if (h.includes("scholarship")) return "scholarship";
  if (h.includes("remark") || h.includes("note")) return "remark";
  return null;
}

const hasTopik = (s: string) => /topik/i.test(s);

function slugify(s: string) {
  return s
    .toLowerCase()
    .replace(/\(.*?\)/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function regionFor(location: string): Region {
  if (/seoul/i.test(location)) return "Seoul";
  if (/busan/i.test(location)) return "Busan";
  if (/gyeonggi|seongnam|yongin|suwon|ansan|incheon|goyang|bucheon/i.test(location)) return "Gyeonggi";
  return "Other regions";
}

function levelFor(degree: string): StudyLevel {
  if (/ph\.?\s?d|doctor/i.test(degree)) return "PhD";
  if (/\bmba\b/i.test(degree)) return "MBA";
  if (/language|\beap\b|\bkap\b|d-4/i.test(degree)) return "Language program";
  if (/master|post\s*grad/i.test(degree)) return "Master";
  return "Undergraduate";
}

/** Removes TOPIK from requirement text. Returns null if the requirement itself is TOPIK. */
function cleanRequirement(line: string): string | null {
  let l = line.replace(/\s*\/\s*TOPIK\b/gi, "").replace(/\s+or\s+TOPIK\b[^,;)]*/gi, "");
  if (/no\s*topik/i.test(l)) return "Korean-taught track — no language test required";
  if (hasTopik(l)) return null;
  l = clean(l);
  return l || null;
}

function languageFor(reqs: string[]): { language: LanguageRoute; ieltsMin?: number } {
  const text = reqs.join(" ");
  const noTest = (l: string) =>
    /^(no\b|n\/a\b|without\b|not required)/i.test(l) ||
    /(ielts|language test|english test)\s+(is\s+)?not required/i.test(l) ||
    /no language test/i.test(l);
  if (reqs.some(noTest)) return { language: "none" };
  if (/ielts|toefl|pte|english/i.test(text)) {
    const bands = reqs
      .filter((r) => !/preferred/i.test(r))
      .flatMap((r) => Array.from(r.matchAll(/ielts\s*(\d(?:\.\d)?)/gi), (m) => Number(m[1])))
      .filter((n) => n >= 3 && n <= 9);
    return { language: "ielts", ieltsMin: bands.length ? Math.min(...bands) : undefined };
  }
  return { language: "tbc" };
}

function parseTuition(cell: string): Pick<KoreaMajor, "tuition" | "tuitionNote"> & { net: boolean } {
  const text = cell.replace(/\s+/g, " ").trim();
  const net = /after\s.*scholarship/i.test(text);
  if (!text || /^(tbc|to be (confirmed|determined))$/i.test(text)) return { tuition: null, net };
  if (/usd|\$/i.test(text)) return { tuition: null, tuitionNote: text.replace(/^~/, "≈ "), net };
  const m = text.match(/\d{1,3}(?:,\d{3})+|\d{6,}/);
  if (!m) return { tuition: null, tuitionNote: text, net };
  const tuition = Number(m[0].replace(/,/g, ""));
  const note = clean(text.replace(m[0], "").replace(/^[\s/]*semester/i, "").replace(/^\((.*)\)$/, "$1").replace(/^[\s(]+|[\s)]+$/g, ""));
  return { tuition, tuitionNote: note || undefined, net };
}

function maxPct(scholarship: string[]): number | null {
  const pcts = scholarship
    .filter((l) => !/2nd|second|alumni|from .*semester/i.test(l))
    .flatMap((l) => Array.from(l.matchAll(/(\d{1,3})\s*%/g), (m) => Number(m[1])))
    .filter((n) => n > 0 && n <= 100);
  return pcts.length ? Math.max(...pcts) : null;
}

// ---------- dates ----------

const MONTHS: Record<string, number> = {
  jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, sept: 9, oct: 10, nov: 11, dec: 12,
};

interface DatePart {
  y: number | null;
  m: number;
  d: number;
}

const iso = (p: DatePart, fallbackYear: number) =>
  `${p.y ?? fallbackYear}-${String(p.m).padStart(2, "0")}-${String(p.d).padStart(2, "0")}`;

const fullYear = (y: string) => (y.length === 2 ? 2000 + Number(y) : Number(y));

/** Finds dates in order: 11-Sep-26, 2026-09-11, Sep 11(, 2026), 11 Sep (2026), and "Apr 1–15" style ranges. */
function findDates(input: string): DatePart[] {
  // "Apr 1–15" → "Apr 1 – Apr 15" so every date has its own month.
  const text = input.replace(
    /\b([A-Za-z]{3,9})\.?\s+(\d{1,2})\s*[–—~-]\s*(\d{1,2})(?![\d:-])/g,
    (all, mon: string, a: string, b: string) => (monthOf(mon) ? `${mon} ${a} – ${mon} ${b}` : all)
  );
  const out: { at: number; part: DatePart }[] = [];
  const taken: [number, number][] = [];
  const add = (at: number, len: number, part: DatePart) => {
    if (taken.some(([a, b]) => at < b && at + len > a)) return;
    if (part.m < 1 || part.m > 12 || part.d < 1 || part.d > 31) return;
    taken.push([at, at + len]);
    out.push({ at, part });
  };
  for (const m of text.matchAll(/(\d{4})-(\d{1,2})-(\d{1,2})/g))
    add(m.index!, m[0].length, { y: Number(m[1]), m: Number(m[2]), d: Number(m[3]) });
  // 11-Sep-26 · 11 Sep 2026 · 11-Sep
  for (const m of text.matchAll(/\b(\d{1,2})[-\s]([A-Za-z]{3,9})\.?(?:[-\s,]+(\d{4}|\d{2})(?![\d:]))?/g)) {
    const mon = monthOf(m[2]!);
    if (mon) add(m.index!, m[0].length, { y: m[3] ? fullYear(m[3]) : null, m: mon, d: Number(m[1]) });
  }
  // Sep 11 · Sep 11, 2026
  for (const m of text.matchAll(/\b([A-Za-z]{3,9})\.?\s+(\d{1,2})(?!\d)(?:,?\s+(\d{4}))?/g)) {
    const mon = monthOf(m[1]!);
    if (mon) add(m.index!, m[0].length, { y: m[3] ? Number(m[3]) : null, m: mon, d: Number(m[2]) });
  }
  return out.sort((a, b) => a.at - b.at).map((o) => o.part);
}

function monthOf(word: string): number | undefined {
  const w = word.toLowerCase();
  return MONTHS[w.slice(0, 4)] ?? MONTHS[w.slice(0, 3)];
}

/** Splits the schedule cell into dated rounds and leftover notes. Undated year → nearest sensible year. */
export function parseSchedule(cell: string, today = new Date()): { rounds: ApplicationRound[]; notes: string[] } {
  const rounds: ApplicationRound[] = [];
  const notes: string[] = [];
  let pendingLabel: string | null = null;
  for (const line of lines(cell)) {
    if (/^(tbc|tbd|to be (confirmed|determined)|—|-)/i.test(line) || /guidelines not released/i.test(line)) continue;
    const dates = findDates(line);
    if (!dates.length) {
      // "Round 1:" on its own line labels the dates on the next line.
      const bare = line.match(/^((?:round|phase)\s*\d+|\d+(?:st|nd|rd|th)\s+(?:round|phase))\s*:?$/i);
      if (bare) pendingLabel = clean(bare[1]!);
      else notes.push(line);
      continue;
    }
    const knownYear = dates.find((d) => d.y !== null)?.y ?? today.getUTCFullYear();
    const labelMatch = line.match(/^([^:]{1,30}):/);
    const label = labelMatch && !findDates(labelMatch[1]!).length ? clean(labelMatch[1]!) : pendingLabel;
    pendingLabel = null;
    const isUntil = /\b(until|by|before|deadline)\b/i.test(line) && dates.length === 1;
    const first = dates[0]!;
    const last = dates[dates.length - 1]!;
    let start = isUntil ? null : iso(first, knownYear);
    let end = iso(last, knownYear);
    // A range like "28 Dec – 5 Jan" with one year given crosses into the next year.
    if (start && end < start) end = iso({ ...last, y: (last.y ?? knownYear) + 1 }, knownYear);
    if (start === end && dates.length === 1 && !isUntil) start = null;
    rounds.push({ label, start, end });
  }
  return { rounds, notes };
}

// ---------- rows → universities ----------

type WorkingProgram = KoreaProgram & { dropped: boolean; lastTuition: string };

interface RawRow {
  university: string;
  location: string;
  visa: string;
  degree: string;
  major: string;
  eligibility: string;
  schedule: string;
  tuition: string;
  scholarship: string;
  remark: string;
}

export function parseUniversitiesCSV(csv: string, today = new Date()): KoreaUniversity[] {
  const table = parseCSV(csv);
  const headerIndex = table.findIndex((r) => r.some((c) => columnFor(c) === "university"));
  if (headerIndex < 0) throw new Error("No 'University' column found in the sheet");
  const header = table[headerIndex]!;
  const cols = new Map<Column, number>();
  header.forEach((h, i) => {
    const col = columnFor(h);
    if (col && !cols.has(col)) cols.set(col, i);
  });
  for (const required of ["university", "major", "tuition"] as Column[])
    if (!cols.has(required)) throw new Error(`No '${required}' column found in the sheet`);

  const get = (r: string[], c: Column) => {
    const i = cols.get(c);
    return i === undefined ? "" : (r[i] ?? "").trim();
  };

  const unis: KoreaUniversity[] = [];
  let uni: KoreaUniversity | null = null;
  let prog: WorkingProgram | null = null;
  let lastDegree = "";

  for (const r of table.slice(headerIndex + 1)) {
    const row: RawRow = {
      university: get(r, "university"),
      location: get(r, "location"),
      visa: get(r, "visa"),
      degree: get(r, "degree"),
      major: get(r, "major"),
      eligibility: get(r, "eligibility"),
      schedule: get(r, "schedule"),
      tuition: get(r, "tuition"),
      scholarship: get(r, "scholarship"),
      remark: get(r, "remark"),
    };
    if (Object.values(row).every((v) => v === "")) continue;

    if (row.university && clean(row.university) !== uni?.name && clean(row.university) !== uniKey(uni)) {
      const full = clean(row.university);
      const short = full.match(/\(([^)]{2,8})\)\s*$/)?.[1];
      const name = short ? clean(full.replace(/\(([^)]{2,8})\)\s*$/, "")) : full;
      const city = clean(row.location);
      uni = { slug: slugify(name), name, shortName: short, city, region: regionFor(city), whyChoose: [], programs: [] };
      unis.push(uni);
      prog = null;
      lastDegree = "";
    }
    if (!uni) continue;
    if (row.location && !uni.city) {
      uni.city = clean(row.location);
      uni.region = regionFor(uni.city);
    }

    if (!prog || row.visa || row.degree) {
      const previousVisa: string = prog ? prog.visa : "";
      const degree = clean(row.degree) || lastDegree || "Undergraduate";
      lastDegree = degree;
      const reqLines = lines(row.eligibility);
      const cleaned = reqLines.map(cleanRequirement);
      const dropped = cleaned.some((c) => c === null) && !reqLines.some((l) => /ielts|toefl|no\s/i.test(l));
      const requirements = cleaned.filter((c): c is string => c !== null);
      const { rounds, notes: scheduleNotes } = parseSchedule(row.schedule, today);
      const scholarship = lines(row.scholarship).filter((l) => !hasTopik(l) && !/^(tbc|to be)/i.test(l));
      prog = {
        level: levelFor(degree),
        label: degree,
        visa: lines(row.visa).join(" ") || previousVisa,
        requirements,
        ...languageFor(requirements),
        rounds,
        scheduleNotes,
        majors: [],
        scholarship,
        maxScholarshipPct: maxPct(scholarship),
        notes: lines(row.remark).filter((l) => !hasTopik(l) && !/application fee/i.test(l)),
        dropped,
        lastTuition: "",
      };
      if (!dropped) uni.programs.push(prog);
    } else if (row.eligibility || row.schedule || row.scholarship) {
      // Values on later rows of the same program: schedule/scholarship extend the program.
      if (row.schedule) {
        const extra = parseSchedule(row.schedule, today);
        prog.rounds.push(...extra.rounds);
        prog.scheduleNotes.push(...extra.notes);
      }
      if (row.scholarship) {
        prog.scholarship.push(...lines(row.scholarship).filter((l) => !hasTopik(l)));
        prog.maxScholarshipPct = maxPct(prog.scholarship);
      }
    }

    if (prog.dropped || !row.major) continue;

    let requirement: string | undefined;
    let language: LanguageRoute | undefined;
    if (row.eligibility && prog.majors.length > 0) {
      const own = lines(row.eligibility).map(cleanRequirement);
      if (own.some((c) => c === null) && !own.some((c) => c && /ielts|toefl|no\s/i.test(c))) continue; // TOPIK-only major
      requirement = own.filter((c): c is string => c !== null).join(" · ");
      language = languageFor([requirement]).language;
    }

    const tuitionCell = row.tuition || prog.lastTuition;
    prog.lastTuition = tuitionCell;
    const { tuition, tuitionNote, net } = parseTuition(tuitionCell);
    if (net) prog.tuitionAfterScholarship = true;
    for (const name of splitMajors(row.major)) {
      prog.majors.push({ name, tuition, tuitionNote, requirement, language });
    }
  }

  const result = unis
    .map((u) => ({
      ...u,
      programs: u.programs
        .filter((p) => p.majors.length)
        .map((p) => {
          const { dropped: _d, lastTuition: _t, ...rest } = p as WorkingProgram;
          return rest;
        }),
    }))
    .filter((u) => u.programs.length);

  // Unique slugs
  const seen = new Map<string, number>();
  for (const u of result) {
    const n = seen.get(u.slug) ?? 0;
    seen.set(u.slug, n + 1);
    if (n) u.slug = `${u.slug}-${n + 1}`;
  }
  return result;
}

function uniKey(u: KoreaUniversity | null) {
  return u ? `${u.name}${u.shortName ? ` (${u.shortName})` : ""}` : "";
}

/** "A / B / C" in one Major cell (with no parentheses) becomes separate majors. */
function splitMajors(cell: string): string[] {
  const text = clean(cell.replace(/\n/g, " "));
  if (!text) return [];
  if (!/\(/.test(text) && text.split(" / ").length > 2) return text.split(" / ").map(clean);
  return [text];
}

// ---------- highlights ----------

/** Highlights tab: first column = university (name or short name), other columns = one highlight each. */
export function parseHighlightsCSV(csv: string): Map<string, string[]> {
  const map = new Map<string, string[]>();
  const rows = parseCSV(csv);
  for (const r of rows) {
    const key = clean(r[0] ?? "").toLowerCase();
    if (!key || key === "university") continue;
    const items = r.slice(1).map(clean).filter(Boolean);
    if (items.length) map.set(key, [...(map.get(key) ?? []), ...items]);
  }
  return map;
}

const shortKRW = (n: number) => `₩${(n / 1_000_000).toFixed(2).replace(/0$/, "")}M`;

/**
 * "Why choose" points worked out from the data, so they stay true when fees change.
 * Your own points from the Highlights tab come first.
 */
export function addHighlights(unis: KoreaUniversity[], manual = new Map<string, string[]>()): KoreaUniversity[] {
  const ugFee = (u: KoreaUniversity) => lowestTuition(u.programs.filter((p) => p.level === "Undergraduate"));
  const pgFee = (u: KoreaUniversity) => lowestTuition(u.programs.filter((p) => p.level === "Master" || p.level === "MBA"));
  const noIeltsPgFee = (u: KoreaUniversity) => {
    let min: number | null = null;
    for (const p of u.programs)
      if ((p.level === "Master" || p.level === "MBA") && !p.tuitionAfterScholarship)
        for (const m of p.majors)
          if (majorLanguage(p, m) === "none" && m.tuition !== null && (min === null || m.tuition < min)) min = m.tuition;
    return min;
  };
  const courses = (u: KoreaUniversity) => u.programs.reduce((n, p) => n + p.majors.length, 0);

  const best = (fn: (u: KoreaUniversity) => number | null, pool = unis, dir: "min" | "max" = "min") => {
    const vals = pool.map(fn).filter((v): v is number => v !== null);
    if (vals.length < 2) return null;
    const target = dir === "min" ? Math.min(...vals) : Math.max(...vals);
    return { value: target, count: vals.filter((v) => v === target).length };
  };
  const lowestUg = best(ugFee);
  const lowestPg = best(pgFee);
  const lowestNoIeltsPg = best(noIeltsPgFee);
  const lowestBand = best(lowestIelts);
  const mostCourses = best(courses, unis, "max");

  return unis.map((u) => {
    const own = manual.get(u.name.toLowerCase()) ?? (u.shortName ? manual.get(u.shortName.toLowerCase()) : undefined) ?? [];
    const auto: string[] = [];
    const lead = (b: { count: number }) => (b.count === 1 ? "The lowest" : "Joint-lowest");

    const ug = ugFee(u);
    const regionPool = unis.filter((x) => x.region === u.region);
    const lowestUgRegion = best(ugFee, regionPool);
    if (ug !== null && lowestUg && ug === lowestUg.value)
      auto.push(`${lead(lowestUg)} undergraduate fee on this list: ${shortKRW(ug)} per semester.`);
    else if (ug !== null && lowestUgRegion && ug === lowestUgRegion.value && u.region !== "Other regions")
      auto.push(`${lead(lowestUgRegion)} undergraduate fee in ${regionLabels[u.region]}: ${shortKRW(ug)} per semester.`);

    const pg = pgFee(u);
    const nopg = noIeltsPgFee(u);
    if (pg !== null && lowestPg && pg === lowestPg.value)
      auto.push(`${lead(lowestPg)} master's fee on this list: ${shortKRW(pg)} per semester.`);
    else if (nopg !== null && lowestNoIeltsPg && nopg === lowestNoIeltsPg.value)
      auto.push(`${lowestNoIeltsPg.count === 1 ? "The cheapest" : "Joint-cheapest"} no-IELTS master's on this list: ${shortKRW(nopg)} per semester.`);

    const top = maxScholarship(u);
    let topLine: string | undefined;
    if (top !== null) {
      const line = u.programs
        .flatMap((p) => p.scholarship)
        .find((l) => !/2nd|second|alumni/i.test(l) && new RegExp(`\\b${top}\\s*%`).test(l));
      topLine = line;
      auto.push(line ? `Top first-semester scholarship: ${line}.` : `Up to ${top}% off the first semester.`);
    }

    const noIelts = u.programs.reduce((n, p) => n + p.majors.filter((m) => majorLanguage(p, m) === "none").length, 0);
    if (noIelts && !auto.some((a) => /no.IELTS/i.test(a)))
      auto.push(`No IELTS needed for ${noIelts === 1 ? "1 course" : `${noIelts} courses`}.`);

    const band = lowestIelts(u);
    if (band !== null && lowestBand && band === lowestBand.value && lowestBand.count === 1)
      auto.push(`Accepts IELTS ${band.toFixed(1)}, the lowest requirement on this list.`);

    if (mostCourses && courses(u) === mostCourses.value && mostCourses.count === 1)
      auto.push(`The widest choice on this list: ${courses(u)} courses.`);

    const rounds = Math.max(0, ...u.programs.map((p) => p.rounds.length));
    if (rounds >= 2) auto.push(`${rounds} application rounds, so more chances to apply.`);

    const ongoing = u.programs
      .flatMap((p) => p.scholarship)
      .find((l) => /(all|every) semesters?|fixed|1st[–-]last|entire/i.test(l) && /%/.test(l) && !/2nd/i.test(l));
    if (ongoing && ongoing !== topLine) auto.push(`Scholarship beyond the first semester: ${ongoing}.`);

    if (u.region === "Seoul") auto.push("Campus in Seoul, Korea's capital.");

    const from = lowestTuition(u.programs);
    if (from !== null && !auto.some((a) => /fee/i.test(a))) auto.push(`Fees from ${shortKRW(from)} per semester.`);

    const whyChoose = [...own, ...auto.filter((a) => !own.includes(a))].slice(0, Math.max(3, own.length));
    return { ...u, whyChoose };
  });
}
