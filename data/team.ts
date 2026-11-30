import { TeamMember } from "@/types";
import { profileMessage, profileMessageMD } from "@/data/companyProfile";

/**
 * Team page data. The CEO and MD messages come from data/companyProfile.ts
 * so the team page and the company profile always say the same thing.
 * Every other message is a draft written for the team page: have each
 * person read and approve theirs.
 */
export const team: TeamMember[] = [
  {
    id: "amit-neupane",
    name: "Amit Neupane",
    role: "Founder & Chief Executive Officer",
    badge: "Founder",
    group: "leadership",
    bio: "Founded Discovery Pathway to make international education genuinely accessible from Banepa, not just Kathmandu. Sets the standard for how every student file is handled — with full disclosure, honest assessment, and no shortcuts.",
    focus: ["Strategy", "Student counselling", "Quality of every file"],
    photo: "/images/team/amit-neupane.jpg",
    whatsapp: "9779861281539",
    facebook: "https://facebook.com/discoverypathway",
    messageTitle: "Message from the CEO",
    message: profileMessage.paragraphs,
  },
  {
    id: "suman-gautam",
    name: "Suman Kumar Gautam",
    role: "Founder & Managing Director",
    badge: "Founder",
    group: "leadership",
    bio: "Oversees day-to-day operations across all destination desks, university partnerships, and the agency's compliance standards for visa filings.",
    focus: ["Operations", "University partnerships", "Visa compliance"],
    photo: "/images/team/suman-gautam.jpg",
    whatsapp: "9779851223025",
    messageTitle: "Message from the Managing Director",
    message: profileMessageMD.paragraphs,
  },
  {
    id: "reewaz-adhikari",
    name: "Reewaz Adhikari",
    role: "Korea Manager",
    group: "desks",
    bio: "Manages the South Korea desk end-to-end — university matching, IELTS-linked scholarship applications, and D-2/D-4 visa filing. A Korea-pathway graduate himself.",
    focus: ["South Korea", "D-2 / D-4 visas", "Scholarships"],
    photo: "/images/team/reewaz-adhikari.jpg",
    whatsapp: "9779851345539",
    facebook: "https://facebook.com/discoverypathway",
    messageTitle: "A note from the Korea desk",
    message: [
      "I went through the Korea pathway myself, so I know how confusing the first few months can be: D-2 or D-4, which university, which intake, what the embassy actually wants to see.",
      "On the Korea desk, I match you with universities that fit your grades and budget, help you apply for the scholarships you qualify for, and prepare your visa file so nothing is left for an officer to question.",
      "If Korea is on your mind, come and talk to me. You'll leave knowing exactly which route suits you and what to do next.",
    ],
  },
  {
    id: "arpan-poudel",
    name: "Arpan Poudel",
    role: "Japan Manager",
    group: "desks",
    bio: "Manages the Japan desk end-to-end — language school placement, Ryugaku student visa filing, and JLPT-linked intake planning. Works closely with partner institutions like ISI Language School to match students to the right program.",
    focus: ["Japan", "Language schools", "Student visa"],
    photo: "/images/team/arpan-poudel.jpg",
    whatsapp: "9779851223025",
    facebook: "https://facebook.com/discoverypathway",
    messageTitle: "A note from the Japan desk",
    message: [
      "Japan rewards students who plan ahead. Intakes, language requirements and document deadlines all line up months in advance, and missing one can cost you half a year.",
      "On the Japan desk, I plan your intake with you, place you in the language school that fits your goals, and prepare your student visa file with our partner institutions.",
      "Whether you're thinking about April or October, talk to me early. A good plan made now saves a lot of stress later.",
    ],
  },
  {
    id: "sangita-rayamajhi",
    name: "Sangita Rayamajhi",
    role: "IELTS Instructor",
    group: "teaching",
    bio: "Leads IELTS preparation across all four bands, with particular focus on Writing Task 1 and Task 2 structure for Australia, UK, and Canada-bound students.",
    focus: ["IELTS", "Writing Task 1 & 2", "Speaking practice"],
    photo: "/images/team/sangita-rayamajhi.jpg",
    whatsapp: "9779849786870",
    messageTitle: "A note from the IELTS classroom",
    message: [
      "Most students don't need more practice tests. They need to understand why they lose marks, especially in Writing, and fix those habits one at a time.",
      "In my classes we work on all four modules, with extra attention to how Writing Task 1 and Task 2 answers are structured. You'll get feedback on your own work, not just answer keys.",
      "Come to a class and see for yourself. The band score you need is closer than you think.",
    ],
  },
  {
    id: "nirmal-chaulagain",
    name: "Nirmal Chaulagain",
    role: "Manager",
    group: "operations",
    bio: "Coordinates document processing, admission form preparation, and inter-desk workflow so every application moves without delay.",
    focus: ["Documents", "Admission forms", "Application workflow"],
    photo: "/images/team/nirmal-chaulagain.jpg",
    whatsapp: "9779840850077",
    messageTitle: "A note from the office",
    message: [
      "A strong application can still fail because of one missing document or one wrong date. My job is to make sure that never happens to you.",
      "I coordinate document processing and admission forms across every desk, so your file moves from one step to the next without waiting.",
      "If you're unsure what to bring or what comes next, ask me. I'd rather answer a question early than fix a problem later.",
    ],
  },
  {
    id: "urmila-rayamajhi",
    name: "Urmila Rayamajhi",
    role: "Office Coordinator",
    group: "operations",
    bio: "Your first point of contact at the Banepa office. Manages appointments and consultation schedules, keeps student records and follow-ups on track, and coordinates between the counselling, teaching and visa desks so every student knows what happens next.",
    focus: ["Appointments", "Student follow-ups", "Front office"],
    photo: "/images/team/urmila-rayamajhi.jpg",
    whatsapp: "9779849786870",
    messageTitle: "A note from the front desk",
    message: [
      "When you walk into our office or call us for the first time, you'll most likely speak with me.",
      "I book your consultations, keep track of your appointments and follow-ups, and make sure you're always talking to the right person on our team.",
      "If you're not sure where to start, start with me. I'll point you in the right direction.",
    ],
  },
  {
    id: "rachit-pokhrel",
    name: "Rachit Pokhrel",
    role: "Digital Operations",
    group: "operations",
    bio: "Runs Discovery Pathway's digital systems — the website, online enquiries and student tools — so students can find accurate information and reach the right counsellor quickly.",
    focus: ["Website", "Online enquiries", "Student tools"],
    photo: "/images/team/rachit-pokhrel.jpg",
    whatsapp: "9779843044854",
    messageTitle: "A note from digital operations",
    message: [
      "Many students first meet us online, so I want everything you find on our website to be accurate, up to date and easy to use.",
      "I look after the website, online enquiries and the tools on it, like the cost calculator, course finder and IELTS practice, so you can research on your own time and reach us when you're ready.",
      "If something on the site doesn't work or isn't clear, tell me. I'll fix it.",
    ],
  },
];

export const teamGroups: { id: TeamMember["group"] | "all"; label: string }[] = [
  { id: "all", label: "Everyone" },
  { id: "leadership", label: "Founders" },
  { id: "desks", label: "Destination desks" },
  { id: "teaching", label: "Teaching" },
  { id: "operations", label: "Operations" },
];

/** "Who should I talk to?" helper on the team page. */
export const teamRouting: { need: string; memberId: string }[] = [
  { need: "I want to study in South Korea", memberId: "reewaz-adhikari" },
  { need: "I want to study in Japan", memberId: "arpan-poudel" },
  { need: "I need IELTS preparation", memberId: "sangita-rayamajhi" },
  { need: "I have questions about my documents", memberId: "nirmal-chaulagain" },
  { need: "I want to book a visit", memberId: "urmila-rayamajhi" },
  { need: "I'm not sure where to start", memberId: "urmila-rayamajhi" },
];
