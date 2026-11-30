"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, XCircle, Calculator } from "lucide-react";
import {
  ieltsListening,
  ieltsAcademicReading,
  ieltsGeneralReading,
  pteConcordance,
  jlptLevels,
} from "@/data/testGuides";
import { cn } from "@/lib/utils";

const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, Number.isFinite(n) ? n : lo));

function NumberField({
  label,
  value,
  onChange,
  max,
  min = 0,
  hint,
}: {
  label: string;
  value: number;
  onChange: (n: number) => void;
  max: number;
  min?: number;
  hint?: string;
}) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-ink">{label}</span>
      <div className="mt-1.5 flex items-center gap-2">
        <input
          type="number"
          inputMode="numeric"
          min={min}
          max={max}
          value={value}
          onChange={(e) => onChange(clamp(parseInt(e.target.value, 10), min, max))}
          className="w-full rounded-xl border border-ink/15 bg-paper px-3.5 py-2.5 font-mono text-lg text-ink outline-none transition-colors focus:border-brass"
        />
        <span className="shrink-0 font-mono text-sm text-ink-60">/ {max}</span>
      </div>
      {hint && <span className="mt-1 block text-xs text-ink-60">{hint}</span>}
    </label>
  );
}

function SelectField<T extends string | number>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
}) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-ink">{label}</span>
      <select
        value={String(value)}
        onChange={(e) => {
          const found = options.find((o) => String(o.value) === e.target.value);
          if (found) onChange(found.value);
        }}
        className="mt-1.5 w-full rounded-xl border border-ink/15 bg-paper px-3.5 py-2.5 text-ink outline-none transition-colors focus:border-brass"
      >
        {options.map((o) => (
          <option key={String(o.value)} value={String(o.value)}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}

function Result({ big, label, children, tone = "neutral" }: { big: string; label: string; children?: React.ReactNode; tone?: "neutral" | "pass" | "fail" }) {
  return (
    // Keyed by value so a translated page re-translates the fresh result
    <div
      key={big + label}
      className={cn(
        "rounded-pass p-6 text-paper",
        tone === "pass" ? "bg-route" : tone === "fail" ? "bg-[#9B2C2C]" : "bg-ink"
      )}
    >
      <p className="mono-label text-paper/70">{label}</p>
      <p translate="no" className="notranslate mt-1 font-display text-5xl">{big}</p>
      {children && <div className="mt-3 space-y-1 text-sm text-paper/85">{children}</div>}
    </div>
  );
}

const bandFor = (raw: number, table: [number, number, number][]) => table.find(([lo, hi]) => raw >= lo && raw <= hi)?.[2] ?? null;

export function roundIelts(avg: number) {
  const whole = Math.floor(avg);
  const frac = avg - whole;
  if (frac < 0.25) return whole;
  if (frac < 0.75) return whole + 0.5;
  return whole + 1;
}

const halfBands = Array.from({ length: 19 }, (_, i) => i * 0.5).reverse();

function IeltsCalculator() {
  const [module, setModule] = useState<"academic" | "general">("academic");
  const [listening, setListening] = useState(27);
  const [reading, setReading] = useState(27);
  const [writing, setWriting] = useState(6);
  const [speaking, setSpeaking] = useState(6.5);

  const r = useMemo(() => {
    const l = bandFor(listening, ieltsListening);
    const rd = bandFor(reading, module === "academic" ? ieltsAcademicReading : ieltsGeneralReading);
    if (l === null || rd === null) return null;
    const sum = l + rd + writing + speaking;
    const avg = sum / 4;
    return { l, rd, sum, avg, overall: roundIelts(avg) };
  }, [listening, reading, writing, speaking, module]);

  return (
    <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <SelectField
            label="Test"
            value={module}
            onChange={setModule}
            options={[
              { value: "academic", label: "IELTS Academic" },
              { value: "general", label: "IELTS General Training" },
            ]}
          />
        </div>
        <NumberField label="Listening: correct answers" value={listening} onChange={setListening} max={40} />
        <NumberField label="Reading: correct answers" value={reading} onChange={setReading} max={40} />
        <SelectField label="Writing band" value={writing} onChange={setWriting} options={halfBands.map((b) => ({ value: b, label: b.toFixed(1) }))} />
        <SelectField label="Speaking band" value={speaking} onChange={setSpeaking} options={halfBands.map((b) => ({ value: b, label: b.toFixed(1) }))} />
      </div>
      {r ? (
        <Result big={r.overall.toFixed(1)} label="Estimated overall band">
          <p>
            Listening {listening}/40 → <b>{r.l.toFixed(1)}</b> · Reading {reading}/40 → <b>{r.rd.toFixed(1)}</b>
          </p>
          <p>
            ({r.l.toFixed(1)} + {r.rd.toFixed(1)} + {writing.toFixed(1)} + {speaking.toFixed(1)}) ÷ 4 = {r.avg.toFixed(3).replace(/0+$/, "").replace(/\.$/, "")} → rounded to{" "}
            <b>{r.overall.toFixed(1)}</b>
          </p>
        </Result>
      ) : (
        <Result big="< 4.0" label="Estimated band">
          <p>A raw score this low is below band 4.0 in these tables.</p>
        </Result>
      )}
    </div>
  );
}

function PteCalculator() {
  const [pte, setPte] = useState(58);
  const row = pteConcordance.find((r) => pte >= r.overall[0] && pte <= r.overall[1]);
  return (
    <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
      <div className="space-y-4">
        <NumberField label="Your PTE Academic overall score" value={pte} onChange={setPte} min={10} max={90} />
        <input
          type="range"
          min={10}
          max={90}
          value={pte}
          onChange={(e) => setPte(parseInt(e.target.value, 10))}
          className="w-full accent-[#2453A5]"
          aria-label="PTE score"
        />
      </div>
      {row ? (
        <Result big={row.ielts.toFixed(1)} label={`IELTS equivalent of PTE ${pte}`}>
          <p>
            IELTS {row.ielts.toFixed(1)} ↔ PTE {row.overall[0]}
            {row.overall[0] !== row.overall[1] && `–${row.overall[1]}`} (Pearson, July 2025)
          </p>
        </Result>
      ) : (
        <Result big="< 4.5" label={`IELTS equivalent of PTE ${pte}`}>
          <p>Below the lowest band in Pearson&rsquo;s table (IELTS 4.5 = PTE 24–30).</p>
        </Result>
      )}
    </div>
  );
}

function JlptCalculator() {
  const [levelId, setLevelId] = useState<(typeof jlptLevels)[number]["level"]>("N5");
  const level = jlptLevels.find((l) => l.level === levelId) ?? jlptLevels[4];
  const [scores, setScores] = useState<number[]>([52, 33, 0]);
  const secs = level.sections.map((name, i) => ({ name, max: level.max[i] ?? 0, min: level.min[i] ?? 0 }));
  const used = secs.map((sec, i) => clamp(scores[i] ?? 0, 0, sec.max));
  const total = used.reduce((a, b) => a + b, 0);
  const pass = total >= level.total && secs.every((sec, i) => (used[i] ?? 0) >= sec.min);

  return (
    <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
      <div className="space-y-4">
        <SelectField
          label="Level"
          value={levelId}
          onChange={setLevelId}
          options={jlptLevels.map((l) => ({ value: l.level, label: `JLPT ${l.level}` }))}
        />
        {secs.map((sec, i) => (
          <NumberField
            key={`${levelId}-${sec.name}`}
            label={sec.name}
            value={used[i] ?? 0}
            max={sec.max}
            hint={`Minimum ${sec.min}`}
            onChange={(n) => setScores((prev) => secs.map((_, j) => (j === i ? n : prev[j] ?? 0)))}
          />
        ))}
      </div>
      <Result big={pass ? "Pass" : "Fail"} label={`JLPT ${level.level}: ${total} / 180`} tone={pass ? "pass" : "fail"}>
        <p className="flex items-center gap-1.5">
          {total >= level.total ? <CheckCircle2 size={15} /> : <XCircle size={15} />} Total {total}, pass mark {level.total}
        </p>
        {secs.map((sec, i) => (
          <p key={sec.name} className="flex items-center gap-1.5">
            {(used[i] ?? 0) >= sec.min ? <CheckCircle2 size={15} /> : <XCircle size={15} />} {sec.name}: {used[i] ?? 0} (min {sec.min})
          </p>
        ))}
      </Result>
    </div>
  );
}

function TopikCalculator() {
  const [test, setTest] = useState<"I" | "II">("II");
  const [listening, setListening] = useState(58);
  const [writing, setWriting] = useState(42);
  const [reading, setReading] = useState(60);
  const total = listening + reading + (test === "II" ? writing : 0);
  const thresholds = test === "I" ? [80, 140] : [120, 150, 190, 230];
  const firstLevel = test === "I" ? 1 : 3;
  const reached = thresholds.filter((t) => total >= t).length;
  const level = reached === 0 ? "No level" : `Level ${firstLevel + reached - 1}`;
  const next = thresholds.find((t) => t > total);
  const pointsToNext = next ? next - total : 0;

  return (
    <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <SelectField
            label="Test"
            value={test}
            onChange={setTest}
            options={[
              { value: "I", label: "TOPIK I (levels 1–2)" },
              { value: "II", label: "TOPIK II (levels 3–6)" },
            ]}
          />
        </div>
        <NumberField label="Listening" value={listening} onChange={setListening} max={100} />
        <NumberField label="Reading" value={reading} onChange={setReading} max={100} />
        {test === "II" && <NumberField label="Writing" value={writing} onChange={setWriting} max={100} />}
      </div>
      <Result big={level} label={`TOPIK ${test}: ${total} / ${test === "I" ? 200 : 300}`} tone={level === "No level" ? "fail" : "pass"}>
        {pointsToNext > 0 ? (
          <p>
            {pointsToNext} more points for Level {firstLevel + reached}.
          </p>
        ) : (
          <p>Highest level for this test.</p>
        )}
      </Result>
    </div>
  );
}

export default function ScoreCalculator({ type }: { type: "ielts" | "pte" | "jlpt" | "topik" }) {
  const titles = {
    ielts: "IELTS band calculator",
    pte: "PTE to IELTS converter",
    jlpt: "JLPT pass checker",
    topik: "TOPIK level checker",
  } as const;
  return (
    <div className="rounded-pass border border-ink/10 bg-paper-dim p-6 sm:p-8">
      <p className="mono-label flex items-center gap-2 text-brass-dark">
        <Calculator size={15} /> Try it
      </p>
      <h2 className="mt-2 text-2xl text-ink sm:text-3xl">{titles[type]}</h2>
      <div className="mt-6">
        {type === "ielts" && <IeltsCalculator />}
        {type === "pte" && <PteCalculator />}
        {type === "jlpt" && <JlptCalculator />}
        {type === "topik" && <TopikCalculator />}
      </div>
    </div>
  );
}
