"use client";

import { useMemo, useState } from "react";
import {
  CalendarDays,
  Check,
  ChevronDown,
  GraduationCap,
  Languages,
  MapPin,
  Percent,
  Plus,
  Scale,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  formatKRW,
  formatKRWShort,
  hasNoIeltsOption,
  hasTopikRoute,
  koreaUniversities,
  levelsOffered,
  lowestIelts,
  lowestTuition,
  majorLanguage,
  maxScholarship,
  regionLabels,
  regions,
  studyLevels,
  type KoreaProgram,
  type KoreaUniversity,
  type LanguageRoute,
  type Region,
  type StudyLevel,
} from "@/data/koreaUniversities";

type LanguageFilter = "all" | "ielts" | "none" | "topik";
type SortKey = "tuition" | "scholarship" | "name";

const MAX_COMPARE = 3;

const budgetOptions = [
  { value: "all", label: "Any budget" },
  { value: "3500000", label: "Under ₩3.5M / semester" },
  { value: "4500000", label: "Under ₩4.5M / semester" },
  { value: "6000000", label: "Under ₩6M / semester" },
];

const languageOptions: { value: LanguageFilter; label: string }[] = [
  { value: "all", label: "Any language route" },
  { value: "ielts", label: "I have IELTS" },
  { value: "none", label: "No IELTS needed" },
  { value: "topik", label: "TOPIK / Korean route" },
];

const selectClass =
  "min-h-[44px] w-full rounded-lg border border-ink/15 bg-paper px-3 text-sm focus:border-brass focus:outline-none";
const labelClass = "mb-1.5 block text-xs font-medium uppercase tracking-stamp text-ink-60";

function languageMatches(route: LanguageRoute, filter: LanguageFilter) {
  return filter === "all" || route === filter;
}

/** Narrow a university to the programs and majors that match the filters; null if nothing matches. */
function filterUniversity(
  uni: KoreaUniversity,
  f: { query: string; level: StudyLevel | "all"; language: LanguageFilter; budget: number | null }
): KoreaUniversity | null {
  const q = f.query.trim().toLowerCase();
  const nameHit =
    q === "" ||
    uni.name.toLowerCase().includes(q) ||
    (uni.shortName?.toLowerCase().includes(q) ?? false) ||
    uni.city.toLowerCase().includes(q);

  const programs: KoreaProgram[] = [];
  for (const p of uni.programs) {
    if (f.level !== "all" && p.level !== f.level) continue;
    const majors = p.majors.filter((m) => {
      if (!languageMatches(majorLanguage(p, m), f.language)) return false;
      if (f.budget !== null && (m.tuition === null || m.tuition > f.budget)) return false;
      if (!nameHit && !m.name.toLowerCase().includes(q)) return false;
      return true;
    });
    if (majors.length) programs.push({ ...p, majors });
  }
  return programs.length ? { ...uni, programs } : null;
}

/** Lowest full (pre-scholarship) fee; falls back to a fee quoted after scholarship, flagged as such. */
function tuitionFrom(programs: KoreaProgram[]): { value: number | null; afterScholarship: boolean } {
  const gross = lowestTuition(programs);
  if (gross !== null) return { value: gross, afterScholarship: false };
  const net = lowestTuition(programs, true);
  return { value: net, afterScholarship: net !== null };
}

function languageSummary(uni: KoreaUniversity): string {
  const parts: string[] = [];
  const ielts = lowestIelts(uni);
  if (ielts !== null) parts.push(`IELTS ${ielts.toFixed(1)}+`);
  if (hasNoIeltsOption(uni)) parts.push("No-IELTS option");
  if (hasTopikRoute(uni)) parts.push("TOPIK route");
  if (!parts.length) parts.push("Ask us");
  return parts.join(" · ");
}

