import type { QuestionGroup, ReadingPassage } from "./types";

const TFNG_INSTRUCTIONS =
  "Do the following statements agree with the information given in the passage? Choose TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.";

const YNNG_INSTRUCTIONS =
  "Do the following statements agree with the views of the writer? Choose YES if the statement agrees with the views of the writer, NO if the statement contradicts the views of the writer, or NOT GIVEN if it is impossible to say what the writer thinks about this.";

function headingChoices(headings: string[]): QuestionGroup["choices"] {
  return headings.map((h) => ({ value: h.split(".")[0] ?? h, label: h }));
}

/* ------------------------------------------------------------------ */
/*  Passage 1                                                           */
/* ------------------------------------------------------------------ */

const P1_HEADINGS = [
  "i. A surprising benefit of city conditions over farmland",
  "ii. An unexpected origin story involving the hospitality trade",
  "iii. Growing caution and the rise of official limits",
  "iv. A scientific mystery that changed public opinion",
  "v. Declining interest among younger farmers",
  "vi. A shift in who joins beekeeping organisations",
  "vii. The financial cost of maintaining a rooftop hive",
];

const PASSAGE_1: ReadingPassage = {
  id: 1,
  title: "The Return of the Urban Beehive",
  paragraphs: [
    { label: "A", text: "For most of the twentieth century, beekeeping was pushed steadily out of towns and cities. Municipal codes in many countries classified hives as agricultural equipment, and agriculture, by definition, belonged in the countryside. Bees became associated with rural life, and the skills needed to keep them thinned out among city dwellers with each passing decade. Yet in the last fifteen years the trend has sharply reversed. Rooftops in Paris, London, New York and Tokyo now host thousands of hives, and waiting lists for beginner beekeeping courses in major cities routinely stretch past a year." },
    { label: "B", text: "The revival did not begin with environmentalists but with chefs and hoteliers. One well-known Parisian hotel, unable to find a rooftop garden supplier it trusted, cited the building's height and privacy as ideal for a hive that would not disturb pedestrians below. The honey, sold in the hotel restaurant as a novelty, sparked interest from other high-end establishments, and within a decade a modest network of hotel rooftop apiaries had formed across the city, largely unnoticed by the wider public and unconnected to any organised environmental campaign." },
    { label: "C", text: "What changed public perception was a series of reports, beginning around the mid-2000s, describing a mysterious collapse of honeybee colonies across North America and Europe. Beekeepers opened hives to find them almost empty, worker bees simply gone, with no dead bodies to explain the disappearance. The phenomenon, termed colony collapse disorder, was never traced to a single cause; researchers pointed to a combination of pesticide exposure, parasitic mites, viral disease and habitat loss. The uncertainty itself proved persuasive. Newspapers ran alarmed headlines about the possible loss of pollination services, and city dwellers, many of whom had never given a bee a second thought, began to see hive-keeping as a small, practical act of environmental repair." },
    { label: "D", text: "Urban environments turn out to offer bees several advantages over farmland, a fact that surprised many early researchers. Cities are typically two to three degrees warmer than surrounding rural areas, extending the foraging season at both ends. Municipal parks, private gardens and even roadside verges provide a far greater diversity of flowering plants across the year than a single-crop farm, where one plant species may bloom for only a few weeks before the field is bare. Urban areas also tend to use fewer broad-spectrum pesticides than intensive agricultural land, since spraying near homes and schools is heavily restricted. Studies comparing colony health in one English city and its surrounding countryside found that urban colonies survived winter at notably higher rates than their rural counterparts." },
    { label: "E", text: "The boom has not been without friction. As hive numbers climbed in several major cities, some ecologists warned that the honeybee, itself a managed livestock species rather than a wild animal, was being promoted at the expense of solitary and wild bee species that perform much of the pollination work in urban parks and gardens. A single well-stocked hive can contain fifty thousand foraging bees, and where hive density is high, these can out-compete wild pollinators for limited nectar and pollen, particularly in early spring when flowers are scarce. Several cities have since introduced permit systems that cap the number of hives per rooftop and require applicants to demonstrate that nearby green space can support the additional foraging pressure, a regulatory approach that was almost unheard of a decade ago." },
    { label: "F", text: "Whether urban beekeeping ultimately proves to be a meaningful contribution to pollinator conservation or a well-intentioned distraction from it remains an open question among ecologists. What is not in dispute is its effect on public engagement. Beekeeping associations in several countries report that the majority of their new members now come from cities rather than rural areas, reversing a pattern that had held for most of the previous century. For a growing number of urban residents, a rooftop hive has become their first sustained encounter with an ecological system whose workings they had previously read about only in passing." },
  ],
  groups: [
    {
      title: "True / False / Not Given",
      instructions: TFNG_INSTRUCTIONS,
      questions: [
        { n: 1, type: "tfng", skill: "Scanning for facts", prompt: "Beekeeping was legally treated as a rural activity in many places for most of the 1900s.", answer: "TRUE", explanation: "Paragraph A: hives were classified as agricultural equipment, which by definition belonged in the countryside." },
        { n: 2, type: "tfng", skill: "Scanning for facts", prompt: "The hotel mentioned in the passage began keeping bees as part of a citywide environmental campaign.", answer: "FALSE", explanation: "Paragraph B: the hotel apiaries were unconnected to any organised environmental campaign." },
        { n: 3, type: "tfng", skill: "FALSE vs NOT GIVEN", prompt: "Scientists eventually identified a single definite cause of colony collapse disorder.", answer: "FALSE", explanation: "Paragraph C: the phenomenon was never traced to a single cause." },
        { n: 4, type: "tfng", skill: "FALSE vs NOT GIVEN", prompt: "Colony collapse disorder has since been eliminated through improved pesticide regulation.", answer: "NOT GIVEN", explanation: "The passage lists possible causes but never says the disorder has been eliminated." },
        { n: 5, type: "tfng", skill: "Scanning for facts", prompt: "The English city study found lower winter survival rates for urban colonies than rural ones.", answer: "FALSE", explanation: "Paragraph D: urban colonies survived winter at notably higher rates." },
      ],
    },
    {
      title: "Matching headings",
      instructions: "Reading Passage 1 has six paragraphs, A–F. Choose the correct heading for paragraphs B–E from the list of headings below.",
      box: { title: "List of headings", items: P1_HEADINGS },
      choices: headingChoices(P1_HEADINGS),
      questions: [
        { n: 6, type: "select", skill: "Main idea of a paragraph", prompt: "Paragraph B", answer: "ii", explanation: "B describes how hotels and chefs, not environmentalists, started the revival." },
        { n: 7, type: "select", skill: "Main idea of a paragraph", prompt: "Paragraph C", answer: "iv", explanation: "C is about colony collapse disorder, an unexplained mystery that changed how the public saw bees." },
        { n: 8, type: "select", skill: "Main idea of a paragraph", prompt: "Paragraph D", answer: "i", explanation: "D explains why cities suit bees better than farmland, which surprised researchers." },
        { n: 9, type: "select", skill: "Main idea of a paragraph", prompt: "Paragraph E", answer: "iii", explanation: "E covers ecologists' warnings and the new permit systems." },
      ],
    },
    {
      title: "Multiple choice",
      instructions: "Choose the correct letter, A, B, C or D.",
      questions: [
        { n: 10, type: "mcq", skill: "Detail and argument", prompt: "According to paragraph D, one reason urban areas suit bees is that", options: ["A. cities plant far more crops than rural farms do.", "B. cities offer a wider variety of flowering plants across more of the year.", "C. urban bees are immune to common pesticides.", "D. rural areas have banned pesticide use entirely."], answer: "B", explanation: "D contrasts the variety of urban flowering plants with a single-crop farm that blooms briefly." },
        { n: 11, type: "mcq", skill: "Detail and argument", prompt: "The permit systems described in paragraph E were introduced mainly to", options: ["A. increase honey production in cities.", "B. protect hotels from complaints about hives.", "C. limit competition between managed honeybees and wild pollinators.", "D. encourage more residents to take up beekeeping."], answer: "C", explanation: "The caps followed concerns that honeybees were out-competing wild pollinators." },
      ],
    },
    {
      title: "Sentence completion",
      instructions: "Complete the sentences below. Choose ONE WORD ONLY from the passage for each answer.",
      questions: [
        { n: 12, type: "completion", skill: "Exact word from the passage", prompt: "The unexplained disappearance of worker bees from hives is known as colony ______ disorder.", answer: "collapse", explanation: "Paragraph C names it \"colony collapse disorder\"." },
        { n: 13, type: "completion", skill: "Exact word from the passage", prompt: "Beekeeping associations report that most new members now come from ______ rather than rural areas.", answer: "cities", explanation: "Paragraph F: new members now come from cities rather than rural areas." },
      ],
    },
  ],
};

