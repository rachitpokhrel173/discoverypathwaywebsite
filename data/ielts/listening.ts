import type { ListeningPart } from "./types";

const PART_1: ListeningPart = {
  id: 1,
  title: "Part 1",
  context: "A phone call: a caller signs up for a pottery class at a community centre.",
  speakers: { A: { name: "Receptionist", voice: "male" }, B: { name: "Maria", voice: "female" } },
  lines: [
    { speaker: "A", text: "Good morning, Riverside Community Centre, how can I help you?" },
    { speaker: "B", text: "Hi, I'd like to sign up for the evening pottery class, please." },
    { speaker: "A", text: "Of course. Can I take your full name first?" },
    { speaker: "B", text: "Yes, it's Maria Delgado. That's D, E, L, G, A, D, O." },
    { speaker: "A", text: "Great, thank you. And could I get a contact phone number?" },
    { speaker: "B", text: "Sure, it's oh seven one two, four four five, nine oh eight." },
    { speaker: "A", text: "Perfect. Now, the pottery class runs every Wednesday evening, from six thirty to eight thirty." },
    { speaker: "B", text: "That works for me." },
    { speaker: "A", text: "The course fee is ninety-five pounds for the full ten-week term, and there's a refundable deposit of twenty pounds for the equipment." },
    { speaker: "B", text: "Okay, and when does it start?" },
    { speaker: "A", text: "The next term begins on the fourteenth of March." },
    { speaker: "B", text: "And where exactly is it held?" },
    { speaker: "A", text: "It's in Studio 3, on the second floor of the Arts Building." },
    { speaker: "B", text: "Do I need to bring any materials myself?" },
    { speaker: "A", text: "No, everything's provided, but we do recommend wearing an old apron." },
    { speaker: "B", text: "Great. Is there anything else I need to do to confirm my place?" },
    { speaker: "A", text: "Just send a confirmation email to pottery at riversidecentre dot org, with your name and the course date. And please quote the reference code R C two oh four in the subject line." },
    { speaker: "B", text: "Perfect, thank you so much for your help." },
    { speaker: "A", text: "You're welcome. Enjoy the course!" },
  ],
  groups: [
    {
      title: "Form completion",
      instructions: "Complete the form below. Write NO MORE THAN THREE WORDS AND/OR A NUMBER for each answer.",
      questions: [
        { n: 1, type: "completion", skill: "Spelling a name", prompt: "Name: Maria ______", answer: "Delgado" },
        { n: 2, type: "completion", skill: "Numbers", prompt: "Phone number: ______", answer: "0712 445 908" },
        { n: 3, type: "completion", skill: "Days and times", prompt: "Class day: ______ evenings", answer: "Wednesday", accept: ["Wednesdays"] },
        { n: 4, type: "completion", skill: "Numbers", prompt: "Course fee: £______", answer: "95", accept: ["ninety-five"] },
        { n: 5, type: "completion", skill: "Numbers", prompt: "Refundable deposit: £______", answer: "20", accept: ["twenty"] },
        { n: 6, type: "completion", skill: "Dates", prompt: "Start date: ______ March", answer: "14th", accept: ["14", "fourteenth", "the 14th"] },
        { n: 7, type: "completion", skill: "Places", prompt: "Location: Studio 3, ______ floor, Arts Building", answer: "second", accept: ["2nd"] },
        { n: 8, type: "completion", skill: "Detail", prompt: "Recommended to bring: an old ______", answer: "apron" },
        { n: 9, type: "completion", skill: "Email addresses", prompt: "Confirmation email: ______", answer: "pottery@riversidecentre.org" },
        { n: 10, type: "completion", skill: "Codes", prompt: "Reference code for the subject line: ______", answer: "RC204", accept: ["RC 204", "RC-204"] },
      ],
    },
  ],
};

