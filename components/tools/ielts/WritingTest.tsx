"use client";

import { cn } from "@/lib/utils";
import { WRITING_SECONDS, WRITING_TASK_1, WRITING_TASK_2 } from "@/data/ielts/writingSpeaking";
import type { WritingResult, WritingTask1 } from "@/data/ielts/types";
import { countWords } from "@/lib/ielts/scoring";
import { ConfirmButton, TimerBadge, eyebrow, panel, primaryBtn, secondaryBtn, useCountdown, useStoredState } from "./shared";

const SERIES_COLOURS = ["#2453A5", "#2C9CB3", "#B4532A"];
const SERIES_DASH = ["", "6 4", "2 3"];

/** The Task 1 line graph, drawn as SVG so it is crisp and needs no chart library. */
export function LineChart({ chart }: { chart: WritingTask1["chart"] }) {
  const W = 560;
  const H = 320;
  const pad = { l: 44, r: 16, t: 16, b: 40 };
  const innerW = W - pad.l - pad.r;
  const innerH = H - pad.t - pad.b;
  const x = (i: number) => pad.l + (innerW * i) / (chart.xLabels.length - 1);
  const y = (v: number) => pad.t + innerH - (innerH * v) / chart.yMax;
  const ticks = Array.from({ length: chart.yMax / 10 + 1 }, (_, i) => i * 10);

  return (
    <figure className="rounded-xl border border-ink/10 bg-white p-3">
      <figcaption className="mb-2 text-center text-sm font-semibold text-ink">{chart.title}</figcaption>
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label={`${chart.title}. ${chart.series.map((s) => `${s.name}: ${s.values.map((v, i) => `${chart.xLabels[i]} ${v}%`).join(", ")}`).join(". ")}`}>
        {ticks.map((t) => (
          <g key={t}>
            <line x1={pad.l} x2={W - pad.r} y1={y(t)} y2={y(t)} stroke="#0E1B2B" strokeOpacity={t === 0 ? 0.5 : 0.1} />
            <text x={pad.l - 8} y={y(t) + 4} textAnchor="end" fontSize="11" fill="#5B6472">
              {t}
              {chart.yLabel}
            </text>
          </g>
        ))}
        {chart.xLabels.map((label, i) => (
          <text key={label} x={x(i)} y={H - pad.b + 20} textAnchor="middle" fontSize="11" fill="#5B6472">
            {label}
          </text>
        ))}
        {chart.series.map((s, si) => (
          <g key={s.name}>
            <polyline
              fill="none"
              stroke={SERIES_COLOURS[si % SERIES_COLOURS.length]}
              strokeWidth={2.5}
              strokeDasharray={SERIES_DASH[si % SERIES_DASH.length]}
              points={s.values.map((v, i) => `${x(i)},${y(v)}`).join(" ")}
            />
            {s.values.map((v, i) => (
              <circle key={i} cx={x(i)} cy={y(v)} r={3.5} fill={SERIES_COLOURS[si % SERIES_COLOURS.length]} />
            ))}
          </g>
        ))}
      </svg>
      <div className="mt-2 flex flex-wrap justify-center gap-4 text-xs text-ink">
        {chart.series.map((s, si) => (
          <span key={s.name} className="inline-flex items-center gap-1.5">
            <svg width="22" height="8" aria-hidden>
              <line x1="0" x2="22" y1="4" y2="4" stroke={SERIES_COLOURS[si % SERIES_COLOURS.length]} strokeWidth="2.5" strokeDasharray={SERIES_DASH[si % SERIES_DASH.length]} />
            </svg>
            {s.name}
          </span>
        ))}
      </div>
    </figure>
  );
}

function WordCount({ text, min }: { text: string; min: number }) {
  const words = countWords(text);
  return (
    <span className={cn("font-mono text-xs", words >= min ? "text-route" : "text-ink-60")}>
      {words} words {words < min ? `(minimum ${min})` : "✓"}
    </span>
  );
}

