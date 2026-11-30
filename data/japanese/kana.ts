/**
 * Hiragana & katakana data for the free Japanese practice page.
 * Ported from the Learn Japanese app (content/kana).
 */
export type KanaScript = "hiragana" | "katakana";
export type KanaGroup = "basic" | "dakuten" | "handakuten" | "youon";

export interface KanaChar {
  id: string;
  char: string;
  romaji: string;
  /** Other accepted romanisations, e.g. "si" for し. */
  alt: string[];
  script: KanaScript;
  group: KanaGroup;
  row: string;
  /** The same sound in the other script. */
  partner: string;
  confusables: string[];
}

/** [hiragana, katakana, romaji, row, group, alternative romanisations] — gojūon order. */
type Row = [string, string, string, string, KanaGroup, string[]?];

const TABLE: Row[] = [
  // Vowels
  ["あ", "ア", "a", "a", "basic"],
  ["い", "イ", "i", "a", "basic"],
  ["う", "ウ", "u", "a", "basic"],
  ["え", "エ", "e", "a", "basic"],
  ["お", "オ", "o", "a", "basic"],
  // K
  ["か", "カ", "ka", "ka", "basic"],
  ["き", "キ", "ki", "ka", "basic"],
  ["く", "ク", "ku", "ka", "basic"],
  ["け", "ケ", "ke", "ka", "basic"],
  ["こ", "コ", "ko", "ka", "basic"],
  // S
  ["さ", "サ", "sa", "sa", "basic"],
  ["し", "シ", "shi", "sa", "basic", ["si"]],
  ["す", "ス", "su", "sa", "basic"],
  ["せ", "セ", "se", "sa", "basic"],
  ["そ", "ソ", "so", "sa", "basic"],
  // T
  ["た", "タ", "ta", "ta", "basic"],
  ["ち", "チ", "chi", "ta", "basic", ["ti"]],
  ["つ", "ツ", "tsu", "ta", "basic", ["tu"]],
  ["て", "テ", "te", "ta", "basic"],
  ["と", "ト", "to", "ta", "basic"],
  // N
  ["な", "ナ", "na", "na", "basic"],
  ["に", "ニ", "ni", "na", "basic"],
  ["ぬ", "ヌ", "nu", "na", "basic"],
  ["ね", "ネ", "ne", "na", "basic"],
  ["の", "ノ", "no", "na", "basic"],
  // H
  ["は", "ハ", "ha", "ha", "basic"],
  ["ひ", "ヒ", "hi", "ha", "basic"],
  ["ふ", "フ", "fu", "ha", "basic", ["hu"]],
  ["へ", "ヘ", "he", "ha", "basic"],
  ["ほ", "ホ", "ho", "ha", "basic"],
  // M
  ["ま", "マ", "ma", "ma", "basic"],
  ["み", "ミ", "mi", "ma", "basic"],
  ["む", "ム", "mu", "ma", "basic"],
  ["め", "メ", "me", "ma", "basic"],
  ["も", "モ", "mo", "ma", "basic"],
  // Y
  ["や", "ヤ", "ya", "ya", "basic"],
  ["ゆ", "ユ", "yu", "ya", "basic"],
  ["よ", "ヨ", "yo", "ya", "basic"],
  // R
  ["ら", "ラ", "ra", "ra", "basic"],
  ["り", "リ", "ri", "ra", "basic"],
  ["る", "ル", "ru", "ra", "basic"],
  ["れ", "レ", "re", "ra", "basic"],
  ["ろ", "ロ", "ro", "ra", "basic"],
  // W + N
  ["わ", "ワ", "wa", "wa", "basic"],
  ["を", "ヲ", "wo", "wa", "basic", ["o"]],
  ["ん", "ン", "n", "n", "basic", ["nn"]],
  // Dakuten
  ["が", "ガ", "ga", "ga", "dakuten"],
  ["ぎ", "ギ", "gi", "ga", "dakuten"],
  ["ぐ", "グ", "gu", "ga", "dakuten"],
  ["げ", "ゲ", "ge", "ga", "dakuten"],
  ["ご", "ゴ", "go", "ga", "dakuten"],
  ["ざ", "ザ", "za", "za", "dakuten"],
  ["じ", "ジ", "ji", "za", "dakuten", ["zi"]],
  ["ず", "ズ", "zu", "za", "dakuten"],
  ["ぜ", "ゼ", "ze", "za", "dakuten"],
  ["ぞ", "ゾ", "zo", "za", "dakuten"],
  ["だ", "ダ", "da", "da", "dakuten"],
  ["ぢ", "ヂ", "ji", "da", "dakuten", ["di"]],
  ["づ", "ヅ", "zu", "da", "dakuten", ["du"]],
  ["で", "デ", "de", "da", "dakuten"],
  ["ど", "ド", "do", "da", "dakuten"],
  ["ば", "バ", "ba", "ba", "dakuten"],
  ["び", "ビ", "bi", "ba", "dakuten"],
  ["ぶ", "ブ", "bu", "ba", "dakuten"],
  ["べ", "ベ", "be", "ba", "dakuten"],
  ["ぼ", "ボ", "bo", "ba", "dakuten"],
  // Handakuten
  ["ぱ", "パ", "pa", "pa", "handakuten"],
  ["ぴ", "ピ", "pi", "pa", "handakuten"],
  ["ぷ", "プ", "pu", "pa", "handakuten"],
  ["ぺ", "ペ", "pe", "pa", "handakuten"],
  ["ぽ", "ポ", "po", "pa", "handakuten"],
  // Combination sounds (yōon)
  ["きゃ", "キャ", "kya", "kya", "youon"],
  ["きゅ", "キュ", "kyu", "kya", "youon"],
  ["きょ", "キョ", "kyo", "kya", "youon"],
  ["しゃ", "シャ", "sha", "sha", "youon", ["sya"]],
  ["しゅ", "シュ", "shu", "sha", "youon", ["syu"]],
  ["しょ", "ショ", "sho", "sha", "youon", ["syo"]],
  ["ちゃ", "チャ", "cha", "cha", "youon", ["tya", "cya"]],
  ["ちゅ", "チュ", "chu", "cha", "youon", ["tyu", "cyu"]],
  ["ちょ", "チョ", "cho", "cha", "youon", ["tyo", "cyo"]],
  ["にゃ", "ニャ", "nya", "nya", "youon"],
  ["にゅ", "ニュ", "nyu", "nya", "youon"],
  ["にょ", "ニョ", "nyo", "nya", "youon"],
  ["ひゃ", "ヒャ", "hya", "hya", "youon"],
  ["ひゅ", "ヒュ", "hyu", "hya", "youon"],
  ["ひょ", "ヒョ", "hyo", "hya", "youon"],
  ["みゃ", "ミャ", "mya", "mya", "youon"],
  ["みゅ", "ミュ", "myu", "mya", "youon"],
  ["みょ", "ミョ", "myo", "mya", "youon"],
  ["りゃ", "リャ", "rya", "rya", "youon"],
  ["りゅ", "リュ", "ryu", "rya", "youon"],
  ["りょ", "リョ", "ryo", "rya", "youon"],
  ["ぎゃ", "ギャ", "gya", "gya", "youon"],
  ["ぎゅ", "ギュ", "gyu", "gya", "youon"],
  ["ぎょ", "ギョ", "gyo", "gya", "youon"],
  ["じゃ", "ジャ", "ja", "ja", "youon", ["zya", "jya"]],
  ["じゅ", "ジュ", "ju", "ja", "youon", ["zyu", "jyu"]],
  ["じょ", "ジョ", "jo", "ja", "youon", ["zyo", "jyo"]],
  ["びゃ", "ビャ", "bya", "bya", "youon"],
  ["びゅ", "ビュ", "byu", "bya", "youon"],
  ["びょ", "ビョ", "byo", "bya", "youon"],
  ["ぴゃ", "ピャ", "pya", "pya", "youon"],
  ["ぴゅ", "ピュ", "pyu", "pya", "youon"],
  ["ぴょ", "ピョ", "pyo", "pya", "youon"],
];

