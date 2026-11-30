"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, BookOpen, ClipboardCheck, Headphones, Mic, PenLine } from "lucide-react";
import { cn } from "@/lib/utils";
import ListeningTest from "./ListeningTest";
import ReadingTest from "./ReadingTest";
import WritingTest from "./WritingTest";
import SpeakingTest from "./SpeakingTest";
import ResultsView, { type SectionId, type TestResults } from "./ResultsView";
import { STORAGE_PREFIX, clearStoredProgress, eyebrow, panel, primaryBtn, secondaryBtn, useStoredState } from "./shared";

const ORDER: SectionId[] = ["listening", "reading", "writing", "speaking"];

const SECTIONS: Record<SectionId, { label: string; time: string; detail: string; icon: typeof BookOpen }> = {
  listening: { label: "Listening", time: "40 min", detail: "4 recordings · 40 questions", icon: Headphones },
  reading: { label: "Reading", time: "60 min", detail: "3 Academic passages · 40 questions", icon: BookOpen },
  writing: { label: "Writing", time: "60 min", detail: "Task 1 graph report · Task 2 essay", icon: PenLine },
  speaking: { label: "Speaking", time: "11–14 min", detail: "3 parts, spoken into your microphone", icon: Mic },
};

type Stage = { name: "home" } | { name: "section"; section: SectionId } | { name: "break"; next: SectionId } | { name: "results" };

interface Session {
  mode: "full" | "single";
  stage: Stage;
  results: TestResults;
}

const HOME: Session = { mode: "full", stage: { name: "home" }, results: {} };

/** Removes one section's saved answers and timer so it starts fresh. */
function clearSection(section: SectionId) {
  try {
    Object.keys(window.localStorage)
      .filter((k) => k.startsWith(`${STORAGE_PREFIX}${section}:`) || k === `${STORAGE_PREFIX}deadline:${section}`)
      .forEach((k) => window.localStorage.removeItem(k));
  } catch {
    /* ignore */
  }
}

