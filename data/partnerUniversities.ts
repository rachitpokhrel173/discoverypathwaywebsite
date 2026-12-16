/** South Korean universities that have formally appointed Discovery Pathway. Each one has a certificate on /certificates. */
export interface PartnerUniversity {
  slug: string;
  name: string;
  location: string;
  logo?: string;
  role: string;
  /** Exactly as written on the appointment document. */
  validity: string;
  certificateImage: string;
  visa: string;
  programs: string[];
  entry: string;
  facts: string[];
  summary: string;
}

export const partnerUniversities: PartnerUniversity[] = [
  {
    slug: "far-east-university",
    name: "Far East University",
    location: "Eumseong, Chungcheongbuk-do, South Korea",
    logo: "/images/partners/fareastlogo.png",
    role: "Authorized Recruitment Partner",
    validity: "June 2026 to May 2029",
    certificateImage: "/images/certifications/fareast-university-appointment.jpg",
    visa: "D-2 (degree)",
    programs: ["Undergraduate English-track majors (ask us for the current list)"],
    entry: "IELTS 5.5+ or TOEFL iBT 59+",
    facts: ["Private university in central South Korea", "English-track undergraduate programs for international students"],
    summary:
      "Far East University has appointed Discovery Pathway as an authorized recruitment partner in Nepal. Students apply to the university through us, and we handle the admission file and the D-2 visa application.",
  },
  {
    slug: "gimhae-university",
    name: "Gimhae University",
    location: "Gimhae, near Busan, South Korea",
    role: "Authorized Representative for Nepal",
    validity: "Delegation period March 2027 to March 2029",
    certificateImage: "/images/certifications/gimhae-authorized-representative.jpg",
    visa: "D-2 (regular)",
    programs: ["Global Human Care (associate degree, 2 years)", "Global Mechatronics (associate degree, 2 years)"],
    entry: "IELTS 5.5+",
    facts: ["Classes 1–2 days a week", "Tuition about KRW 3,148,000 per semester (confirm for your intake)"],
    summary:
      "Gimhae University has named Discovery Pathway its official representative agency for Nepal. Its two-year associate degree programs suit students who want a shorter, practical qualification in the Busan area.",
  },
  {
    slug: "seoul-christian-university",
    name: "Seoul Christian University",
    location: "Eunpyeong-gu, Seoul, South Korea",
    role: "Authorized Recruitment Agent (Letter of Authorization)",
    validity: "December 11, 2026 to December 10, 2027",
    certificateImage: "/images/certifications/seoul-christian-university-authorization.jpg",
    visa: "D-4 (language) and D-2 (degree)",
    programs: [
      "Korean Language Program",
      "English Language Program",
      "Undergraduate degrees",
      "Master's degrees",
      "Doctoral degrees",
    ],
    entry: "Depends on the program: ask us for the next intake's requirements",
    facts: ["Located in Seoul", "Authorization covers language, undergraduate, master's and doctoral recruitment"],
    summary:
      "Seoul Christian University's Dean of International Education Exchange has authorized Discovery Pathway to recruit students in Nepal for its Korean and English language programs and its undergraduate, master's and doctoral courses.",
  },
];