export default function KoreaUniversityExplorer() {
  const [view, setView] = useState<"browse" | "compare">("browse");
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState<StudyLevel | "all">("all");
  const [region, setRegion] = useState<Region | "all">("all");
  const [language, setLanguage] = useState<LanguageFilter>("all");
  const [budget, setBudget] = useState("all");
  const [sort, setSort] = useState<SortKey>("tuition");
  const [compare, setCompare] = useState<string[]>([]);

  const results = useMemo(() => {
    const budgetValue = budget === "all" ? null : Number(budget);
    const list = koreaUniversities
      .filter((u) => region === "all" || u.region === region)
      .map((u) => filterUniversity(u, { query, level, language, budget: budgetValue }))
      .filter((u): u is KoreaUniversity => u !== null);

    return list.sort((a, b) => {
      if (sort === "name") return a.name.localeCompare(b.name);
      if (sort === "scholarship") return (maxScholarship(b) ?? -1) - (maxScholarship(a) ?? -1);
      return (tuitionFrom(a.programs).value ?? Infinity) - (tuitionFrom(b.programs).value ?? Infinity);
    });
  }, [query, level, region, language, budget, sort]);

  const filtersActive =
    query !== "" || level !== "all" || region !== "all" || language !== "all" || budget !== "all";

  const resetFilters = () => {
    setQuery("");
    setLevel("all");
    setRegion("all");
    setLanguage("all");
    setBudget("all");
  };

  const toggleCompare = (slug: string) =>
    setCompare((current) =>
      current.includes(slug)
        ? current.filter((s) => s !== slug)
        : current.length >= MAX_COMPARE
          ? current
          : [...current, slug]
    );

  return (
    <div>
      {/* View switch */}
      <div role="tablist" aria-label="View" className="mb-6 inline-flex rounded-full border border-ink/15 bg-paper-dim p-1">
        <button
          role="tab"
          aria-selected={view === "browse"}
          onClick={() => setView("browse")}
          className={cn(
            "min-h-[40px] rounded-full px-5 text-sm font-semibold transition-colors",
            view === "browse" ? "bg-ink text-paper" : "text-ink-60 hover:text-ink"
          )}
        >
          All universities
        </button>
        <button
          role="tab"
          aria-selected={view === "compare"}
          onClick={() => setView("compare")}
          className={cn(
            "flex min-h-[40px] items-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors",
            view === "compare" ? "bg-ink text-paper" : "text-ink-60 hover:text-ink"
          )}
        >
          <Scale size={15} /> Compare
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-xs",
              view === "compare" ? "bg-paper/15" : "bg-brass/15 text-brass-dark"
            )}
          >
            {compare.length}/{MAX_COMPARE}
          </span>
        </button>
      </div>

      {view === "browse" ? (
        <>
          {/* Filters */}
          <div className="mb-6 grid gap-4 rounded-pass border border-ink/10 bg-paper-dim p-5 sm:grid-cols-2 lg:grid-cols-6">
            <div className="sm:col-span-2">
              <label htmlFor="ku-search" className={labelClass}>
                University or course
              </label>
              <div className="relative">
                <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-60" />
                <input
                  id="ku-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="e.g. Business, IT, Sejong"
                  className={cn(selectClass, "pl-9")}
                />
              </div>
            </div>
            <div>
              <label htmlFor="ku-level" className={labelClass}>
                Level
              </label>
              <select id="ku-level" value={level} onChange={(e) => setLevel(e.target.value as StudyLevel | "all")} className={selectClass}>
                <option value="all">All levels</option>
                {studyLevels.map((l) => (
                  <option key={l} value={l}>
                    {l}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="ku-region" className={labelClass}>
                Location
              </label>
              <select id="ku-region" value={region} onChange={(e) => setRegion(e.target.value as Region | "all")} className={selectClass}>
                <option value="all">All of Korea</option>
                {regions.map((r) => (
                  <option key={r} value={r}>
                    {regionLabels[r]}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="ku-language" className={labelClass}>
                English / Korean
              </label>
              <select id="ku-language" value={language} onChange={(e) => setLanguage(e.target.value as LanguageFilter)} className={selectClass}>
                {languageOptions.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="ku-budget" className={labelClass}>
                Tuition
              </label>
              <select id="ku-budget" value={budget} onChange={(e) => setBudget(e.target.value)} className={selectClass}>
                {budgetOptions.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-ink-60" aria-live="polite">
              <span className="font-semibold text-ink">{results.length}</span> of {koreaUniversities.length} universities
              {filtersActive && (
                <button onClick={resetFilters} className="ml-3 text-brass-dark underline-offset-2 hover:underline">
                  Clear filters
                </button>
              )}
            </p>
            <label className="flex items-center gap-2 text-sm text-ink-60">
              Sort by
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                className="min-h-[40px] rounded-lg border border-ink/15 bg-paper px-3 text-sm text-ink focus:border-brass focus:outline-none"
              >
                <option value="tuition">Lowest tuition</option>
                <option value="scholarship">Highest scholarship</option>
                <option value="name">Name (A–Z)</option>
              </select>
            </label>
          </div>

          {results.length === 0 ? (
            <div className="rounded-pass border-2 border-dashed border-ink/15 px-6 py-16 text-center">
              <p className="font-display text-xl text-ink">No university matches all of those filters.</p>
              <p className="mt-2 text-sm text-ink-60">Try a wider budget or another level, or ask us and we&rsquo;ll match you.</p>
              <button onClick={resetFilters} className="btn-secondary mt-6">
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid gap-5 lg:grid-cols-2">
              {results.map((uni) => (
                <UniversityCard
                  key={uni.slug}
                  uni={uni}
                  selected={compare.includes(uni.slug)}
                  compareFull={compare.length >= MAX_COMPARE}
                  onToggleCompare={() => toggleCompare(uni.slug)}
                />
              ))}
            </div>
          )}

          {compare.length > 0 && (
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 rounded-pass border border-brass/30 bg-brass/5 p-4 text-sm">
              <span className="text-ink-60">
                {compare.length} selected for comparison
                {compare.length < 2 && " — pick at least one more"}
              </span>
              <button
                onClick={() => {
                  setView("compare");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="btn-primary"
                disabled={compare.length < 2}
              >
                <Scale size={16} /> Compare now
              </button>
            </div>
          )}
        </>
      ) : (
        <CompareView selected={compare} setSelected={setCompare} onBrowse={() => setView("browse")} />
      )}
    </div>
  );
}

// ---------- card ----------

function UniversityCard({
  uni,
  selected,
  compareFull,
  onToggleCompare,
}: {
  uni: KoreaUniversity;
  selected: boolean;
  compareFull: boolean;
  onToggleCompare: () => void;
}) {
  const [open, setOpen] = useState(false);
  const fromTuition = tuitionFrom(uni.programs);
  const scholarship = maxScholarship(uni);
  const panelId = `programs-${uni.slug}`;

  return (
    <article
      className={cn(
        "flex flex-col rounded-pass border bg-paper p-5 transition-shadow sm:p-6",
        selected ? "border-brass shadow-stamp" : "border-ink/10 hover:shadow-stamp"
      )}
    >
      <header className="flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-xl leading-tight text-ink sm:text-2xl">
            {uni.name}
            {uni.shortName && <span className="ml-2 align-middle font-mono text-xs text-ink-60">{uni.shortName}</span>}
          </h3>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-ink-60">
            <MapPin size={14} className="text-brass-dark" /> {uni.city}
          </p>
        </div>
        <button
          onClick={onToggleCompare}
          disabled={!selected && compareFull}
          aria-pressed={selected}
          title={!selected && compareFull ? `You can compare up to ${MAX_COMPARE} universities` : undefined}
          className={cn(
            "flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-full border px-3 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-40",
            selected ? "border-brass bg-brass text-paper" : "border-ink/15 text-ink hover:border-brass hover:text-brass-dark"
          )}
        >
          {selected ? <Check size={14} /> : <Plus size={14} />}
          {selected ? "Comparing" : "Compare"}
        </button>
      </header>

      <dl className="mt-5 grid grid-cols-3 gap-2 rounded-xl bg-paper-dim p-3 text-center">
        <div>
          <dt className="mono-label text-[10px] text-ink-60">Tuition from</dt>
          <dd className="mt-1 text-sm font-semibold text-ink">
            {fromTuition.value !== null ? formatKRWShort(fromTuition.value) : "Ask us"}
            <span className="block text-[11px] font-normal text-ink-60">
              {fromTuition.afterScholarship ? "after scholarship" : "per semester"}
            </span>
          </dd>
        </div>
        <div>
          <dt className="mono-label text-[10px] text-ink-60">Scholarship</dt>
          <dd className="mt-1 text-sm font-semibold text-ink">
            {scholarship !== null ? `Up to ${scholarship}%` : "Ask us"}
            <span className="block text-[11px] font-normal text-ink-60">1st semester</span>
          </dd>
        </div>
        <div>
          <dt className="mono-label text-[10px] text-ink-60">Language</dt>
          <dd className="mt-1 text-xs font-semibold leading-snug text-ink">{languageSummary(uni)}</dd>
        </div>
      </dl>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {levelsOffered(uni).map((l) => (
          <span key={l} className="rounded-full border border-ink/15 px-3 py-1 text-xs text-ink">
            {l}
          </span>
        ))}
      </div>

      <div className="mt-5">
        <p className="mono-label flex items-center gap-1.5 text-brass-dark">
          <Sparkles size={13} /> Why choose {uni.shortName ?? uni.name.split(" ")[0]}
        </p>
        <ul className="mt-2 space-y-1.5">
          {uni.whyChoose.map((w) => (
            <li key={w} className="flex gap-2 text-sm leading-relaxed text-ink/80">
              <Check size={15} className="mt-0.5 shrink-0 text-route" />
              {w}
            </li>
          ))}
        </ul>
      </div>

      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={panelId}
        className="mt-5 flex min-h-[44px] items-center justify-between rounded-lg border-t border-dashed border-ink/15 pt-3 text-sm font-semibold text-ink hover:text-brass-dark"
      >
        {open ? "Hide" : "View"} programs, fees &amp; scholarships
        <ChevronDown size={18} className={cn("transition-transform", open && "rotate-180")} />
      </button>

      {open && (
        <div id={panelId} className="mt-3 space-y-5">
          {uni.programs.map((p, i) => (
            <ProgramBlock key={`${p.label}-${i}`} program={p} />
          ))}
        </div>
      )}
    </article>
  );
}

function ProgramBlock({ program: p }: { program: KoreaProgram }) {
  return (
    <section className="rounded-xl border border-ink/10 p-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h4 className="flex items-center gap-2 font-body text-base font-semibold text-ink">
          <GraduationCap size={17} className="text-brass-dark" /> {p.label}
        </h4>
        <span className="mono-label rounded-full bg-sky/15 px-2.5 py-1 text-[10px] text-ink">{p.visa}</span>
      </div>

      <div className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
        <div>
          <p className="mono-label flex items-center gap-1.5 text-[10px] text-ink-60">
            <Languages size={12} /> Requirements
          </p>
          <ul className="mt-1 space-y-0.5 text-ink/80">
            {p.requirements.map((r) => (
              <li key={r}>{r}</li>
            ))}
            {p.notes?.map((n) => (
              <li key={n} className="text-ink-60">
                {n}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mono-label flex items-center gap-1.5 text-[10px] text-ink-60">
            <CalendarDays size={12} /> Application schedule
          </p>
          <ul className="mt-1 space-y-0.5 text-ink/80">
            {p.schedule.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-ink/10 text-left">
              <th className="py-2 pr-3 font-medium text-ink-60">Major</th>
              <th className="whitespace-nowrap py-2 text-right font-medium text-ink-60">Tuition / semester</th>
            </tr>
          </thead>
          <tbody>
            {p.majors.map((m) => (
              <tr key={m.name} className="border-b border-ink/5 last:border-0 align-top">
                <td className="py-2 pr-3 text-ink">
                  {m.name}
                  {m.requirement && <span className="block text-xs text-route">{m.requirement}</span>}
                </td>
                <td className="whitespace-nowrap py-2 text-right font-mono text-ink">
                  {m.tuition !== null ? formatKRW(m.tuition) : "—"}
                  {m.tuitionNote && <span className="block font-body text-xs text-ink-60">{m.tuitionNote}</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {p.scholarship.length > 0 && (
        <div className="mt-4 rounded-lg bg-route/5 p-3">
          <p className="mono-label flex items-center gap-1.5 text-[10px] text-route-dark">
            <Percent size={12} /> Scholarship
          </p>
          <ul className="mt-1 space-y-0.5 text-sm text-ink/80">
            {p.scholarship.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

// ---------- compare ----------

type Best = "low" | "high";

function CompareView({
  selected,
  setSelected,
  onBrowse,
}: {
  selected: string[];
  setSelected: React.Dispatch<React.SetStateAction<string[]>>;
  onBrowse: () => void;
}) {
  const unis = selected
    .map((slug) => koreaUniversities.find((u) => u.slug === slug))
    .filter((u): u is KoreaUniversity => u !== undefined);
  const available = koreaUniversities.filter((u) => !selected.includes(u.slug));

  // Fees quoted after scholarship are shown but not ranked against full fees.
  const tuitionCell = (u: KoreaUniversity, levels: StudyLevel[]) => {
    const t = tuitionFrom(u.programs.filter((p) => levels.includes(p.level)));
    if (t.value === null) return { text: "—", score: null };
    return t.afterScholarship
      ? { text: `${formatKRW(t.value)} / sem (after scholarship)`, score: null }
      : { text: `${formatKRW(t.value)} / sem`, score: t.value };
  };

  const rows: {
    label: string;
    values: (u: KoreaUniversity) => { text: string; score?: number | null };
    best?: Best;
  }[] = [
    { label: "Location", values: (u) => ({ text: u.city }) },
    { label: "Study levels", values: (u) => ({ text: levelsOffered(u).join(", ") }) },
    {
      label: "Undergraduate tuition from",
      best: "low",
      values: (u) => tuitionCell(u, ["Undergraduate"]),
    },
    {
      label: "Master's / MBA tuition from",
      best: "low",
      values: (u) => tuitionCell(u, ["Master", "MBA"]),
    },
    {
      label: "Highest 1st-semester scholarship",
      best: "high",
      values: (u) => {
        const v = maxScholarship(u);
        return { text: v !== null ? `Up to ${v}%` : "Ask us", score: v };
      },
    },
    {
      label: "Lowest IELTS accepted",
      best: "low",
      values: (u) => {
        const v = lowestIelts(u);
        return { text: v !== null ? `IELTS ${v.toFixed(1)}` : "—", score: v };
      },
    },
    { label: "No-IELTS option", values: (u) => ({ text: hasNoIeltsOption(u) ? "Yes" : "No" }) },
    { label: "TOPIK / Korean route", values: (u) => ({ text: hasTopikRoute(u) ? "Yes" : "No" }) },
    { label: "Visa routes", values: (u) => ({ text: Array.from(new Set(u.programs.map((p) => p.visa))).join("; ") }) },
  ];

  const bestScore = (row: (typeof rows)[number]) => {
    if (!row.best || unis.length < 2) return null;
    const scores = unis.map((u) => row.values(u).score).filter((s): s is number => s !== null && s !== undefined);
    if (scores.length < 2) return null;
    return row.best === "low" ? Math.min(...scores) : Math.max(...scores);
  };

  if (unis.length === 0) {
    return (
      <div className="rounded-pass border-2 border-dashed border-ink/15 px-6 py-16 text-center">
        <Scale size={32} className="mx-auto text-brass-dark" />
        <p className="mt-4 font-display text-xl text-ink">Pick up to {MAX_COMPARE} universities to compare.</p>
        <p className="mt-2 text-sm text-ink-60">Tap &ldquo;Compare&rdquo; on any university card, or add one below.</p>
        <div className="mx-auto mt-6 flex max-w-sm flex-col gap-3">
          <AddUniversitySelect available={available} onAdd={(slug) => setSelected([slug])} />
          <button onClick={onBrowse} className="btn-secondary">
            Browse all universities
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="overflow-x-auto rounded-pass border border-ink/10">
        <table className="w-full min-w-[640px] border-collapse text-sm">
          <thead>
            <tr className="bg-ink text-paper">
              <th scope="col" className="w-48 p-4 text-left align-bottom font-medium text-paper/70">
                <span className="mono-label">Side by side</span>
              </th>
              {unis.map((u) => (
                <th key={u.slug} scope="col" className="p-4 text-left align-top">
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-display text-lg leading-tight">{u.name}</span>
                    <button
                      onClick={() => setSelected((s) => s.filter((x) => x !== u.slug))}
                      aria-label={`Remove ${u.name} from comparison`}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-paper/10 hover:bg-paper/20"
                    >
                      <X size={15} />
                    </button>
                  </div>
                </th>
              ))}
              {unis.length < MAX_COMPARE && (
                <th scope="col" className="w-56 p-4 align-top">
                  <AddUniversitySelect
                    available={available}
                    onAdd={(slug) => setSelected((s) => [...s, slug])}
                    dark
                  />
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => {
              const best = bestScore(row);
              return (
                <tr key={row.label} className="border-t border-ink/10 align-top even:bg-paper-dim/60">
                  <th scope="row" className="p-4 text-left font-medium text-ink-60">
                    {row.label}
                  </th>
                  {unis.map((u) => {
                    const { text, score } = row.values(u);
                    const isBest = best !== null && score === best;
                    return (
                      <td key={u.slug} className={cn("p-4 text-ink", isBest && "font-semibold text-route-dark")}>
                        {text}
                        {isBest && (
                          <span className="ml-2 inline-flex items-center gap-1 rounded-full bg-route/10 px-2 py-0.5 align-middle text-[11px] font-semibold text-route">
                            <Check size={11} /> Best
                          </span>
                        )}
                      </td>
                    );
                  })}
                  {unis.length < MAX_COMPARE && <td />}
                </tr>
              );
            })}
            <tr className="border-t border-ink/10 align-top">
              <th scope="row" className="p-4 text-left font-medium text-ink-60">
                Why choose it
              </th>
              {unis.map((u) => (
                <td key={u.slug} className="p-4">
                  <ul className="space-y-2">
                    {u.whyChoose.map((w) => (
                      <li key={w} className="flex gap-2 leading-relaxed text-ink/80">
                        <Check size={14} className="mt-1 shrink-0 text-route" />
                        {w}
                      </li>
                    ))}
                  </ul>
                </td>
              ))}
              {unis.length < MAX_COMPARE && <td />}
            </tr>
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-xs text-ink-60">
        &ldquo;Best&rdquo; marks the lowest fee, lowest IELTS requirement, or highest scholarship among the universities
        you&rsquo;ve picked. Fees and scholarships are per semester in Korean won and can change. Confirm with us before
        you apply.
      </p>
    </div>
  );
}

function AddUniversitySelect({
  available,
  onAdd,
  dark = false,
}: {
  available: KoreaUniversity[];
  onAdd: (slug: string) => void;
  dark?: boolean;
}) {
  return (
    <select
      value=""
      onChange={(e) => e.target.value && onAdd(e.target.value)}
      aria-label="Add a university to compare"
      className={cn(
        "min-h-[44px] w-full rounded-lg border px-3 text-sm font-normal focus:border-brass focus:outline-none",
        dark ? "border-paper/30 bg-ink-soft text-paper" : "border-ink/15 bg-paper text-ink"
      )}
    >
      <option value="">+ Add a university</option>
      {available.map((u) => (
        <option key={u.slug} value={u.slug}>
          {u.name}
        </option>
      ))}
    </select>
  );
}
