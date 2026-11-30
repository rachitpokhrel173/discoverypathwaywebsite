"use client";

import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import { CheckCircle2, Clock, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Question, QuestionGroup } from "@/data/ielts/types";
import { isCorrect } from "@/lib/ielts/scoring";

/* ------------------------------------------------------------------ */
/*  Styles shared by every section                                      */
/* ------------------------------------------------------------------ */

export const primaryBtn =
  "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-brass px-6 text-sm font-semibold text-paper transition-colors hover:bg-brass-dark disabled:cursor-not-allowed disabled:opacity-40";
export const secondaryBtn =
  "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-ink/15 bg-paper px-6 text-sm font-semibold text-ink transition-colors hover:border-brass disabled:cursor-not-allowed disabled:opacity-40";
export const panel = "rounded-pass border border-ink/10 bg-paper p-5 sm:p-8";
export const eyebrow = "font-mono text-xs uppercase tracking-stamp text-brass-dark";

/* ------------------------------------------------------------------ */
/*  Progress saved in the browser                                       */
/* ------------------------------------------------------------------ */

export const STORAGE_PREFIX = "dp-ielts:";

/** useState that survives a page refresh (localStorage). */
export function useStoredState<T>(key: string, initial: T) {
  const fullKey = STORAGE_PREFIX + key;
  const [value, setValue] = useState<T>(initial);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(fullKey);
      if (raw) setValue(JSON.parse(raw) as T);
    } catch {
      /* storage unavailable or corrupt: start fresh */
    }
    setLoaded(true);
  }, [fullKey]);

  useEffect(() => {
    if (!loaded) return;
    try {
      window.localStorage.setItem(fullKey, JSON.stringify(value));
    } catch {
      /* storage full or blocked: progress just won't persist */
    }
  }, [fullKey, value, loaded]);

  return [value, setValue, loaded] as const;
}

export function clearStoredProgress() {
  try {
    Object.keys(window.localStorage)
      .filter((k) => k.startsWith(STORAGE_PREFIX))
      .forEach((k) => window.localStorage.removeItem(k));
  } catch {
    /* ignore */
  }
}

/**
 * A countdown that keeps running across refreshes: the deadline is stored,
 * not the seconds left. Calls onExpire once when time runs out.
 */
export function useCountdown(key: string, totalSeconds: number, onExpire: () => void) {
  const [deadline, setDeadline, loaded] = useStoredState<number | null>(`deadline:${key}`, null);
  const [now, setNow] = useState(() => Date.now());
  const expiredRef = useRef(false);
  const onExpireRef = useRef(onExpire);
  onExpireRef.current = onExpire;

  useEffect(() => {
    if (loaded && deadline === null) setDeadline(Date.now() + totalSeconds * 1000);
  }, [loaded, deadline, setDeadline, totalSeconds]);

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 500);
    return () => window.clearInterval(id);
  }, []);

  const remaining = deadline === null ? totalSeconds : Math.max(0, Math.ceil((deadline - now) / 1000));

  useEffect(() => {
    if (deadline !== null && remaining === 0 && !expiredRef.current) {
      expiredRef.current = true;
      onExpireRef.current();
    }
  }, [deadline, remaining]);

  return remaining;
}

export function formatClock(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function TimerBadge({ seconds, label = "Time left" }: { seconds: number; label?: string }) {
  const low = seconds <= 300;
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-lg font-semibold tabular-nums",
        low ? "border-red-600/40 bg-red-50 text-red-700" : "border-ink/15 bg-paper text-ink"
      )}
      role="timer"
      aria-label={`${label}: ${formatClock(seconds)}`}
    >
      <Clock size={16} aria-hidden />
      {formatClock(seconds)}
    </div>
  );
}

/** A button that asks "are you sure?" inline instead of a browser dialog. */
export function ConfirmButton({
  label,
  confirmLabel,
  onConfirm,
  className,
}: {
  label: string;
  confirmLabel: string;
  onConfirm: () => void;
  className?: string;
}) {
  const [asking, setAsking] = useState(false);
  useEffect(() => {
    if (!asking) return;
    const id = window.setTimeout(() => setAsking(false), 5000);
    return () => window.clearTimeout(id);
  }, [asking]);
  return (
    <button
      type="button"
      className={cn(asking ? "inline-flex min-h-[44px] items-center justify-center rounded-full bg-red-700 px-6 text-sm font-semibold text-paper" : className)}
      onClick={() => (asking ? onConfirm() : setAsking(true))}
    >
      {asking ? confirmLabel : label}
    </button>
  );
}