const PART_2: ListeningPart = {
  id: 2,
  title: "Part 2",
  context: "A talk: a guide gives new members an orientation to a public library.",
  speakers: { N: { name: "Guide", voice: "female" } },
  lines: [
    { speaker: "N", text: "Good afternoon everyone, and welcome to Milbrook Public Library." },
    { speaker: "N", text: "Before I show you around, let me give you a quick overview of what's on each floor." },
    { speaker: "N", text: "The ground floor houses the main lending collection, along with the reception desk and a small café. The café opens at eight in the morning and closes at six in the evening." },
    { speaker: "N", text: "If you head up to the first floor, you'll find the reference section, which you can't borrow from. There are also six group study rooms. These can be booked online up to two weeks in advance, for a maximum of three hours per booking." },
    { speaker: "N", text: "The second floor is for quiet study only. No conversation is permitted there at all, not even in the small booths near the windows." },
    { speaker: "N", text: "Our newest addition is the media lab on the third floor, which has twelve computers, two 3D printers, and a recording booth for podcasting." },
    { speaker: "N", text: "To use the media lab you'll need a separate membership card. You can apply for one at the reception desk for a one-off fee of twelve pounds." },
    { speaker: "N", text: "The library is open from eight in the morning until nine at night on weekdays. On Saturdays it closes earlier, at five, and it's closed completely on Sundays." },
    { speaker: "N", text: "Membership itself is free for local residents, but visitors from outside the district pay an annual fee of twenty-five pounds." },
    { speaker: "N", text: "Finally, a reminder that our annual book sale takes place in the main hall on the twenty-second of this month. All the money raised goes to the library's reading programme for local schools." },
  ],
  groups: [
    {
      title: "Multiple choice",
      instructions: "Choose the correct letter, A, B, C or D.",
      questions: [
        { n: 11, type: "mcq", skill: "Locating detail", prompt: "Where is the café?", options: ["A. First floor", "B. Ground floor", "C. Second floor", "D. Third floor"], answer: "B" },
        { n: 12, type: "mcq", skill: "Locating detail", prompt: "What is NOT allowed on the second floor?", options: ["A. Studying quietly", "B. Reading reference books", "C. Talking", "D. Using laptops"], answer: "C" },
        { n: 13, type: "mcq", skill: "Locating detail", prompt: "How far in advance can group study rooms be booked?", options: ["A. One week", "B. Two weeks", "C. One month", "D. Three days"], answer: "B" },
        { n: 14, type: "mcq", skill: "Locating detail", prompt: "What do you need to use the media lab?", options: ["A. A separate membership card", "B. A teacher's permission", "C. An appointment", "D. Nothing extra"], answer: "A" },
        { n: 15, type: "mcq", skill: "Locating detail", prompt: "On which day is the library closed all day?", options: ["A. Saturday", "B. Friday", "C. Sunday", "D. Monday"], answer: "C" },
      ],
    },
    {
      title: "Sentence completion",
      instructions: "Complete the sentences below. Write ONE WORD AND/OR A NUMBER for each answer.",
      questions: [
        { n: 16, type: "completion", skill: "Numbers", prompt: "The café closes at ______ p.m.", answer: "6", accept: ["six"] },
        { n: 17, type: "completion", skill: "Numbers", prompt: "A group study room can be booked for up to ______ hours.", answer: "3", accept: ["three"] },
        { n: 18, type: "completion", skill: "Numbers", prompt: "The media lab has ______ computers.", answer: "12", accept: ["twelve"] },
        { n: 19, type: "completion", skill: "Numbers", prompt: "Visitors from outside the district pay £______ a year.", answer: "25", accept: ["twenty-five"] },
        { n: 20, type: "completion", skill: "Dates", prompt: "The book sale is on the ______ of this month.", answer: "22nd", accept: ["22", "twenty-second"] },
      ],
    },
  ],
};

