"use client";

import { useEffect, useRef, useState } from "react";
import { BookOpen, Headphones, Loader2, Mic, PenLine, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";
import { LISTENING_PARTS } from "@/data/ielts/listening";
import { READING_PASSAGES } from "@/data/ielts/reading";
import { WRITING_CHECKLIST, WRITING_TASK_1, WRITING_TASK_2 } from "@/data/ielts/writingSpeaking";
import type {
  ObjectiveResult,
  SpeakingAssessment,
  SpeakingResult,
  TaskAssessment,
  WritingAssessment,
  WritingResult,
} from "@/data/ielts/types";
import { countWords, formatBand, overallBand } from "@/lib/ielts/scoring";
import { BandPill, QuestionReview, eyebrow, panel, primaryBtn, secondaryBtn } from "./shared";
import { speakingRecordings } from "./SpeakingTest";

export type SectionId = "listening" | "reading" | "writing" | "speaking";

export interface TestResults {
  listening?: ObjectiveResult;
  reading?: ObjectiveResult;
  writing?: WritingResult;
  speaking?: SpeakingResult;
}

/* ------------------------------------------------------------------ */
/*  AI marking for Writing and Speaking                                 */
/* ------------------------------------------------------------------ */

type MarkStatus = "idle" | "loading" | "done" | "not_configured" | "error" | "empty";

const STATUS_TEXT: Record<"not_configured" | "error", string> = {
  not_configured: "Automatic marking isn't switched on for this site yet, so use the checklist below to mark your own work, or bring it to one of our IELTS classes for feedback.",
  error: "The marker couldn't be reached just now. Your answers are saved; try again in a minute.",
};

function useMarking<T>(
  kind: "writing" | "speaking",
  body: object | null,
  existing: T | undefined,
  onDone: (assessment: T) => void
) {
  const [status, setStatus] = useState<MarkStatus>(existing ? "done" : body ? "idle" : "empty");
  const started = useRef(false);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;
  const bodyJson = body ? JSON.stringify({ kind, ...body }) : null;

  const run = async () => {
    if (!bodyJson) return;
    setStatus("loading");
    try {
      const res = await fetch("/api/ielts/assess", { method: "POST", headers: { "Content-Type": "application/json" }, body: bodyJson });
      if (res.status === 503) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        setStatus(data.error === "not_configured" ? "not_configured" : "error");
        return;
      }
      if (!res.ok) return setStatus("error");
      const data = (await res.json()) as { assessment: T };
      onDoneRef.current(data.assessment);
      setStatus("done");
    } catch {
      setStatus("error");
    }
  };

  useEffect(() => {
    if (!existing && bodyJson && !started.current) {
      started.current = true;
      void run();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { status, retry: run };
}

function MarkingState({ status, retry, what }: { status: MarkStatus; retry: () => void; what: string }) {
  if (status === "loading" || status === "idle") {
    return (
      <p className="flex items-center gap-2 rounded-lg bg-paper-dim p-4 text-sm text-ink-60" aria-live="polite">
        <Loader2 size={16} className="animate-spin" /> The examiner is marking your {what}. This takes up to a minute…
      </p>
    );
  }
  if (status === "error" || status === "not_configured") {
    return (
      <div className="rounded-lg border border-amber-500/30 bg-amber-50 p-4 text-sm text-amber-900">
        <p>{STATUS_TEXT[status]}</p>
        {status === "error" && (
          <button type="button" className={cn(secondaryBtn, "mt-3")} onClick={retry}>
            <RefreshCw size={14} /> Try again
          </button>
        )}
      </div>
    );
  }
  if (status === "empty") return <p className="rounded-lg bg-paper-dim p-4 text-sm text-ink-60">Nothing was submitted, so there is nothing to mark.</p>;
  return null;
}

function AssessmentCard({ title, assessment }: { title: string; assessment: TaskAssessment }) {
  return (
    <div className="rounded-xl border border-ink/10 bg-white p-5">
      <div className="flex items-center justify-between gap-3">
        <h4 className="font-display text-lg text-ink">{title}</h4>
        <BandPill band={assessment.band} label="Band" />
      </div>
      <div className="mt-4 space-y-3">
        {assessment.criteria.map((c) => (
          <div key={c.criterion} className="border-t border-ink/10 pt-3">
            <div className="flex items-baseline justify-between gap-3">
              <p className="text-sm font-semibold text-ink">{c.criterion}</p>
              <p className="font-mono text-sm font-semibold text-brass-dark">{formatBand(c.band)}</p>
            </div>
            <p className="mt-1 text-sm text-ink-60">{c.comment}</p>
          </div>
        ))}
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-stamp text-route">What went well</p>
          <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-ink">
            {assessment.strengths.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-stamp text-brass-dark">To reach a higher band</p>
          <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-ink">
            {assessment.improvements.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Section reviews                                                     */
/* ------------------------------------------------------------------ */

function WritingReview({ result, onAssessed }: { result: WritingResult; onAssessed: (a: WritingAssessment) => void }) {
  const hasText = Boolean(result.task1.trim() || result.task2.trim());
  const { status, retry } = useMarking<WritingAssessment>("writing", hasText ? { task1: result.task1, task2: result.task2 } : null, result.assessment, onAssessed);
  const a = result.assessment;

  return (
    <div className="space-y-5">
      <MarkingState status={status} retry={() => void retry()} what="writing" />
      {a && <p className="text-[15px] leading-7 text-ink">{a.summary}</p>}
      {a && (
        <div className="grid gap-5 lg:grid-cols-2">
          <AssessmentCard title="Task 1" assessment={a.task1} />
          <AssessmentCard title="Task 2 (counts double)" assessment={a.task2} />
        </div>
      )}
      {status === "not_configured" && (
        <div className="grid gap-5 sm:grid-cols-2">
          {(["task1", "task2"] as const).map((t) => (
            <div key={t} className="rounded-xl border border-ink/10 bg-white p-5">
              <p className="font-semibold text-ink">Self-check: Task {t === "task1" ? 1 : 2}</p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-ink">
                {WRITING_CHECKLIST[t].map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
      {[
        { label: "Task 1", text: result.task1, min: WRITING_TASK_1.minWords },
        { label: "Task 2", text: result.task2, min: WRITING_TASK_2.minWords },
      ].map((t) => (
        <details key={t.label} className="rounded-xl border border-ink/10 bg-white p-4">
          <summary className="cursor-pointer text-sm font-semibold text-ink">
            Your {t.label} ({countWords(t.text)} words{countWords(t.text) < t.min ? `, under the ${t.min}-word minimum` : ""})
          </summary>
          <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-ink">{t.text || "(blank)"}</p>
        </details>
      ))}
    </div>
  );
}

function SpeakingReview({ result, onAssessed }: { result: SpeakingResult; onAssessed: (a: SpeakingAssessment) => void }) {
  const hasSpeech = result.answers.some((a) => a.transcript.trim());
  const { status, retry } = useMarking<SpeakingAssessment>(
    "speaking",
    hasSpeech ? { answers: result.answers.map(({ part, question, transcript, seconds }) => ({ part, question, transcript, seconds })) } : null,
    result.assessment,
    onAssessed
  );
  const a = result.assessment;

  return (
    <div className="space-y-5">
      {!hasSpeech ? (
        <p className="rounded-lg bg-paper-dim p-4 text-sm text-ink-60">
          No speech was transcribed, so this section can&apos;t be marked. Speech transcription works in Google Chrome and Microsoft Edge. You can still listen back to your recordings below during this visit.
        </p>
      ) : (
        <MarkingState status={status} retry={() => void retry()} what="speaking" />
      )}
      {a && <p className="text-[15px] leading-7 text-ink">{a.summary}</p>}
      {a && <AssessmentCard title="Speaking" assessment={a} />}
      <div className="space-y-3">
        {result.answers.map((ans) => {
          const audio = speakingRecordings.get(ans.id);
          return (
            <div key={ans.id} className="rounded-xl border border-ink/10 bg-white p-4">
              <p className="text-xs font-semibold uppercase tracking-stamp text-brass-dark">
                Part {ans.part} · {ans.seconds}s
              </p>
              <p className="mt-1 text-sm font-semibold text-ink">{ans.question}</p>
              <p className="mt-2 text-sm text-ink-60">{ans.transcript || "(no speech recognised)"}</p>
              {audio && <audio controls src={audio} className="mt-3 w-full" />}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Results page                                                        */
/* ------------------------------------------------------------------ */

const SECTION_META: Record<SectionId, { label: string; icon: typeof BookOpen }> = {
  listening: { label: "Listening", icon: Headphones },
  reading: { label: "Reading", icon: BookOpen },
  writing: { label: "Writing", icon: PenLine },
  speaking: { label: "Speaking", icon: Mic },
};

export function sectionBand(id: SectionId, results: TestResults): number | null {
  if (id === "listening") return results.listening?.band ?? null;
  if (id === "reading") return results.reading?.band ?? null;
  if (id === "writing") return results.writing?.assessment?.band ?? null;
  return results.speaking?.assessment?.band ?? null;
}

export default function ResultsView({
  results,
  sections,
  onUpdate,
  onRestart,
  onHome,
}: {
  results: TestResults;
  sections: SectionId[];
  onUpdate: (patch: Partial<TestResults>) => void;
  onRestart: () => void;
  onHome: () => void;
}) {
  const [tab, setTab] = useState<SectionId>(sections[0] ?? "listening");
  const bands = sections.map((s) => sectionBand(s, results));
  const complete = sections.length === 4 && bands.every((b): b is number => b !== null);
  const overall = complete ? overallBand(bands as number[]) : null;

  return (
    <div className="space-y-6">
      <div className={cn(panel, "space-y-6")}>
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div>
            <p className={eyebrow}>{sections.length === 4 ? "Mock test results" : "Practice results"}</p>
            <h2 className="mt-1 font-display text-3xl text-ink">
              {sections.length === 4 ? (overall !== null ? `Overall band ${formatBand(overall)}` : "Your results") : `${SECTION_META[sections[0] ?? "listening"].label} results`}
            </h2>
            {sections.length === 4 && overall === null && (
              <p className="mt-2 max-w-xl text-sm text-ink-60">Your overall band appears once all four sections have a band. Writing and Speaking bands come from the examiner feedback below.</p>
            )}
          </div>
          {overall !== null && <BandPill band={overall} label="Overall" />}
        </div>

        <div className={cn("grid gap-3", sections.length === 4 ? "grid-cols-2 sm:grid-cols-4" : "grid-cols-1 sm:max-w-xs")}>
          {sections.map((s) => {
            const Icon = SECTION_META[s].icon;
            const band = sectionBand(s, results);
            const raw = s === "listening" ? results.listening?.raw : s === "reading" ? results.reading?.raw : undefined;
            return (
              <button
                key={s}
                type="button"
                onClick={() => setTab(s)}
                className={cn("rounded-xl border p-4 text-left transition-colors", tab === s ? "border-brass bg-brass/5" : "border-ink/10 bg-paper-dim hover:border-brass")}
              >
                <span className="flex items-center gap-2 text-sm font-semibold text-ink">
                  <Icon size={16} className="text-brass-dark" /> {SECTION_META[s].label}
                </span>
                <span className="mt-2 block font-display text-3xl text-ink">{band === null ? "–" : formatBand(band)}</span>
                <span className="block text-xs text-ink-60">{raw !== undefined ? `${raw}/40 correct` : band === null ? "Not marked yet" : "Examiner band"}</span>
              </button>
            );
          })}
        </div>

        <p className="text-xs text-ink-60">
          Listening and Reading bands use typical raw-score conversions; each real test has its own table. Writing and Speaking are marked by AI against the public IELTS band descriptors. Treat every band here as an estimate, not an official score.
        </p>
      </div>

      <div className={panel}>
        <h3 className="mb-4 font-display text-xl text-ink">Review: {SECTION_META[tab].label}</h3>
        {/* All reviews stay mounted (hidden when not selected) so Writing and
            Speaking marking starts straight away, not when their tab is opened. */}
        {results.listening && (
          <div hidden={tab !== "listening"}>
            <QuestionReview groups={LISTENING_PARTS.flatMap((p) => p.groups)} answers={results.listening.answers} />
            <details className="mt-6 rounded-xl border border-ink/10 bg-white p-4">
              <summary className="cursor-pointer text-sm font-semibold text-ink">Read the recording scripts</summary>
              {LISTENING_PARTS.map((p) => (
                <div key={p.id} className="mt-4">
                  <p className={eyebrow}>{p.title}</p>
                  {p.lines.map((l, i) => (
                    <p key={i} className="mt-1 text-sm text-ink">
                      <b>{p.speakers[l.speaker]?.name}:</b> {l.text}
                    </p>
                  ))}
                </div>
              ))}
            </details>
          </div>
        )}
        {results.reading && (
          <div hidden={tab !== "reading"}>
            <QuestionReview groups={READING_PASSAGES.flatMap((p) => p.groups)} answers={results.reading.answers} />
          </div>
        )}
        {results.writing && (
          <div hidden={tab !== "writing"}>
            <WritingReview result={results.writing} onAssessed={(assessment) => onUpdate({ writing: { ...results.writing!, assessment } })} />
          </div>
        )}
        {results.speaking && (
          <div hidden={tab !== "speaking"}>
            <SpeakingReview result={results.speaking} onAssessed={(assessment) => onUpdate({ speaking: { ...results.speaking!, assessment } })} />
          </div>
        )}
      </div>

      <div className="flex flex-wrap gap-3">
        <button type="button" className={primaryBtn} onClick={onRestart}>
          <RefreshCw size={16} /> {sections.length === 4 ? "Take the mock test again" : "Try this section again"}
        </button>
        <button type="button" className={secondaryBtn} onClick={onHome}>
          Back to all tests
        </button>
      </div>
    </div>
  );
}
