"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { BookOpen, Printer } from "lucide-react";

// The page-turning booklet is large, so it only loads when someone opens it.
const CompanyProfileFlipbook = dynamic(() => import("@/components/company-profile/CompanyProfileFlipbook"), {
  ssr: false,
});

type Mode = "closed" | "open" | "print";

export default function BookletLauncher() {
  const [mode, setMode] = useState<Mode>("closed");

  // Old links pointed at a booklet page (#page=5). Open the booklet for those,
  // but not for #page=1, which every visit used to get.
  useEffect(() => {
    const m = /page=(\d+)/.exec(window.location.hash);
    if (m?.[1] && parseInt(m[1], 10) > 1) setMode("open");
  }, []);

  const close = () => {
    setMode("closed");
    try {
      window.history.replaceState(null, "", window.location.pathname);
    } catch {
      /* ignore */
    }
  };

  return (
    <>
      <button type="button" onClick={() => setMode("open")} className="btn-ghost-inverse">
        <BookOpen size={16} /> Read as booklet
      </button>
      <button
        type="button"
        onClick={() => setMode("print")}
        className="inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 text-sm font-medium text-paper/80 transition-colors hover:bg-paper/10 hover:text-paper"
      >
        <Printer size={16} /> Print / save as PDF
      </button>

      {mode !== "closed" && <CompanyProfileFlipbook onClose={close} autoPrint={mode === "print"} />}
    </>
  );
}