/* ------------------------------------------------------------------ */
/*  Questions                                                           */
/* ------------------------------------------------------------------ */

const TFNG = ["TRUE", "FALSE", "NOT GIVEN"];
const YNNG = ["YES", "NO", "NOT GIVEN"];

export function groupRange(group: QuestionGroup): string {
  const first = group.questions[0]?.n;
  const last = group.questions[group.questions.length - 1]?.n;
  return first === last ? `Question ${first}` : `Questions ${first}–${last}`;
}

function QNum({ n }: { n: number }) {
  return (
    <span className="mr-3 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-ink/20 bg-paper-dim font-mono text-xs font-semibold">
      {n}
    </span>
  );
}

const textInput =
  "min-h-[40px] rounded-lg border border-ink/20 bg-white px-3 text-sm text-ink outline-none transition-colors focus:border-brass focus:ring-2 focus:ring-brass/20";

function QuestionInput({
  q,
  group,
  value,
  onChange,
}: {
  q: Question;
  group: QuestionGroup;
  value: string;
  onChange: (v: string) => void;
}) {
  if (q.type === "tfng" || q.type === "ynng" || q.type === "mcq") {
    const opts =
      q.type === "mcq"
        ? (q.options ?? []).map((o) => ({ value: o.charAt(0), label: o }))
        : (q.type === "tfng" ? TFNG : YNNG).map((o) => ({ value: o, label: o }));
    return (
      <div className={cn("ml-10 mt-2 flex gap-2", q.type === "mcq" ? "flex-col" : "flex-wrap")} role="radiogroup" aria-label={`Question ${q.n}`}>
        {opts.map((o) => (
          <label
            key={o.value}
            className={cn(
              "flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm transition-colors",
              value === o.value ? "border-brass bg-brass/10 text-ink" : "border-ink/10 bg-white hover:border-brass/50"
            )}
          >
            <input type="radio" name={`q${q.n}`} className="accent-brass" checked={value === o.value} onChange={() => onChange(o.value)} />
            {o.label}
          </label>
        ))}
      </div>
    );
  }
  if (q.type === "select") {
    return (
      <select
        aria-label={`Question ${q.n}`}
        className={cn(textInput, "ml-10 mt-2 max-w-full")}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="">Choose…</option>
        {(group.choices ?? []).map((c) => (
          <option key={c.value} value={c.value}>
            {c.label}
          </option>
        ))}
      </select>
    );
  }
  return null;
}

/** Puts an inline text box where "______" appears in a completion prompt. */
function CompletionPrompt({ q, value, onChange }: { q: Question; value: string; onChange: (v: string) => void }) {
  const parts = q.prompt.split("______");
  return (
    <span className="leading-9">
      {parts.map((part, i) => (
        <Fragment key={i}>
          {part}
          {i < parts.length - 1 && (
            <input
              type="text"
              aria-label={`Question ${q.n} answer`}
              autoComplete="off"
              spellCheck={false}
              className={cn(textInput, "mx-1 w-44 align-middle")}
              value={value}
              onChange={(e) => onChange(e.target.value)}
            />
          )}
        </Fragment>
      ))}
    </span>
  );
}

