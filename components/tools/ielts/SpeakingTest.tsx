"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Mic, MicOff, RotateCcw, Square, Volume2 } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  SPEAKING_CUE_CARD,
  SPEAKING_PART_1,
  SPEAKING_PART_2,
  SPEAKING_PART_2_PREP_SECONDS,
  SPEAKING_PART_3,
} from "@/data/ielts/writingSpeaking";
import type { SpeakingAnswer, SpeakingPrompt, SpeakingResult } from "@/data/ielts/types";
import { ConfirmButton, eyebrow, formatClock, panel, primaryBtn, secondaryBtn, useStoredState } from "./shared";
import { englishVoices, recognitionSupported, speak, stopSpeaking, ttsSupported, useSpeechToText } from "./speech";

/** Recordings live only for this visit; transcripts are what get saved and marked. */
export const speakingRecordings = new Map<string, string>();

type Step =
  | { kind: "question"; prompt: SpeakingPrompt; spoken: string }
  | { kind: "prep" };

const STEPS: Step[] = [
  ...SPEAKING_PART_1.map((p): Step => ({ kind: "question", prompt: p, spoken: p.question })),
  { kind: "prep" },
  { kind: "question", prompt: SPEAKING_PART_2, spoken: "Your one minute is up. Please start speaking now, and keep going for up to two minutes." },
  ...SPEAKING_PART_3.map((p): Step => ({ kind: "question", prompt: p, spoken: p.question })),
];

const PART_NAMES: Record<1 | 2 | 3, string> = {
  1: "Part 1 · Introduction and interview",
  2: "Part 2 · Long turn",
  3: "Part 3 · Discussion",
};

type Phase = "idle" | "asking" | "answering" | "saving" | "prep";

function partOf(step: Step | undefined): 1 | 2 | 3 {
  if (!step || step.kind === "prep") return 2;
  return step.prompt.part;
}

