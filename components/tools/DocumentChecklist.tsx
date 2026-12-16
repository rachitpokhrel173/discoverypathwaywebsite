"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { CalendarCheck, Download, RotateCcw } from "lucide-react";
import {
  buildChecklist,
  checklistKey,
  levelOptions,
  sponsorOptions,
  type ChecklistDestination,
  type ChecklistOptions,
  type Level,
  type Sponsor,
} from "@/data/checklists";
import FlagIcon from "@/components/ui/FlagIcon";
import { trackEvent } from "@/lib/analytics";
import { cn, siteConfig } from "@/lib/utils";

const selectClass =
  "min-h-[44px] w-full rounded-lg border border-ink/15 bg-paper px-3 text-sm focus:border-brass focus:outline-none";

function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex min-h-[44px] cursor-pointer items-center gap-3 rounded-lg border border-ink/15 px-3 text-sm text-ink">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="h-4 w-4 accent-[#2453A5]" />
      {label}
    </label>
  );
}

export default function DocumentChecklist({ destinations }: { destinations: ChecklistDestination[] }) {
  const [opts, setOpts] = useState<ChecklistOptions>({
    destination: "south-korea",
    level: "bachelor",
    sponsor: "parents",
    gap: false,
    refusal: false,
    testTaken: false,
  });
  const [studentName, setStudentName] = useState("");
  const [done, setDone] = useState<Record<string, boolean>>({});

  const dest = destinations.find((d) => d.slug === opts.destination);
  const groups = useMemo(() => buildChecklist(opts, dest), [opts, dest]);
  const key = checklistKey(opts);
  const allIds = groups.flatMap((g) => g.items.map((i) => i.id));
  const completed = allIds.filter((id) => done[id]).length;

  // Ticks are saved in this browser per checklist, so a student can come back to it.
  useEffect(() => {
    try {
      setDone(JSON.parse(localStorage.getItem(key) ?? "{}"));
    } catch {
      setDone({});
    }
  }, [key]);

  const toggle = (id: string) => {
    setDone((d) => {
      const next = { ...d, [id]: !d[id] };
      try {
        localStorage.setItem(key, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const set = <K extends keyof ChecklistOptions>(k: K, v: ChecklistOptions[K]) => setOpts((o) => ({ ...o, [k]: v }));

  const download = () => {
    trackEvent("checklist_download", { destination: opts.destination, level: opts.level });
    window.print();
  };

  const level = levelOptions.find((l) => l.value === opts.level)!;

  return (
    <div className="grid gap-10 lg:grid-cols-[320px_1fr]">
      {/* Options */}
      <aside className="space-y-4 print:hidden lg:sticky lg:top-[calc(var(--header-height)+1.5rem)] lg:self-start">
        <div className="rounded-pass border border-ink/10 bg-paper-dim p-5">
          <p className="mono-label mb-4 text-ink-60">Your situation</p>
          <div className="space-y-4">
            <div>
              <label htmlFor="cl-dest" className="mb-1.5 block text-sm font-medium text-ink">Destination</label>
              <select id="cl-dest" value={opts.destination} onChange={(e) => set("destination", e.target.value)} className={selectClass}>
                {destinations.map((d) => (
                  <option key={d.slug} value={d.slug}>{d.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="cl-level" className="mb-1.5 block text-sm font-medium text-ink">What will you study?</label>
              <select id="cl-level" value={opts.level} onChange={(e) => set("level", e.target.value as Level)} className={selectClass}>
                {levelOptions.map((l) => (
                  <option key={l.value} value={l.value}>{l.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="cl-sponsor" className="mb-1.5 block text-sm font-medium text-ink">Who is paying?</label>
              <select id="cl-sponsor" value={opts.sponsor} onChange={(e) => set("sponsor", e.target.value as Sponsor)} className={selectClass}>
                {sponsorOptions.map((s) => (
                  <option key={s.value} value={s.value}>{s.label}</option>
                ))}
              </select>
            </div>
            <Toggle label="I already have an IELTS / PTE score" checked={opts.testTaken} onChange={(v) => set("testTaken", v)} />
            <Toggle label="I have a study gap of 2+ years" checked={opts.gap} onChange={(v) => set("gap", v)} />
            <Toggle label="I have been refused a visa before" checked={opts.refusal} onChange={(v) => set("refusal", v)} />
            <div>
              <label htmlFor="cl-name" className="mb-1.5 block text-sm font-medium text-ink">
                Your name <span className="font-normal text-ink-60">(printed on the PDF)</span>
              </label>
              <input id="cl-name" value={studentName} onChange={(e) => setStudentName(e.target.value)} className={selectClass} placeholder="Optional" />
            </div>
          </div>
        </div>
        <button type="button" onClick={download} className="btn-primary w-full">
          <Download size={18} /> Download PDF / Print
        </button>
        <p className="text-xs text-ink-60">In the print window, choose &ldquo;Save as PDF&rdquo; to keep a copy on your phone.</p>
      </aside>

      {/* Checklist */}
      <section className="rounded-pass border border-ink/10 bg-paper p-6 sm:p-8 print:border-0 print:p-0">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-dashed border-ink/15 pb-5">
          <div>
            <p className="mono-label text-brass-dark">Document checklist</p>
            <h2 className="mt-2 flex items-center gap-3 text-2xl text-ink">
              {dest && <FlagIcon countryCode={dest.countryCode} label={dest.name} className="h-6 w-9" />}
              {dest?.name}: {level.label.split(" (")[0]}
            </h2>
            {studentName && <p className="mt-1 text-sm text-ink">Prepared for: <strong>{studentName}</strong></p>}
          </div>
          <div className="text-right print:hidden">
            <p className="font-display text-3xl text-ink">
              {completed}/{allIds.length}
            </p>
            <p className="text-xs text-ink-60">ready</p>
          </div>
        </div>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-ink/10 print:hidden" aria-hidden="true">
          <div className="h-full rounded-full bg-route transition-all" style={{ width: `${allIds.length ? (completed / allIds.length) * 100 : 0}%` }} />
        </div>

        <div className="mt-8 space-y-8">
          {groups.map((g) => (
            <div key={g.title} className="break-inside-avoid">
              <h3 className="mono-label mb-3 text-ink-60">{g.title}</h3>
              <ul className="space-y-2">
                {g.items.map((i) => (
                  <li key={i.id}>
                    <label
                      className={cn(
                        "flex cursor-pointer gap-3 rounded-lg border border-transparent p-2 transition-colors hover:border-ink/10 hover:bg-paper-dim print:p-1",
                        done[i.id] && "opacity-60"
                      )}
                    >
                      <input
                        type="checkbox"
                        checked={!!done[i.id]}
                        onChange={() => toggle(i.id)}
                        className="mt-0.5 h-4 w-4 shrink-0 accent-[#2F6F5E]"
                      />
                      <span className="text-sm text-ink">
                        <span className={cn(done[i.id] && "line-through")}>{i.text}</span>
                        {i.note && <span className="mt-0.5 block text-xs text-ink-60">{i.note}</span>}
                      </span>
                    </label>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-pass bg-paper-dim p-5 text-sm text-ink/80 print:bg-transparent print:p-0">
          <p>
            Requirements change and every university is different, so confirm the final list with your counsellor before you
            submit anything. <span className="hidden print:inline">Discovery Pathway, {siteConfig.address} · {siteConfig.phone} · {siteConfig.url.replace("https://", "")}</span>
          </p>
          <div className="mt-4 flex flex-wrap gap-3 print:hidden">
            <Link href={`/book?destination=${opts.destination}&note=${encodeURIComponent("Document check")}`} className="btn-primary">
              <CalendarCheck size={18} /> Book a free document check
            </Link>
            <button type="button" onClick={() => { setDone({}); try { localStorage.removeItem(key); } catch {} }} className="btn-secondary">
              <RotateCcw size={16} /> Clear ticks
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
