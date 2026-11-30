"use client";

import { useEffect, useRef, useState } from "react";
import { Languages, Check } from "lucide-react";
import { languages, getCurrentLanguage, setLanguage, type LanguageCode } from "@/lib/translate";
import { cn } from "@/lib/utils";

type Variant = "header" | "floating" | "inline";

export default function LanguageSwitcher({ variant = "header", className }: { variant?: Variant; className?: string }) {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState<LanguageCode>("en");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => setCurrent(getCurrentLanguage()), []);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const choose = (code: LanguageCode) => {
    setOpen(false);
    if (code !== current) setLanguage(code);
  };

  const short = languages.find((l) => l.code === current)?.short ?? "EN";

  // Mobile menu: four buttons in a row.
  if (variant === "inline") {
    return (
      <div className={cn("notranslate", className)} translate="no">
        <p className="mono-label mb-2 flex items-center gap-1.5 text-ink-60">
          <Languages size={14} /> Language
        </p>
        <div className="grid grid-cols-4 gap-2">
          {languages.map((l) => (
            <button
              key={l.code}
              type="button"
              onClick={() => choose(l.code)}
              aria-pressed={current === l.code}
              className={cn(
                "rounded-full border px-2 py-2 text-sm transition-colors",
                current === l.code ? "border-ink bg-ink text-paper" : "border-ink/15 text-ink hover:border-ink/40"
              )}
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>
    );
  }

  const floating = variant === "floating";

  return (
    <div ref={ref} className={cn("notranslate relative", className)} translate="no">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Change language"
        title="Change language"
        className={cn(
          "flex items-center justify-center transition-colors",
          floating
            ? "h-14 w-14 flex-col gap-0.5 rounded-full border-2 border-ink/10 bg-paper text-ink shadow-panel transition-transform hover:scale-105"
            : "h-11 gap-1.5 rounded-full px-3 text-ink hover:bg-ink/5"
        )}
      >
        <Languages size={floating ? 18 : 17} />
        <span className={cn("font-mono font-medium", floating ? "text-[10px] leading-none" : "text-xs")}>{short}</span>
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label="Language"
          className={cn(
            "absolute z-50 w-44 overflow-hidden rounded-xl border border-ink/10 bg-paper py-1.5 shadow-panel",
            floating ? "bottom-0 right-full mr-3" : "right-0 top-full mt-2"
          )}
        >
          {languages.map((l) => (
            <li key={l.code}>
              <button
                type="button"
                role="option"
                aria-selected={current === l.code}
                onClick={() => choose(l.code)}
                className={cn(
                  "flex w-full items-center justify-between px-4 py-2.5 text-left text-sm transition-colors hover:bg-paper-dim",
                  current === l.code ? "font-semibold text-brass-dark" : "text-ink"
                )}
              >
                <span>{l.label}</span>
                {current === l.code ? (
                  <Check size={15} />
                ) : (
                  <span className="font-mono text-[11px] text-ink-60">{l.short}</span>
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
