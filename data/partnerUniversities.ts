/**
 * South Korean universities that have formally appointed Discovery Pathway.
 * Some appointment letters are public (shown on /certificates); others are confidential
 * and are only shown to students at the office: leave certificateImage out for those.
 */
export interface PartnerUniversity {
  slug: string;
  name: string;
  location: string;
  logo?: string;
  role: string;
  /** Exactly as written on the appointment document. */
  validity?: string;
  /** Public certificate image. Omit when the document is confidential. */
  certificateImage?: string;
  visa: string;
  programs: string[];
  entry: string;
  facts: string[];
  summary: string;
}

export const partnerUniversities: PartnerUniversity[] = [
  {
    slug: "gachon-university",
    name: "Gachon University",
    location: "Seongnam-si, Gyeonggi-do (Seoul metropolitan area), South Korea",
    role: "Recognized International Student Recruitment Agency / Partner",
    validity: "2 years from October 28, 2026",
    visa: "D-2 (degree)",
    programs: ["Undergraduate degrees (4 years), e.g. Business Administration", "Master's degrees (2 years), e.g. Business Administration"],
    entry: "Generally IELTS 6.0, GPA 60%+, study gap of 5 years or less",
    facts: [
      "Certificate of International Student Recruitment issued by Gachon University's Office of International Affairs",
      "Master's tuition about KRW 5,243,000 per semester, with scholarships (confirm for your intake)",
    ],
    summary:
      "Gachon University's Office of International Affairs has recognized Discovery Pathway Pvt. Ltd. as a recruitment agency and partner for international students. Gachon is in the Seoul metropolitan area, close to Seoul by subway.",
  },
  {
    slug: "jeonju-university",
    name: "Jeonju University",
    location: "Jeonju-si, Jeollabuk-do, South Korea",
    role: "Delegated Recruitment Agent",
    validity: "Delegation period November 1, 2026 to October 30, 2028",
    visa: "D-4 (language) and D-2 (degree)",
    programs: ["Language Education Institute (Korean)", "Undergraduate degrees, e.g. Business Administration", "Graduate programs"],
    entry: "Undergraduate: generally IELTS 5.5+, GPA 3.2/4.0 (3.0 for the regional visa), gap of 3 years or less",
    facts: [
      "Delegated to promote the university, recruit students and handle admission and study-visa procedures",
      "Undergraduate tuition about KRW 3,915,000 per semester; 40% off for all freshmen, more with higher IELTS (confirm for your intake)",
    ],
    summary:
      "Jeonju University's Office of International Affairs has delegated Discovery Pathway to recruit students for its language education institute, undergraduate and graduate programs, and to handle the admission and study-visa procedures.",
  },
  {
    slug: "tongmyong-university",
    name: "Tongmyong University",
    location: "Busan, South Korea",
    logo: "/images/partners/tongmyong_Uni.jpg",
    role: "Official Partner University",
    visa: "D-2 (degree, regional visa)",
    programs: ["Global Business", "Tech Management & Innovation", "Digital Design & Marketing"],
    entry: "IELTS 5.5+ or TOEFL 80+",
    facts: [
      "Classes 3–4 days a week",
      "Tuition about KRW 3,000,000 per semester; IELTS-based scholarships of 20–50% (confirm for your intake)",
    ],
    summary:
      "Tongmyong University in Busan has chosen Discovery Pathway as a partner to recruit Nepali students for its undergraduate programs, with IELTS-based scholarships.",
  },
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
