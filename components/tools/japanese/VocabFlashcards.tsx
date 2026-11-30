"use client";

import { useState } from "react";
import { Check, RotateCcw, Undo2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { VOCAB_CATEGORIES, type VocabCategory, type VocabItem } from "@/data/japanese/vocabulary";
import { Chip, ProgressBar, Ruby, SpeakButton, panel, primaryBtn, secondaryBtn, shuffle } from "./shared";

type Direction = "ja-en" | "en-ja";

export default function VocabFlashcards() {
  const [cats, setCats] = useState<VocabCategory[]>(["greetings"]);
  const [direction, setDirection] = useState<Direction>("ja-en");

  const [deck, setDeck] = useState<VocabItem[] | null>(null);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [learning, setLearning] = useState<VocabItem[]>([]);

  const selected = VOCAB_CATEGORIES.filter((c) => cats.includes(c.id)).flatMap((c) => c.items);

  const start = (items: VocabItem[]) => {
    setDeck(shuffle(items));
    setIndex(0);
    setFlipped(false);
    setLearning([]);
  };

  const mark = (known: boolean) => {
    const card = deck?.[index];
    if (!card) return;
    if (!known) setLearning((l) => [...l, card]);
    setFlipped(false);
    setIndex((i) => i + 1);
  };

  /* ---------------- Setup ---------------- */
  if (!deck) {
    return (
      <div className={panel}>
        <h3 className="font-display text-2xl text-ink">JLPT N5 vocabulary flashcards</h3>
        <p className="mt-1 text-sm text-ink-60">Everyday words you will need in your first weeks in Japan. Pick topics, flip each card, and be honest about whether you knew it.</p>

        <fieldset className="mt-6">
          <legend className="mono-label mb-2 text-ink-60">Topics</legend>
          <div className="flex flex-wrap gap-2">
            {VOCAB_CATEGORIES.map((c) => (
              <Chip
                key={c.id}
                active={cats.includes(c.id)}
                onClick={() => setCats(cats.includes(c.id) ? cats.filter((x) => x !== c.id) : [...cats, c.id])}
              >
                <span aria-hidden>{c.icon}</span> {c.label} <span className="opacity-70">({c.items.length})</span>
              </Chip>
            ))}
          </div>
        </fieldset>

        <fieldset className="mt-5">
          <legend className="mono-label mb-2 text-ink-60">Card front</legend>
          <div className="flex flex-wrap gap-2">
            <Chip active={direction === "ja-en"} onClick={() => setDirection("ja-en")}>Japanese → English</Chip>
            <Chip active={direction === "en-ja"} onClick={() => setDirection("en-ja")}>English → Japanese</Chip>
          </div>
        </fieldset>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <button type="button" className={primaryBtn} disabled={selected.length === 0} onClick={() => start(selected)}>
            Start ({selected.length} cards)
          </button>
        </div>
      </div>
    );
  }

  /* ---------------- Summary ---------------- */
  const card = deck[index];
  if (!card) {
    const known = deck.length - learning.length;
    return (
      <div className={panel}>
        <p className="mono-label text-brass-dark">Deck complete</p>
        <p className="mt-2 font-display text-5xl text-ink">
          {known}/{deck.length}
        </p>
        <p className="mt-1 text-ink-60">words you already knew.</p>

        {learning.length > 0 && (
          <div className="mt-6">
            <p className="mono-label mb-3 text-ink-60">Still learning</p>
            <ul className="grid gap-2 sm:grid-cols-2">
              {learning.map((w) => (
                <li key={w.id} className="flex items-baseline justify-between gap-3 rounded-lg border border-ink/10 bg-paper-dim px-3 py-2">
                  <span lang="ja" className="text-lg text-ink">
                    {w.word}
                    {w.word !== w.kana && <span className="ml-2 text-sm text-ink-60">{w.kana}</span>}
                  </span>
                  <span className="text-right text-sm text-ink-60">{w.meaning}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-8 flex flex-wrap gap-3">
          {learning.length > 0 && (
            <button type="button" className={primaryBtn} onClick={() => start(learning)}>
              <RotateCcw size={16} /> Review {learning.length} again
            </button>
          )}
          <button type="button" className={learning.length ? secondaryBtn : primaryBtn} onClick={() => start(deck)}>
            Restart deck
          </button>
          <button type="button" className={secondaryBtn} onClick={() => setDeck(null)}>
            Choose topics
          </button>
        </div>
      </div>
    );
  }

  /* ---------------- Card ---------------- */
  const front = direction === "ja-en" ? "ja" : "en";
  const showJa = front === "ja" || flipped;
  const showEn = front === "en" || flipped;

  return (
    <div className={panel}>
      <div className="flex items-center justify-between text-sm text-ink-60">
        <span>
          Card {index + 1} of {deck.length}
        </span>
        <span>{learning.length} still learning</span>
      </div>
      <div className="mt-2">
        <ProgressBar value={index} max={deck.length} />
      </div>

      <button
        type="button"
        onClick={() => setFlipped(true)}
        disabled={flipped}
        aria-label={flipped ? "Card answer" : "Flip card"}
        className={cn(
          "mx-auto mt-8 flex min-h-[280px] w-full max-w-lg flex-col items-center justify-center rounded-pass border p-6 text-center transition-colors",
          flipped ? "border-brass/40 bg-brass/5" : "border-ink/15 bg-paper-dim hover:border-brass"
        )}
      >
        {showJa && (
          <>
            <span lang="ja" className="text-5xl text-ink sm:text-6xl">{card.word}</span>
            {card.word !== card.kana && (flipped || front === "en") && (
              <span lang="ja" className="mt-2 text-xl text-ink-60">{card.kana}</span>
            )}
          </>
        )}
        {showJa && showEn && <span className="my-4 h-px w-16 bg-ink/15" />}
        {showEn && <span className={cn("text-ink", front === "en" && !flipped ? "font-display text-3xl" : "text-lg")}>{card.meaning}</span>}

        {flipped && card.example && (
          <span className="mt-5 block text-sm">
            <Ruby markup={card.example.ja} className="block text-base text-ink" />
            <span className="mt-1 block text-ink-60">{card.example.en}</span>
          </span>
        )}
        {flipped && card.note && <span className="mt-3 block text-xs text-ink-60">💡 {card.note}</span>}
        {!flipped && <span className="mt-6 text-xs uppercase tracking-stamp text-ink-60">Tap to flip</span>}
      </button>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        {showJa && <SpeakButton text={card.kana} label="Hear the word" />}
        {flipped ? (
          <>
            <button type="button" className={secondaryBtn} onClick={() => mark(false)}>
              <Undo2 size={16} /> Still learning
            </button>
            <button type="button" className={primaryBtn} onClick={() => mark(true)}>
              <Check size={16} /> I knew it
            </button>
          </>
        ) : (
          <button type="button" className={primaryBtn} onClick={() => setFlipped(true)}>
            Show answer
          </button>
        )}
      </div>

      <div className="mt-8 text-center">
        <button type="button" onClick={() => setDeck(null)} className="text-sm text-ink-60 underline-offset-4 hover:underline">
          End session
        </button>
      </div>
    </div>
  );
}