export default function IeltsMockTest() {
  const [session, setSession, loaded] = useStoredState<Session>("session", HOME);
  const [attempt, setAttempt] = useState(0);
  const topRef = useRef<HTMLDivElement>(null);

  // Scroll to the top of the test whenever the screen changes.
  const stageKey = JSON.stringify(session.stage);
  useEffect(() => {
    if (loaded && session.stage.name !== "home") topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [stageKey, loaded, session.stage.name]);

  const startFull = () => {
    clearStoredProgress();
    setAttempt((a) => a + 1);
    setSession({ mode: "full", stage: { name: "section", section: "listening" }, results: {} });
  };

  const startSingle = (section: SectionId) => {
    clearSection(section);
    setAttempt((a) => a + 1);
    setSession({ mode: "single", stage: { name: "section", section }, results: {} });
  };

  const startSection = (section: SectionId) => {
    clearSection(section);
    setAttempt((a) => a + 1);
    setSession((s) => ({ ...s, stage: { name: "section", section } }));
  };

  const finish = (section: SectionId, result: TestResults[SectionId]) => {
    clearSection(section);
    setSession((s) => {
      const results = { ...s.results, [section]: result };
      const next = ORDER[ORDER.indexOf(section) + 1];
      const stage: Stage = s.mode === "full" && next ? { name: "break", next } : { name: "results" };
      return { ...s, results, stage };
    });
  };

  const goHome = () => {
    if (session.stage.name === "section") clearSection(session.stage.section);
    setSession(HOME);
  };

  // In the full test, leaving mid-section would throw away earlier sections, so it isn't offered.
  const exit = session.mode === "single" ? goHome : undefined;

  if (!loaded) {
    return <div className={cn(panel, "h-64 animate-pulse bg-paper-dim")} aria-busy="true" />;
  }

  const { stage } = session;

  return (
    <div ref={topRef} className="scroll-mt-28">
      {stage.name === "home" && <Home onFull={startFull} onSingle={startSingle} />}

      {stage.name === "section" && (
        <>
          {session.mode === "full" && <FullTestSteps current={stage.section} results={session.results} />}
          {stage.section === "listening" && (
            <ListeningTest key={attempt} examMode={session.mode === "full"} onFinish={(r) => finish("listening", r)} onExit={exit} />
          )}
          {stage.section === "reading" && <ReadingTest key={attempt} onFinish={(r) => finish("reading", r)} onExit={exit} />}
          {stage.section === "writing" && <WritingTest key={attempt} onFinish={(r) => finish("writing", r)} onExit={exit} />}
          {stage.section === "speaking" && <SpeakingTest key={attempt} onFinish={(r) => finish("speaking", r)} onExit={exit} />}
        </>
      )}

      {stage.name === "break" && (
        <>
          <FullTestSteps current={stage.next} results={session.results} />
          <div className={cn(panel, "space-y-4 text-center")}>
            <ClipboardCheck size={36} className="mx-auto text-route" aria-hidden />
            <h2 className="font-display text-2xl text-ink">Section complete</h2>
            <p className="mx-auto max-w-md text-sm text-ink-60">
              Your answers are saved. You&apos;ll see your scores at the end. Take a short break if you need one, then start{" "}
              <b className="text-ink">{SECTIONS[stage.next].label}</b> ({SECTIONS[stage.next].time}). The timer starts when you press start.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <button type="button" className={primaryBtn} onClick={() => startSection(stage.next)}>
                Start {SECTIONS[stage.next].label} <ArrowRight size={16} />
              </button>
              <button type="button" className={secondaryBtn} onClick={() => setSession((s) => ({ ...s, stage: { name: "results" } }))}>
                Stop here and see results
              </button>
            </div>
          </div>
        </>
      )}

      {stage.name === "results" && (
        <ResultsView
          results={session.results}
          sections={session.mode === "full" ? ORDER.filter((s) => session.results[s]) : ORDER.filter((s) => session.results[s]).slice(0, 1)}
          onUpdate={(patch) => setSession((s) => ({ ...s, results: { ...s.results, ...patch } }))}
          onRestart={() => {
            const only = ORDER.find((s) => session.results[s]);
            if (session.mode === "single" && only) startSingle(only);
            else startFull();
          }}
          onHome={() => setSession(HOME)}
        />
      )}
    </div>
  );
}

function FullTestSteps({ current, results }: { current: SectionId; results: TestResults }) {
  return (
    <ol className="mb-6 grid grid-cols-4 gap-2" aria-label="Mock test progress">
      {ORDER.map((s, i) => {
        const done = Boolean(results[s]);
        const active = s === current;
        return (
          <li
            key={s}
            aria-current={active ? "step" : undefined}
            className={cn(
              "rounded-lg border px-3 py-2 text-xs sm:text-sm",
              active ? "border-brass bg-brass/10 font-semibold text-ink" : done ? "border-route/30 bg-route/5 text-route" : "border-ink/10 text-ink-60"
            )}
          >
            {i + 1}. {SECTIONS[s].label}
            {done ? " ✓" : ""}
          </li>
        );
      })}
    </ol>
  );
}

function Home({ onFull, onSingle }: { onFull: () => void; onSingle: (s: SectionId) => void }) {
  // The page renders after hydration, so the browser's own jump to #practice
  // happens before this section exists; do it here instead.
  useEffect(() => {
    const jump = () => {
      if (window.location.hash === "#practice") document.getElementById("practice")?.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    jump();
    window.addEventListener("hashchange", jump);
    return () => window.removeEventListener("hashchange", jump);
  }, []);

  return (
    <div className="space-y-8">
      <div className={cn(panel, "grid gap-6 border-brass/30 lg:grid-cols-[1.4fr_1fr] lg:items-center")}>
        <div>
          <p className={eyebrow}>Full mock test · about 2 hours 50 minutes</p>
          <h2 className="mt-2 font-display text-3xl text-ink">Sit a complete IELTS Academic test</h2>
          <p className="mt-3 text-[15px] leading-7 text-ink-60">
            All four sections in exam order, with real time limits. Listening and Reading are marked straight away; Writing and Speaking get an examiner-style band and feedback for each criterion. Each recording plays only once, as in the real test.
          </p>
          <p className="mt-3 text-sm text-ink-60">Your progress is saved in this browser, so you can take a break between sections.</p>
          <button type="button" className={cn(primaryBtn, "mt-5")} onClick={onFull}>
            Start the full mock test <ArrowRight size={16} />
          </button>
        </div>
        <ol className="space-y-2">
          {ORDER.map((s, i) => {
            const Icon = SECTIONS[s].icon;
            return (
              <li key={s} className="flex items-center gap-3 rounded-xl border border-ink/10 bg-paper-dim px-4 py-3">
                <span className="font-mono text-xs text-ink-60">{i + 1}</span>
                <Icon size={18} className="text-brass-dark" aria-hidden />
                <span className="flex-1 text-sm font-semibold text-ink">{SECTIONS[s].label}</span>
                <span className="font-mono text-xs text-ink-60">{SECTIONS[s].time}</span>
              </li>
            );
          })}
        </ol>
      </div>

      <div id="practice" className="scroll-mt-28">
        <h3 className="font-display text-xl text-ink">Or practise one section</h3>
        <p className="mt-1 text-sm text-ink-60">Same questions and timers. In practice mode you can replay the Listening recordings.</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {ORDER.map((s) => {
            const Icon = SECTIONS[s].icon;
            return (
              <button
                key={s}
                type="button"
                onClick={() => onSingle(s)}
                className="group flex flex-col gap-2 rounded-pass border border-ink/10 bg-paper p-5 text-left transition-all hover:-translate-y-0.5 hover:border-brass hover:shadow-stamp"
              >
                <Icon size={24} className="text-brass-dark" aria-hidden />
                <span className="font-display text-lg text-ink">{SECTIONS[s].label}</span>
                <span className="text-sm text-ink-60">{SECTIONS[s].detail}</span>
                <span className="mt-auto pt-2 font-mono text-xs text-ink-60">
                  {SECTIONS[s].time} · <span className="text-brass-dark group-hover:underline">Start →</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
