"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export interface ProfileSection {
  id: string;
  label: string;
}

// Sticky "jump to" bar under the site header. Highlights the section being read.
export default function ProfileSectionNav({ sections }: { sections: ProfileSection[] }) {
  const [active, setActive] = useState(sections[0]?.id ?? "");
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const els = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => !!el);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        const first = visible[0];
        if (first) setActive(first.target.id);
      },
      // A section counts as "current" while it crosses the upper part of the screen.
      { rootMargin: "-140px 0px -55% 0px" }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sections]);

  // Keep the active chip visible when the bar scrolls sideways (phones).
  useEffect(() => {
    const chip = barRef.current?.querySelector<HTMLElement>(`[data-id="${active}"]`);
    const bar = barRef.current;
    if (!chip || !bar) return;
    const left = chip.offsetLeft - bar.clientWidth / 2 + chip.clientWidth / 2;
    bar.scrollTo({ left, behavior: "smooth" });
  }, [active]);

  return (
    <nav
      aria-label="Company profile sections"
      className="sticky top-[var(--header-height)] z-30 border-y border-ink/10 bg-paper/95 backdrop-blur-md print:hidden"
    >
      <div ref={barRef} className="no-scrollbar container-page flex gap-1 overflow-x-auto py-2.5">
        {sections.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            data-id={s.id}
            aria-current={active === s.id ? "true" : undefined}
            className={cn(
              "shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors",
              active === s.id ? "bg-ink text-paper" : "text-ink/70 hover:bg-ink/5 hover:text-ink"
            )}
          >
            {s.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
