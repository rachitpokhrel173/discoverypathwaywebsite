"use client";

import { useEffect, useMemo, useState } from "react";
import { Check, Clock, Eye, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { MOCK_EXAMS, type ExamQuestion, type MockExam } from "@/data/japanese/mockExams";
import { SpeakButton, panel, primaryBtn, secondaryBtn, shuffle, useJapaneseVoice } from "./shared";

/** Answer per question id: option index (mcq) or token order (order). */
type Answers = Record<string, number | string[]>;

function isCorrect(q: ExamQuestion, a: Answers[string] | undefined): boolean {
  if (a === undefined) return false;
  if (q.kind === "mcq") return a === q.answer;
  return Array.isArray(a) && a.join("") === q.tokens.join("");
}

function formatTime(s: number) {
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

/* ------------------------------------------------------------------ */
/*  Question views                                                      */
/* ------------------------------------------------------------------ */

function McqView({
  q,
  value,
  onChange,
  review,
  voice,
}: {
  q: Extract<ExamQuestion, { kind: "mcq" }>;
  value: number | undefined;
  onChange: (v: number) => void;
  review: boolean;
  voice: boolean | null;
}) {
  const [showScript, setShowScript] = useState(false);
  return (
    <div>
      <p lang="ja" className="text-base text-ink">{q.prompt}</p>
      {q.audio && (
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <SpeakButton text={q.audio} label="Play the recording" />
          {(voice === false || review) && (
            <button type="button" onClick={() => setShowScript((s) => !s)} className="inline-flex items-center gap-1 text-xs text-brass-dark hover:underline">
              <Eye size={14} /> {showScript ? "Hide" : "Show"} transcript
            </button>
          )}
          {voice === false && !showScript && <span className="text-xs text-ink-60">No Japanese voice on this device — read the transcript instead.</span>}
        </div>
      )}
      {q.audio && showScript && (
        <p lang="ja" className="mt-2 rounded-lg bg-paper-dim p-3 text-sm text-ink">{q.audio}</p>
      )}
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {q.options.map((opt, i) => {
          const chosen = value === i;
          const state = !review ? (chosen ? "chosen" : "idle") : i === q.answer ? "right" : chosen ? "wrong" : "dim";
          return (
            <button
              key={i}
              type="button"
              disabled={review}
              onClick={() => onChange(i)}
              lang="ja"
              className={cn(
                "flex min-h-[48px] items-center gap-3 rounded-xl border px-4 py-2 text-left text-sm transition-colors",
                state === "idle" && "border-ink/15 bg-paper hover:border-brass",
                state === "chosen" && "border-brass bg-brass/10 font-semibold",
                state === "right" && "border-route bg-route/10 text-route-dark",
                state === "wrong" && "border-red-500 bg-red-50 text-red-700",
                state === "dim" && "border-ink/10 opacity-60"
              )}
            >
              <span className="font-mono text-xs text-ink-60">{i + 1}</span>
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function OrderView({
  q,
  value,
  onChange,
  review,
}: {
  q: Extract<ExamQuestion, { kind: "order" }>;
  value: string[] | undefined;
  onChange: (v: string[]) => void;
  review: boolean;
}) {
  const scrambled = useMemo(() => {
    let s = shuffle(q.tokens);
    for (let tries = 0; tries < 5 && s.join("") === q.tokens.join(""); tries++) s = shuffle(q.tokens);
    return s;
  }, [q.tokens]);
  const built = value ?? [];
  const remaining = [...scrambled];
  built.forEach((t) => {
    const i = remaining.indexOf(t);
    if (i !== -1) remaining.splice(i, 1);
  });

  return (
    <div>
      <p className="text-base text-ink">Put the words in order: “{q.en}”</p>
      <div className={cn("mt-3 flex min-h-[52px] flex-wrap gap-2 rounded-xl border border-dashed p-2", built.length ? "border-brass/50" : "border-ink/20")}>
        {built.length === 0 && <span className="self-center px-2 text-sm text-ink-60">Tap the words below to build the sentence</span>}
        {built.map((t, i) => (
          <button
            key={`${t}-${i}`}
            type="button"
            disabled={review}
            lang="ja"
            onClick={() => onChange(built.filter((_, n) => n !== i))}
            className="rounded-lg border border-brass bg-brass/10 px-3 py-2 text-sm text-ink"
          >
            {t}
          </button>
        ))}
      </div>
      {!review && (
        <div className="mt-2 flex flex-wrap gap-2">
          {remaining.map((t, i) => (
            <button
              key={`${t}-${i}`}
              type="button"
              lang="ja"
              onClick={() => onChange([...built, t])}
              className="rounded-lg border border-ink/15 bg-paper px-3 py-2 text-sm text-ink hover:border-brass"
            >
              {t}
            </button>
          ))}
        </div>
      )}
      {review && (
        <p lang="ja" className="mt-2 text-sm text-route-dark">
          Correct order: {q.tokens.join(" ")}
        </p>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Runner                                                              */
/* ------------------------------------------------------------------ */

export default function MockExamRunner() {
  const [exam, setExam] = useState<MockExam | null>(null);
  const [answers, setAnswers] = useState<Answers>({});
  const [submitted, setSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const voice = useJapaneseVoice();

  const totalMinutes = (e: MockExam) => e.sections.reduce((s, x) => s + x.minutes, 0);
  const allQuestions = exam?.sections.flatMap((s) => s.questions) ?? [];

  useEffect(() => {
    if (!exam || submitted) return;
    const t = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          setSubmitted(true);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [exam, submitted]);

  const begin = (e: MockExam) => {
    setExam(e);
    setAnswers({});
    setSubmitted(false);
    setSecondsLeft(totalMinutes(e) * 60);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const submit = () => {
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  /* ---------------- Exam picker ---------------- */
  if (!exam) {
    return (
      <div className={panel}>
        <h3 className="font-display text-2xl text-ink">JLPT-style mini mock exams</h3>
        <p className="mt-1 text-sm text-ink-60">
          Short, timed practice exams covering vocabulary & kanji, grammar, reading and listening. They follow the JLPT question types but are much
          shorter than the real test and are not official JLPT materials.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {MOCK_EXAMS.map((e) => (
            <div key={e.id} className="flex flex-col rounded-xl border border-ink/10 bg-paper-dim p-5">
              <span className="mono-label w-fit rounded-full bg-brass/15 px-2.5 py-1 text-brass-dark">JLPT {e.level}</span>
              <h4 className="mt-3 text-lg font-semibold text-ink">{e.title}</h4>
              <p className="mt-1 flex-1 text-sm text-ink-60">{e.description}</p>
              <p className="mt-3 flex items-center gap-1 text-xs text-ink-60">
                <Clock size={14} /> {totalMinutes(e)} minutes · {e.sections.reduce((n, s) => n + s.questions.length, 0)} questions
              </p>
              <button type="button" className={cn(primaryBtn, "mt-4")} onClick={() => begin(e)}>
                Start exam
              </button>
            </div>
          ))}
        </div>
        {voice === false && (
          <p className="mt-4 text-xs text-ink-60">
            Your device has no Japanese voice installed, so listening questions will show a written transcript instead of audio.
          </p>
        )}
      </div>
    );
  }

  const answered = allQuestions.filter((q) => {
    const a = answers[q.id];
    return q.kind === "mcq" ? a !== undefined : Array.isArray(a) && a.length === q.tokens.length;
  }).length;
  const score = allQuestions.filter((q) => isCorrect(q, answers[q.id])).length;
  const pct = allQuestions.length ? Math.round((score / allQuestions.length) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Sticky header: timer while running, score once submitted */}
      <div className="sticky top-[calc(var(--header-height)+0.75rem)] z-10 flex flex-wrap items-center justify-between gap-3 rounded-pass border border-ink/10 bg-paper/95 px-5 py-3 shadow-stamp backdrop-blur">
        <div>
          <p className="text-sm font-semibold text-ink">{exam.title}</p>
          <p className="text-xs text-ink-60">
            {submitted ? `Score: ${score}/${allQuestions.length} (${pct}%)` : `${answered}/${allQuestions.length} answered`}
          </p>
        </div>
        {!submitted ? (
          <div className="flex items-center gap-3">
            <span className={cn("flex items-center gap-1 font-mono text-sm", secondsLeft < 60 ? "text-red-600" : "text-ink")}>
              <Clock size={16} /> {formatTime(secondsLeft)}
            </span>
            <button type="button" className={primaryBtn} onClick={submit}>
              Submit
            </button>
          </div>
        ) : (
          <div className="flex gap-2">
            <button type="button" className={secondaryBtn} onClick={() => begin(exam)}>
              Retake
            </button>
            <button type="button" className={primaryBtn} onClick={() => setExam(null)}>
              Other exams
            </button>
          </div>
        )}
      </div>

      {submitted && (
        <div className={panel}>
          <p className="mono-label text-brass-dark">Your results</p>
          <p className="mt-2 font-display text-5xl text-ink">{pct}%</p>
          <p className="mt-1 text-sm text-ink-60">
            {pct >= 80 ? "Strong result — you're on track for this level." : pct >= 60 ? "A solid base. Review the explanations below to close the gaps." : "Keep studying — the explanations below show what to focus on."}
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-4">
            {exam.sections.map((s) => {
              const got = s.questions.filter((q) => isCorrect(q, answers[q.id])).length;
              return (
                <div key={s.section} className="rounded-xl bg-paper-dim p-3">
                  <p className="text-xs text-ink-60">{s.title}</p>
                  <p className="text-lg font-semibold text-ink">
                    {got}/{s.questions.length}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {exam.sections.map((section, si) => (
        <section key={section.section} className={panel}>
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="font-display text-xl text-ink">
              {si + 1}. {section.title}
            </h3>
            <span className="text-xs text-ink-60">~{section.minutes} min</span>
          </div>

          {section.passage && (
            <div className="mt-4 rounded-xl border border-ink/10 bg-paper-dim p-4">
              <p lang="ja" className="whitespace-pre-line text-base leading-relaxed text-ink">{section.passage.ja}</p>
              {submitted && <p className="mt-3 whitespace-pre-line border-t border-ink/10 pt-3 text-sm text-ink-60">{section.passage.en}</p>}
            </div>
          )}

          <ol className="mt-5 space-y-6">
            {section.questions.map((q, qi) => {
              const a = answers[q.id];
              const ok = isCorrect(q, a);
              return (
                <li key={q.id} className="border-t border-ink/10 pt-5 first:border-0 first:pt-0">
                  <p className="mono-label mb-2 text-ink-60">Question {qi + 1}</p>
                  {q.kind === "mcq" ? (
                    <McqView
                      q={q}
                      value={typeof a === "number" ? a : undefined}
                      onChange={(v) => setAnswers((p) => ({ ...p, [q.id]: v }))}
                      review={submitted}
                      voice={voice}
                    />
                  ) : (
                    <OrderView
                      q={q}
                      value={Array.isArray(a) ? a : undefined}
                      onChange={(v) => setAnswers((p) => ({ ...p, [q.id]: v }))}
                      review={submitted}
                    />
                  )}
                  {submitted && (
                    <p className={cn("mt-3 flex items-start gap-2 rounded-lg p-3 text-sm", ok ? "bg-route/10 text-route-dark" : "bg-red-50 text-red-800")}>
                      {ok ? <Check size={16} className="mt-0.5 shrink-0" /> : <X size={16} className="mt-0.5 shrink-0" />}
                      <span lang="ja">
                        {a === undefined ? "Not answered. " : ""}
                        {q.explanation}
                      </span>
                    </p>
                  )}
                </li>
              );
            })}
          </ol>
        </section>
      ))}

      {!submitted && (
        <div className="flex justify-center">
          <button type="button" className={primaryBtn} onClick={submit}>
            Submit exam ({answered}/{allQuestions.length} answered)
          </button>
        </div>
      )}
    </div>
  );
}
