"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  CalendarDays,
  Check,
  Clock,
  GraduationCap,
  Languages,
  MapPin,
  Maximize2,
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
  formatDate,
  formatRound,
  hasNoIeltsOption,
  levelsOffered,
  lowestIelts,
  lowestTuition,
  majorLanguage,
  maxScholarship,
  programWindow,
  regionLabels,
  roundStatus,
  universityWindow,
  type ProgramWindow,
  regions,
  studyLevels,
  type KoreaProgram,
  type KoreaUniversity,
  type LanguageRoute,
  type Region,
  type StudyLevel,
} from "@/data/koreaUniversities";

type LanguageFilter = "all" | "ielts" | "none";
type SortKey = "tuition" | "scholarship" | "name";

const MAX_COMPARE = 3;

/** The university list and the current time, shared by every part of the directory. */
const Directory = createContext<{ universities: KoreaUniversity[]; now: number }>({ universities: [], now: 0 });
const useDirectory = () => useContext(Directory);

const budgetOptions = [
  { value: "all", label: "Any budget" },
  { value: "3500000", label: "Under ₩3.5M / semester" },
  { value: "4500000", label: "Under ₩4.5M / semester" },
  { value: "6000000", label: "Under ₩6M / semester" },
];

const languageOptions: { value: LanguageFilter; label: string }[] = [
  { value: "all", label: "Any" },
  { value: "ielts", label: "I have IELTS" },
  { value: "none", label: "No IELTS needed" },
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
  if (!parts.length) parts.push("Ask us");
  return parts.join(" · ");
}

export default function KoreaUniversityExplorer({
  universities,
  now: serverNow,
}: {
  universities: KoreaUniversity[];
  /** ISO time the page was generated; replaced by the visitor's clock after load. */
  now: string;
}) {
  const [now, setNow] = useState(() => Date.parse(serverNow));
  useEffect(() => setNow(Date.now()), []);
  const directory = useMemo(() => ({ universities, now }), [universities, now]);
  const [openOnly, setOpenOnly] = useState(false);
  const [view, setView] = useState<"browse" | "compare">("browse");
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState<StudyLevel | "all">("all");
  const [region, setRegion] = useState<Region | "all">("all");
  const [language, setLanguage] = useState<LanguageFilter>("all");
  const [budget, setBudget] = useState("all");
  const [sort, setSort] = useState<SortKey>("tuition");
  const [compare, setCompare] = useState<string[]>([]);
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const openUni = universities.find((u) => u.slug === openSlug) ?? null;
  const closeModal = useCallback(() => setOpenSlug(null), []);

  const results = useMemo(() => {
    const budgetValue = budget === "all" ? null : Number(budget);
    const list = universities
      .filter((u) => region === "all" || u.region === region)
      .map((u) => filterUniversity(u, { query, level, language, budget: budgetValue }))
      .filter((u): u is KoreaUniversity => u !== null)
      .filter((u) => !openOnly || ["open", "upcoming"].includes(universityWindow(u, now).state));

    return list.sort((a, b) => {
      if (sort === "name") return a.name.localeCompare(b.name);
      if (sort === "scholarship") return (maxScholarship(b) ?? -1) - (maxScholarship(a) ?? -1);
      return (tuitionFrom(a.programs).value ?? Infinity) - (tuitionFrom(b.programs).value ?? Infinity);
    });
  }, [universities, now, openOnly, query, level, region, language, budget, sort]);

  const filtersActive =
    query !== "" || level !== "all" || region !== "all" || language !== "all" || budget !== "all" || openOnly;

  const resetFilters = () => {
    setQuery("");
    setLevel("all");
    setRegion("all");
    setLanguage("all");
    setBudget("all");
    setOpenOnly(false);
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
    <Directory.Provider value={directory}>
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
                English test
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
              <span className="font-semibold text-ink">{results.length}</span> of {universities.length} universities
              {filtersActive && (
                <button onClick={resetFilters} className="ml-3 text-brass-dark underline-offset-2 hover:underline">
                  Clear filters
                </button>
              )}
            </p>
            <div className="flex flex-wrap items-center gap-3">
            <label
              className={cn(
                "flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors",
                openOnly ? "border-route bg-route/10 text-route-dark" : "border-ink/15 text-ink-60 hover:text-ink"
              )}
            >
              <input
                type="checkbox"
                checked={openOnly}
                onChange={(e) => setOpenOnly(e.target.checked)}
                className="h-4 w-4 accent-[#2F6F5E]"
              />
              Open or opening soon
            </label>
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
                  onOpen={() => setOpenSlug(uni.slug)}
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

      <AnimatePresence>
        {openUni && (
          <UniversityModal
            key={openUni.slug}
            uni={openUni}
            selected={compare.includes(openUni.slug)}
            compareFull={compare.length >= MAX_COMPARE}
            onToggleCompare={() => toggleCompare(openUni.slug)}
            onClose={closeModal}
          />
        )}
      </AnimatePresence>
    </Directory.Provider>
  );
}

