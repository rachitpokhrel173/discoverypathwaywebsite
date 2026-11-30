/**
 * Original JLPT-style practice exams. These imitate the question TYPES of the
 * JLPT but are shorter than the real test and are not official materials.
 * Ported from the Learn Japanese app (content/jlpt/mock-exams.ts).
 */
export type ExamSkill = "vocabulary" | "kanji" | "grammar" | "reading" | "listening";

export interface McqQuestion {
  kind: "mcq";
  id: string;
  prompt: string;
  options: string[];
  /** Index of the correct option. */
  answer: number;
  explanation: string;
  skill: ExamSkill;
  /** Japanese text to read aloud for listening questions. */
  audio?: string;
}

export interface OrderQuestion {
  kind: "order";
  id: string;
  /** English meaning of the sentence to build. */
  en: string;
  /** Tokens in the correct order. */
  tokens: string[];
  explanation: string;
  skill: ExamSkill;
}

export type ExamQuestion = McqQuestion | OrderQuestion;

export interface ExamSection {
  section: "vocabulary" | "grammar" | "reading" | "listening";
  title: string;
  minutes: number;
  passage?: { ja: string; en: string };
  questions: ExamQuestion[];
}

export interface MockExam {
  id: string;
  level: string;
  title: string;
  description: string;
  sections: ExamSection[];
}

interface Extra {
  skill?: ExamSkill;
  audio?: string;
  refs?: string[];
}

function mcq(id: string, prompt: string, options: string[], answer: number, explanation: string, extra: Extra = {}): McqQuestion {
  return { kind: "mcq", id, prompt, options, answer, explanation, skill: extra.skill ?? "grammar", audio: extra.audio };
}

function order(id: string, en: string, tokens: string[], explanation: string, extra: Extra = {}): OrderQuestion {
  return { kind: "order", id, en, tokens, explanation, skill: extra.skill ?? "grammar" };
}

/** Grammar-point reference (kept so the ported content stays unchanged). */
const g = (id: string) => `grammar:${id}`;

const voc = { skill: "vocabulary" as const };
const kj = { skill: "kanji" as const };
const gr = { skill: "grammar" as const };
const rd = { skill: "reading" as const };
const ls = { skill: "listening" as const };