/** Pairs that learners frequently mix up, with a note on telling them apart. */
export const CONFUSABLE_NOTES: { chars: string[]; note: string }[] = [
  { chars: ["シ", "ツ"], note: "シ (shi): the two short strokes sit on the LEFT, and the long stroke sweeps UP from the bottom-left. ツ (tsu): the short strokes sit along the TOP, and the long stroke falls DOWN from the top-right." },
  { chars: ["ソ", "ン"], note: "ソ (so): the short stroke is near-vertical at the top and the long stroke falls down from the top. ン (n): the dot sits on the left and the long stroke sweeps up from the bottom." },
  { chars: ["ぬ", "め"], note: "ぬ (nu) ends with a small loop at the bottom right; め (me) has no loop." },
  { chars: ["ね", "れ", "わ"], note: "All three start with the same vertical stroke. ね (ne) ends with a loop, れ (re) ends with a kick outward, わ (wa) ends with a round curve." },
  { chars: ["る", "ろ"], note: "る (ru) has a loop at the bottom; ろ (ro) is open with no loop." },
  { chars: ["さ", "ち"], note: "さ (sa) and ち (chi) are mirror images: さ opens to the left at the bottom, ち opens to the right." },
  { chars: ["き", "さ"], note: "き (ki) has two horizontal strokes; さ (sa) has one." },
  { chars: ["は", "ほ"], note: "ほ (ho) has a closed top line across its right side; は (ha) does not." },
  { chars: ["あ", "お"], note: "あ (a) has a horizontal stroke crossing a vertical stroke; お (o) has a short stroke and a small dash at the top right." },
  { chars: ["い", "り"], note: "い (i) has two short strokes of similar height; り (ri) has a long second stroke that drops down." },
  { chars: ["ク", "ケ", "タ"], note: "ク (ku) is two strokes. タ (ta) adds a short inner stroke. ケ (ke) has a horizontal stroke extending to the right." },
  { chars: ["ワ", "ウ", "フ"], note: "ウ (u) has a dot on top. ワ (wa) has a short vertical stroke at the left. フ (fu) is a single stroke." },
  { chars: ["コ", "ユ", "ロ"], note: "コ (ko) is open on the left. ユ (yu) has a long bottom line extending past the left. ロ (ro) is a closed box." },
  { chars: ["チ", "テ"], note: "チ (chi) has a slanted first stroke and the vertical crosses the horizontal line. テ (te) has two flat horizontal lines on top." },
  { chars: ["ス", "ヌ"], note: "ヌ (nu) has an extra stroke crossing through the middle; ス (su) does not." },
  { chars: ["マ", "ア"], note: "マ (ma) ends with a short stroke pointing down-right inside; ア (a) has a vertical stroke falling down-left." },
  { chars: ["ノ", "メ"], note: "ノ (no) is a single slanting stroke; メ (me) adds a crossing stroke." },
];

function confusablesFor(char: string): string[] {
  const set = new Set<string>();
  for (const pair of CONFUSABLE_NOTES) {
    if (pair.chars.includes(char)) pair.chars.forEach((c) => c !== char && set.add(c));
  }
  return [...set];
}

export const KANA: KanaChar[] = TABLE.flatMap(([h, k, romaji, row, group, alt = []], i) => [
  { id: `h-${i}`, char: h, romaji, alt, script: "hiragana" as const, group, row, partner: k, confusables: confusablesFor(h) },
  { id: `k-${i}`, char: k, romaji, alt, script: "katakana" as const, group, row, partner: h, confusables: confusablesFor(k) },
]);

export const KANA_GROUP_LABELS: Record<KanaGroup, string> = {
  basic: "Basic (あ–ん)",
  dakuten: "Dakuten (が, ざ, だ, ば)",
  handakuten: "Handakuten (ぱ)",
  youon: "Combinations (きゃ, しゅ…)",
};