// ---------- card ----------

function UniversityCard({
  uni,
  selected,
  compareFull,
  onToggleCompare,
  onOpen,
}: {
  uni: KoreaUniversity;
  selected: boolean;
  compareFull: boolean;
  onToggleCompare: () => void;
  onOpen: () => void;
}) {
  const { now } = useDirectory();
  const majorCount = uni.programs.reduce((n, p) => n + p.majors.length, 0);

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
            <button onClick={onOpen} className="text-left hover:text-brass-dark">
              {uni.name}
            </button>
            {uni.shortName && <span className="ml-2 align-middle font-mono text-xs text-ink-60">{uni.shortName}</span>}
          </h3>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-ink-60">
            <MapPin size={14} className="text-brass-dark" /> {uni.city}
          </p>
        </div>
        <CompareToggle selected={selected} disabled={!selected && compareFull} onToggle={onToggleCompare} />
      </header>

      <WindowBadge window={universityWindow(uni, now)} className="mt-3 self-start" />

      <StatStrip uni={uni} className="mt-4" />

      <div className="mt-4 flex flex-wrap gap-1.5">
        {levelsOffered(uni).map((l) => (
          <span key={l} className="rounded-full border border-ink/15 px-3 py-1 text-xs text-ink">
            {l}
          </span>
        ))}
      </div>

      <WhyChoose uni={uni} className="mt-5 flex-1" />

      <button
        onClick={onOpen}
        aria-haspopup="dialog"
        className="mt-5 flex min-h-[48px] items-center justify-between gap-3 rounded-xl bg-ink px-5 text-sm font-semibold text-paper transition-colors hover:bg-brass-dark"
      >
        <span>
          View programs, fees &amp; scholarships
          <span className="ml-2 font-normal text-paper/60">
            {majorCount} {majorCount === 1 ? "course" : "courses"}
          </span>
        </span>
        <Maximize2 size={16} />
      </button>
    </article>
  );
}

function CompareToggle({
  selected,
  disabled,
  onToggle,
  inverse = false,
}: {
  selected: boolean;
  disabled: boolean;
  onToggle: () => void;
  inverse?: boolean;
}) {
  return (
    <button
      onClick={onToggle}
      disabled={disabled}
      aria-pressed={selected}
      title={disabled ? `You can compare up to ${MAX_COMPARE} universities` : undefined}
      className={cn(
        "flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-full border px-3 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-40",
        selected
          ? "border-brass bg-brass text-paper"
          : inverse
            ? "border-paper/30 text-paper hover:border-paper"
            : "border-ink/15 text-ink hover:border-brass hover:text-brass-dark"
      )}
    >
      {selected ? <Check size={14} /> : <Plus size={14} />}
      {selected ? "Comparing" : "Compare"}
    </button>
  );
}

