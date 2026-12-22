// CUSTOM BLOCKS — the humanizer itself. Everything runs locally in the browser:
// no server, no API keys, no account. Text never leaves the device.

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const chance = (n) => Math.random() < n;

// --- Rewrite rules ---------------------------------------------------------
// AI-ish phrases swapped for plainer, more human ones. Keys are lowercase
// phrases to match; replacement preserves capitalisation at sentence start.
const PHRASE_SWAPS = [
  ["in conclusion", "in short"], ["it is important to note that", "worth noting:"],
  ["it is worth noting that", "worth noting:"], ["it is crucial to note that", "keep in mind:"],
  ["in today's fast-paced world", "these days"], ["in the modern world", "nowadays"],
  ["in a world where", "now that"], ["due to the fact that", "because"],
  ["in order to", "to"], ["prior to", "before"], ["at this point in time", "right now"],
  ["at the end of the day", "ultimately"], ["as a matter of fact", "in fact"],
  ["for the purpose of", "for"], ["a wide range of", "all kinds of"],
  ["a variety of", "all kinds of"], ["a multitude of", "plenty of"],
  ["is able to", "can"], ["are able to", "can"], ["has the ability to", "can"],
  ["it is evident that", "clearly"], ["it should be noted that", "note that"],
  ["when it comes to", "with"], ["landscape of", "world of"],
  ["the realm of", "the field of"], ["delve into", "dig into"],
  ["delves into", "digs into"], ["delving into", "digging into"],
  ["leverage", "use"], ["leveraging", "using"], ["utilize", "use"], ["utilizes", "uses"],
  ["utilizing", "using"], ["utilise", "use"], ["commence", "start"], ["commences", "starts"],
  ["endeavor", "try"], ["endeavour", "try"], ["facilitate", "help"], ["facilitates", "helps"],
  ["furthermore", "also"], ["moreover", "also"], ["additionally", "also"],
  ["nevertheless", "still"], ["nonetheless", "still"], ["consequently", "so"],
  ["therefore", "so"], ["thus", "so"], ["hence", "so"], ["however,", "but"],
  ["in addition to", "along with"], ["in addition,", "also,"],
  ["plays a crucial role", "matters a lot"], ["plays an important role", "matters a lot"],
  ["plays a vital role", "matters a lot"], ["plays a significant role", "matters a lot"],
  ["is essential for", "matters for"], ["is crucial for", "matters for"],
  ["is essential", "matters"], ["is crucial", "matters"], ["is vital", "matters"],
  ["a testament to", "proof of"], ["in the realm of", "in"],
  ["when it comes to", "for"], ["in terms of", "for"], ["with respect to", "for"],
  ["in light of", "given"], ["in the face of", "given"],
  ["a large number of", "many"], ["a number of", "several"],
  ["is responsible for", "handles"], ["are responsible for", "handle"],
  ["has the capacity to", "can"], ["have the capacity to", "can"],
  ["in the process of", "while"], ["bring about", "cause"],
  ["come to terms with", "deal with"], ["in a manner that", "in a way that"],
  ["is characterized by", "is marked by"], ["is characterised by", "is marked by"],
  ["in essence,", "basically,"], ["essentially,", "basically,"],
  ["in summary,", "in short,"], ["to summarize,", "in short,"],
  ["to summarise,", "in short,"], ["overall,", "all in all,"],
  ["in the same vein,", "similarly,"], ["along the same lines,", "similarly,"],
  ["first and foremost", "first off"], ["last but not least", "finally"],
  ["needless to say", "of course"], ["it goes without saying", "of course"],
  ["certainly,", "sure,"], ["undoubtedly,", "surely,"],
  ["significantly,", "a lot,"], ["remarkably,", "interestingly,"],
  ["interestingly,", "funny thing —"], ["notably,", "notably,"],
  ["state-of-the-art", "up-to-date"], ["cutting-edge", "latest"],
  ["world-class", "top-notch"], ["first-rate", "top-notch"],
  ["in-depth", "detailed"], ["invaluable", "really useful"],
  ["meticulously", "carefully"], ["meticulous", "careful"],
  ["comprehensive", "thorough"], ["intricate", "complicated"],
  ["foster", "build"], ["fostered", "built"], ["fosters", "builds"],
  ["enhance", "improve"], ["enhances", "improves"], ["enhanced", "improved"], ["enhancing", "improving"],
  ["elevate", "lift"], ["streamline", "simplify"], ["streamlines", "simplifies"],
  ["revolutionize", "change"], ["revolutionize", "change"], ["transform", "change"], ["transforms", "changes"],
  ["empower", "help"], ["empowers", "helps"], ["empowering", "helping"],
  ["seamless", "smooth"], ["seamlessly", "smoothly"],
  ["robust", "solid"], ["vibrant", "lively"], ["pivotal", "key"],
  ["paramount", "very important"], ["imperative", "essential"],
  ["bolster", "strengthen"], ["underscore", "stress"], ["underscores", "stresses"],
  ["highlight the importance of", "stress why"], ["shed light on", "explain"],
  ["sheds light on", "explains"], ["sheding light on", "explaining"],
  ["in today's digital age", "today"], ["in the digital age", "today"],
  ["in this digital age", "today"], ["the digital era", "today's online world"],
  ["fast-paced world", "busy world"], ["ever-changing", "constantly changing"],
  ["the field of", "the area of"], ["the arena of", "the area of"],
  ["crucial", "really important"], ["vital", "really important"],
  ["significant", "important"], ["significantly", "a lot"],
  ["furthermore,", "also,"], ["moreover,", "also,"],
  ["in other words,", "in other words,"],
  ["is designed to", "is meant to"], ["are designed to", "are meant to"],
  ["is intended to", "is meant to"], ["are intended to", "are meant to"],
  ["take advantage of", "use"], ["takes advantage of", "uses"],
  ["make sure to", "remember to"], ["be sure to", "remember to"],
  ["it is recommended that", "it's a good idea to"],
  ["it is advisable to", "it's a good idea to"],
  ["for example,", "for instance,"], ["for instance,", "for example,"],
  ["such as", "like"], ["etc.", "and so on"],
  ["in particular,", "especially,"], ["specifically,", "especially,"],
  // Extra entries so every phrase the detector flags has a plainer swap.
  ["in today's fast-paced world", "these days"], ["in the ever-evolving", "in the changing"],
  ["in today's", "in the current"], ["a plethora of", "plenty of"],
  ["plays a key role", "is key"], ["it is evident that", "clearly"],
  ["it is evident", "clearly"], ["in summary,", "in short,"], ["in summary", "in short"],
  ["to summarize", "in short"], ["to summarise", "in short"],
  ["the digital age", "today's online world"], ["digital age", "online world"],
  ["modern world", "world today"], ["fast-paced", "busy"], ["ever-changing", "constantly changing"],
];