/* ------------------------------------------------------------------ */
/*  Passage 2                                                           */
/* ------------------------------------------------------------------ */

const PASSAGE_2: ReadingPassage = {
  id: 2,
  title: "The Silent Rise of Vertical Farming",
  paragraphs: [
    { label: "A", text: "Vertical farming, the practice of growing crops in stacked layers inside climate-controlled buildings, has been presented for over a decade as a solution to land scarcity and the carbon cost of transporting fresh produce long distances. The first large-scale facilities emerged not in countries with abundant farmland but in places where it was in short supply, most notably Japan and Singapore in the early 2010s, where planners saw stacked indoor farms as a way to grow food without competing for scarce land." },
    { label: "B", text: "The efficiency claims are striking. Because water recirculates in a closed loop rather than draining into soil, vertical farms typically use up to 95 percent less water than open-field agriculture, and are entirely unaffected by rainfall. Controlled indoor climates also remove the constraint of a single growing season: leafy greens grown vertically can be harvested as often as fifteen times a year, compared with one to three harvests for the same crop grown in an open field." },
    { label: "C", text: "The central weakness of the model lies in energy. Replacing sunlight with LED lighting and maintaining a stable indoor climate both require substantial and continuous electricity. Unless that electricity comes from renewable sources, the emissions saved by cutting transport distances can be offset, or even outweighed, by the emissions generated to power the farm. This is why the economics of vertical farming currently favour high-value, fast-growing produce such as herbs and leafy greens, rather than staple crops like wheat or rice, which require far more energy relative to their market price to justify growing indoors." },
    { label: "D", text: "The gap between early enthusiasm and operating reality became apparent in the mid-2020s, when several prominent vertical farming companies, some of which had raised large sums from investors, filed for bankruptcy or sharply scaled back operations. Reaching profitability at a large scale proved harder than initial projections had suggested, and the setbacks prompted a period of reassessment across the industry about which crops, and which scales of operation, could actually sustain a viable business." },
    { label: "E", text: "Proponents argue this is a temporary setback rather than a fundamental limit. They point to the falling cost of renewable electricity and continuing efficiency gains in LED technology, along with research facilities already experimenting with vertical wheat and rice production, as evidence that a broader range of crops will eventually become viable indoors. Sceptics are less convinced, arguing that vertical farming will likely remain a niche supplement to open-field agriculture, useful chiefly for perishable greens grown close to urban markets, rather than a genuine replacement for staple crop production at scale." },
  ],
  groups: [
    {
      title: "True / False / Not Given",
      instructions: TFNG_INSTRUCTIONS,
      questions: [
        { n: 14, type: "tfng", skill: "Scanning for facts", prompt: "Vertical farming first emerged as a large-scale industry in countries with abundant agricultural land.", answer: "FALSE", explanation: "Paragraph A: the first large facilities appeared where land was in short supply, such as Japan and Singapore." },
        { n: 15, type: "tfng", skill: "Scanning for facts", prompt: "Vertical farms typically use significantly less water than traditional field agriculture.", answer: "TRUE", explanation: "Paragraph B: up to 95 percent less water than open-field agriculture." },
        { n: 16, type: "tfng", skill: "FALSE vs NOT GIVEN", prompt: "All crop types are currently equally profitable to grow in vertical farms.", answer: "FALSE", explanation: "Paragraph C: the economics favour herbs and leafy greens over staple crops." },
        { n: 17, type: "tfng", skill: "FALSE vs NOT GIVEN", prompt: "Vertical farming companies in Singapore received more investment than those in Japan.", answer: "NOT GIVEN", explanation: "Both countries are mentioned in paragraph A, but the passage never compares how much investment each received." },
      ],
    },
    {
      title: "Matching information",
      instructions: "Reading Passage 2 has five paragraphs, A–E. Which paragraph contains the following information? You may use any letter more than once.",
      choices: ["A", "B", "C", "D", "E"].map((l) => ({ value: l, label: `Paragraph ${l}` })),
      questions: [
        { n: 18, type: "select", skill: "Locating information", prompt: "A comparison of harvest frequency between vertical and field-grown crops", answer: "B", explanation: "B: up to fifteen harvests a year versus one to three in an open field." },
        { n: 19, type: "select", skill: "Locating information", prompt: "An explanation of why leafy greens are currently more commercially viable indoors than staple crops", answer: "C", explanation: "C: staple crops need far more energy relative to their market price." },
        { n: 20, type: "select", skill: "Locating information", prompt: "A mention of businesses closing down despite earlier investor enthusiasm", answer: "D", explanation: "D: several prominent companies filed for bankruptcy after raising large sums." },
      ],
    },
    {
      title: "Sentence completion",
      instructions: "Complete the sentences below. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
      questions: [
        { n: 21, type: "completion", skill: "Exact words from the passage", prompt: "The main technology used to replace sunlight in vertical farms is ______.", answer: "LED lighting", accept: ["LED", "LEDs", "LED lights"], explanation: "Paragraph C: \"Replacing sunlight with LED lighting\"." },
        { n: 22, type: "completion", skill: "Exact words from the passage", prompt: "Falling renewable electricity costs might eventually make it viable to grow ______ such as wheat and rice indoors.", answer: "staple crops", explanation: "Paragraphs C and E refer to \"staple crops\" like wheat and rice." },
        { n: 23, type: "completion", skill: "Exact words from the passage", prompt: "Sceptics believe vertical farming will likely remain a ______ to open-field agriculture.", answer: "niche supplement", explanation: "Paragraph E: \"a niche supplement to open-field agriculture\"." },
      ],
    },
    {
      title: "Multiple choice",
      instructions: "Choose the correct letter, A, B, C or D.",
      questions: [
        { n: 24, type: "mcq", skill: "Detail and argument", prompt: "According to paragraph B, one advantage of vertical farms is that they", options: ["A. depend heavily on seasonal rainfall.", "B. can be harvested far more often per year than field crops.", "C. require no water at all.", "D. only grow staple grain crops."], answer: "B", explanation: "B: up to fifteen harvests a year versus one to three for field crops." },
        { n: 25, type: "mcq", skill: "Detail and argument", prompt: "The main criticism of vertical farming raised in paragraph C is that", options: ["A. LED lights are too dim for healthy plant growth.", "B. electricity use can cancel out the benefit of lower transport emissions.", "C. hydroponic systems use more water than traditional farms.", "D. urban land is too expensive for large facilities."], answer: "B", explanation: "C: emissions from powering the farm can offset or outweigh the transport savings." },
        { n: 26, type: "mcq", skill: "Detail and argument", prompt: "What does paragraph D suggest about the vertical farming industry in the mid-2020s?", options: ["A. It expanded faster than investors expected.", "B. Several companies found it difficult to operate profitably at scale.", "C. Government subsidies solved most cost problems.", "D. Consumer demand for the produce collapsed."], answer: "B", explanation: "D: profitability at scale proved harder than projected." },
      ],
    },
  ],
};