function StatStrip({ uni, className }: { uni: KoreaUniversity; className?: string }) {
  const fromTuition = tuitionFrom(uni.programs);
  const scholarship = maxScholarship(uni);
  return (
    <dl className={cn("grid grid-cols-3 gap-2 rounded-xl bg-paper-dim p-3 text-center", className)}>
      <div>
        <dt className="mono-label text-[10px] text-ink-60">Tuition from</dt>
        <dd className="mt-1 text-sm font-semibold text-ink sm:text-base">
          {fromTuition.value !== null ? formatKRWShort(fromTuition.value) : "Ask us"}
          <span className="block text-[11px] font-normal text-ink-60">
            {fromTuition.afterScholarship ? "after scholarship" : "per semester"}
          </span>
        </dd>
      </div>
      <div>
        <dt className="mono-label text-[10px] text-ink-60">Scholarship</dt>
        <dd className="mt-1 text-sm font-semibold text-ink sm:text-base">
          {scholarship !== null ? `Up to ${scholarship}%` : "Ask us"}
          <span className="block text-[11px] font-normal text-ink-60">1st semester</span>
        </dd>
      </div>
      <div>
        <dt className="mono-label text-[10px] text-ink-60">English</dt>
        <dd className="mt-1 text-xs font-semibold leading-snug text-ink sm:text-sm">{languageSummary(uni)}</dd>
      </div>
    </dl>
  );
}

function WhyChoose({ uni, className }: { uni: KoreaUniversity; className?: string }) {
  if (!uni.whyChoose.length) return null;
  return (
    <div className={className}>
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
  );
}

// ---------- application status ----------

function windowText(w: ProgramWindow): string {
  switch (w.state) {
    case "open":
      return `Open · closes ${formatDate(w.round.end, false)} (${w.daysLeft} ${w.daysLeft === 1 ? "day" : "days"} left)`;
    case "upcoming":
      return `Opens ${formatDate(w.round.start ?? w.round.end)}`;
    case "closed":
      return "Closed · next intake dates coming soon";
    default:
      return "Dates to be announced";
  }
}

function WindowBadge({ window: w, className, inverse = false }: { window: ProgramWindow; className?: string; inverse?: boolean }) {
  const tone =
    w.state === "open"
      ? "bg-route/15 text-route-dark"
      : w.state === "upcoming"
        ? "bg-sky/20 text-ink"
        : inverse
          ? "bg-paper/10 text-paper/70"
          : "bg-ink/5 text-ink-60";
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold", tone, inverse && w.state === "open" && "bg-route-light/25 text-paper", inverse && w.state === "upcoming" && "text-paper", className)}>
      <Clock size={13} />
      {windowText(w)}
    </span>
  );
}

// ---------- details popup ----------