// Single-word plain swaps (matched on word boundaries).
const WORD_SWAPS = {
  utilize: "use", utilizes: "uses", utilized: "used", utilizing: "using",
  leverage: "use", leverages: "uses", leveraged: "used", leveraging: "using",
  commence: "start", commences: "starts", commenced: "started", commencing: "starting",
  endeavor: "try", endeavors: "tries", endeavoured: "tried", endeavour: "try",
  facilitate: "help", facilitates: "helps", facilitated: "helped", facilitating: "helping",
  purchase: "buy", purchases: "buys", purchased: "bought", purchasing: "buying",
  obtain: "get", obtains: "gets", obtained: "got", obtaining: "getting",
  require: "need", requires: "needs", required: "needed", requiring: "needing",
  approximately: "about", approximatelyy: "about",
  numerous: "many", numerousy: "many",
  sufficient: "enough", insufficient: "not enough",
  demonstrate: "show", demonstrates: "shows", demonstrated: "showed", demonstrating: "showing",
  indicate: "show", indicates: "shows", indicated: "showed", indicating: "showing",
  assist: "help", assists: "helps", assisted: "helped", assisting: "helping",
  attempt: "try", attempts: "tries", attempted: "tried", attempting: "trying",
  individuals: "people", individual: "person",
  children: "kids", youngsters: "kids",
  subsequently: "then", previously: "before",
  regarding: "about", concerning: "about",
  therefore: "so", thus: "so", hence: "so",
  moreover: "also", furthermore: "also", additionally: "also",
  nevertheless: "still", nonetheless: "still",
  however: "but", whereas: "while",
  currently: "now", presently: "now", nowadays: "nowadays",
  frequently: "often", occasionally: "sometimes", consistently: "always",
  ultimately: "in the end", eventually: "in the end",
  initially: "at first",
  primarily: "mostly", principally: "mostly", mainly: "mostly",
  essentially: "basically",
  approximately: "about",
  embark: "start", embarked: "started", embarking: "starting",
  journey: "trip", journeys: "trips",
  delve: "dig in", delves: "digs in", delving: "digging in",
  uncover: "find", uncovers: "finds", uncovered: "found",
  unlock: "open up", unlocks: "opens up",
  unleash: "let loose", harness: "tap into", harnesses: "taps into",
  navigate: "work through", navigating: "working through",
  landscape: "scene", landscapes: "scenes",
  realm: "area", realms: "areas",
  tapestry: "mix", intricate: "tricky",
  meticulous: "careful", meticulously: "carefully",
  comprehensive: "full", comprehensively: "fully",
  seamless: "smooth", seamlessly: "smoothly",
  robust: "strong", vibrant: "bright",
  pivotal: "key", paramount: "top priority",
  imperative: "a must", crucial: "really important",
  foster: "build", fosters: "builds", fostered: "built", fostering: "building",
  enhance: "improve", enhances: "improves", enhanced: "improved", enhancing: "improving",
  elevate: "lift", elevates: "lifts",
  streamline: "simplify", streamlines: "simplifies",
  revolutionize: "completely change", revolutionise: "completely change",
  transform: "change", transforms: "changes", transformed: "changed", transforming: "changing",
  empower: "give power to", empowers: "gives power to",
  bolster: "boost", bolsters: "boosts",
  underscore: "stress", underscores: "stresses",
  highlight: "point out", highlights: "points out",
  showcase: "show off", showcases: "shows off",
  stunning: "really good-looking", breathtaking: "stunning",
  remarkable: "notable", remarkably: "notably",
  exceptional: "really good", exceptionally: "really well",
  outstanding: "really good", impressive: "impressive",
  furthermore: "also",
};

// Contractions: turn formal "do not" into "don't" etc. (most of the time).
const CONTRACTIONS = [
  [/\bit is\b/gi, "it's"], [/\bIt is\b/g, "It's"],
  [/\bdo not\b/gi, "don't"], [/\bdoes not\b/gi, "doesn't"],
  [/\bdid not\b/gi, "didn't"], [/\bcannot\b/gi, "can't"],
  [/\bcan not\b/gi, "can't"], [/\bwill not\b/gi, "won't"],
  [/\bwould not\b/gi, "wouldn't"], [/\bcould not\b/gi, "couldn't"],
  [/\bshould not\b/gi, "shouldn't"], [/\bis not\b/gi, "isn't"],
  [/\bare not\b/gi, "aren't"], [/\bwas not\b/gi, "wasn't"],
  [/\bwere not\b/gi, "weren't"], [/\bhave not\b/gi, "haven't"],
  [/\bhas not\b/gi, "hasn't"], [/\bhad not\b/gi, "hadn't"],
  [/\bI am\b/g, "I'm"], [/\byou are\b/gi, "you're"], [/\bYou are\b/g, "You're"],
  [/\bwe are\b/gi, "we're"], [/\bWe are\b/g, "We're"],
  [/\bthey are\b/gi, "they're"], [/\bThey are\b/g, "They're"],
  [/\bI will\b/g, "I'll"], [/\byou will\b/gi, "you'll"], [/\bYou will\b/g, "You'll"],
  [/\bwe will\b/gi, "we'll"], [/\bWe will\b/g, "We'll"],
  [/\bthey will\b/gi, "they'll"], [/\bThey will\b/g, "They'll"],
  [/\bI have\b/g, "I've"], [/\byou have\b/gi, "you've"], [/\bYou have\b/g, "You've"],
  [/\bwe have\b/gi, "we've"], [/\bWe have\b/g, "We've"],
  [/\bthey have\b/gi, "they've"], [/\bThey have\b/g, "They've"],
  [/\bI would\b/g, "I'd"], [/\byou would\b/gi, "you'd"], [/\bwe would\b/gi, "we'd"],
  [/\bthat is\b/gi, "that's"], [/\bThat is\b/g, "That's"],
  [/\bthere is\b/gi, "there's"], [/\bThere is\b/g, "There's"],
  [/\bwhat is\b/gi, "what's"], [/\bhere is\b/gi, "here's"],
  [/\blet us\b/gi, "let's"], [/\bLet us\b/g, "Let's"],
];