/* ------------------------------------------------------------------ */
/*  Passage 3                                                           */
/* ------------------------------------------------------------------ */

const P3_HEADINGS = [
  "i. An unproven hypothesis about ancient artificial lighting",
  "ii. A pattern of nighttime sleep documented across many cultures",
  "iii. The evidence behind a forgotten sleep pattern",
  "iv. The disappearance of a once-common sleep pattern",
  "v. A change in attitudes towards wakefulness during the night",
  "vi. Conflicting views among sleep scientists today",
  "vii. The commercial forces shaping sleep advice",
  "viii. A period of rest once considered strange rather than normal",
];

const P3_BANK = ["lighting", "consolidated", "remedy", "tendency", "medication", "fragmented", "urban", "expensive"];

const PASSAGE_3: ReadingPassage = {
  id: 3,
  title: "Rethinking Sleep: A History of the Night",
  paragraphs: [
    { label: "A", text: "Historical documents from pre-industrial Europe and colonial America describe a pattern of nighttime rest that looks unfamiliar today: a first sleep of several hours, a period of quiet wakefulness in the middle of the night, and then a second sleep until morning. References to this two-part pattern turn up so consistently across diaries, medical texts and household records from the period that historians now regard it as the ordinary way most people slept, not an unusual exception." },
    { label: "B", text: "The evidence behind this claim comes from an analysis of several hundred historical documents spanning multiple centuries and countries, in which researchers found hundreds of references to what contemporary writers called a \"first sleep\" and \"second sleep.\" The waking interval between them, sometimes lasting an hour or more, was apparently used for a range of quiet activities: prayer, reflection, low-key conversation with a bed partner, or even short visits to neighbours, none of which were treated as unusual or worth remarking on at length." },
    { label: "C", text: "This segmented pattern did not survive the spread of artificial lighting. As street lighting and, later, electric lighting in homes became widespread across the nineteenth century, bedtimes shifted later and the middle-of-night waking period gradually disappeared from ordinary experience. Within a couple of generations, the practice had faded from living memory almost entirely, and the single, unbroken block of sleep that most people now consider normal had quietly become the assumed default." },
    { label: "D", text: "The disappearance of segmented sleep came with a shift in attitude, not just habit. Earlier centuries treated the middle-of-night waking period as unremarkable and, in some accounts, quietly useful. Modern medicine, by contrast, has tended to treat any waking in the middle of the night as a symptom requiring explanation, often labelling it as a form of insomnia to be corrected rather than a variation to be expected." },
    { label: "E", text: "Whether this represents a lost biological rhythm or simply an old habit shaped by darkness remains genuinely disputed among sleep scientists. Some researchers who have placed volunteers in extended periods of darkness without artificial light, mimicking pre-industrial nights, report that a tendency toward two distinct sleep periods reappears within a few weeks. Other researchers are unconvinced, pointing to small sample sizes, short study durations and the difficulty of separating any biological tendency from decades of modern lifestyle habits that participants bring into the laboratory. No consensus has been reached." },
    { label: "F", text: "A further complication is commercial. The market for sleep-tracking apps, specialised mattresses and sleep supplements is worth billions of dollars worldwide, and its marketing overwhelmingly promotes a single, uninterrupted block of sleep as the standard every user should be aiming for. Historical patterns of segmented sleep are rarely, if ever, mentioned in this marketing. Critics argue that commercial incentives, more than biological evidence, are what currently shape public assumptions about what a normal night's sleep should look like." },
  ],
  groups: [
    {
      title: "Matching headings",
      instructions: "Reading Passage 3 has six paragraphs, A–F. Choose the correct heading for paragraphs B–F from the list of headings below.",
      box: { title: "List of headings", items: P3_HEADINGS },
      example: "Example: Paragraph A — ii",
      choices: headingChoices(P3_HEADINGS),
      questions: [
        { n: 27, type: "select", skill: "Main idea of a paragraph", prompt: "Paragraph B", answer: "iii", explanation: "B describes the documents that prove the two-part sleep pattern existed." },
        { n: 28, type: "select", skill: "Main idea of a paragraph", prompt: "Paragraph C", answer: "iv", explanation: "C explains how artificial lighting made segmented sleep disappear." },
        { n: 29, type: "select", skill: "Main idea of a paragraph", prompt: "Paragraph D", answer: "v", explanation: "D contrasts earlier acceptance of night waking with modern medicine treating it as insomnia." },
        { n: 30, type: "select", skill: "Main idea of a paragraph", prompt: "Paragraph E", answer: "vi", explanation: "E: researchers disagree and no consensus has been reached." },
        { n: 31, type: "select", skill: "Main idea of a paragraph", prompt: "Paragraph F", answer: "vii", explanation: "F is about the sleep industry's marketing shaping what people think is normal." },
      ],
    },
    {
      title: "Yes / No / Not Given",
      instructions: YNNG_INSTRUCTIONS,
      questions: [
        { n: 32, type: "ynng", skill: "Writer's views", prompt: "Pre-industrial sleep patterns were considered unusual at the time.", answer: "NO", explanation: "Paragraph A: it was the ordinary way most people slept, not an unusual exception." },
        { n: 33, type: "ynng", skill: "Writer's views", prompt: "Sleep science has reached a consensus on whether segmented sleep is biologically natural.", answer: "NO", explanation: "Paragraph E: no consensus has been reached." },
        { n: 34, type: "ynng", skill: "Writer's views", prompt: "Commercial interests have influenced public assumptions about what counts as normal sleep.", answer: "YES", explanation: "Paragraph F: commercial incentives shape public assumptions about normal sleep." },
        { n: 35, type: "ynng", skill: "Writer's views", prompt: "Segmented sleep should be reintroduced as standard medical advice.", answer: "NOT GIVEN", explanation: "The writer makes no recommendation of this kind." },
      ],
    },
    {
      title: "Summary completion",
      instructions: "Complete the summary using the list of words below.",
      box: { title: "Word bank", items: P3_BANK },
      choices: P3_BANK.map((w) => ({ value: w, label: w })),
      questions: [
        { n: 36, type: "select", skill: "Summary from a word bank", prompt: "Historical documents suggest that before the spread of artificial ______, many people slept in two distinct blocks separated by a period of quiet wakefulness.", answer: "lighting", explanation: "Paragraph C: \"the spread of artificial lighting\"." },
        { n: 37, type: "select", skill: "Summary from a word bank", prompt: "This pattern gradually disappeared and was replaced by the expectation of a single, ______ block of sleep.", answer: "consolidated", explanation: "Paraphrases the \"single, unbroken block of sleep\" in paragraph C." },
        { n: 38, type: "select", skill: "Summary from a word bank", prompt: "Some researchers now see occasional night waking as a natural ______ rather than a disorder, though this view remains contested.", answer: "tendency", explanation: "Paragraph E: \"a tendency toward two distinct sleep periods\"." },
      ],
    },
    {
      title: "Multiple choice",
      instructions: "Choose the correct letter, A, B, C or D.",
      questions: [
        { n: 39, type: "mcq", skill: "Detail and argument", prompt: "According to paragraph E, researchers who placed volunteers in extended darkness found that", options: ["A. participants disliked the experience and asked to stop.", "B. a tendency towards two sleep periods reappeared without artificial light.", "C. the pattern only appeared in participants over sixty.", "D. artificial light had no effect on sleep patterns at all."], answer: "B", explanation: "E: a tendency toward two sleep periods reappears within a few weeks." },
        { n: 40, type: "mcq", skill: "Detail and argument", prompt: "The main purpose of paragraph F is to", options: ["A. recommend specific products for improving sleep.", "B. describe how a historical sleep pattern was scientifically disproven.", "C. suggest that commercial interests may shape ideas about normal sleep.", "D. argue that sleep tracking apps are inaccurate."], answer: "C", explanation: "F argues commercial incentives, more than evidence, shape assumptions about normal sleep." },
      ],
    },
  ],
};

export const READING_PASSAGES: ReadingPassage[] = [PASSAGE_1, PASSAGE_2, PASSAGE_3];
export const READING_SECONDS = 60 * 60;