function UniversityModal({
  uni,
  selected,
  compareFull,
  onToggleCompare,
  onClose,
}: {
  uni: KoreaUniversity;
  selected: boolean;
  compareFull: boolean;
  onToggleCompare: () => void;
  onClose: () => void;
}) {
  const { now } = useDirectory();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = `uni-modal-${uni.slug}`;

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), select, input, [tabindex]:not([tabindex="-1"])'
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      previouslyFocused?.focus();
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
      className="fixed inset-0 z-[90] flex items-end justify-center bg-ink/70 backdrop-blur-sm sm:items-center sm:p-6"
    >
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 40, opacity: 0 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[94vh] w-full max-w-6xl flex-col overflow-hidden rounded-t-pass bg-paper shadow-panel sm:max-h-[90vh] sm:rounded-pass"
      >
        <header className="flex items-start justify-between gap-4 bg-ink px-5 py-5 text-paper sm:px-8">
          <div>
            <p className="mono-label flex items-center gap-1.5 text-brass-light">
              <MapPin size={13} /> {uni.city} · {regionLabels[uni.region]}
            </p>
            <h2 id={titleId} className="mt-2 font-display text-2xl leading-tight text-paper sm:text-3xl">
              {uni.name}
              {uni.shortName && <span className="ml-3 align-middle font-mono text-sm text-paper/60">{uni.shortName}</span>}
            </h2>
            <WindowBadge window={universityWindow(uni, now)} className="mt-3" inverse />
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <CompareToggle selected={selected} disabled={!selected && compareFull} onToggle={onToggleCompare} inverse />
            <button
              ref={closeRef}
              onClick={onClose}
              aria-label="Close"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-paper/10 hover:bg-paper/20"
            >
              <X size={20} />
            </button>
          </div>
        </header>

        <div className="overflow-y-auto px-5 py-6 sm:px-8 sm:py-8">
          <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
            <div className="space-y-4">
              <StatStrip uni={uni} />
              <div className="flex flex-wrap gap-1.5">
                {levelsOffered(uni).map((l) => (
                  <span key={l} className="rounded-full border border-ink/15 px-3 py-1 text-xs text-ink">
                    {l}
                  </span>
                ))}
              </div>
            </div>
            <WhyChoose uni={uni} className="rounded-xl border border-route/20 bg-route/5 p-4" />
          </div>

          <h3 className="mt-8 font-display text-xl text-ink">
            Programs &amp; fees <span className="font-body text-sm text-ink-60">({uni.programs.length})</span>
          </h3>
          <div className={cn("mt-4 grid items-start gap-5", uni.programs.length > 1 && "lg:grid-cols-2")}>
            {uni.programs.map((p, i) => (
              <ProgramBlock key={`${p.label}-${i}`} program={p} />
            ))}
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-xl bg-paper-dim p-5 sm:flex-row sm:items-center">
            <p className="max-w-xl text-xs leading-relaxed text-ink-60">
              Tuition is per semester in Korean won, before scholarship unless marked. Fees, requirements and dates
              change each cycle, so confirm with a counsellor before you apply.
            </p>
            <Link href="/contact" className="btn-primary shrink-0">
              Ask about {uni.shortName ?? uni.name.split(" ")[0]} <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function ProgramBlock({ program: p }: { program: KoreaProgram }) {
  const { now } = useDirectory();
  const win = programWindow(p, now);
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
          <ul className="mt-1 space-y-1 text-ink/80">
            {p.rounds.map((r, i) => {
              const status = roundStatus(r, now);
              return (
                <li key={i} className={cn("flex flex-wrap items-center gap-x-2", status === "closed" && "text-ink-60 line-through decoration-ink/30")}>
                  {formatRound(r)}
                  {status === "open" && <span className="rounded-full bg-route/15 px-2 text-[11px] font-semibold text-route-dark no-underline">Open now</span>}
                  {status === "upcoming" && <span className="rounded-full bg-sky/20 px-2 text-[11px] font-semibold text-ink">Upcoming</span>}
                </li>
              );
            })}
            {p.scheduleNotes.map((n) => (
              <li key={n} className="text-xs text-ink-60">
                {n}
              </li>
            ))}
          </ul>
          {(win.state === "closed" || win.state === "tba") && (
            <p className="mt-2 rounded-lg bg-brass/10 px-3 py-2 text-xs text-brass-dark">
              {win.state === "closed"
                ? "These rounds have closed. Next intake dates are coming soon — fees shown are from the last intake, so check with us."
                : "Dates not announced yet — ask us and we'll tell you as soon as they're out."}
            </p>
          )}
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
            {p.majors.map((m, i) => (
              <tr key={`${m.name}-${i}`} className="border-b border-ink/5 last:border-0 align-top">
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
  const { universities, now } = useDirectory();
  const unis = selected
    .map((slug) => universities.find((u) => u.slug === slug))
    .filter((u): u is KoreaUniversity => u !== undefined);
  const available = universities.filter((u) => !selected.includes(u.slug));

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
    { label: "Applications", values: (u) => ({ text: windowText(universityWindow(u, now)) }) },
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
