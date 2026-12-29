// Preserve the four original routes and storage keys. Each map node has one
// primary practice route. Yes/no questions remain a separate companion lesson.
const groups = {
  basics: ["Sentence basics", "句子基础", "Aa"],
  nouns: ["Nouns & pronouns", "名词与代词", "N"],
  verbs: ["Verbs & tenses", "动词与时态", "V"],
  words: ["Word choices", "词性与用词", "Ab"],
  clauses: ["Phrases & clauses", "短语与从句", "&"],
  marks: ["Punctuation", "标点符号", "?!"],
  writing: ["Writing & flow", "写作与衔接", "¶"],
  terms: ["Grammar terms", "语法术语", "A–Z"]
};
const games = [
  ["question-words", "Yes/no & Wh-questions", "一般疑问句与特殊疑问句", "5–6", "Wh", "Where is the rabbit?"],
  ["sentence-punctuation", "Sentences & punctuation", "完整句子与标点", "5–8", "?!", "The puppy runs."],
  ["agreement", "Subject–verb agreement", "主谓一致与第三人称单数", "6–7", "+s", "She likes apples."],
  ["sentence-agreement", "Agreement in sentences", "句子中的一致关系", "8–10", "⇄", "They pack their bags."],
  ["plurals-and-possessives", "Plurals & possessives", "名词复数与所有格", "8–9", "’s", "The girls’ bikes."],
  ["simple-tenses", "Past, present & future", "一般过去、现在与将来时", "8–9", "–ed", "We walked home."],
  ["standard-verb-forms", "Standard verb forms", "标准英语动词形式", "8–9", "V", "I have seen a fox."],
  ["progressive-tenses", "Progressive tenses", "进行时态", "9–10", "ing", "It is raining."]
].map(([slug, en, zh, age, icon, sample]) => ({
  name: [en, zh], age, icon, sample,
  url: "https://hedybi.github.io/second-path-for-kids/skills/" +
    (slug === "agreement" ? "subject-verb-agreement/game.html" : "grammar-adventures/" + slug + ".html")
}));

// Store the common bilingual teaching text once per level in the offline file.
function unpackLevel({ rule, goal, cards }) {
  return { goal, cards: cards.map(({ model, text, choices, hint }) => {
    const answer = text.replace("___", choices[0]);
    return {
      example: [model.replace(/\[[^\]]+\]/, "___"), model],
      note: rule, ask: goal, text, choices, hint: hint || rule,
      why: [`“${answer}” ${rule[0]}`, `「${answer}」${rule[1]}`]
    };
  }) };
}
const catalog = JSON.parse(document.getElementById("catalog").textContent);
for (const { node, group, label, practice, levels } of catalog) {
  if (practice) {
    Object.assign(topics.find(item => item.id === practice), { node, group, label });
  } else {
    topics.push({ id: node, node, group, label, name: label, levels: levels.map(unpackLevel) });
  }
}
Object.assign(topics.find(item => item.id === "yes-no"), { group: "basics", bonus: true });

const searchAliases = {
  "yes-no": "一般问句 是非问句 yes or no yes/no questions",
  "wh-questions": "特殊问句 wh questions wh-questions who when why how",
  "complete-sentences": "什么是句子 什么是完整的句子 句子片段 what is a sentence sentence fragments",
  "end-punctuation": "句首大写 英文标点符号 句号 问号 感叹号 句末标点 question mark full stop exclamation mark period",
  "mt_ntqNLHsj5n": "列举 英文标点符号 英语标点符号 标点符号 comma",
  "mt_AfIzLRvMgW": "附加问句 反义疑问句 反意疑问句 tag questions",
  "mt_YQ64pzcLDl": "定语从句 关系代词 relative pronouns",
  "mt_u7Jxjjatkh": "三单 单三 第三人称单数 third person singular"
};
function normalizeQuery(text) {
  return text.normalize("NFKC").toLowerCase().replace(/[\s/–—\-.,，。、]+/g, "");
}
const indexByTopic = new Map(topics.map(item => [
  item.id, [...item.name, ...(item.label || []), ...groups[item.group].slice(0, 2), searchAliases[item.id] || ""]
    .map(normalizeQuery)
]));
function findTopics(group, query) {
  const term = normalizeQuery(query);
  return topics.filter(item => term
    ? indexByTopic.get(item.id).some(label => label.includes(term))
    : item.group === group);
}