const PART_3: ListeningPart = {
  id: 3,
  title: "Part 3",
  context: "A discussion: two students, Tom and Priya, talk about their joint research project on urban foxes.",
  speakers: { A: { name: "Tom", voice: "male" }, B: { name: "Priya", voice: "female" } },
  lines: [
    { speaker: "A", text: "So Priya, how's the data collection going for our urban fox project?" },
    { speaker: "B", text: "Slower than I expected, to be honest. We've only logged sightings in about half of the neighbourhoods on our list." },
    { speaker: "A", text: "Same here. I thought the citizen-reporting app would make it much faster." },
    { speaker: "B", text: "So did I. But I think the problem is that most people only report foxes they find unusual or exciting, so ordinary daytime sightings probably go unrecorded." },
    { speaker: "A", text: "That's a fair point. Should we switch to camera traps instead, then?" },
    { speaker: "B", text: "I'd actually keep both running side by side rather than replacing one with the other. The app data still tells us something about public awareness, even if it underestimates the actual number of foxes." },
    { speaker: "A", text: "Okay, that makes sense. What about our supervisor's suggestion to focus only on parks rather than residential streets?" },
    { speaker: "B", text: "I disagree with that, actually. Most of our sightings so far have come from gardens and back alleys, not parks. Narrowing the focus that way might miss where the foxes actually are." },
    { speaker: "A", text: "I was leaning that way too, just to keep things simple, but you've convinced me otherwise." },
    { speaker: "B", text: "There's also the writing side of things. Have you started the literature review yet?" },
    { speaker: "A", text: "Only the introduction. It's been harder than I expected to find recent studies on urban foxes specifically, rather than urban wildlife in general." },
    { speaker: "B", text: "I had the same problem. I ended up broadening my search terms, and that helped a lot." },
    { speaker: "A", text: "Good idea, I'll try that. Shall we split the remaining sections, then? You take the methodology, and I'll take the discussion?" },
    { speaker: "B", text: "Sounds fair. Let's aim to have a full draft by the end of next week, so we still have time to get feedback from our supervisor." },
    { speaker: "A", text: "Agreed. I'll also chase up permission for the camera traps in the meantime, since that request has been sitting unanswered for a while." },
    { speaker: "B", text: "Great. Let's check in again on Friday." },
  ],
  groups: [
    {
      title: "Multiple choice",
      instructions: "Choose the correct letter, A, B, C or D.",
      questions: [
        { n: 21, type: "mcq", skill: "Attitude and feeling", prompt: "How does Priya feel about the progress of the data collection?", options: ["A. Satisfied", "B. It is slower than she expected", "C. Confident it will speed up soon", "D. Unconcerned"], answer: "B" },
        { n: 22, type: "mcq", skill: "Opinion", prompt: "What does Priya see as a weakness of the citizen-reporting app?", options: ["A. It is too difficult to use", "B. It costs too much to run", "C. People mostly report unusual sightings", "D. It only works in parks"], answer: "C" },
        { n: 23, type: "mcq", skill: "Decisions", prompt: "What do the students decide about their research methods?", options: ["A. Replace the app with camera traps", "B. Use the app and camera traps together", "C. Stop using the app", "D. Wait for their supervisor to decide"], answer: "B" },
        { n: 24, type: "mcq", skill: "Opinion", prompt: "What is Priya's view of the supervisor's suggestion to focus only on parks?", options: ["A. She fully agrees with it", "B. She disagrees with it", "C. She has no opinion", "D. She wants to study only residential streets"], answer: "B" },
        { n: 25, type: "mcq", skill: "Reasons", prompt: "Why does Priya object to focusing only on parks?", options: ["A. Parks are too large to study", "B. Most sightings have been in gardens and alleys", "C. Parks are difficult to get into", "D. Foxes avoid parks entirely"], answer: "B" },
        { n: 26, type: "mcq", skill: "Attitude and feeling", prompt: "Before talking to Priya, what did Tom think about focusing on parks?", options: ["A. He was strongly against it", "B. He was inclined to agree, for simplicity", "C. He did not care either way", "D. He had already rejected it"], answer: "B" },
        { n: 27, type: "mcq", skill: "Problems", prompt: "What problem did Tom have with the literature review?", options: ["A. There were too many recent studies to read", "B. The sources were in another language", "C. Few recent studies focus on urban foxes", "D. His supervisor rejected his sources"], answer: "C" },
        { n: 28, type: "mcq", skill: "Solutions", prompt: "How did Priya solve the same problem?", options: ["A. She asked her supervisor for a reading list", "B. She broadened her search terms", "C. She used only older studies", "D. She skipped the literature review"], answer: "B" },
        { n: 29, type: "mcq", skill: "Decisions", prompt: "How will they divide the remaining writing?", options: ["A. Priya will write the whole report", "B. Tom: methodology; Priya: discussion", "C. Priya: methodology; Tom: discussion", "D. They will write every section together"], answer: "C" },
        { n: 30, type: "mcq", skill: "Plans", prompt: "What will Tom do before their next meeting?", options: ["A. Finish the literature review", "B. Chase up permission for the camera traps", "C. Rewrite the introduction", "D. Ask the supervisor for feedback"], answer: "B" },
      ],
    },
  ],
};

