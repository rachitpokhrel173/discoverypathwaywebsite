/*
 * Document checklist generator. Builds a personal list from the destination's own
 * `documentsRequired` plus documents that depend on the student's situation.
 * Requirements change, so every list ends with "confirm with your counsellor".
 */

export type Level = "language" | "bachelor" | "master";
export type Sponsor = "self" | "parents" | "relative" | "loan";

export interface ChecklistOptions {
  destination: string;
  level: Level;
  sponsor: Sponsor;
  gap: boolean;
  refusal: boolean;
  testTaken: boolean;
}

/** The parts of a destination the checklist needs (kept small for the browser bundle). */
export interface ChecklistDestination {
  slug: string;
  name: string;
  countryCode: string;
  documentsRequired: string[];
}

export interface ChecklistItem {
  id: string;
  text: string;
  note?: string;
}

export interface ChecklistGroup {
  title: string;
  items: ChecklistItem[];
}

export const levelOptions: { value: Level; label: string }[] = [
  { value: "language", label: "Language course (e.g. Korea D-4, Japan language school)" },
  { value: "bachelor", label: "Bachelor's / Diploma" },
  { value: "master", label: "Master's / PhD" },
];

export const sponsorOptions: { value: Sponsor; label: string }[] = [
  { value: "parents", label: "My parents" },
  { value: "relative", label: "A relative (uncle, brother, etc.)" },
  { value: "self", label: "Myself" },
  { value: "loan", label: "Education loan (with family support)" },
];

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 60);
}

const item = (text: string, note?: string): ChecklistItem => ({ id: slugify(text), text, note });

/** Extra, country-specific documents we always ask Korea and Japan students for. */
const countryExtras: Record<string, ChecklistItem[]> = {
  "south-korea": [
    item("Bank balance certificate in the required amount, held for the period the university/embassy asks", "Often several months before applying; a last-minute deposit causes delays."),
    item("Certificate of Admission (Standard Admission Letter) from the Korean university"),
    item("Apostilled or consular-attested academic certificates", "Korean universities ask for apostille or embassy attestation of your transcripts."),
    item("Study plan / statement of purpose (the university's own format)"),
  ],
  japan: [
    item("Language school application form and personal history (rirekisho)", "In the school's format; dates must match your certificates exactly."),
    item("Japanese study certificate (150+ hours) or JLPT/NAT result"),
    item("Sponsor's letter of financial support (school format)"),
    item("Birth certificate and family relationship certificate", "Issued by your ward office; names and dates must match your passport."),
    item("Certificate of Eligibility (CoE), issued in Japan after the school applies for you", "You need the CoE before applying for the visa at the Embassy of Japan in Kathmandu."),
  ],
};

export function buildChecklist(o: ChecklistOptions, dest: ChecklistDestination | undefined): ChecklistGroup[] {
  const groups: ChecklistGroup[] = [];

  groups.push({
    title: "Identity",
    items: [
      item("Valid passport", "At least 6 months' validity beyond your planned stay, ideally longer."),
      item("Citizenship certificate (copy)"),
      item("Recent passport-size photos (embassy size and background)"),
    ],
  });

  const academic = [
    item("SEE / SLC marksheet and character certificate"),
    item("+2 transcript, provisional certificate, migration and character certificate"),
  ];
  if (o.level === "master") {
    academic.push(
      item("Bachelor's transcript (all years) and degree / provisional certificate"),
      item("Bachelor's character certificate"),
      item("Two recommendation letters (from teachers or your employer)")
    );
  }
  if (o.level === "bachelor") academic.push(item("Recommendation letter from your +2 college (if the university asks)"));
  groups.push({ title: "Academic documents", items: academic });

  const language: ChecklistItem[] = [];
  if (o.testTaken) language.push(item("IELTS / PTE / TOEFL score report (original + copy)"));
  else if (o.level !== "language" && o.destination !== "japan")
    language.push(item("IELTS or PTE score report", "Not taken yet? Book a test date early; results take days to arrive."));
  if (o.destination === "south-korea" && o.level === "language")
    language.push(item("Korean language level, if any (class certificate)", "Not required for most D-4 programs, but it helps."));
  if (language.length) groups.push({ title: "Language", items: language });

  const finance: ChecklistItem[] = [
    item("Bank balance certificate", "In the sponsor's or your name, for the amount the university/embassy asks."),
    item("Bank statement (usually the last 6 months or more)"),
    item("Sources of income: salary letters, business registration + tax clearance, rental agreements, or agricultural income documents"),
    item("Annual income verification from the ward office / municipality"),
    item("Tax clearance certificates (last 1 to 3 years)"),
    item("Property valuation report (if you are using property to show financial capacity)"),
  ];
  if (o.sponsor !== "self") {
    finance.push(
      item("Relationship verification certificate from the ward office", o.sponsor === "relative" ? "For a relative sponsor, explain why they are supporting you." : undefined),
      item("Sponsor's citizenship (copy) and affidavit of support")
    );
  }
  if (o.sponsor === "loan") finance.push(item("Education loan sanction letter from the bank"));
  groups.push({ title: "Money and sponsorship", items: finance });

  const countrySpecific = [...(countryExtras[o.destination] ?? [])];
  if (dest) {
    const seen = new Set(countrySpecific.map((i) => i.id));
    for (const text of dest.documentsRequired) {
      const it = item(text);
      if (!seen.has(it.id)) {
        countrySpecific.push(it);
        seen.add(it.id);
      }
    }
  }
  if (countrySpecific.length) groups.push({ title: `For ${dest?.name ?? "your destination"}`, items: countrySpecific });

  const situation: ChecklistItem[] = [];
  if (o.gap) {
    situation.push(
      item("Work experience letters, payslips or training certificates for your gap years"),
      item("Short written explanation of your study gap (included in your SOP)")
    );
  }
  if (o.refusal) {
    situation.push(
      item("Copy of every previous visa refusal letter", "Declaring a refusal honestly matters more than the refusal itself."),
      item("SOP section answering the reason given in the refusal")
    );
  }
  if (situation.length) groups.push({ title: "For your situation", items: situation });

  groups.push({
    title: "Before you submit",
    items: [
      item("Statement of Purpose (SOP), specific to this university and course"),
      item("CV / résumé (for Master's and anyone with work experience)"),
      item("No Objection Letter (NOC) from Nepal's Ministry of Education, Science & Technology", "Needed to send tuition and other fees abroad from Nepal; apply after you have your offer."),
      item("Medical check-up / health insurance (if the country asks)"),
      item("Check every name, date of birth and spelling matches across all documents"),
    ],
  });

  return groups;
}

export function checklistKey(o: ChecklistOptions) {
  return `dp-checklist:${o.destination}:${o.level}:${o.sponsor}:${o.gap ? 1 : 0}${o.refusal ? 1 : 0}${o.testTaken ? 1 : 0}`;
}
