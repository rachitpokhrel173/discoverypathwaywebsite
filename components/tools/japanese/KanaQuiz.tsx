"use client";

import { useMemo, useRef, useState, useEffect } from "react";
import { Check, RotateCcw, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { CONFUSABLE_NOTES, KANA, KANA_GROUP_LABELS, type KanaChar, type KanaGroup, type KanaScript } from "@/data/japanese/kana";
import { Chip, ProgressBar, SpeakButton, panel, primaryBtn, secondaryBtn, shuffle, speakJapanese, useJapaneseVoice } from "./shared";

type Mode = "char-to-sound" | "sound-to-char" | "listen" | "type";

const MODES: { id: Mode; label: string; hint: string }[] = [
  { id: "char-to-sound", label: "See → choose sound", hint: "See a character, pick its romaji" },
  { id: "sound-to-char", label: "Sound → choose character", hint: "See romaji, pick the character" },
  { id: "type", label: "Type the romaji", hint: "Type how the character is read" },
  { id: "listen", label: "Listen → choose", hint: "Hear it, pick the character" },
];

interface Question {
  ch: KanaChar;
  mode: Mode;
  options: string[];
  answer: string;
}

/** Distractors: look-alikes first, then the same row or group, then anything. */
function distractors(target: KanaChar, pool: KanaChar[], n: number): KanaChar[] {
  const chosen: KanaChar[] = [];
  const sounds = new Set([target.romaji]);
  const push = (c: KanaChar | undefined) => {
    if (!c || chosen.length >= n || sounds.has(c.romaji)) return;
    sounds.add(c.romaji);
    chosen.push(c);
  };
  target.confusables.forEach((char) => push(KANA.find((k) => k.char === char && k.script === target.script)));
  shuffle(pool.filter((k) => k.row === target.row || k.group === target.group)).forEach(push);
  shuffle(pool).forEach(push);
  return chosen;
}

function buildQuiz(chars: KanaChar[], mode: Mode, count: number): Question[] {
  const picks = shuffle(chars).slice(0, count);
  return picks.map((ch) => {
    const pool = KANA.filter((k) => k.script === ch.script);
    const wrong = distractors(ch, pool, 3);
    if (mode === "char-to-sound") {
      return { ch, mode, answer: ch.romaji, options: shuffle([ch.romaji, ...wrong.map((w) => w.romaji)]) };
    }
    return { ch, mode, answer: ch.char, options: mode === "type" ? [] : shuffle([ch.char, ...wrong.map((w) => w.char)]) };
  });
}

function noteFor(ch: KanaChar): string | undefined {
  return CONFUSABLE_NOTES.find((n) => n.chars.includes(ch.char))?.note;
}

export default function KanaQuiz() {
  const [scripts, setScripts] = useState<KanaScript[]>(["hiragana"]);
  const [groups, setGroups] = useState<KanaGroup[]>(["basic"]);
  const [mode, setMode] = useState<Mode>("char-to-sound");
  const [count, setCount] = useState(20);
  const voice = useJapaneseVoice();

  const [quiz, setQuiz] = useState<Question[] | null>(null);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [typed, setTyped] = useState("");
  const [missed, setMissed] = useState<KanaChar[]>([]);
  const [correct, setCorrect] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const pool = useMemo(() => KANA.filter((k) => scripts.includes(k.script) && groups.includes(k.group)), [scripts, groups]);
  const toggle = <T,>(list: T[], item: T) => (list.includes(item) ? (list.length > 1 ? list.filter((x) => x !== item) : list) : [...list, item]);

  const start = (chars: KanaChar[]) => {
    setQuiz(buildQuiz(chars, mode, Math.min(count, chars.length)));
    setIndex(0);
    setPicked(null);
    setTyped("");
    setMissed([]);
    setCorrect(0);
  };

  const q = quiz?.[index];
  const finished = quiz !== null && index >= quiz.length;

  useEffect(() => {
    if (!q) return;
    if (q.mode === "listen") void speakJapanese(q.ch.char, 0.8);
    if (q.mode === "type") inputRef.current?.focus();
  }, [q]);

  const answer = (value: string) => {
    if (!q || picked !== null) return;
    const v = value.trim().toLowerCase();
    const ok = q.mode === "type" ? [q.ch.romaji, ...q.ch.alt].includes(v) : value === q.answer;
    setPicked(q.mode === "type" ? v || "—" : value);
    if (ok) setCorrect((c) => c + 1);
    else setMissed((m) => [...m, q.ch]);
  };

  const next = () => {
    setPicked(null);
    setTyped("");
    setIndex((i) => i + 1);
  };

  /* ---------------- Setup ---------------- */
  if (!quiz) {
    return (
      <div className={panel}>
        <h3 className="font-display text-2xl text-ink">Hiragana & katakana quiz</h3>
        <p className="mt-1 text-sm text-ink-60">Choose what to practise. Look-alike characters are mixed in as wrong answers, so you learn to tell them apart.</p>

        <div className="mt-6 space-y-5">
          <fieldset>
            <legend className="mono-label mb-2 text-ink-60">Script</legend>
            <div className="flex flex-wrap gap-2">
              <Chip active={scripts.includes("hiragana")} onClick={() => setScripts(toggle(scripts, "hiragana"))}>ひらがな Hiragana</Chip>
              <Chip active={scripts.includes("katakana")} onClick={() => setScripts(toggle(scripts, "katakana"))}>カタカナ Katakana</Chip>
            </div>
          </fieldset>
          <fieldset>
            <legend className="mono-label mb-2 text-ink-60">Characters</legend>
            <div className="flex flex-wrap gap-2">
              {(Object.keys(KANA_GROUP_LABELS) as KanaGroup[]).map((g) => (
                <Chip key={g} active={groups.includes(g)} onClick={() => setGroups(toggle(groups, g))}>
                  {KANA_GROUP_LABELS[g]}
                </Chip>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="mono-label mb-2 text-ink-60">Question type</legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {MODES.map((m) => {
                const disabled = m.id === "listen" && voice === false;
                return (
                  <button
                    key={m.id}
                    type="button"
                    disabled={disabled}
                    onClick={() => setMode(m.id)}
                    className={cn(
                      "rounded-xl border p-3 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-40",
                      mode === m.id ? "border-brass bg-brass/10" : "border-ink/15 hover:border-brass"
                    )}
                  >
                    <span className="block text-sm font-semibold text-ink">{m.label}</span>
                    <span className="block text-xs text-ink-60">{disabled ? "No Japanese voice on this device" : m.hint}</span>
                  </button>
                );
              })}
            </div>
          </fieldset>
          <fieldset>
            <legend className="mono-label mb-2 text-ink-60">Questions</legend>
            <div className="flex flex-wrap gap-2">
              {[10, 20, 40].map((n) => (
                <Chip key={n} active={count === n} onClick={() => setCount(n)}>
                  {n}
                </Chip>
              ))}
            </div>
          </fieldset>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <button type="button" className={primaryBtn} onClick={() => start(pool)} disabled={pool.length === 0}>
            Start quiz
          </button>
          <span className="text-sm text-ink-60">{pool.length} characters selected</span>
        </div>
      </div>
    );
  }

  /* ---------------- Results ---------------- */
  if (finished) {
    const pct = Math.round((correct / quiz.length) * 100);
    const uniqueMissed = [...new Map(missed.map((m) => [m.id, m])).values()];
    return (
      <div className={panel}>
        <p className="mono-label text-brass-dark">Quiz complete</p>
        <p className="mt-2 font-display text-5xl text-ink">
          {correct}/{quiz.length}
        </p>
        <p className="mt-1 text-ink-60">{pct >= 90 ? "Excellent — you know these well." : pct >= 70 ? "Good work. Review the ones you missed below." : "Keep going — practice the missed characters again."}</p>

        {uniqueMissed.length > 0 && (
          <div className="mt-6">
            <p className="mono-label mb-3 text-ink-60">To review</p>
            <div className="flex flex-wrap gap-2">
              {uniqueMissed.map((m) => (
                <span key={m.id} className="rounded-lg border border-ink/10 bg-paper-dim px-3 py-2 text-center">
                  <span lang="ja" className="block text-2xl text-ink">{m.char}</span>
                  <span className="block text-xs text-ink-60">{m.romaji}</span>
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="mt-8 flex flex-wrap gap-3">
          {uniqueMissed.length > 0 && (
            <button type="button" className={primaryBtn} onClick={() => start(uniqueMissed)}>
              <RotateCcw size={16} /> Practise missed ({uniqueMissed.length})
            </button>
          )}
          <button type="button" className={uniqueMissed.length ? secondaryBtn : primaryBtn} onClick={() => start(pool)}>
            New quiz
          </button>
          <button type="button" className={secondaryBtn} onClick={() => setQuiz(null)}>
            Change settings
          </button>
        </div>
      </div>
    );
  }

  /* ---------------- Question ---------------- */
  if (!q) return null;
  const isCorrect = picked !== null && (q.mode === "type" ? [q.ch.romaji, ...q.ch.alt].includes(picked) : picked === q.answer);
  const note = noteFor(q.ch);

  return (
    <div className={panel}>
      <div className="flex items-center justify-between gap-4 text-sm text-ink-60">
        <span>
          Question {index + 1} of {quiz.length}
        </span>
        <span>{correct} correct</span>
      </div>
      <div className="mt-2">
        <ProgressBar value={index} max={quiz.length} />
      </div>

      <div className="mt-8 text-center">
        <p className="text-sm text-ink-60">
          {q.mode === "char-to-sound" && "What sound does this character make?"}
          {q.mode === "sound-to-char" && `Which character is “${q.ch.romaji}”?`}
          {q.mode === "type" && "Type the romaji for this character."}
          {q.mode === "listen" && "Listen. Which character do you hear?"}
        </p>
        <div className="mt-4 flex min-h-[120px] items-center justify-center gap-3">
          {(q.mode === "char-to-sound" || q.mode === "type") && (
            <span lang="ja" className="text-7xl text-ink sm:text-8xl">{q.ch.char}</span>
          )}
          {q.mode === "sound-to-char" && <span className="font-display text-6xl text-ink">{q.ch.romaji}</span>}
          {q.mode === "listen" && <SpeakButton text={q.ch.char} label="Play again" className="h-20 w-20 [&>svg]:h-8 [&>svg]:w-8" />}
        </div>
      </div>

      {q.mode === "type" ? (
        <form
          className="mx-auto mt-6 flex max-w-sm gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            if (picked === null) answer(typed);
            else next();
          }}
        >
          <input
            ref={inputRef}
            value={typed}
            onChange={(e) => setTyped(e.target.value)}
            readOnly={picked !== null}
            autoCapitalize="off"
            autoComplete="off"
            spellCheck={false}
            placeholder="e.g. ka"
            aria-label="Romaji answer"
            className={cn(
              "min-h-[48px] flex-1 rounded-lg border bg-paper px-4 text-center text-lg focus:outline-none",
              picked === null ? "border-ink/15 focus:border-brass" : isCorrect ? "border-route bg-route/10" : "border-red-500 bg-red-50"
            )}
          />
          {picked === null && (
            <button type="submit" className={primaryBtn} disabled={!typed.trim()}>
              Check
            </button>
          )}
        </form>
      ) : (
        <div className="mx-auto mt-6 grid max-w-md grid-cols-2 gap-3">
          {q.options.map((opt) => {
            const state = picked === null ? "idle" : opt === q.answer ? "right" : opt === picked ? "wrong" : "dim";
            return (
              <button
                key={opt}
                type="button"
                onClick={() => answer(opt)}
                disabled={picked !== null}
                lang={q.mode === "char-to-sound" ? undefined : "ja"}
                className={cn(
                  "min-h-[64px] rounded-xl border text-2xl transition-colors",
                  state === "idle" && "border-ink/15 bg-paper text-ink hover:border-brass hover:bg-brass/5",
                  state === "right" && "border-route bg-route/10 text-route-dark",
                  state === "wrong" && "border-red-500 bg-red-50 text-red-700",
                  state === "dim" && "border-ink/10 text-ink-60 opacity-60"
                )}
              >
                {opt}
              </button>
            );
          })}
        </div>
      )}

      {picked !== null && (
        <div className="mx-auto mt-6 max-w-md">
          <div className={cn("flex items-start gap-3 rounded-xl p-4 text-sm", isCorrect ? "bg-route/10 text-route-dark" : "bg-red-50 text-red-800")}>
            {isCorrect ? <Check size={18} className="mt-0.5 shrink-0" /> : <X size={18} className="mt-0.5 shrink-0" />}
            <div>
              <p className="font-semibold">
                {isCorrect ? "Correct!" : "Not quite."} <span lang="ja">{q.ch.char}</span> is read “{q.ch.romaji}”. Its {q.ch.script === "hiragana" ? "katakana" : "hiragana"} partner is{" "}
                <span lang="ja">{q.ch.partner}</span>.
              </p>
              {!isCorrect && note && <p className="mt-1">{note}</p>}
            </div>
          </div>
          <div className="mt-4 flex justify-center gap-3">
            <SpeakButton text={q.ch.char} />
            <button type="button" className={primaryBtn} onClick={next} autoFocus={q.mode !== "type"}>
              {index + 1 === quiz.length ? "See results" : "Next"}
            </button>
          </div>
        </div>
      )}

      <div className="mt-8 text-center">
        <button type="button" onClick={() => setQuiz(null)} className="text-sm text-ink-60 underline-offset-4 hover:underline">
          End quiz
        </button>
      </div>
    </div>
  );
}
