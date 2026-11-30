// Health check for the South Korea university list, read by the
// "University data check" GitHub workflow (.github/workflows/university-data-check.yml).
// It answers: is the live sheet working, and does any program still have an
// open or upcoming application round?

import { NextResponse } from "next/server";
import { programWindow } from "@/data/koreaUniversities";
import { getKoreaUniversities } from "@/lib/getKoreaUniversities";

export const dynamic = "force-dynamic";

export async function GET() {
  const { universities, source, sheetError, fetchedAt } = await getKoreaUniversities();
  const now = Date.now();

  let programs = 0;
  let open = 0;
  let upcoming = 0;
  let closed = 0;
  let noDates = 0;
  let latestRoundEnd: string | null = null;
  const needsDates: string[] = [];

  for (const u of universities) {
    for (const p of u.programs) {
      programs++;
      for (const r of p.rounds) if (!latestRoundEnd || r.end > latestRoundEnd) latestRoundEnd = r.end;
      const w = programWindow(p, now);
      if (w.state === "open") open++;
      else if (w.state === "upcoming") upcoming++;
      else {
        if (w.state === "closed") closed++;
        else noDates++;
        needsDates.push(`${u.name} — ${p.label}`);
      }
    }
  }

  return NextResponse.json(
    {
      ok: open + upcoming > 0 && !sheetError,
      source,
      sheetConfigured: Boolean(process.env.KOREA_UNIVERSITIES_CSV_URL),
      sheetError: sheetError ?? null,
      checkedAt: fetchedAt,
      universities: universities.length,
      programs,
      open,
      upcoming,
      closed,
      noDates,
      latestRoundEnd,
      needsDates,
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}
