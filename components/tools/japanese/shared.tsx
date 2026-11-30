"use client";

import { useEffect, useState } from "react";
import { Volume2 } from "lucide-react";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/*  Speech — browser speech synthesis with a Japanese voice            */
/* ------------------------------------------------------------------ */

let cachedVoice: SpeechSynthesisVoice | null | undefined;

function loadVoices(): Promise<SpeechSynthesisVoice[]> {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return Promise.resolve([]);
  const voices = window.speechSynthesis.getVoices();
  if (voices.length) return Promise.resolve(voices);
  return new Promise((resolve) => {
    const done = () => resolve(window.speechSynthesis.getVoices());
    window.speechSynthesis.addEventListener("voiceschanged", done, { once: true });
    setTimeout(done, 1500);
  });
}

async function japaneseVoice(): Promise<SpeechSynthesisVoice | null> {
  if (cachedVoice !== undefined) return cachedVoice;
  const ja = (await loadVoices()).filter((v) => v.lang.toLowerCase().replace("_", "-").startsWith("ja"));
  cachedVoice = ja.find((v) => /google|enhanced|premium|kyoko|otoya|nanami|keita/i.test(v.name)) ?? ja[0] ?? null;
  return cachedVoice;
}

export async function speakJapanese(text: string, rate = 0.9): Promise<boolean> {
  const voice = await japaneseVoice();
  if (!voice) return false;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "ja-JP";
  u.voice = voice;
  u.rate = rate;
  window.speechSynthesis.speak(u);
  return true;
}

/** Whether this device has a Japanese voice (null while checking). */
export function useJapaneseVoice(): boolean | null {
  const [available, setAvailable] = useState<boolean | null>(null);
  useEffect(() => {
    let alive = true;
    japaneseVoice().then((v) => alive && setAvailable(Boolean(v)));
    return () => {
      alive = false;
    };
  }, []);
  return available;
}

export function SpeakButton({ text, label = "Play audio", className }: { text: string; label?: string; className?: string }) {
  const available = useJapaneseVoice();
  if (available === false) return null;
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        void speakJapanese(text);
      }}
      aria-label={label}
      title={label}
      className={cn(
        "inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 bg-paper text-brass-dark transition-colors hover:border-brass hover:bg-brass/10",
        className
      )}
    >
      <Volume2 size={18} />
    </button>
  );
}

/* ------------------------------------------------------------------ */
/*  Ruby — renders "先生[せんせい]" markup as furigana                  */
/* ------------------------------------------------------------------ */

const KANJI_RUN = /[㐀-䶿一-鿿豈-﫿々〆〇ヶ]+$/;

export function Ruby({ markup, className }: { markup: string; className?: string }) {
  const parts: { text: string; reading?: string }[] = [];
  let buffer = "";
  let i = 0;
  while (i < markup.length) {
    const ch = markup.charAt(i);
    const close = ch === "[" ? markup.indexOf("]", i) : -1;
    if (close !== -1) {
      const reading = markup.slice(i + 1, close);
      const base = buffer.match(KANJI_RUN)?.[0];
      if (base) {
        const before = buffer.slice(0, buffer.length - base.length);
        if (before) parts.push({ text: before });
        parts.push({ text: base, reading });
      } else {
        parts.push({ text: buffer + reading });
      }
      buffer = "";
      i = close + 1;
      continue;
    }
    if (ch !== " ") buffer += ch;
    i++;
  }
  if (buffer) parts.push({ text: buffer });

  return (
    <span lang="ja" className={className}>
      {parts.map((p, n) =>
        p.reading ? (
          <ruby key={n}>
            {p.text}
            <rt className="text-[0.55em] text-ink-60">{p.reading}</rt>
          </ruby>
        ) : (
          <span key={n}>{p.text}</span>
        )
      )}
    </span>
  );
}

/** Plain text of ruby markup, for speech. */
export function rubyToKana(markup: string): string {
  return markup.replace(/[㐀-䶿一-鿿豈-﫿々〆〇ヶ]+\[([^\]]+)\]/g, "$1").replace(/ /g, "");
}

/* ------------------------------------------------------------------ */
/*  Small helpers                                                       */
/* ------------------------------------------------------------------ */

export function shuffle<T>(items: T[]): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j] as T, a[i] as T];
  }
  return a;
}

export function Chip({
  active,
  onClick,
  children,
  className,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "min-h-[40px] rounded-full border px-4 text-sm font-medium transition-colors",
        active ? "border-brass bg-brass text-paper" : "border-ink/15 bg-paper text-ink hover:border-brass",
        className
      )}
    >
      {children}
    </button>
  );
}

export function ProgressBar({ value, max }: { value: number; max: number }) {
  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-ink/10" role="progressbar" aria-valuenow={value} aria-valuemax={max}>
      <div className="h-full rounded-full bg-brass transition-all" style={{ width: `${max ? (value / max) * 100 : 0}%` }} />
    </div>
  );
}

export const primaryBtn =
  "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-brass px-6 text-sm font-semibold text-paper transition-colors hover:bg-brass-dark disabled:cursor-not-allowed disabled:opacity-40";
export const secondaryBtn =
  "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-ink/15 bg-paper px-6 text-sm font-semibold text-ink transition-colors hover:border-brass";
export const panel = "rounded-pass border border-ink/10 bg-paper p-5 sm:p-8";