// Sentence openers that make text sound like a template. Replaced sometimes.
const OPENERS = [
  [/\bIn conclusion,?\s*/gi, pick(["In short, ", "Bottom line: ", "So, "])],
  [/\bOverall,?\s*/gi, pick(["All in all, ", "At the end of the day, ", ""])],
  [/\bFurthermore,?\s*/gi, pick(["Also, ", "Plus, ", ""])],
  [/\bMoreover,?\s*/gi, pick(["Also, ", "Plus, ", ""])],
  [/\bAdditionally,?\s*/gi, pick(["Also, ", ""])],
  [/\bHowever,?\s*/gi, pick(["But ", "Still, ", "That said, "])],
  [/\bNevertheless,?\s*/gi, pick(["Still, ", "Even so, ", ""])],
  [/\bConsequently,?\s*/gi, pick(["So ", ""])],
  [/\bTherefore,?\s*/gi, pick(["So ", ""])],
  [/\bIn addition,?\s*/gi, pick(["Also, ", ""])],
  [/\bFirst,?\s*/gi, pick(["First off, ", "To start, ", "First, "])],
  [/\bSecond,?\s*/gi, pick(["Next, ", "Then, ", ""])],
  [/\bFinally,?\s*/gi, pick(["Last, ", "In the end, ", ""])],
  [/\bFor example,?\s*/gi, pick(["For instance, ", "Take this: ", "Like, "])],
  [/\bFor instance,?\s*/gi, pick(["For example, ", ""])],
  [/\bIn particular,?\s*/gi, pick(["Especially, ", ""])],
  [/\bSpecifically,?\s*/gi, pick(["In particular, ", ""])],
];

const STARTERS = [
  "Honestly,", "Look,", "Here's the thing:", "Truth is,", "Real talk:",
  "To be fair,", "The funny thing is,", "What matters is,", "Bottom line:",
  "Simple as that —", "Put simply,", "Thing is,",
];
const JOINERS = [", and ", ", but ", " — ", ", so ", "; "];

// --- Core transform -------------------------------------------------------
function preserveCase(match, replacement) {
  if (!match) return replacement;
  const first = match[0];
  if (first === first.toUpperCase() && first !== first.toLowerCase()) {
    return replacement.charAt(0).toUpperCase() + replacement.slice(1);
  }
  return replacement;
}

