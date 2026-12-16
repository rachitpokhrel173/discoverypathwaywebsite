export interface Destination {
  slug: string;
  name: string;
  flag: string;
  countryCode: string;
  tagline: string;
  heroImage: string;
  visaType: string;
  mostPopular?: boolean;
  intakes: string[];
  currency: string;
  quickFacts: {
    avgTuitionPerYear: string;
    avgLivingPerMonth: string;
    prPathway: boolean;
    workRights: string;
    /** Discovery Pathway's own visa success rate here. Leave out until there is a real track record. */
    visaSuccessRate?: string;
  };
  whyStudyHere: string[];
  universities: { name: string; city: string; ranking?: string }[];
  /** False when the listed universities are well-known options, not formal partners. Default true. */
  universitiesArePartners?: boolean;
  popularCourses: string[];
  scholarships: { name: string; coverage: string; eligibility: string }[];
  visaRequirements: string[];
  documentsRequired: string[];
  careerOpportunities: string[];
  faqs: { question: string; answer: string }[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  photo?: string;
  whatsapp?: string;
  facebook?: string;
  email?: string;
  /** Section on the team page. */
  group: "leadership" | "desks" | "counselling" | "teaching" | "operations";
  /** How visitors address this person, e.g. "Sir" or "Ma'am". */
  honorific?: "Sir" | "Ma'am";
  /** Shown as a badge, e.g. "Founder". */
  badge?: string;
  /** Short tags for what this person handles. */
  focus?: string[];
  /** Heading for the popup message, e.g. "Message from the CEO". */
  messageTitle?: string;
  /** Message paragraphs, first person. */
  /** No message = no popup; the card is shown without a link. */
  message?: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  country: string;
  university: string;
  quote: string;
  /** Optional photo, e.g. /images/testimonials/name.jpg. Initials are shown without one. */
  photo?: string;
  rating: number;
  videoUrl?: string;
  featured?: boolean;
}

export interface FAQItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export interface ProcessStage {
  id: string;
  stage: number;
  title: string;
  duration: string;
  description: string;
  whatWeDo: string[];
  whatYouNeed: string[];
}

export interface EventItem {
  id: string;
  slug: string;
  title: string;
  type: "seminar" | "webinar" | "fair" | "workshop";
  date: string;
  time: string;
  location: string;
  description: string;
  image: string;
  isPast: boolean;
  registrationOpen: boolean;
}

export interface ResourcePost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  coverImage: string;
  publishedAt: string;
  readingTime: string;
  content: string;
  /** Last substantive update (defaults to publishedAt). */
  updatedAt?: string;
  /** Short question-and-answer pairs, shown as "Quick answers" and published as FAQPage data. */
  faqs?: { q: string; a: string }[];
}