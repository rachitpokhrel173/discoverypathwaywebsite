"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Headphones, Pause, Play, RotateCcw, Square } from "lucide-react";
import { cn } from "@/lib/utils";
import { LISTENING_PARTS, LISTENING_SECONDS } from "@/data/ielts/listening";
import type { ListeningPart, ObjectiveResult } from "@/data/ielts/types";
import { listeningBand, scoreAnswers } from "@/lib/ielts/scoring";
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
import { englishVoices, speak, splitSentences, stopSpeaking, ttsSupported } from "./speech";

const ALL_QUESTIONS = LISTENING_PARTS.flatMap((p) => p.groups.flatMap((g) => g.questions));

type PlayState = "idle" | "playing" | "paused";

export default function ListeningTest({
  examMode,
  onFinish,
  onExit,
}: {
  /** Exam mode: each recording plays once, as in the real test. */
  examMode: boolean;
  onFinish: (result: ObjectiveResult) => void;
  onExit?: () => void;
}) {
  const [answers, setAnswers] = useStoredState<Record<number, string>>("listening:answers", {});
  const [partId, setPartId] = useStoredState<number>("listening:part", 1);
  const [played, setPlayed] = useStoredState<Record<number, boolean>>("listening:played", {});
  const [playState, setPlayState] = useState<PlayState>("idle");
  const [lineIndex, setLineIndex] = useState(-1);
  const [rate, setRate] = useState(0.95);
  const [canSpeak, setCanSpeak] = useState(true);
  const runRef = useRef(0);
  const onAnswer = useAnswerSetter(setAnswers);

  const part = LISTENING_PARTS.find((p) => p.id === partId) ?? (LISTENING_PARTS[0] as ListeningPart);

  const submit = () => {
    runRef.current++;
    stopSpeaking();
    const raw = scoreAnswers(ALL_QUESTIONS, answers);
    onFinish({ answers, raw, band: listeningBand(raw), finishedAt: new Date().toISOString() });
  };
  const remaining = useCountdown("listening", LISTENING_SECONDS, submit);

  useEffect(() => {
    setCanSpeak(ttsSupported());
    return () => {
      runRef.current++;
      stopSpeaking();
    };
  }, []);

  const play = async (p: ListeningPart) => {
    const run = ++runRef.current;
    stopSpeaking();
    setPlayState("playing");
    const voices = await englishVoices();
    const sameVoice = voices.male === voices.female;
    for (let i = 0; i < p.lines.length; i++) {
      const line = p.lines[i];
      if (!line) continue;
      if (runRef.current !== run) return;
      setLineIndex(i);
      const speaker = p.speakers[line.speaker];
      const isMale = speaker?.voice === "male";
      for (const sentence of splitSentences(line.text)) {
        if (runRef.current !== run) return;
        await speak(sentence, {
          voice: isMale ? voices.male : voices.female,
          rate,
          pitch: sameVoice ? (isMale ? 0.8 : 1.2) : 1,
        });
      }
      // A short pause between speakers, like a real recording.
      await new Promise((r) => window.setTimeout(r, 350));
    }
    if (runRef.current !== run) return;
    setPlayState("idle");
    setLineIndex(-1);
    setPlayed((s) => ({ ...s, [p.id]: true }));
  };

  const stop = () => {
    runRef.current++;
    stopSpeaking();
    setPlayState("idle");
    setLineIndex(-1);
  };

  const togglePause = () => {
    if (playState === "playing") {
      window.speechSynthesis.pause();
      setPlayState("paused");
    } else if (playState === "paused") {
      window.speechSynthesis.resume();
      setPlayState("playing");
    }
  };

  const switchPart = (id: number) => {
    if (playState !== "idle") {
      // In exam mode a recording can't be restarted, so count an interrupted one as heard.
      if (examMode) setPlayed((s) => ({ ...s, [part.id]: true }));
      stop();
    }
    setPartId(id);
  };

  const jumpTo = (n: number) => {
    const target = LISTENING_PARTS.find((p) => p.groups.some((g) => g.questions.some((q) => q.n === n)));
    if (target && target.id !== part.id) switchPart(target.id);
    window.setTimeout(() => document.getElementById(`q-${n}`)?.scrollIntoView({ behavior: "smooth", block: "center" }), 50);
  };

  const answered = useMemo(() => ALL_QUESTIONS.filter((q) => answers[q.n]?.trim()).length, [answers]);
  const locked = examMode && played[part.id] && playState === "idle";
  const speakerNow = lineIndex >= 0 ? part.speakers[part.lines[lineIndex]?.speaker ?? ""]?.name : null;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className={cn(panel, "flex flex-wrap items-center justify-between gap-4 !py-4")}>
        <div>
          <p className={eyebrow}>Listening · 4 parts · 40 questions</p>
          <p className="mt-1 text-sm text-ink-60">{answered} of 40 answered</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <TimerBadge seconds={remaining} />
          {onExit && <ConfirmButton label="Leave" confirmLabel="Leave and lose answers?" onConfirm={() => { stop(); onExit(); }} className={secondaryBtn} />}
          <ConfirmButton label="Submit Listening" confirmLabel="Yes, submit now" onConfirm={submit} className={primaryBtn} />
        </div>
      </div>

      {/* Part tabs */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4" role="tablist" aria-label="Listening parts">
        {LISTENING_PARTS.map((p) => {
          const qs = p.groups.flatMap((g) => g.questions);
          const done = qs.filter((q) => answers[q.n]?.trim()).length;
          return (
            <button
              key={p.id}
              role="tab"
              type="button"
              aria-selected={p.id === part.id}
              onClick={() => switchPart(p.id)}
              className={cn(
                "rounded-xl border px-4 py-3 text-left transition-colors",
                p.id === part.id ? "border-brass bg-brass text-paper" : "border-ink/10 bg-paper-dim text-ink hover:border-brass"
              )}
            >
              <span className="block text-sm font-semibold">{p.title}</span>
              <span className={cn("block text-xs", p.id === part.id ? "text-paper/80" : "text-ink-60")}>
                Q{qs[0]?.n}–{qs[qs.length - 1]?.n} · {done}/{qs.length}
                {played[p.id] ? " · heard" : ""}
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        {/* Audio */}
        <div className={cn(panel, "h-fit lg:sticky lg:top-24")}>
          <div className="flex items-center gap-2 text-brass-dark">
            <Headphones size={20} aria-hidden />
            <h2 className="font-display text-xl text-ink">{part.title}</h2>
          </div>
          <p className="mt-2 text-sm text-ink-60">{part.context}</p>

          {canSpeak ? (
            <div className="mt-5 rounded-xl border border-ink/10 bg-paper-dim p-4">
              <div className="flex h-10 items-end justify-center gap-1" aria-hidden>
                {[14, 26, 38, 22, 32, 16, 28].map((h, i) => (
                  <span
                    key={i}
                    className={cn("w-1.5 rounded-full bg-brass", playState === "playing" ? "animate-pulse" : "opacity-30")}
                    style={{ height: h, animationDelay: `${i * 120}ms` }}
                  />
                ))}
              </div>
              <p className="mt-2 text-center text-sm text-ink-60" aria-live="polite">
                {playState === "idle"
                  ? locked
                    ? "This recording has been played."
                    : "Press play when you're ready."
                  : `${playState === "paused" ? "Paused" : "Playing"}${speakerNow ? ` · ${speakerNow}` : ""} · ${lineIndex + 1}/${part.lines.length}`}
              </p>
              <div className="mt-3 flex flex-wrap justify-center gap-2">
                {playState === "idle" ? (
                  <button type="button" className={primaryBtn} disabled={locked} onClick={() => void play(part)}>
                    {played[part.id] ? <RotateCcw size={16} /> : <Play size={16} />}
                    {played[part.id] ? "Replay" : "Play recording"}
                  </button>
                ) : (
                  <>
                    <button type="button" className={secondaryBtn} onClick={togglePause}>
                      {playState === "paused" ? <Play size={16} /> : <Pause size={16} />}
                      {playState === "paused" ? "Resume" : "Pause"}
                    </button>
                    {!examMode && (
                      <button type="button" className={secondaryBtn} onClick={stop}>
                        <Square size={14} /> Stop
                      </button>
                    )}
                  </>
                )}
              </div>
              {!examMode && (
                <label className="mt-3 flex items-center justify-center gap-2 text-xs text-ink-60">
                  Speed
                  <select
                    className="rounded-md border border-ink/15 bg-paper px-2 py-1"
                    value={rate}
                    disabled={playState !== "idle"}
                    onChange={(e) => setRate(Number(e.target.value))}
                  >
                    <option value={0.85}>Slower</option>
                    <option value={0.95}>Normal</option>
                    <option value={1.05}>Faster</option>
                  </select>
                </label>
              )}
              <p className="mt-3 text-xs text-ink-60">
                {examMode
                  ? "Exam rules: each recording plays once. Answer while you listen."
                  : "Practice mode: you can replay. In the real test each recording plays only once."}{" "}
                Audio uses your browser&apos;s English voice. Headphones help.
              </p>
            </div>
          ) : (
            <div className="mt-5 rounded-xl border border-red-600/20 bg-red-50 p-4 text-sm text-red-800">
              Your browser can&apos;t play the recordings. Open this page in a recent Chrome, Edge or Safari. Meanwhile, here is the script:
              <div className="mt-3 space-y-1 text-ink">
                {part.lines.map((l, i) => (
                  <p key={i}>
                    <b>{part.speakers[l.speaker]?.name}:</b> {l.text}
                  </p>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Questions */}
        <div className={panel}>
          {part.groups.map((g) => (
            <QuestionGroupView key={g.questions[0]?.n} group={g} answers={answers} onAnswer={onAnswer} />
          ))}
          <div className="flex justify-between border-t border-ink/10 pt-4">
            <button type="button" className={secondaryBtn} disabled={part.id === 1} onClick={() => switchPart(part.id - 1)}>
              ← Previous part
            </button>
            <button type="button" className={secondaryBtn} disabled={part.id === LISTENING_PARTS.length} onClick={() => switchPart(part.id + 1)}>
              Next part →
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
