// Loads the South Korea university list for server components and API routes.
//
// 1. If KOREA_UNIVERSITIES_CSV_URL is set (a Google Sheet published as CSV), read it.
//    Next.js caches the response and re-reads the sheet at most once an hour.
// 2. If it isn't set, or the sheet can't be read or parsed, use the backup copy in
//    data/korea-universities.csv so the page never breaks.
// KOREA_HIGHLIGHTS_CSV_URL (optional) adds your own "Why choose" points.

import backupCsv from "@/data/korea-universities.csv";
import type { KoreaDataset } from "@/data/koreaUniversities";
import { addHighlights, parseHighlightsCSV, parseUniversitiesCSV } from "@/lib/koreaSheet";

export const SHEET_REVALIDATE_SECONDS = 3600;

async function fetchText(url: string): Promise<string> {
  const res = await fetch(url, {
    next: { revalidate: SHEET_REVALIDATE_SECONDS },
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Sheet returned HTTP ${res.status}`);
  const text = await res.text();
  if (/^\s*<!doctype html|^\s*<html/i.test(text)) {
    throw new Error("Sheet URL returned a web page, not CSV — publish the tab as CSV (File → Share → Publish to web)");
  }
  return text;
}

export async function getKoreaUniversities(): Promise<KoreaDataset> {
  const sheetUrl = process.env.KOREA_UNIVERSITIES_CSV_URL?.trim();
  const highlightsUrl = process.env.KOREA_HIGHLIGHTS_CSV_URL?.trim();
  const today = new Date();

  let highlights = new Map<string, string[]>();
  if (highlightsUrl) {
    try {
      highlights = parseHighlightsCSV(await fetchText(highlightsUrl));
    } catch (e) {
      console.error("[korea-universities] Highlights sheet unavailable:", e);
    }
  }

  let sheetError: string | undefined;
  if (sheetUrl) {
    try {
      const universities = parseUniversitiesCSV(await fetchText(sheetUrl), today);
      if (!universities.length) throw new Error("No universities found in the sheet");
      return {
        universities: addHighlights(universities, highlights),
        source: "sheet",
        fetchedAt: today.toISOString(),
      };
    } catch (e) {
      sheetError = e instanceof Error ? e.message : String(e);
      console.error("[korea-universities] Using backup data — sheet failed:", sheetError);
    }
  }

  return {
    universities: addHighlights(parseUniversitiesCSV(backupCsv, today), highlights),
    source: "backup",
    sheetError,
    fetchedAt: today.toISOString(),
  };
}