const PART_4: ListeningPart = {
  id: 4,
  title: "Part 4",
  context: "A lecture: an introduction to the ecology of kelp forests. Complete the notes as you listen.",
  speakers: { N: { name: "Lecturer", voice: "male" } },
  lines: [
    { speaker: "N", text: "Today I want to introduce you to one of the ocean's most productive ecosystems: kelp forests." },
    { speaker: "N", text: "Kelp is a type of large brown algae that grows in cold, nutrient-rich coastal waters. Under the right conditions it can grow astonishingly quickly, sometimes as much as half a metre in a single day." },
    { speaker: "N", text: "Dense stands of kelp form underwater forests that provide shelter and food for an enormous range of marine species, from small invertebrates right up to seals and sharks." },
    { speaker: "N", text: "One of the most important relationships in this ecosystem involves sea otters. Sea otters prey on sea urchins, which in turn feed on kelp." },
    { speaker: "N", text: "When otter populations decline, whether through hunting or disease, urchin numbers can rise sharply. Large groups of urchins can strip a kelp forest bare within a few years, creating what ecologists call an urchin barren." },
    { speaker: "N", text: "This relationship is a classic example of a trophic cascade, where a change at one level of a food chain produces significant effects further down the chain." },
    { speaker: "N", text: "Kelp forests are also under pressure from rising ocean temperatures. Kelp generally prefers cooler water, and marine heatwaves in recent decades have caused serious die-offs in several regions, most notably along parts of the Californian and Tasmanian coastlines." },
    { speaker: "N", text: "In some of these areas, kelp forests have been replaced almost entirely by bare, rocky seafloor with very little biodiversity." },
    { speaker: "N", text: "Restoration efforts are now under way in a number of countries. Some projects involve transplanting young kelp onto artificial reefs. In other cases, sea otters have been reintroduced to areas where they had disappeared, specifically to control urchin populations naturally rather than relying on human intervention." },
    { speaker: "N", text: "Beyond their ecological value, kelp forests also play a role in storing carbon, absorbing carbon dioxide from the water as they grow. However, scientists are still debating how much of this carbon stays stored in the long term once the kelp dies or is eaten." },
    { speaker: "N", text: "So understanding kelp forests means understanding an ecosystem shaped as much by a few key predator and prey relationships as by the physical conditions of the water itself." },
  ],
  groups: [
    {
      title: "Note completion",
      instructions: "Complete the notes below. Write ONE WORD ONLY for each answer.",
      questions: [
        { n: 31, type: "completion", skill: "Note completion", prompt: "Kelp: a large brown ______ found in cold, nutrient-rich water", answer: "algae" },
        { n: 32, type: "completion", skill: "Note completion", prompt: "Can grow up to half a ______ per day", answer: "metre", accept: ["meter"] },
        { n: 33, type: "completion", skill: "Note completion", prompt: "Key relationship: sea ______ eat sea urchins, which eat kelp", answer: "otters", accept: ["otter"] },
        { n: 34, type: "completion", skill: "Note completion", prompt: "Fewer otters → urchins create an urchin ______", answer: "barren" },
        { n: 35, type: "completion", skill: "Note completion", prompt: "This chain reaction is called a trophic ______", answer: "cascade" },
        { n: 36, type: "completion", skill: "Note completion", prompt: "Threat: rising ocean ______", answer: "temperatures", accept: ["temperature"] },
        { n: 37, type: "completion", skill: "Note completion", prompt: "Worst-hit areas include the Californian and ______ coastlines", answer: "Tasmanian" },
        { n: 38, type: "completion", skill: "Note completion", prompt: "Restoration: young kelp transplanted onto artificial ______", answer: "reefs", accept: ["reef"] },
        { n: 39, type: "completion", skill: "Note completion", prompt: "Otters reintroduced to control urchins without human ______", answer: "intervention" },
        { n: 40, type: "completion", skill: "Note completion", prompt: "Kelp also stores ______ absorbed from the water", answer: "carbon" },
      ],
    },
  ],
};

export const LISTENING_PARTS: ListeningPart[] = [PART_1, PART_2, PART_3, PART_4];
export const LISTENING_SECONDS = 40 * 60;