export function QuestionGroupView({
  group,
  answers,
  onAnswer,
}: {
  group: QuestionGroup;
  answers: Record<number, string>;
  onAnswer: (n: number, v: string) => void;
}) {
  return (
    <section className="mb-8">
      <p className={eyebrow}>{groupRange(group)}</p>
      <h3 className="mt-1 font-display text-lg text-ink">{group.title}</h3>
      <p className="mt-1 text-sm text-ink-60">{group.instructions}</p>
      {group.box && (
        <div className="mt-3 rounded-lg border border-ink/10 bg-paper-dim p-3 text-sm">
          <p className="mb-1 font-semibold">{group.box.title}</p>
          <ul className={cn(group.box.items.every((i) => !i.includes(" ")) ? "flex flex-wrap gap-2" : "space-y-0.5")}>
            {group.box.items.map((item) => (
              <li key={item} className={cn(!item.includes(" ") && "rounded-full border border-ink/15 bg-paper px-3 py-0.5")}>
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}
      {group.example && <p className="mt-2 text-sm italic text-ink-60">{group.example}</p>}
      <div className="mt-4 space-y-5">
        {group.questions.map((q) => (
          <div key={q.n} id={`q-${q.n}`}>
            <div className="flex items-start text-sm text-ink">
              <QNum n={q.n} />
              {q.type === "completion" ? (
                <CompletionPrompt q={q} value={answers[q.n] ?? ""} onChange={(v) => onAnswer(q.n, v)} />
              ) : (
                <span className="pt-1">{q.prompt}</span>
              )}
            </div>
            <QuestionInput q={q} group={group} value={answers[q.n] ?? ""} onChange={(v) => onAnswer(q.n, v)} />
          </div>
        ))}
      </div>
    </section>
  );
}

/** After the test: every question with the student's answer, the key, and why. */
export function QuestionReview({ groups, answers }: { groups: QuestionGroup[]; answers: Record<number, string> }) {
  return (
    <div className="space-y-6">
      {groups.map((group) => (
        <div key={group.questions[0]?.n}>
          <p className={eyebrow}>
            {groupRange(group)} · {group.title}
          </p>
          <ul className="mt-2 space-y-2">
            {group.questions.map((q) => {
              const given = answers[q.n] ?? "";
              const ok = isCorrect(q, given);
              return (
                <li key={q.n} className={cn("rounded-lg border p-3 text-sm", ok ? "border-route/30 bg-route/5" : "border-red-600/20 bg-red-50/60")}>
                  <div className="flex items-start gap-2">
                    {ok ? <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-route" aria-label="Correct" /> : <XCircle size={18} className="mt-0.5 shrink-0 text-red-600" aria-label="Incorrect" />}
                    <div>
                      <p className="text-ink">
                        <span className="font-mono font-semibold">{q.n}.</span> {q.prompt}
                      </p>
                      <p className="mt-1 text-ink-60">
                        Your answer: <b className="text-ink">{given || "(blank)"}</b>
                        {!ok && (
                          <>
                            {" "}· Correct: <b className="text-ink">{q.answer}</b>
                          </>
                        )}
                      </p>
                      {q.explanation && <p className="mt-1 text-ink-60">{q.explanation}</p>}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}

/** Numbered buttons for jumping between questions, like the computer-delivered test. */
export function QuestionNavigator({
  numbers,
  answers,
  onJump,
}: {
  numbers: number[];
  answers: Record<number, string>;
  onJump: (n: number) => void;
}) {
  return (
    <div className="flex flex-wrap gap-1.5" aria-label="Question navigator">
      {numbers.map((n) => (
        <button
          key={n}
          type="button"
          onClick={() => onJump(n)}
          className={cn(
            "h-8 w-8 rounded-md border font-mono text-xs font-semibold transition-colors",
            answers[n]?.trim() ? "border-brass bg-brass text-paper" : "border-ink/15 bg-paper text-ink hover:border-brass"
          )}
          aria-label={`Question ${n}${answers[n]?.trim() ? ", answered" : ""}`}
        >
          {n}
        </button>
      ))}
    </div>
  );
}

export function useAnswerSetter(setAnswers: (fn: (a: Record<number, string>) => Record<number, string>) => void) {
  return useCallback((n: number, v: string) => setAnswers((a) => ({ ...a, [n]: v })), [setAnswers]);
}

export function BandPill({ band, label }: { band: number | null; label?: string }) {
  return (
    <div className="inline-flex flex-col items-center rounded-2xl border-2 border-brass px-4 py-2 text-brass-dark">
      {label && <span className="font-mono text-[10px] uppercase tracking-stamp">{label}</span>}
      <span className="font-display text-3xl leading-none">{band === null ? "–" : band.toFixed(1)}</span>
    </div>
  );
}
