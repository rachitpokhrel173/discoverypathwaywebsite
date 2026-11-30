"use client";

import { useState } from "react";
import { BookOpenCheck, Languages, Layers } from "lucide-react";
import { cn } from "@/lib/utils";
import KanaQuiz from "./KanaQuiz";
import VocabFlashcards from "./VocabFlashcards";
import MockExamRunner from "./MockExamRunner";

const TABS = [
  { id: "kana", label: "Kana quiz", sub: "Hiragana & katakana", icon: Languages },
  { id: "vocab", label: "Vocabulary", sub: "N5 flashcards", icon: Layers },
  { id: "exam", label: "Mock exam", sub: "JLPT N5 & N4 style", icon: BookOpenCheck },
] as const;

type Tab = (typeof TABS)[number]["id"];

export default function JapanesePractice() {
  const [tab, setTab] = useState<Tab>("kana");

  return (
    <div>
      <div role="tablist" aria-label="Practice type" className="mb-6 grid gap-2 sm:grid-cols-3">
        {TABS.map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              role="tab"
              type="button"
              aria-selected={active}
              aria-controls={`jp-panel-${t.id}`}
              onClick={() => setTab(t.id)}
              className={cn(
                "flex items-center gap-3 rounded-pass border p-4 text-left transition-all",
                active ? "border-brass bg-brass text-paper shadow-stamp" : "border-ink/10 bg-paper-dim text-ink hover:border-brass"
              )}
            >
              <Icon size={22} className="shrink-0" />
              <span>
                <span className="block text-sm font-semibold">{t.label}</span>
                <span className={cn("block text-xs", active ? "text-paper/80" : "text-ink-60")}>{t.sub}</span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Each panel stays mounted so switching tabs never loses progress. */}
      <div id="jp-panel-kana" role="tabpanel" hidden={tab !== "kana"}>
        <KanaQuiz />
      </div>
      <div id="jp-panel-vocab" role="tabpanel" hidden={tab !== "vocab"}>
        <VocabFlashcards />
      </div>
      <div id="jp-panel-exam" role="tabpanel" hidden={tab !== "exam"}>
        <MockExamRunner />
      </div>
    </div>
  );
}
