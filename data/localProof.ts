import { siteConfig } from "@/lib/utils";

/*
 * "Why apply for <country> through Discovery Pathway, Banepa": the local proof shown on
 * each destination page. Only facts the site documents elsewhere (certificates, team,
 * partner universities, classes). One FAQ per country is also added to that page's FAQ
 * list (and its FAQPage data), answering "Is there a <country> consultancy in Banepa?".
 */

export interface ProofPoint {
  title: string;
  text: string;
  href?: string;
  linkLabel?: string;
}

export interface LocalProof {
  points: ProofPoint[];
  faq: { question: string; answer: string };
}

const office = `${siteConfig.address} (Sunday to Friday, 6 AM to 6 PM)`;
const stats = `${siteConfig.stats.visasApproved}+ visas approved at a ${siteConfig.stats.successRate}% success rate`;

const shared: ProofPoint[] = [
  {
    title: "Registered and ECAN verified",
    text: "Registered with the Bagmati Province Government and an ECAN member, verified in ECAN's own member directory.",
    href: "/certificates",
    linkLabel: "See our certificates",
  },
  {
    title: "Local to all of Kavre",
    text: `Counselling, classes and document checks at our Banepa office, ${office}, or by phone and video. Students from Dhulikhel and Panauti don't need to go to Kathmandu.`,
    href: "/book",
    linkLabel: "Book a free session",
  },
];

const ieltsPoint: ProofPoint = {
  title: "British Council IELTS centre, IDP top performer",
  text: "An authorised British Council IELTS registration centre and IDP's IELTS Top Performing Partner for Banepa (2025). IELTS and PTE classes in-house, free for students who apply through us.",
  href: "/classes",
  linkLabel: "IELTS & PTE classes",
};

const byCountry: Record<string, LocalProof> = {
  "south-korea": {
    points: [
      {
        title: "Appointed by six Korean universities",
        text: "Gachon, Jeonju, Tongmyong, Far East, Gimhae and Seoul Christian universities have each formally appointed us to recruit Nepali students.",
        href: "/partner-universities",
        linkLabel: "Our partner universities",
      },
      {
        title: "A dedicated Korea Manager",
        text: "Korea files are handled by a manager who works on South Korea every day: D-4 language programs, D-2 degrees, bank balance planning and embassy documents.",
        href: "/team",
        linkLabel: "Meet the team",
      },
      {
        title: "Korean classes in the same office",
        text: "Learn Hangul and basic Korean before you fly, free for students who apply through us. With IELTS 6.5+, many Korean universities offer bigger scholarships, and we're an IELTS centre too.",
        href: "/classes/korean",
        linkLabel: "Korean classes",
      },
      ...shared,
    ],
    faq: {
      question: "Is there a South Korea consultancy in Banepa?",
      answer: `Yes. Discovery Pathway at ${siteConfig.address} specialises in South Korea. It is formally appointed by six Korean universities (Gachon, Jeonju, Tongmyong, Far East, Gimhae and Seoul Christian), has a dedicated Korea Manager, teaches Korean in-house and prepares both D-4 and D-2 visas, with ${stats}.`,
    },
  },
  japan: {
    points: [
      {
        title: "A dedicated Japan Manager",
        text: "Japan applications are run by a manager who specialises in Japanese language schools, the Certificate of Eligibility (CoE) and the sponsor file.",
        href: "/team",
        linkLabel: "Meet the team",
      },
      {
        title: "Japanese classes with an in-house instructor",
        text: "Reach N5 level in our Banepa classroom, free for students who apply through us, then practise kana, N5 vocabulary and JLPT-style mocks online.",
        href: "/japanese-practice",
        linkLabel: "Free Japanese practice",
      },
      {
        title: "CoE files checked line by line",
        text: "Every date and name in your personal history is matched against your certificates, and your sponsor's income against tax and bank records, before the school submits it. We also prepare you for the school interview.",
        href: "/resources/japan-coe-certificate-of-eligibility-explained",
        linkLabel: "The CoE explained",
      },
      ...shared,
    ],
    faq: {
      question: "Is there a Japan consultancy in Banepa?",
      answer: `Yes. Discovery Pathway at ${siteConfig.address} has a dedicated Japan Manager and an in-house Japanese instructor, teaches Japanese to N5 level, and prepares Japanese language school and Certificate of Eligibility (CoE) applications, with ${stats}.`,
    },
  },
  australia: {
    points: [
      ieltsPoint,
      {
        title: "Genuine Student statements that answer the real question",
        text: "Your statement for the Subclass 500 visa is written around your own course, career plan and ties to Nepal, never a template. If you've been refused before, we start from the refusal letter.",
        href: "/resources/australia-gte-statement-explained",
        linkLabel: "Writing a strong statement",
      },
      {
        title: "Partner institutions in Australia",
        text: "We work with institutions including Sydney Metropolitan University, Victoria University and Federation University, and match you to entry requirements you actually meet.",
      },
      ...shared,
    ],
    faq: {
      question: "Is there an Australia consultancy in Banepa?",
      answer: `Yes. Discovery Pathway at ${siteConfig.address} prepares Australian Subclass 500 student visa applications. It is an authorised British Council IELTS registration centre and IDP's IELTS Top Performing Partner for Banepa, with ${stats}.`,
    },
  },
  "united-kingdom": {
    points: [
      ieltsPoint,
      {
        title: "UK partner universities",
        text: "We work with universities including the University of East London, BPP University and Ulster University, and prepare you for the university's credibility interview.",
      },
      {
        title: "Funds and documents planned early",
        text: "Your bank statements, sponsor documents and CAS details are checked against UK rules before you apply, so there are no surprises at the visa stage.",
        href: "/tools/document-checklist",
        linkLabel: "Build your checklist",
      },
      ...shared,
    ],
    faq: {
      question: "Is there a UK study consultancy in Banepa?",
      answer: `Yes. Discovery Pathway at ${siteConfig.address} prepares UK student visa applications for universities including the University of East London, BPP University and Ulster University. It is an authorised British Council IELTS registration centre, with ${stats}.`,
    },
  },
  canada: {
    points: [
      ieltsPoint,
      {
        title: "Honest about Canada's refusal rate",
        text: "Canada refuses many study permits. We tell you plainly whether your file is ready and strengthen the study plan and funds before you apply.",
        href: "/resources/canada-study-permit-refusal-rate",
        linkLabel: "Why refusals have risen",
      },
      ...shared,
    ],
    faq: {
      question: "Is there a Canada study consultancy in Banepa?",
      answer: `Yes. Discovery Pathway at ${siteConfig.address} prepares Canadian study permit applications, with IELTS and PTE classes in-house, and ${stats}.`,
    },
  },
  usa: {
    points: [
      ieltsPoint,
      {
        title: "F-1 interview preparation",
        text: "We prepare your DS-160, I-20 documents and funds, and practise the visa interview with you until your answers are clear and your own.",
      },
      ...shared,
    ],
    faq: {
      question: "Is there a USA study consultancy in Banepa?",
      answer: `Yes. Discovery Pathway at ${siteConfig.address} prepares US F-1 student visa applications and interview practice, with IELTS and PTE classes in-house and ${stats}.`,
    },
  },
};

export function getLocalProof(slug: string, countryName: string): LocalProof {
  return (
    byCountry[slug] ?? {
      points: [ieltsPoint, ...shared],
      faq: {
        question: `Is there a ${countryName} study consultancy in Banepa?`,
        answer: `Yes. Discovery Pathway at ${siteConfig.address} prepares student applications for ${countryName}, with IELTS and PTE classes in-house and ${stats}.`,
      },
    }
  );
}