export default function WritingTest({
  onFinish,
  onExit,
}: {
  onFinish: (result: WritingResult) => void;
  onExit?: () => void;
}) {
  const [task, setTask] = useStoredState<1 | 2>("writing:task", 1);
  const [task1, setTask1] = useStoredState("writing:task1", "");
  const [task2, setTask2] = useStoredState("writing:task2", "");

  const submit = () => onFinish({ task1, task2, finishedAt: new Date().toISOString() });
  const remaining = useCountdown("writing", WRITING_SECONDS, submit);

  const textarea =
    "mt-4 min-h-[420px] w-full resize-y rounded-xl border border-ink/20 bg-white p-4 text-[15px] leading-7 text-ink outline-none focus:border-brass focus:ring-2 focus:ring-brass/20";

  return (
    <div className="space-y-6">
      <div className={cn(panel, "flex flex-wrap items-center justify-between gap-4 !py-4")}>
        <div>
          <p className={eyebrow}>Academic Writing · 2 tasks · 60 minutes</p>
          <p className="mt-1 text-sm text-ink-60">Task 2 counts twice as much as Task 1. Spend about 20 and 40 minutes.</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <TimerBadge seconds={remaining} />
          {onExit && <ConfirmButton label="Leave" confirmLabel="Leave and lose your writing?" onConfirm={onExit} className={secondaryBtn} />}
          <ConfirmButton label="Submit Writing" confirmLabel="Yes, submit now" onConfirm={submit} className={primaryBtn} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2" role="tablist" aria-label="Writing tasks">
        {([1, 2] as const).map((t) => (
          <button
            key={t}
            role="tab"
            type="button"
            aria-selected={task === t}
            onClick={() => setTask(t)}
            className={cn(
              "rounded-xl border px-4 py-3 text-left transition-colors",
              task === t ? "border-brass bg-brass text-paper" : "border-ink/10 bg-paper-dim text-ink hover:border-brass"
            )}
          >
            <span className="block text-sm font-semibold">Task {t}</span>
            <span className={cn("block text-xs", task === t ? "text-paper/80" : "text-ink-60")}>
              {countWords(t === 1 ? task1 : task2)} words · at least {t === 1 ? WRITING_TASK_1.minWords : WRITING_TASK_2.minWords}
            </span>
          </button>
        ))}
      </div>

      {task === 1 ? (
        <div className="grid gap-6 lg:grid-cols-2">
          <div className={panel}>
            <p className={eyebrow}>Writing Task 1 · about 20 minutes</p>
            {WRITING_TASK_1.prompt.split("\n\n").map((para) => (
              <p key={para} className="mt-3 text-[15px] leading-7 text-ink">
                {para}
              </p>
            ))}
            <p className="mt-3 text-sm text-ink-60">Write at least {WRITING_TASK_1.minWords} words.</p>
            <div className="mt-5">
              <LineChart chart={WRITING_TASK_1.chart} />
            </div>
          </div>
          <div className={panel}>
            <div className="flex items-center justify-between">
              <label htmlFor="task1" className="font-semibold text-ink">
                Your answer
              </label>
              <WordCount text={task1} min={WRITING_TASK_1.minWords} />
            </div>
            <textarea id="task1" className={textarea} value={task1} onChange={(e) => setTask1(e.target.value)} spellCheck={false} autoCorrect="off" autoCapitalize="off" />
            <button type="button" className={cn(secondaryBtn, "mt-4")} onClick={() => setTask(2)}>
              Go to Task 2 →
            </button>
          </div>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-2">
          <div className={panel}>
            <p className={eyebrow}>Writing Task 2 · about 40 minutes</p>
            <p className="mt-3 text-sm text-ink-60">Write about the following topic:</p>
            {WRITING_TASK_2.prompt.split("\n\n").map((para) => (
              <p key={para} className="mt-3 text-[15px] leading-7 text-ink">
                {para}
              </p>
            ))}
            <p className="mt-3 text-sm text-ink-60">Write at least {WRITING_TASK_2.minWords} words.</p>
          </div>
          <div className={panel}>
            <div className="flex items-center justify-between">
              <label htmlFor="task2" className="font-semibold text-ink">
                Your answer
              </label>
              <WordCount text={task2} min={WRITING_TASK_2.minWords} />
            </div>
            <textarea id="task2" className={textarea} value={task2} onChange={(e) => setTask2(e.target.value)} spellCheck={false} autoCorrect="off" autoCapitalize="off" />
            <button type="button" className={cn(secondaryBtn, "mt-4")} onClick={() => setTask(1)}>
              ← Back to Task 1
            </button>
          </div>
        </div>
      )}
      <p className="text-xs text-ink-60">Spell-check is turned off, as it is in the real computer-delivered test. Your writing is saved in this browser as you type.</p>
    </div>
  );
}
