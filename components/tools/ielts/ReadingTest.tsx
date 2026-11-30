"use client";

import { useMemo, useRef } from "react";
import { cn } from "@/lib/utils";
import { READING_PASSAGES, READING_SECONDS } from "@/data/ielts/reading";
import type { ObjectiveResult, ReadingPassage } from "@/data/ielts/types";
import { readingBand, scoreAnswers } from "@/lib/ielts/scoring";
import {
  ConfirmButton,
  QuestionGroupView,
  QuestionNavigator,
  TimerBadge,
  eyebrow,
  panel,
  primaryBtn,
  secondaryBtn,
  useAnswerSetter,
  useCountdown,
  useStoredState,
} from "./shared";

const ALL_QUESTIONS = READING_PASSAGES.flatMap((p) => p.groups.flatMap((g) => g.questions));

export default function ReadingTest({
  onFinish,
  onExit,
}: {
  onFinish: (result: ObjectiveResult) => void;
  onExit?: () => void;
}) {
  const [answers, setAnswers] = useStoredState<Record<number, string>>("reading:answers", {});
  const [passageId, setPassageId] = useStoredState<number>("reading:passage", 1);
  const onAnswer = useAnswerSetter(setAnswers);
  const passageRef = useRef<HTMLDivElement>(null);
  const questionsRef = useRef<HTMLDivElement>(null);

  const passage = READING_PASSAGES.find((p) => p.id === passageId) ?? (READING_PASSAGES[0] as ReadingPassage);

  const submit = () => {
    const raw = scoreAnswers(ALL_QUESTIONS, answers);
    onFinish({ answers, raw, band: readingBand(raw), finishedAt: new Date().toISOString() });
  };
  const remaining = useCountdown("reading", READING_SECONDS, submit);

  const goTo = (id: number) => {
    setPassageId(id);
    passageRef.current?.scrollTo({ top: 0 });
    questionsRef.current?.scrollTo({ top: 0 });
  };

  const jumpTo = (n: number) => {
    const target = READING_PASSAGES.find((p) => p.groups.some((g) => g.questions.some((q) => q.n === n)));
    if (target && target.id !== passage.id) setPassageId(target.id);
    window.setTimeout(() => document.getElementById(`q-${n}`)?.scrollIntoView({ behavior: "smooth", block: "center" }), 50);
  };

  const answered = useMemo(() => ALL_QUESTIONS.filter((q) => answers[q.n]?.trim()).length, [answers]);

  return (
    <div className="space-y-6">
      <div className={cn(panel, "flex flex-wrap items-center justify-between gap-4 !py-4")}>
        <div>
          <p className={eyebrow}>Academic Reading · 3 passages · 40 questions</p>
          <p className="mt-1 text-sm text-ink-60">
            {answered} of 40 answered · spend about 20 minutes on each passage
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <TimerBadge seconds={remaining} />
          {onExit && <ConfirmButton label="Leave" confirmLabel="Leave and lose answers?" onConfirm={onExit} className={secondaryBtn} />}
          <ConfirmButton label="Submit Reading" confirmLabel="Yes, submit now" onConfirm={submit} className={primaryBtn} />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2" role="tablist" aria-label="Reading passages">
        {READING_PASSAGES.map((p) => {
          const qs = p.groups.flatMap((g) => g.questions);
          const done = qs.filter((q) => answers[q.n]?.trim()).length;
          return (
            <button
              key={p.id}
              role="tab"
              type="button"
              aria-selected={p.id === passage.id}
              onClick={() => goTo(p.id)}
              className={cn(
                "rounded-xl border px-4 py-3 text-left transition-colors",
                p.id === passage.id ? "border-brass bg-brass text-paper" : "border-ink/10 bg-paper-dim text-ink hover:border-brass"
              )}
            >
              <span className="block text-sm font-semibold">Passage {p.id}</span>
              <span className={cn("block text-xs", p.id === passage.id ? "text-paper/80" : "text-ink-60")}>
                Q{qs[0]?.n}–{qs[qs.length - 1]?.n} · {done}/{qs.length}
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <article ref={passageRef} className={cn(panel, "lg:max-h-[75vh] lg:overflow-y-auto")} aria-label={`Reading passage ${passage.id}`}>
          <p className={eyebrow}>Reading passage {passage.id}</p>
          <h2 className="mt-1 font-display text-2xl text-ink">{passage.title}</h2>
          <div className="mt-5 space-y-4">
            {passage.paragraphs.map((para) => (
              <p key={para.label} className="text-[15px] leading-7 text-ink">
                <span className="mr-2 font-mono text-sm font-semibold text-brass-dark">{para.label}</span>
                {para.text}
              </p>
            ))}
          </div>
        </article>

        <div ref={questionsRef} className={cn(panel, "lg:max-h-[75vh] lg:overflow-y-auto")}>
          {passage.groups.map((g) => (
            <QuestionGroupView key={g.questions[0]?.n} group={g} answers={answers} onAnswer={onAnswer} />
          ))}
          <div className="flex justify-between border-t border-ink/10 pt-4">
            <button type="button" className={secondaryBtn} disabled={passage.id === 1} onClick={() => goTo(passage.id - 1)}>
              ← Previous passage
            </button>
            <button type="button" className={secondaryBtn} disabled={passage.id === READING_PASSAGES.length} onClick={() => goTo(passage.id + 1)}>
              Next passage →
            </button>
          </div>
        </div>
      </div>

      <div className={cn(panel, "!py-4")}>
        <QuestionNavigator numbers={ALL_QUESTIONS.map((q) => q.n)} answers={answers} onJump={jumpTo} />
      </div>
    </div>
  );
}
