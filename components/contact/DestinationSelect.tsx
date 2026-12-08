"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown, Globe2 } from "lucide-react";
import FlagIcon from "@/components/ui/FlagIcon";
import { destinations } from "@/data/destinations";

/**
 * Dropdown for choosing a destination, showing real flag images.
 * A native <select> can't show images, and Windows renders flag emoji as
 * plain letters ("KR", "JP"), so this is a small accessible listbox instead.
 */

type Option = { value: string; label: string; countryCode?: string };

const options: Option[] = [
  ...destinations.map((d) => ({ value: d.slug, label: d.name, countryCode: d.countryCode })),
  { value: "not-sure", label: "Not sure yet" },
];

interface Props {
  id: string;
  value?: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  invalid?: boolean;
}

function OptionIcon({ option }: { option: Option }) {
  return option.countryCode ? (
    <FlagIcon countryCode={option.countryCode} label={option.label} className="h-4 w-6" />
  ) : (
    <Globe2 size={16} className="w-6 shrink-0 text-ink-60" aria-hidden />
  );
}

export default function DestinationSelect({ id, value, onChange, onBlur, invalid }: Props) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const listId = useId();
  const selected = options.find((o) => o.value === value);

  // Close when clicking outside
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) {
        setOpen(false);
        onBlur?.();
      }
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open, onBlur]);

  // Keep the highlighted option in view
  useEffect(() => {
    if (open) listRef.current?.children[active]?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  const openList = () => {
    const i = options.findIndex((o) => o.value === value);
    setActive(i >= 0 ? i : 0);
    setOpen(true);
  };

  const choose = (i: number) => {
    onChange(options[i]!.value);
    setOpen(false);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
        e.preventDefault();
        openList();
      }
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, options.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Home") {
      e.preventDefault();
      setActive(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setActive(options.length - 1);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      choose(active);
    } else if (e.key === "Escape" || e.key === "Tab") {
      setOpen(false);
    } else if (e.key.length === 1) {
      // Type-ahead: jump to the first option starting with that letter
      const i = options.findIndex((o) => o.label.toLowerCase().startsWith(e.key.toLowerCase()));
      if (i >= 0) setActive(i);
    }
  };

  return (
    <div ref={rootRef} className="relative">
      <button
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-invalid={invalid}
        aria-activedescendant={open ? `${listId}-${active}` : undefined}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onKeyDown}
        onBlur={() => !open && onBlur?.()}
        className={`flex min-h-[44px] w-full items-center gap-3 rounded-lg border bg-paper px-4 text-left text-sm focus:border-brass focus:outline-none ${
          invalid ? "border-red-400" : "border-ink/15"
        }`}
      >
        {selected ? (
          <>
            <OptionIcon option={selected} />
            <span className="flex-1 text-ink">{selected.label}</span>
          </>
        ) : (
          <span className="flex-1 text-ink-60">Select a destination</span>
        )}
        <ChevronDown size={16} className={`shrink-0 text-ink-60 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <ul
          ref={listRef}
          id={listId}
          role="listbox"
          aria-labelledby={id}
          className="absolute z-30 mt-1.5 max-h-72 w-full overflow-auto rounded-lg border border-ink/10 bg-paper py-1.5 shadow-panel"
        >
          {options.map((o, i) => {
            const isSelected = o.value === value;
            return (
              <li
                key={o.value}
                id={`${listId}-${i}`}
                role="option"
                aria-selected={isSelected}
                onMouseEnter={() => setActive(i)}
                onMouseDown={(e) => e.preventDefault()} // keep focus on the button
                onClick={() => choose(i)}
                className={`flex cursor-pointer items-center gap-3 px-4 py-2.5 text-sm ${
                  i === active ? "bg-brass/10 text-ink" : "text-ink"
                } ${o.value === "not-sure" ? "mt-1 border-t border-dashed border-ink/10 pt-3" : ""}`}
              >
                <OptionIcon option={o} />
                <span className="flex-1">{o.label}</span>
                {isSelected && <Check size={15} className="text-brass" />}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
