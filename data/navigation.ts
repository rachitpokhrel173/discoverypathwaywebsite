export interface NavLink {
  label: string;
  href: string;
  description?: string;
}

export interface NavSection {
  label: string;
  href?: string;
  /** compact: show the column's links as a tight two-column list (no descriptions). */
  columns?: { heading: string; links: NavLink[]; compact?: boolean }[];
}

export const primaryNav: NavSection[] = [
  {
    label: "Destinations",
    href: "/destinations",
    columns: [
      {
        heading: "Top Destinations",
        links: [
          { label: "South Korea", href: "/destinations/south-korea", description: "D-2/D-4 · Most Popular" },
          { label: "Japan", href: "/destinations/japan", description: "Language-first pathway" },
          { label: "Australia", href: "/destinations/australia", description: "Subclass 500" },
          { label: "United Kingdom", href: "/destinations/united-kingdom", description: "1-year Master's" },
        ],
      },
      {
        heading: "More Destinations",
        compact: true,
        links: [
          { label: "Canada", href: "/destinations/canada" },
          { label: "United States", href: "/destinations/usa" },
          { label: "New Zealand", href: "/destinations/new-zealand" },
          { label: "Ireland", href: "/destinations/ireland" },
          { label: "Germany", href: "/destinations/germany" },
          { label: "France", href: "/destinations/france" },
          { label: "Netherlands", href: "/destinations/netherlands" },
          { label: "Finland", href: "/destinations/finland" },
          { label: "Sweden", href: "/destinations/sweden" },
          { label: "Denmark", href: "/destinations/denmark" },
          { label: "Malta", href: "/destinations/malta" },
          { label: "Cyprus", href: "/destinations/cyprus" },
        ],
      },
      {
        heading: "Tools",
        links: [
          { label: "Eligibility Check", href: "/tools/eligibility", description: "Which countries fit you?" },
          { label: "Korea Universities", href: "/destinations/south-korea/universities", description: "Fees, scholarships & intakes" },
          { label: "Korean Partner Universities", href: "/partner-universities", description: "Far East, Gimhae, Seoul Christian" },
          { label: "Compare Countries", href: "/destinations/compare", description: "Side-by-side comparison" },
          { label: "Cost Calculator", href: "/tools/cost-calculator", description: "Estimate your budget" },
          { label: "Course Finder", href: "/tools/course-finder", description: "Filter by field & budget" },
          { label: "Document Checklist", href: "/tools/document-checklist", description: "Your visa documents, as a PDF" },
        ],
      },
    ],
  },
  { label: "Process", href: "/process" },
  { label: "Classes", href: "/classes" },
  {
    label: "Resources",
    href: "/resources",
    columns: [
      {
        heading: "Explore",
        links: [
          { label: "All Resources", href: "/resources", description: "Guides & articles" },
          { label: "Success Stories", href: "/success-stories", description: "Real student journeys" },
          { label: "Events & Seminars", href: "/events", description: "Upcoming & past" },
          { label: "FAQ", href: "/faq", description: "Searchable answers" },
        ],
      },
      {
        heading: "Free Practice",
        links: [
          { label: "IELTS Mock Test", href: "/ielts-practice", description: "Full test, all 4 sections" },
          { label: "IELTS Section Practice", href: "/ielts-practice#practice", description: "Listening, Reading, Writing or Speaking" },
          { label: "Japanese Practice", href: "/japanese-practice", description: "Kana, N5 words & JLPT mocks" },
        ],
      },
    ],
  },
  {
    label: "About",
    href: "/about",
    columns: [
      {
        heading: "The Company",
        links: [
          { label: "About Us", href: "/about", description: "Who we are" },
          { label: "Company Profile", href: "/company-profile", description: "Full 14-page profile" },
          { label: "Our Team", href: "/team", description: "The people behind the files" },
          { label: "Certificates", href: "/certificates", description: "Registration & partnerships" },
        ],
      },
    ],
  },
  { label: "Gallery", href: "/gallery" },
];

export const footerLinks = {
  services: [
    { label: "Destinations", href: "/destinations" },
    { label: "Korea Universities", href: "/destinations/south-korea/universities" },
    { label: "Korean Partner Universities", href: "/partner-universities" },
    { label: "Eligibility Check", href: "/tools/eligibility" },
    { label: "Document Checklist", href: "/tools/document-checklist" },
    { label: "Visa & Application Process", href: "/process" },
    { label: "IELTS, PTE, Japanese & Korean Classes", href: "/classes" },
    { label: "Cost Calculator", href: "/tools/cost-calculator" },
    { label: "Course Finder", href: "/tools/course-finder" },
    { label: "Compare Countries", href: "/destinations/compare" },
  ],
  resources: [
    { label: "Company Profile", href: "/company-profile" },
    { label: "All Resources", href: "/resources" },
    { label: "Success Stories", href: "/success-stories" },
    { label: "Events & Seminars", href: "/events" },
    { label: "FAQ", href: "/faq" },
    { label: "Gallery", href: "/gallery" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Education Consultancy in Banepa", href: "/education-consultancy-banepa" },
    { label: "Our Team", href: "/team" },
    { label: "Book a Session", href: "/book" },
    { label: "Contact", href: "/contact" },
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Certificates", href: "/certificates" },
  ],
};