function CueCardView({ notes, onNotes }: { notes?: string; onNotes?: (v: string) => void }) {
  return (
    <div className="rounded-xl border-2 border-dashed border-brass/40 bg-white p-5">
      <p className="font-display text-lg text-ink">{SPEAKING_CUE_CARD.topic}</p>
      <p className="mt-3 text-sm text-ink-60">You should say:</p>
      <ul className="ml-5 mt-1 list-disc text-sm text-ink">
        {SPEAKING_CUE_CARD.points.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
      <p className="mt-1 text-sm text-ink">{SPEAKING_CUE_CARD.closing}</p>
      {onNotes && (
        <textarea
          aria-label="Your notes"
          placeholder="Your notes (not marked)…"
          className="mt-4 min-h-[110px] w-full rounded-lg border border-ink/15 bg-paper p-3 text-sm outline-none focus:border-brass"
          value={notes}
          onChange={(e) => onNotes(e.target.value)}
        />
      )}
    </div>
  );
}

export default function SpeakingTest({
  onFinish,
  onExit,
}: {
  onFinish: (result: SpeakingResult) => void;
  onExit?: () => void;
}) {
  const [stepIdx, setStepIdx, loaded] = useStoredState<number>("speaking:step", -1);
  const [answers, setAnswers] = useStoredState<SpeakingAnswer[]>("speaking:answers", []);
  const [notes, setNotes] = useStoredState("speaking:notes", "");
  const [phase, setPhase] = useState<Phase>("idle");
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [micError, setMicError] = useState<string | null>(null);
  const [micReady, setMicReady] = useState(false);
  const [support, setSupport] = useState({ tts: true, stt: true, recorder: true });

  const stt = useSpeechToText();
  const streamRef = useRef<MediaStream | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const startedAtRef = useRef(0);
  const finishingRef = useRef(false);
  const stepRunRef = useRef<number | null>(null);
  const answersRef = useRef(answers);
  answersRef.current = answers;

  const step = stepIdx >= 0 ? STEPS[stepIdx] : undefined;

  useEffect(() => {
    setSupport({
      tts: ttsSupported(),
      stt: recognitionSupported(),
      recorder: typeof window !== "undefined" && "MediaRecorder" in window,
    });
    return () => {
      stepRunRef.current = -1; // stops a pending question from starting a recording after leaving
      stopSpeaking();
      if (recorderRef.current?.state === "recording") recorderRef.current.stop();
      streamRef.current?.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    };
  }, []);

  const getMic = useCallback(async (): Promise<boolean> => {
    if (streamRef.current) return true;
    try {
      streamRef.current = await navigator.mediaDevices.getUserMedia({ audio: true });
      setMicReady(true);
      setMicError(null);
      return true;
    } catch {
      setMicError("We couldn't use your microphone. Allow microphone access in your browser's address bar, then try again.");
      return false;
    }
  }, []);

  /* --------------------------- answering --------------------------- */

  const startAnswer = useCallback(() => {
    finishingRef.current = false;
    startedAtRef.current = Date.now();
    chunksRef.current = [];
    if (streamRef.current && support.recorder) {
      try {
        const rec = new MediaRecorder(streamRef.current);
        rec.ondataavailable = (e) => e.data.size && chunksRef.current.push(e.data);
        rec.start();
        recorderRef.current = rec;
      } catch {
        recorderRef.current = null;
      }
    }
    stt.start();
    // Set the time limit in the same update as the phase, so the countdown
    // never sees "answering" with zero seconds left.
    setSecondsLeft(step?.kind === "question" ? step.prompt.maxSeconds : 60);
    setPhase("answering");
  }, [stt, support.recorder, step]);

  const finishAnswer = useCallback(async () => {
    if (finishingRef.current || !step || step.kind !== "question") return;
    finishingRef.current = true;
    setPhase("saving");
    const seconds = (Date.now() - startedAtRef.current) / 1000;

    const audioDone = new Promise<void>((resolve) => {
      const rec = recorderRef.current;
      if (!rec || rec.state === "inactive") return resolve();
      rec.onstop = () => {
        if (chunksRef.current.length) {
          const old = speakingRecordings.get(step.prompt.id);
          if (old) URL.revokeObjectURL(old);
          speakingRecordings.set(step.prompt.id, URL.createObjectURL(new Blob(chunksRef.current, { type: rec.mimeType })));
        }
        resolve();
      };
      rec.stop();
    });
    const [transcript] = await Promise.all([stt.stop(), audioDone]);

    const answer: SpeakingAnswer = {
      id: step.prompt.id,
      part: step.prompt.part,
      question: step.prompt.part === 2 ? SPEAKING_CUE_CARD.topic : step.prompt.question,
      transcript,
      seconds: Math.round(seconds),
    };
    const next = [...answersRef.current.filter((a) => a.id !== answer.id), answer];
    setAnswers(next);

    if (stepIdx + 1 >= STEPS.length) {
      streamRef.current?.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
      onFinish({ answers: next, finishedAt: new Date().toISOString() });
    } else {
      setPhase("idle");
      setStepIdx(stepIdx + 1);
    }
  }, [step, stepIdx, stt, setAnswers, setStepIdx, onFinish]);

  /* ------------------------ running each step ----------------------- */

  const askCurrent = useCallback(async () => {
    if (!step || step.kind !== "question") return;
    setPhase("asking");
    const { female } = await englishVoices();
    await speak(step.spoken, { voice: female, rate: 0.95 });
    if (stepRunRef.current === stepIdx) startAnswer();
  }, [step, stepIdx, startAnswer]);

  useEffect(() => {
    if (!loaded || stepIdx < 0 || stepRunRef.current === stepIdx) return;
    if (!streamRef.current) return; // waits for the microphone (see the resume screen)
    stepRunRef.current = stepIdx;
    if (step?.kind === "prep") {
      setPhase("prep");
      setSecondsLeft(SPEAKING_PART_2_PREP_SECONDS);
      void englishVoices().then(({ female }) => speak(SPEAKING_PART_2.question, { voice: female, rate: 0.95 }));
    } else {
      void askCurrent();
    }
  }, [loaded, stepIdx, step, askCurrent, micReady]);

  // One countdown drives both the Part 2 preparation and each answer's time limit.
  useEffect(() => {
    if (phase !== "answering" && phase !== "prep") return;
    const id = window.setInterval(() => setSecondsLeft((s) => Math.max(0, s - 1)), 1000);
    return () => window.clearInterval(id);
  }, [phase]);

  useEffect(() => {
    if (secondsLeft !== 0) return;
    if (phase === "answering") void finishAnswer();
    if (phase === "prep") {
      stopSpeaking();
      setPhase("idle");
      setStepIdx(stepIdx + 1);
    }
  }, [secondsLeft, phase, finishAnswer, setStepIdx, stepIdx]);

  const begin = async () => {
    if (!(await getMic())) return;
    setAnswers([]);
    setNotes("");
    stepRunRef.current = null;
    setStepIdx(0);
  };

  const resume = async () => {
    if (!(await getMic())) return;
    stepRunRef.current = null;
    setMicReady(true);
  };

  const hearAgain = async () => {
    if (!step || step.kind !== "question" || phase !== "answering") return;
    const { female } = await englishVoices();
    await speak(step.spoken, { voice: female, rate: 0.9 });
  };

  /* ----------------------------- views ------------------------------ */

  if (stepIdx < 0) {
    return (
      <div className={cn(panel, "space-y-5")}>
        <div>
          <p className={eyebrow}>Speaking · 3 parts · 11–14 minutes</p>
          <h2 className="mt-1 font-display text-2xl text-ink">Before you start</h2>
        </div>
        <ul className="list-disc space-y-1.5 pl-5 text-sm text-ink">
          <li>The examiner&apos;s questions are read aloud. When a question finishes, recording starts on its own. Speak naturally.</li>
          <li>Part 1: five short questions about you (up to 45 seconds each).</li>
          <li>Part 2: you get a topic card and one minute to make notes, then speak for one to two minutes.</li>
          <li>Part 3: four discussion questions linked to the Part 2 topic (up to 90 seconds each).</li>
          <li>Press <b>Finish answer</b> when you&apos;re done. Use a quiet room and headphones if you can.</li>
        </ul>
        {!support.stt && (
          <p className="rounded-lg border border-amber-500/30 bg-amber-50 p-3 text-sm text-amber-900">
            Your browser can&apos;t transcribe speech, so your answers can be recorded but not marked. For a band score, open this page in Google Chrome or Microsoft Edge.
          </p>
        )}
        {!support.tts && (
          <p className="rounded-lg border border-amber-500/30 bg-amber-50 p-3 text-sm text-amber-900">
            Your browser can&apos;t read the questions aloud. They&apos;ll still appear on screen.
          </p>
        )}
        {micError && <p className="rounded-lg border border-red-600/20 bg-red-50 p-3 text-sm text-red-800">{micError}</p>}
        <div className="flex flex-wrap gap-3">
          <button type="button" className={primaryBtn} onClick={() => void begin()}>
            <Mic size={16} /> Allow microphone and start
          </button>
          {onExit && (
            <button type="button" className={secondaryBtn} onClick={onExit}>
              Back
            </button>
          )}
        </div>
      </div>
    );
  }

  const part = partOf(step);
  const total = STEPS.filter((s) => s.kind === "question").length;
  const done = answers.length;

  return (
    <div className="space-y-6">
      <div className={cn(panel, "flex flex-wrap items-center justify-between gap-4 !py-4")}>
        <div>
          <p className={eyebrow}>{PART_NAMES[part]}</p>
          <p className="mt-1 text-sm text-ink-60">
            {done} of {total} answers recorded
          </p>
        </div>
        {onExit && <ConfirmButton label="Leave" confirmLabel="Leave and lose answers?" onConfirm={() => { stopSpeaking(); onExit(); }} className={secondaryBtn} />}
      </div>

      <div className="h-1.5 w-full overflow-hidden rounded-full bg-ink/10" role="progressbar" aria-valuenow={done} aria-valuemax={total}>
        <div className="h-full rounded-full bg-brass transition-all" style={{ width: `${(done / total) * 100}%` }} />
      </div>

      {!streamRef.current ? (
        <div className={cn(panel, "space-y-4")}>
          <p className="text-ink">Your test is paused. Allow the microphone again to carry on from where you left off.</p>
          {micError && <p className="text-sm text-red-700">{micError}</p>}
          <button type="button" className={primaryBtn} onClick={() => void resume()}>
            <Mic size={16} /> Continue
          </button>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-2">
          <div className={cn(panel, "space-y-4")}>
            <p className={eyebrow}>Examiner</p>
            {step?.kind === "prep" ? (
              <>
                <p className="text-[15px] leading-7 text-ink">You have one minute to prepare. You can make notes.</p>
                <CueCardView notes={notes} onNotes={setNotes} />
              </>
            ) : step?.prompt.part === 2 ? (
              <>
                <p className="text-[15px] leading-7 text-ink">Please talk about the topic for one to two minutes.</p>
                <CueCardView />
                {notes && (
                  <div className="rounded-lg bg-paper-dim p-3 text-sm text-ink-60">
                    <b className="text-ink">Your notes:</b> {notes}
                  </div>
                )}
              </>
            ) : (
              <p className="font-display text-xl leading-8 text-ink">{step?.prompt.question}</p>
            )}
          </div>

          <div className={cn(panel, "flex flex-col items-center justify-center gap-4 text-center")}>
            {phase === "prep" && (
              <>
                <p className="font-mono text-4xl font-semibold tabular-nums text-ink">{formatClock(secondsLeft)}</p>
                <p className="text-sm text-ink-60">Preparation time</p>
                <button type="button" className={secondaryBtn} onClick={() => setSecondsLeft(0)}>
                  I&apos;m ready to speak
                </button>
              </>
            )}
            {phase === "asking" && (
              <>
                <Volume2 size={40} className="animate-pulse text-brass" aria-hidden />
                <p className="text-sm text-ink-60">The examiner is speaking…</p>
                <button type="button" className={secondaryBtn} onClick={() => { stopSpeaking(); startAnswer(); }}>
                  Skip to my answer
                </button>
              </>
            )}
            {phase === "answering" && (
              <>
                <span className="relative inline-flex h-20 w-20 items-center justify-center rounded-full bg-red-600 text-paper">
                  <span className="absolute inset-0 animate-ping rounded-full bg-red-600/40" aria-hidden />
                  <Mic size={32} aria-hidden />
                </span>
                <p className="font-mono text-3xl font-semibold tabular-nums text-ink" role="timer">
                  {formatClock(secondsLeft)}
                </p>
                <p className="text-sm text-ink-60">Recording. It stops on its own when the time runs out.</p>
                {support.stt && (
                  <p className="min-h-[3rem] w-full rounded-lg bg-paper-dim p-3 text-left text-sm text-ink" aria-live="polite">
                    {stt.finalText} <span className="text-ink-60">{stt.interim}</span>
                    {!stt.finalText && !stt.interim && <span className="text-ink-60">Your words will appear here as you speak…</span>}
                  </p>
                )}
                {stt.error && (
                  <p className="flex items-center gap-2 text-sm text-red-700">
                    <MicOff size={16} /> {stt.error}
                  </p>
                )}
                <div className="flex flex-wrap justify-center gap-2">
                  <button type="button" className={primaryBtn} onClick={() => void finishAnswer()}>
                    <Square size={14} /> Finish answer
                  </button>
                  {part !== 2 && (
                    <button type="button" className={secondaryBtn} onClick={() => void hearAgain()}>
                      <RotateCcw size={14} /> Hear question again
                    </button>
                  )}
                </div>
              </>
            )}
            {(phase === "saving" || phase === "idle") && <p className="text-sm text-ink-60">One moment…</p>}
          </div>
        </div>
      )}
    </div>
  );
}