function applyPhraseSwaps(text, intensity, forceMarkers) {
  let out = text;
  // Sort longest first so multi-word phrases win.
  const sorted = [...PHRASE_SWAPS].sort((a, b) => b[0].length - a[0].length);
  for (const [from, to] of sorted) {
    // Phrases the detector flags are always swapped (except in academic-safe
    // mode, which keeps the author's register and only lightens a few).
    const force = forceMarkers && MARKER_SET.has(from);
    const re = new RegExp(from.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi");
    out = out.replace(re, (m) => {
      if (force || Math.random() < intensity) return preserveCase(m, to);
      return m;
    });
  }
  return out;
}

const MUST_SWAP = new Set(["leverage","leverages","leveraged","leveraging","utilize","utilizes","utilized","utilizing","utilise","delve","delves","delving","furthermore","moreover","additionally","nevertheless","nonetheless","consequently","therefore"]);
function applyWordSwaps(text, intensity) {
  return text.replace(/[A-Za-z][A-Za-z'-]*/g, (word) => {
    const lower = word.toLowerCase();
    const target = WORD_SWAPS[lower];
    if (!target) return word;
    if (!MUST_SWAP.has(lower) && Math.random() >= intensity) return word;
    return preserveCase(word, target);
  });
}

function applyContractions(text, intensity) {
  let out = text;
  for (const [re, rep] of CONTRACTIONS) {
    re.lastIndex = 0;
    out = out.replace(re, (m) => (chance(intensity) ? preserveCase(m, rep) : m));
  }
  return out;
}

function varySentences(text, intensity) {
  // Occasionally join two short neighbouring sentences for a more human rhythm,
  // and occasionally trim filler openers.
  const parts = text.split(/(?<=[.!?])\s+(?=[A-Z0-9"'])/);
  if (parts.length < 2) return text;
  const out = [];
  for (let i = 0; i < parts.length; i++) {
    const sentence = parts[i].trim();
    if (!sentence) continue;
    // Strip a template opener sometimes.
    let s = sentence;
    if (chance(0.35 * intensity)) {
      s = s.replace(/^(In conclusion|Overall|Furthermore|Moreover|Additionally|In addition|It is important to note that|It is worth noting that),?\s+/i, "");
      if (s) s = s.charAt(0).toUpperCase() + s.slice(1);
    }
    // Join with next sentence if this one and next are both short.
    const next = parts[i + 1];
    if (
      next && chance(0.22 * intensity) &&
      s.split(/\s+/).length <= 14 &&
      next.trim().split(/\s+/).length <= 14 &&
      !/[.!?]\s*$/.test("") // placeholder no-op guard
    ) {
      const nextTrim = next.trim().replace(/^\w/, (c) => c.toLowerCase());
      const endMark = /[.!?]$/.test(s) ? "" : ".";
      out.push(s.replace(/[.!?]+$/, "") + endMark + pick(JOINERS) + nextTrim.replace(/[.!?]+$/, "."));
      i++; // consumed next
      continue;
    }
    out.push(s);
  }
  return out.join(" ");
}

// --- Tone adjustments -----------------------------------------------------
const TONE = {
  natural: {
    label: "Natural",
    intensity: 0.75,
    contractions: 0.8,
    startChance: 0.12,
    note: "Everyday, conversational, low-key.",
  },
  casual: {
    label: "Casual",
    intensity: 0.9,
    contractions: 0.95,
    startChance: 0.22,
    note: "Relaxed and chatty, like texting a friend.",
  },
  professional: {
    label: "Polished but human",
    intensity: 0.45,
    contractions: 0.5,
    startChance: 0.05,
    note: "Still sounds like a person, but tidy enough for work.",
  },
  bold: {
    label: "Bold",
    intensity: 0.95,
    contractions: 0.9,
    startChance: 0.18,
    note: "Direct, punchy, no filler. Great for essays and posts.",
  },
  academic: {
    label: "Academic-safe",
    intensity: 0.35,
    contractions: 0.25,
    startChance: 0.04,
    note: "Keeps the ideas and structure, drops the stiffest phrases.",
  },
};

function humanize(text, toneKey) {
  const tone = TONE[toneKey] || TONE.natural;
  let out = text.replace(/\s+/g, " ").trim();
  if (!out) return "";

  out = applyPhraseSwaps(out, tone.intensity, toneKey !== "academic");
  out = applyWordSwaps(out, tone.intensity);
  out = applyContractions(out, tone.contractions);

  // Tone-specific flavour.
  if (toneKey === "bold") {
    // Shorten long sentences at commas sometimes; trim trailing filler.
    out = out.replace(/\b(very|really|extremely|incredibly)\s+/gi, "");
    out = out.replace(/\bthat\s+(?=(is|was|are|were)\b)/gi, "");
  }
  if (toneKey === "casual") {
    out = out.replace(/\bI think that\b/gi, "I think");
    out = out.replace(/\bjust wanted to\b/gi, "wanted to");
    out = out.replace(/\bkind of\b/gi, "sort of");
    out = out.replace(/\bsort of\b/gi, () => (chance(0.5) ? "kind of" : "sort of"));
  }
  if (toneKey === "academic") {
    out = out.replace(/\bcan't\b/gi, "cannot").replace(/\bwon't\b/gi, "will not")
      .replace(/\bdon't\b/gi, "do not").replace(/\bdoesn't\b/gi, "does not")
      .replace(/\bisn't\b/gi, "is not").replace(/\baren't\b/gi, "are not")
      .replace(/\bit's\b/gi, "it is").replace(/\bthat's\b/gi, "that is");
  }

  // Occasionally add a human opener to the first sentence.
  if (chance(tone.startChance)) {
    out = pick(STARTERS) + " " + out.charAt(0).toLowerCase() + out.slice(1);
  }

  out = varySentences(out, tone.intensity);

  // Tidy up: spacing, repeated words, capitalisation after joins.
  out = out.replace(/\s+([,.!?;:])/g, "$1");
  out = out.replace(/\b(\w+)\s+\1\b/gi, "$1");
  out = out.replace(/\s{2,}/g, " ");
  out = out.replace(/([.!?]\s+)([a-z])/g, (_, p, c) => p + c.toUpperCase());
  out = out.charAt(0).toUpperCase() + out.slice(1);
  // Ensure ending punctuation.
  if (out && !/[.!?…]["']?$/.test(out)) out += ".";
  return out;
}

function countWords(text) {
  const m = text.trim().match(/\S+/g);
  return m ? m.length : 0;
}

// --- Detector -------------------------------------------------------------
// A local, explainable AI-text check. Every phrase below is a common tell of
// machine writing; the weight says how strongly it points to AI. Nothing is
// sent anywhere: the text is scanned right here in the browser.
const DETECT_MARKERS = [
  ["it is important to note", 4], ["it is worth noting", 4], ["it is crucial to note", 4],
  ["it should be noted", 3], ["it is evident", 3], ["it goes without saying", 3],
  ["in conclusion", 3], ["in summary", 2], ["to summarize", 2], ["to summarise", 2],
  ["in today's", 3], ["fast-paced", 3], ["ever-changing", 2], ["digital age", 2],
  ["modern world", 2], ["in a world where", 2], ["in the ever-evolving", 3],
  ["plays a crucial role", 4], ["plays a vital role", 4], ["plays an important role", 3],
  ["plays a significant role", 3], ["plays a key role", 2],
  ["in the realm of", 3], ["realm of", 2], ["landscape of", 2], ["tapestry", 3],
  ["delve", 3], ["leverage", 2.5], ["utilize", 3], ["utilise", 3],
  ["seamless", 2], ["robust", 2], ["streamline", 2], ["empower", 2], ["foster", 2],
  ["enhance", 1.5], ["elevate", 2], ["bolster", 2], ["underscore", 2], ["shed light on", 2],
  ["when it comes to", 1.5], ["in terms of", 1.5], ["a wide range of", 2],
  ["a variety of", 1.5], ["a multitude of", 2.5], ["a plethora of", 2.5],
  ["it is crucial", 2.5], ["it is essential", 2.5], ["is essential", 1.5],
  ["is crucial", 1.5], ["is vital", 2], ["is paramount", 2], ["pivotal", 2],
  ["due to the fact that", 2], ["in order to", 1.5], ["prior to", 1.5],
  ["in the process of", 1.5], ["has the ability to", 2], ["is able to", 1.5],
  ["state-of-the-art", 2], ["cutting-edge", 2], ["comprehensive", 1.5],
  ["meticulous", 2], ["intricate", 1.5], ["paramount", 2], ["vibrant", 1.5],
  ["stunning", 1.5], ["remarkable", 1.5], ["unlock", 1.5], ["unleash", 2],
  ["navigate", 1.5], ["embark", 2], ["journey", 1.5], ["needless to say", 2],
  ["last but not least", 2], ["first and foremost", 2],
  ["furthermore", 3], ["moreover", 3], ["additionally", 2], ["nevertheless", 2],
  ["nonetheless", 2], ["consequently", 2], ["therefore", 1.5], ["thus", 1.5], ["hence", 1.5],
];

const MARKER_RES = DETECT_MARKERS.map(([phrase, weight]) => {
  const esc = phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\s+/g, "\\s+");
  const pre = /^[a-z0-9]/i.test(phrase) ? "\\b" : "";
  const post = /[a-z0-9]$/i.test(phrase) ? "\\b" : "";
  return { phrase, weight, re: new RegExp(pre + esc + post, "gi") };
});
const MARKER_SET = new Set(DETECT_MARKERS.map(([phrase]) => phrase));

function splitSentences(text) {
  return text.split(/(?<=[.!?…])["')\]]*\s+|\n+/).map((s) => s.trim()).filter((s) => s && /\w/.test(s));
}

// Analyse text → { score, flags, sentences, metrics }. Deterministic.
function analyze(text) {
  const clean = String(text || "").trim();
  if (!clean) return null;
  const words = clean.match(/\S+/g) || [];
  const wordCount = words.length;
  const raw = splitSentences(clean);
  const lengths = raw.map((s) => (s.match(/\S+/g) || []).length);
  const avgLen = lengths.reduce((a, b) => a + b, 0) / Math.max(1, raw.length);
  const sd = Math.sqrt(lengths.reduce((a, b) => a + (b - avgLen) ** 2, 0) / Math.max(1, raw.length));
  const contractions = (clean.match(/\b\w+['’](t|s|re|ve|ll|d|m)\b/gi) || []).length;
  const longWords = words.filter((w) => w.replace(/[^A-Za-z]/g, "").length >= 10).length;

  // Whole-text phrase flags.
  const flags = [];
  let weighted = 0;
  for (const { phrase, weight, re } of MARKER_RES) {
    re.lastIndex = 0;
    const hits = clean.match(re);
    if (hits) { flags.push({ phrase, count: hits.length, weight, total: hits.length * weight }); weighted += hits.length * weight; }
  }
  flags.sort((a, b) => b.total - a.total);

  // Per-sentence scoring, worst first.
  const sentences = raw.map((s, i) => {
    const found = [];
    let w = 0;
    for (const { phrase, weight, re } of MARKER_RES) {
      re.lastIndex = 0;
      if (re.test(s)) { w += weight; found.push(phrase); }
    }
    const len = (s.match(/\S+/g) || []).length;
    let sc = w * 13 + (found.length ? 12 : 3);
    if (len > 26) sc += 10; else if (len > 20) sc += 4;
    return { text: s, score: Math.min(98, Math.round(sc)), flags: found, length: len, index: i };
  }).sort((a, b) => b.score - a.score);

  // Overall score: marker density (saturating curve so it never instantly hits
  // 100) plus structural stiffness: flat rhythm, long sentences, no contractions,
  // repeated openers.
  const density = (weighted / Math.max(1, wordCount)) * 100;
  let score = 100 * (1 - Math.exp(-density / 16));
  if (raw.length >= 4) {
    if (sd < 3.5) score += 10; else if (sd < 6.5) score += 5; else if (sd > 11) score -= 6;
  }
  if (avgLen > 27) score += 8; else if (avgLen > 22) score += 4;
  if (wordCount > 40 && contractions === 0) score += 8;
  // Same sentence opener repeated ("Furthermore…", "However…", "Based on…").
  const openers = raw.map((s) => ((s.match(/^[A-Za-z']+/) || [""])[0]).toLowerCase());
  const openerRepeat = openers.filter((o) => o && openers.indexOf(o) !== openers.lastIndexOf(o)).length;
  if (openerRepeat >= 2) score += 5;
  score = Math.round(Math.max(2, Math.min(97, score)));

  return {
    score, flags, sentences, wordCount,
    metrics: {
      phraseHits: flags.reduce((a, f) => a + f.count, 0),
      avgLen: Math.round(avgLen * 10) / 10,
      rhythm: raw.length < 3 ? "too short to tell" : sd < 4 ? "very steady" : sd < 7 ? "fairly steady" : "nicely varied",
      rhythmGood: sd >= 7,
      contractions,
      longWordPct: Math.round((longWords / Math.max(1, wordCount)) * 100),
      sentenceCount: raw.length,
    },
  };
}

function verdict(score) {
  if (score == null) return "";
  if (score < 25) return "Sounds quite human already";
  if (score < 50) return "A little stiff — a light pass helps";
  if (score < 75) return "Reads like AI. Definitely worth humanizing";
  return "Very AI-sounding. This needs a proper rewrite";
}

// --- The block ------------------------------------------------------------
export const blocks = {
  humanizer(options, api) {
    const { el, card, toast } = api;

    const wrap = el("div.humanizer-wrap");

    // Tone picker (state lives in the closure; re-created on re-render, so keep
    // selections in module-level variables below.)
    const toneRow = el("div.tone-row");
    const toneNote = el("p.tone-note", {}, TONE[currentTone].note);
    const toneBtns = {};
    for (const key of Object.keys(TONE)) {
      const btn = el("button.tone-btn", {
        type: "button",
        onclick: () => {
          currentTone = key;
          toneNote.textContent = TONE[key].note;
          refreshToneBtns();
          runHumanize();
        },
      }, TONE[key].label);
      toneBtns[key] = btn;
      toneRow.appendChild(btn);
    }
    function refreshToneBtns() {
      for (const key of Object.keys(toneBtns)) {
        toneBtns[key].classList.toggle("active", key === currentTone);
        toneBtns[key].setAttribute("aria-pressed", key === currentTone ? "true" : "false");
      }
    }
    refreshToneBtns();

    const input = el("textarea.hz-input", {
      rows: "10",
      placeholder: "Paste your AI-written text here…\n\nExample:\n“Furthermore, it is important to note that artificial intelligence is able to leverage data in order to enhance decision-making. Moreover, this technology plays a crucial role in today's fast-paced world.”",
      "aria-label": "Your text to humanize",
    });
    input.value = savedInput;

    const inputMeta = el("p.hz-meta", {}, metaText(savedInput, 0));

    const output = el("textarea.hz-output", {
      rows: "10",
      readonly: "",
      placeholder: "Your humanized version will appear here. Nothing is sent anywhere — it all happens on this page.",
      "aria-label": "Humanized text",
    });
    output.value = savedOutput;

    const beforeAnalysis = analyze(savedInput);
    const afterAnalysis = analyze(savedOutput);

    // A small gauge under each score. Colour band: green → amber → red.
    function makeMeter() {
      const fill = el("span.meter-fill");
      const root = el("div.meter", fill);
      return {
        root,
        set(score) {
          if (score == null) { fill.style.width = "0%"; root.setAttribute("data-band", "none"); return; }
          fill.style.width = score + "%";
          root.setAttribute("data-band", score < 25 ? "low" : score < 50 ? "mid" : score < 75 ? "high" : "max");
        },
      };
    }
    const meterBefore = makeMeter();
    const meterAfter = makeMeter();
    meterBefore.set(beforeAnalysis ? beforeAnalysis.score : null);
    meterAfter.set(afterAnalysis ? afterAnalysis.score : null);

    const scoreBefore = el("span.score-num", {}, beforeAnalysis ? beforeAnalysis.score + "%" : "—");
    const scoreAfter = el("span.score-num", {}, afterAnalysis ? afterAnalysis.score + "%" : "—");
    const verdictBefore = el("div.score-verdict", {}, beforeAnalysis ? verdict(beforeAnalysis.score) : "Paste text to see how AI-sounding it reads.");
    const verdictAfter = el("div.score-verdict", {}, afterAnalysis ? verdict(afterAnalysis.score) : "");

    // --- Detector panel ---------------------------------------------------
    let detView = "before";
    const detBody = el("div.det-body");
    const detTabs = {};
    const detTabRow = el("div.det-tabs");
    for (const [key, label] of [["before", "Your text"], ["after", "Rewritten"]]) {
      detTabs[key] = el("button.det-tab", {
        type: "button",
        onclick: () => { detView = key; renderDetector(); },
      }, label);
      detTabRow.appendChild(detTabs[key]);
    }

    function metricRow(label, value, ok) {
      const cls = ok === true ? ".good" : ok === false ? ".bad" : "";
      return el("div.det-metric",
        el("span.det-metric-label", {}, label),
        el("span.det-metric-value" + cls, {}, value),
      );
    }

    function renderDetector() {
      for (const key of Object.keys(detTabs)) {
        detTabs[key].classList.toggle("active", key === detView);
        detTabs[key].setAttribute("aria-pressed", key === detView ? "true" : "false");
      }
      detBody.replaceChildren();
      const analysis = analyze(detView === "before" ? input.value : output.value);
      if (!analysis) {
        detBody.appendChild(el("p.det-empty", {},
          detView === "before"
            ? "Paste some text above. The check runs instantly as you type — no button needed."
            : "Press “Humanize my text” first, and the rewritten version gets checked here too."));
        return;
      }
      const m = analysis.metrics;

      detBody.appendChild(el("div.det-top",
        el("div.det-gauge",
          el("span.det-gauge-num", {}, analysis.score + "%"),
          el("span.det-gauge-label", {}, "likely AI-written"),
        ),
        el("div.det-met-grid",
          metricRow("AI phrases spotted", m.phraseHits === 0 ? "none" : String(m.phraseHits), m.phraseHits <= 1),
          metricRow("Sentence rhythm", m.rhythm, m.rhythm === "too short to tell" ? undefined : m.rhythmGood),
          metricRow("Contractions", m.contractions === 0 ? "none" : String(m.contractions), m.contractions > 0 ? true : undefined),
          metricRow("Avg sentence length", m.avgLen + " words", m.avgLen <= 20 ? true : m.avgLen > 26 ? false : undefined),
        ),
      ));

      if (analysis.flags.length) {
        const chips = el("div.det-chips");
        for (const f of analysis.flags.slice(0, 14)) {
          chips.appendChild(el("span.det-chip", {}, f.phrase, f.count > 1 ? el("b", {}, " ×" + f.count) : null));
        }
        detBody.appendChild(el("div.det-block",
          el("h4.det-h", {}, "Phrases that gave it away"),
          chips,
        ));
      } else {
        detBody.appendChild(el("p.det-clean", {}, "No template AI phrases found — that's a good sign."));
      }

      const worst = analysis.sentences.filter((s) => s.score >= 32).slice(0, 4);
      if (worst.length) {
        const list = el("ul.det-sentences");
        for (const s of worst) {
          const level = s.score >= 62 ? "hot" : s.score >= 42 ? "warm" : "mild";
          const li = el("li.det-sentence." + level,
            el("span.det-sent-text", {}, s.text),
            s.flags.length ? el("span.det-sent-flags", {}, "Flagged: " + s.flags.join(", ")) : null,
          );
          list.appendChild(li);
        }
        detBody.appendChild(el("div.det-block",
          el("h4.det-h", {}, "Sentences that stand out most"),
          list,
        ));
      }
    }

    const detector = el("section.detector",
      el("div.det-head",
        el("div.det-head-text",
          el("h3.det-title", {}, "AI-detection check"),
          el("p.det-sub", {}, "Scans for AI-tell phrases, sentence rhythm, contractions and length — live, right here in your browser."),
        ),
        detTabRow,
      ),
      detBody,
    );

    function metaText(t, outWords) {
      const w = countWords(t);
      if (!w) return "0 words. Paste or type anything — essays, posts, emails, applications.";
      return `${w} word${w === 1 ? "" : "s"} in · ${outWords ? outWords + " words out" : "output appears when you press Humanize"}`;
    }

    const copyBtn = el("button.hz-btn.secondary", {
      type: "button",
      onclick: async () => {
        if (!output.value.trim()) { toast("Nothing to copy yet — humanize some text first."); return; }
        try {
          await navigator.clipboard.writeText(output.value);
          toast("Copied. Paste it wherever you need it.");
        } catch {
          output.select();
          document.execCommand && document.execCommand("copy");
          toast("Copied. Paste it wherever you need it.");
        }
      },
    }, "Copy result");
    copyBtn.disabled = !output.value.trim();

    const clearBtn = el("button.hz-btn.ghost", {
      type: "button",
      onclick: () => {
        input.value = ""; output.value = "";
        savedInput = ""; savedOutput = "";
        scoreBefore.textContent = "—"; scoreAfter.textContent = "—";
        meterBefore.set(null); meterAfter.set(null);
        verdictBefore.textContent = "Paste text to see how AI-sounding it reads.";
        verdictAfter.textContent = "";
        inputMeta.textContent = metaText("", 0);
        copyBtn.disabled = true;
        renderDetector();
        try { localStorage.removeItem("plain-spoken-text"); } catch (e) {}
        input.focus();
      },
    }, "Clear");

    const againBtn = el("button.hz-btn.secondary", {
      type: "button",
      onclick: () => runHumanize(true),
    }, "↻ Another version");

    const mainBtn = el("button.hz-btn.primary", {
      type: "button",
      onclick: () => runHumanize(false),
    }, "✍ Humanize my text");

    function runHumanize(fresh) {
      const text = input.value.trim();
      if (!text) {
        toast("Paste some text first, then press Humanize.");
        output.value = "";
        output.placeholder = "Paste text on the left first — then your human version will show up here.";
        return;
      }
      const before = analyze(text);
      const result = humanize(text, currentTone);
      savedOutput = result;
      savedInput = input.value;
      output.value = result;
      const after = analyze(result);
      scoreBefore.textContent = before.score + "%";
      scoreAfter.textContent = after.score + "%";
      meterBefore.set(before.score);
      meterAfter.set(after.score);
      verdictBefore.textContent = verdict(before.score);
      verdictAfter.textContent = verdict(after.score);
      copyBtn.disabled = false;
      inputMeta.textContent = metaText(text, countWords(result));
      renderDetector();
      try { localStorage.setItem("plain-spoken-text", JSON.stringify({ input: savedInput, output: savedOutput, tone: currentTone })); } catch (e) {}
      if (fresh) toast("Here\u2019s a fresh take — every run rewrites it a little differently.");
    }

    input.addEventListener("input", () => {
      savedInput = input.value;
      inputMeta.textContent = metaText(input.value, output.value ? countWords(output.value) : 0);
      // Live detection for whatever is in the box right now.
      const a = analyze(input.value);
      scoreBefore.textContent = a ? a.score + "%" : "—";
      meterBefore.set(a ? a.score : null);
      verdictBefore.textContent = a ? verdict(a.score) : "Paste text to see how AI-sounding it reads.";
      renderDetector();
    });

    // Assemble.
    const leftPanel = el("div.hz-panel",
      el("div.hz-panel-head", el("span.hz-panel-title", {}, "Your text"), inputMeta),
      input,
    );
    const rightPanel = el("div.hz-panel",
      el("div.hz-panel-head", el("span.hz-panel-title", {}, "Sounds like you")),
      output,
      el("div.hz-actions", mainBtn, againBtn, copyBtn, clearBtn),
    );

    const scoreCard = el("div.hz-scores",
      el("div.score-box",
        el("div.score-label", {}, "Before"),
        scoreBefore,
        meterBefore.root,
        verdictBefore,
      ),
      el("div.score-arrow", {}, "→"),
      el("div.score-box.after",
        el("div.score-label", {}, "After"),
        scoreAfter,
        meterAfter.root,
        verdictAfter,
      ),
      el("p.score-disclaimer", {}, "How AI-generated the text reads, on a 0–100 scale. Yours, 100% local, and a careful estimate — not a certified detector."),
    );

    const howto = el("div.howto",
      el("h3", {}, "How it works"),
      el("ul", {},
        el("li", {}, "Swaps stiff AI phrases (“delve into”, “in conclusion”, “leverage”) for plainer words people actually say."),
        el("li", {}, "Uses contractions (don't, it's, we're) instead of formal expansions."),
        el("li", {}, "Varies sentence length and openers so every paragraph doesn't start the same way."),
        el("li", {}, "The AI-detection check scans for 100+ tell-tale phrases, steady sentence rhythm, missing contractions and long sentences — live, as you type."),
        el("li", {}, "Runs entirely on this page. Free forever because there are no servers, no API bills, and no accounts."),
      ),
      el("p.howto-note", {}, "Tip: press “Another version” to get a different rewrite of the same text, then copy the one you like best."),
    );

    const honesty = el("p.honesty",
      {}, "Straight-talk note: the 0–100 score is an explainable estimate built from common AI writing patterns, not a certified AI detector — no tool can guarantee a score, and short texts are especially noisy. Use it as a guide, and use the rewriter to help your own drafts sound like you.");

    wrap.appendChild(el("a.hz-home", { href: "index.html" }, "← Back to the website"));
    wrap.appendChild(el("p.hz-intro", {},
      "Made something with AI and it still sounds like a robot wrote it? Paste it here: it checks how AI-generated the text reads, then rewrites it to sound human. No sign-up, no word limit, no watermark — and your text never uploads anywhere."));
    wrap.appendChild(el("div.hz-label", {}, "Pick how human you want it to sound"));
    wrap.appendChild(toneRow);
    wrap.appendChild(toneNote);
    wrap.appendChild(scoreCard);
    const grid = el("div.hz-grid", leftPanel, rightPanel);
    wrap.appendChild(grid);
    wrap.appendChild(detector);
    wrap.appendChild(howto);
    wrap.appendChild(honesty);

    renderDetector();

    const cardEl = card(options.title ?? "Humanizer", wrap);
    return cardEl;
  },
};

// Persist across re-renders (the engine re-runs blocks after changes).
let currentTone = "natural";
let savedInput = "";
let savedOutput = "";
try {
  const raw = localStorage.getItem("plain-spoken-text");
  if (raw) {
    const d = JSON.parse(raw);
    savedInput = d.input || "";
    savedOutput = d.output || "";
    currentTone = TONE[d.tone] ? d.tone : "natural";
  }
} catch (e) {}

export const css = `
  .humanizer-wrap { display: flex; flex-direction: column; gap: 0.9rem; }
  .hz-home { align-self: flex-start; font-size: 0.9rem; font-weight: 600; color: var(--muted); text-decoration: none; }
  .hz-home:hover { color: var(--accent); text-decoration: underline; text-underline-offset: 3px; }
  .hz-intro { color: var(--muted); font-size: 1.02rem; line-height: 1.55; margin: 0; }
  .hz-label { font-family: var(--display); font-weight: var(--title-weight); font-size: 1.05rem; margin-top: 0.3rem; }
  .tone-row { display: flex; flex-wrap: wrap; gap: 0.5rem; }
  .tone-btn {
    font: 600 0.95rem var(--font); padding: 0.55rem 1rem; border-radius: 999px;
    border: 1px solid var(--line); background: var(--card); color: var(--ink); cursor: pointer;
  }
  .tone-btn:hover { border-color: var(--accent); }
  .tone-btn.active { background: var(--accent); color: var(--on-accent); border-color: var(--accent); }
  .tone-note { color: var(--muted); font-size: 0.92rem; margin: 0; min-height: 1.3em; }

  .hz-scores {
    display: grid; grid-template-columns: 1fr auto 1fr; gap: 0.8rem; align-items: stretch;
    background: color-mix(in srgb, var(--ink) 4%, transparent);
    border: 1px solid var(--line); border-radius: calc(var(--radius) * 2); padding: 1rem;
  }
  .score-box { text-align: center; }
  .score-label { font-size: 0.8rem; color: var(--muted); text-transform: uppercase; letter-spacing: 0.08em; }
  .score-num { display: block; font-family: var(--display); font-weight: var(--title-weight); font-size: 2.4rem; line-height: 1.15; }
  .score-box.after .score-num { color: var(--accent); }
  .score-verdict { font-size: 0.9rem; color: var(--muted); min-height: 1.3em; }
  .score-arrow { align-self: center; font-size: 1.6rem; color: var(--muted); }
  .score-disclaimer { grid-column: 1 / -1; font-size: 0.8rem; color: var(--muted); margin: 0; text-align: center; }

  .meter {
    height: 0.5rem; border-radius: 999px; margin: 0.45rem auto 0.55rem; max-width: 260px;
    background: color-mix(in srgb, var(--ink) 10%, transparent); overflow: hidden;
  }
  .meter-fill { display: block; height: 100%; border-radius: 999px; width: 0%; transition: width 0.35s ease; background: var(--muted); }
  .meter[data-band="low"] .meter-fill { background: light-dark(#2f8a5b, #56d38c); }
  .meter[data-band="mid"] .meter-fill { background: light-dark(#b8860b, #e9c04a); }
  .meter[data-band="high"] .meter-fill { background: light-dark(#c2551f, #f0895a); }
  .meter[data-band="max"] .meter-fill { background: light-dark(#b3261e, #ff7b6e); }

  .detector {
    border: 1px solid var(--line); border-radius: calc(var(--radius) * 2);
    background: var(--card); padding: 1rem 1.1rem 1.15rem; display: flex; flex-direction: column; gap: 0.9rem;
  }
  .det-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 0.8rem; flex-wrap: wrap; }
  .det-head-text { flex: 1 1 260px; min-width: 0; }
  .det-title { font-family: var(--display); font-weight: var(--title-weight); font-size: 1.2rem; margin: 0 0 0.2rem; }
  .det-sub { color: var(--muted); font-size: 0.9rem; margin: 0; line-height: 1.45; }
  .det-tabs { display: inline-flex; border: 1px solid var(--line); border-radius: 999px; padding: 0.2rem; background: color-mix(in srgb, var(--ink) 4%, transparent); }
  .det-tab {
    font: 600 0.88rem var(--font); padding: 0.4rem 0.9rem; border-radius: 999px; border: 0;
    background: transparent; color: var(--muted); cursor: pointer;
  }
  .det-tab.active { background: var(--accent); color: var(--on-accent); }
  .det-body { display: flex; flex-direction: column; gap: 0.9rem; }
  .det-empty { color: var(--muted); font-size: 0.95rem; margin: 0; }
  .det-top { display: grid; grid-template-columns: auto 1fr; gap: 1rem; align-items: center; }
  @media (max-width: 620px) { .det-top { grid-template-columns: 1fr; } }
  .det-gauge {
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    min-width: 130px; padding: 0.7rem 0.9rem; border-radius: var(--radius);
    background: color-mix(in srgb, var(--accent) 8%, transparent); border: 1px solid var(--line);
  }
  .det-gauge-num { font-family: var(--display); font-weight: var(--title-weight); font-size: 2.3rem; line-height: 1.05; }
  .det-gauge-label { font-size: 0.8rem; color: var(--muted); text-align: center; }
  .det-met-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.5rem 1.1rem; }
  @media (max-width: 430px) { .det-met-grid { grid-template-columns: 1fr; } }
  .det-metric { display: flex; justify-content: space-between; align-items: baseline; gap: 0.5rem; border-bottom: 1px dashed var(--line); padding-bottom: 0.3rem; }
  .det-metric-label { font-size: 0.88rem; color: var(--muted); }
  .det-metric-value { font-weight: 700; font-size: 0.92rem; text-align: right; }
  .det-metric-value.good { color: light-dark(#2f8a5b, #56d38c); }
  .det-metric-value.bad { color: light-dark(#b3261e, #ff8a7d); }
  .det-block { display: flex; flex-direction: column; gap: 0.45rem; }
  .det-h { font-size: 0.95rem; font-weight: 700; margin: 0; }
  .det-chips { display: flex; flex-wrap: wrap; gap: 0.4rem; }
  .det-chip {
    font-size: 0.85rem; padding: 0.28rem 0.65rem; border-radius: 999px;
    background: color-mix(in srgb, light-dark(#c2551f, #f0895a) 14%, transparent);
    border: 1px solid color-mix(in srgb, light-dark(#c2551f, #f0895a) 40%, transparent);
  }
  .det-chip b { font-weight: 700; opacity: 0.8; }
  .det-clean { margin: 0; font-size: 0.92rem; color: var(--muted); }
  .det-sentences { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 0.45rem; }
  .det-sentence {
    border-left: 3px solid var(--line); padding: 0.45rem 0.7rem; border-radius: 0 var(--radius) var(--radius) 0;
    background: color-mix(in srgb, var(--ink) 3%, transparent); display: flex; flex-direction: column; gap: 0.25rem;
  }
  .det-sentence.hot { border-left-color: light-dark(#b3261e, #ff7b6e); background: color-mix(in srgb, light-dark(#b3261e, #ff7b6e) 9%, transparent); }
  .det-sentence.warm { border-left-color: light-dark(#c2551f, #f0895a); background: color-mix(in srgb, light-dark(#c2551f, #f0895a) 8%, transparent); }
  .det-sentence.mild { border-left-color: light-dark(#b8860b, #e9c04a); }
  .det-sent-text { font-size: 0.92rem; line-height: 1.5; }
  .det-sent-flags { font-size: 0.8rem; color: var(--muted); }

  @media (prefers-reduced-motion: reduce) { .meter-fill { transition: none; } }

  .hz-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
  @media (max-width: 760px) { .hz-grid { grid-template-columns: 1fr; } }
  .hz-panel { display: flex; flex-direction: column; gap: 0.6rem; min-width: 0; }
  .hz-panel-head { display: flex; justify-content: space-between; align-items: baseline; gap: 0.5rem; flex-wrap: wrap; }
  .hz-panel-title { font-family: var(--display); font-weight: var(--title-weight); font-size: 1.05rem; }
  .hz-meta { font-size: 0.82rem; color: var(--muted); margin: 0; }
  .hz-input, .hz-output {
    width: 100%; box-sizing: border-box; resize: vertical; min-height: 220px;
    font: 1rem/1.6 var(--font); color: var(--ink); background: var(--card);
    border: 1px solid var(--line); border-radius: var(--radius); padding: 0.9rem;
  }
  .hz-input:focus, .hz-output:focus { outline: 2px solid var(--accent); outline-offset: 1px; }
  .hz-output { background: color-mix(in srgb, var(--accent) 6%, var(--card)); }
  .hz-actions { display: flex; flex-wrap: wrap; gap: 0.5rem; }
  .hz-btn {
    font: 700 0.98rem var(--font); padding: 0.75rem 1.25rem; border-radius: var(--radius);
    cursor: pointer; border: 1px solid var(--line); background: var(--card); color: var(--ink);
  }
  .hz-btn.primary { background: var(--accent); color: var(--on-accent); border-color: var(--accent); font-size: 1.05rem; padding: 0.85rem 1.5rem; }
  .hz-btn.primary:hover { filter: brightness(1.07); }
  .hz-btn.secondary:hover { border-color: var(--accent); }
  .hz-btn.ghost { background: transparent; }
  .hz-btn:disabled { opacity: 0.45; cursor: not-allowed; }

  .howto { margin-top: 0.4rem; }
  .howto h3 { font-family: var(--display); font-weight: var(--title-weight); font-size: 1.3rem; margin: 0 0 0.5rem; }
  .howto ul { margin: 0; padding-left: 1.2rem; line-height: 1.6; color: var(--muted); }
  .howto-note { color: var(--muted); margin-top: 0.6rem; }
  .honesty {
    font-size: 0.9rem; color: var(--muted); border-left: 3px solid var(--accent);
    padding: 0.6rem 0.9rem; background: color-mix(in srgb, var(--accent) 6%, transparent); margin: 0;
  }
`;