export const MOCK_EXAMS: MockExam[] = [
  {
    id: "n5-mock-1",
    level: "N5",
    title: "N5 Practice Exam 1",
    description: "A shortened N5-style exam covering vocabulary, grammar, reading and listening.",
    sections: [
      {
        section: "vocabulary",
        title: "Vocabulary & kanji",
        minutes: 10,
        questions: [
          mcq("n5m1-v1", "How is the word in 【】 read?  【毎朝】 コーヒーを のみます。", ["まいあさ", "まいにち", "まいばん", "めいあさ"], 0, "毎朝 = まいあさ (every morning).", kj),
          mcq("n5m1-v2", "How is the word in 【】 read?  この 店は 【安い】です。", ["たかい", "やすい", "ひくい", "あたらしい"], 1, "安い = やすい (cheap).", kj),
          mcq("n5m1-v3", "How is the word in 【】 read?  【午後】 三時に 会いましょう。", ["ごぜん", "ごご", "ごうご", "ごこ"], 1, "午後 = ごご (p.m.).", kj),
          mcq("n5m1-v4", "How is the word in 【】 read?  【電車】で 来ました。", ["でんしゃ", "てんしゃ", "でんじゃ", "でんき"], 0, "電車 = でんしゃ.", kj),
          mcq("n5m1-v5", "How is the word in 【】 written?  【がっこう】 へ いきます。", ["学校", "学交", "字校", "学枚"], 0, "がっこう = 学校.", kj),
          mcq("n5m1-v6", "How is the word in 【】 written?  【みみ】 が いたいです。", ["目", "耳", "口", "手"], 1, "みみ = 耳 (ear).", kj),
          mcq("n5m1-v7", "How is the underlined word written?  テレビ を みます。", ["テレピ", "テレビ", "テレヒ", "デレビ"], 1, "テレビ.", voc),
          mcq("n5m1-v8", "Choose the best word: さむいですから、まどを（　）ください。", ["しめて", "あけて", "つけて", "きって"], 0, "It's cold, so close (しめる) the window.", voc),
          mcq("n5m1-v9", "Choose the best word: この りんごは とても（　）です。", ["おいしい", "いそがしい", "しずか", "げんき"], 0, "Apples are おいしい (delicious).", voc),
          mcq("n5m1-v10", "Which sentence has the same meaning?  この へやは せまいです。", ["この へやは ひろくないです。", "この へやは あかるくないです。", "この へやは きれいです。", "この へやは たかいです。"], 0, "せまい (cramped) = ひろくない (not spacious).", voc),
        ],
      },
      {
        section: "grammar",
        title: "Grammar",
        minutes: 10,
        questions: [
          mcq("n5m1-g1", "わたしは まいにち 9じ（　）ねます。", ["に", "で", "を", "が"], 0, "Specific time + に.", { ...gr, refs: [g("ni-time")] }),
          mcq("n5m1-g2", "としょかん（　）べんきょうします。", ["に", "で", "を", "へ"], 1, "Place of action + で.", { ...gr, refs: [g("de-place")] }),
          mcq("n5m1-g3", "きのうは あめ（　）。", ["です", "でした", "だった です", "でしたです"], 1, "Noun past polite: でした.", { ...gr, refs: [g("adj-past")] }),
          mcq("n5m1-g4", "この へやは（　）です。", ["しずかな", "しずか", "しずかい", "しずかの"], 1, "な-adj at sentence end: しずかです.", { ...gr, refs: [g("na-adj")] }),
          mcq("n5m1-g5", "A「いっしょに えいがを みませんか。」 B「ええ、（　）。」", ["みましょう", "みません", "みませんでした", "みてください"], 0, "Accepting: ～ましょう.", { ...gr, refs: [g("mashou")] }),
          mcq("n5m1-g6", "ここで しゃしんを（　）いけません。", ["とっては", "とっても", "とって", "とるは"], 0, "～てはいけません.", { ...gr, refs: [g("tewa-ikenai")] }),
          order("n5m1-g7", "There is a cat under the desk.", ["つくえの", "したに", "ねこが", "います"], "Place に + subject が + います.", { ...gr, refs: [g("location-ni")] }),
          order("n5m1-g8", "I want to go to Kyoto with my friend.", ["ともだちと", "きょうとへ", "いきたい", "です"], "Person と, place へ, stem + たい.", { ...gr, refs: [g("tai")] }),
        ],
      },
      {
        section: "reading",
        title: "Reading",
        minutes: 10,
        passage: {
          ja: "リンさんへ\nあしたの パーティーは 6じからです。わたしの うちは えきから あるいて 5ふんです。のみものは わたしが かいますから、リンさんは なにも もって こないで ください。\nマリア",
          en: "To Lin,\nTomorrow's party starts at 6. My house is a five-minute walk from the station. I'll buy the drinks, so please don't bring anything.\nMaria",
        },
        questions: [
          mcq("n5m1-r1", "What time does the party start?", ["5:00", "6:00", "7:00", "5:30"], 1, "6じから.", rd),
          mcq("n5m1-r2", "What should Lin bring?", ["Drinks", "Food", "Nothing", "A present"], 2, "なにも もって こないで ください.", rd),
          mcq("n5m1-r3", "How far is Maria's house from the station?", ["5 minutes by bus", "5 minutes on foot", "15 minutes on foot", "Next to the station"], 1, "あるいて 5ふん.", rd),
        ],
      },
      {
        section: "listening",
        title: "Listening",
        minutes: 8,
        questions: [
          mcq("n5m1-l1", "Listen. What will the woman buy?", ["Bread and milk", "Bread and eggs", "Milk and eggs", "Only bread"], 1, "パンとたまごをかいます.", { ...ls, audio: "スーパーで、パンと たまごを かいます。ぎゅうにゅうは まだ ありますから、かいません。" }),
          mcq("n5m1-l2", "Listen. What time is the meeting?", ["2:00", "2:30", "3:00", "3:30"], 3, "さんじはん = 3:30.", { ...ls, audio: "かいぎは さんじはんからです。" }),
          mcq("n5m1-l3", "Listen. How does the man go to school?", ["By bus", "By train", "By bicycle", "On foot"], 2, "じてんしゃで.", { ...ls, audio: "おとこのひとは まいにち じてんしゃで がっこうへ いきます。" }),
          mcq("n5m1-l4", "Listen. Where is the bank?", ["Next to the station", "In front of the post office", "Behind the school", "Next to the hospital"], 0, "えきの となり.", { ...ls, audio: "ぎんこうは えきの となりに あります。" }),
        ],
      },
    ],
  },
  {
    id: "n4-mock-1",
    level: "N4",
    title: "N4 Practice Exam 1",
    description: "A shortened N4-style exam. Covers て/ない/た forms, giving and receiving, conditionals and more.",
    sections: [
      {
        section: "vocabulary",
        title: "Vocabulary & kanji",
        minutes: 10,
        questions: [
          mcq("n4m1-v1", "How is the word in 【】 read?  会議の 【準備】を します。", ["じゅんび", "じゅんぴ", "しゅんび", "じゅうび"], 0, "準備 = じゅんび.", kj),
          mcq("n4m1-v2", "How is the word in 【】 read?  【道】が 混んで います。", ["みち", "まち", "どう", "かど"], 0, "道 = みち.", kj),
          mcq("n4m1-v3", "How is the word in 【】 read?  【兄弟】は いますか。", ["けいだい", "きょうだい", "きょうでい", "あにおと"], 1, "兄弟 = きょうだい.", kj),
          mcq("n4m1-v4", "How is the word in 【】 written?  にもつを 【おくります】。", ["送ります", "迭ります", "返ります", "運ります"], 0, "おくる = 送る.", kj),
          mcq("n4m1-v5", "Choose the best word: 電車が（　）、学校に おくれました。", ["とまって", "すいて", "まがって", "ならんで"], 0, "The train stopped (止まる), so I was late.", voc),
          mcq("n4m1-v6", "Choose the best word: 熱が あるので、（　）を のみました。", ["くすり", "しんごう", "ゆび", "かぜ"], 0, "Take medicine: くすりをのむ.", voc),
          mcq("n4m1-v7", "Which is closest in meaning?  この 店は いつも すいて います。", ["この 店は いつも 人が 少ないです。", "この 店は いつも 人が 多いです。", "この 店は いつも 高いです。", "この 店は いつも しまって います。"], 0, "すいている = not crowded.", voc),
          mcq("n4m1-v8", "Choose the correct usage of 「けっして」:", ["けっして わすれません。", "けっして 行きます。", "けっして おいしいです。", "けっして 早く 来て ください。"], 0, "けっして + negative = never.", voc),
        ],
      },
      {
        section: "grammar",
        title: "Grammar",
        minutes: 12,
        questions: [
          mcq("n4m1-g1", "雨が（　）、試合は 中止です。", ["降ったら", "降って", "降るまえに", "降りながら"], 0, "～たら = if.", { ...gr, refs: [g("tara")] }),
          mcq("n4m1-g2", "友だちが わたしに 本を（　）。", ["あげました", "くれました", "もらいました", "さしあげました"], 1, "To me → くれる.", { ...gr, refs: [g("ageru-morau-kureru")] }),
          mcq("n4m1-g3", "日本へ 来る（　）、ひらがなを 勉強しました。", ["まえに", "あとで", "ながら", "とき"], 0, "Dictionary form + まえに.", { ...gr, refs: [g("mae-ni")] }),
          mcq("n4m1-g4", "あした テストが あるので、勉強（　）。", ["しなければなりません", "しなくてもいいです", "してはいけません", "しないでください"], 0, "Obligation.", { ...gr, refs: [g("nakereba")] }),
          mcq("n4m1-g5", "音楽を 聞き（　）、勉強します。", ["ながら", "たら", "ても", "のに"], 0, "Stem + ながら.", { ...gr, refs: [g("nagara")] }),
          mcq("n4m1-g6", "A「どうしたんですか。」 B「財布を（　）んです。」", ["なくした", "なくして", "なくす", "なくさない"], 0, "Plain past + んです.", { ...gr, refs: [g("n-desu")] }),
          order("n4m1-g7", "I have never eaten natto.", ["なっとうを", "食べた", "ことが", "ありません"], "た-form + ことがありません.", { ...gr, refs: [g("ta-koto-ga-aru")] }),
          order("n4m1-g8", "I think it will be sunny tomorrow.", ["あしたは", "晴れる", "と", "思います"], "Plain + と思います.", { ...gr, refs: [g("to-omoimasu")] }),
        ],
      },
      {
        section: "reading",
        title: "Reading",
        minutes: 10,
        passage: {
          ja: "【図書館からのお知らせ】\n12月28日から1月4日まで、図書館は休みです。この間、本を返したい人は、入口の前の「返却ポスト」に入れてください。ただし、CDとDVDは返却ポストに入れないで、1月5日以降にカウンターに返してください。",
          en: "[Notice from the library]\nThe library is closed from December 28 to January 4. During this time, if you want to return books, put them in the \"return box\" in front of the entrance. However, do not put CDs and DVDs in the return box; return them to the counter on or after January 5.",
        },
        questions: [
          mcq("n4m1-r1", "On January 2, how can you return a book?", ["At the counter", "In the return box", "You can't return it", "By mail"], 1, "Library closed → return box.", rd),
          mcq("n4m1-r2", "How should you return a DVD?", ["In the return box on Dec. 30", "At the counter on or after Jan. 5", "At the counter on Jan. 3", "By mail"], 1, "CD/DVD → counter from Jan. 5.", rd),
          mcq("n4m1-r3", "ただし introduces…", ["an example", "an exception / condition", "a reason", "a greeting"], 1, "ただし = however (exception).", rd),
        ],
      },
      {
        section: "listening",
        title: "Listening",
        minutes: 8,
        questions: [
          mcq("n4m1-l1", "Listen. What does the man have to do first?", ["Buy a ticket", "Write his name", "Pay the fee", "Show his card"], 1, "まず ここに 名前を 書いて ください.", { ...ls, audio: "まず、ここに お名前を 書いて ください。それから、あちらで 料金を 払って ください。" }),
          mcq("n4m1-l2", "Listen. Why was the woman late?", ["She overslept", "The train was delayed", "She got lost", "She was sick"], 1, "電車が遅れた.", { ...ls, audio: "すみません、遅れて。電車が 事故で 遅れたんです。" }),
          mcq("n4m1-l3", "Listen. What will the weather be tomorrow?", ["Sunny all day", "Rain in the morning, sunny later", "Sunny in the morning, rain later", "Snow"], 2, "午前は晴れ、午後から雨.", { ...ls, audio: "あしたは 午前中は 晴れますが、午後から 雨が 降るでしょう。" }),
        ],
      },
    ],
  },
];
