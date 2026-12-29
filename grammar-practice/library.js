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
// Store the common bilingual teaching text once per level in the offline file.
function unpackLevel({ rule, goal, note: tip, cards }) {
  return { goal, cards: cards.map(({ model, text, choices, previousChoices, note, hint, reason }) => {
    const answer = text.replace("___", choices[0]);
    const explanation = reason || rule;
    return {
      example: [model.replace(/\[[^\]]+\]/, "___"), model],
      note: note || tip || rule, ask: goal, text, choices, previousChoices, hint: hint || rule,
      why: [`“${answer}” ${explanation[0]}`, `「${answer}」${explanation[1]}`]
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
  "mt_ay0qkGj0jg": "be 动词 be verbs verb to be am is are am/is/are was were have has had",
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

// Each topic has one game. A concrete prompt leads, the formal map title is
// still available for search. Advanced levels keep their own rule and task.
const beTopic = "mt_ay0qkGj0jg";
const starters = [beTopic, "yes-no", "wh-questions", "complete-sentences", "end-punctuation",
  "mt_of2GggtxFl", "mt_u7Jxjjatkh", "mt_18qkgxr_-T", "mt_VY3rBq8RyP", "mt_uM6q_KBWKy"];
const friendly = {
  "yes-no": ["Can you answer yes or no?", "能用 Yes 或 No 回答吗？"],
  "wh-questions": ["What do you want to find out?", "想知道什么？选对开头的词！"],
  "complete-sentences": ["Is the idea complete?", "一句话说完了吗？"],
  "end-punctuation": ["Which mark goes at the end?", "该用句号、问号，还是感叹号？"],
  [beTopic]: ["Am, is or are?", "谁和 am、is、are 做搭档？"],
  "mt_u7Jxjjatkh": ["She runs. They run.", "她跑、他们跑，哪个要加 s？"],
  "mt_of2GggtxFl": ["Where does the space go?", "空格该放在哪里？"],
  "mt_18qkgxr_-T": ["One cat, two cats", "一只猫，两只猫，哪里变了？"],
  "mt_VY3rBq8RyP": ["In, on or under?", "在里面、上面，还是下面？"],
  "mt_uM6q_KBWKy": ["Which letter needs a capital?", "哪个字母要大写？"],
  "mt_yBJyCfhtem": ["What can you see or touch?", "什么东西看得见、摸得着？"],
  "mt_2NfIKEYdbm": ["Whose is it?", "这是谁的东西？"],
  "mt_bn5ggh84qD": ["How many? Whose?", "有几个？是谁的？"],
  "mt_Of-WsrRQ8B": ["Yesterday, every day or tomorrow?", "昨天、每天，还是明天？"],
  "mt_mkDqmejLMw": ["What’s happening now?", "现在正在做什么？"],
  "mt_YXVQaufkKO": ["How can we ask for both?", "两样都要，怎么说？"],
  "mt_2l06snztdP": ["Which sound comes first?", "第一个音怎么读？"],
  "mt_ntqNLHsj5n": ["Where does the list pause?", "说到哪儿该停一下？"]
};
const demos = JSON.parse(document.getElementById("demos").textContent);
// Swapping the demonstration must never turn it into the worked solution.
function demoFor(item, tier, index = 0) {
  const card = item.levels[tier].cards[index];
  const [source, model] = card.example;
  const answer = card.choices[0];
  if (item.id === "yes-no") {
    const questions = demos.mt_6lHBTwQPrS;
    if (tier === 0) {
      if (model.startsWith("[Can]")) {
        return [["Can she dance?", "她会跳舞吗？"], ["Can the rabbit hop?", "兔子会跳吗？"]];
      }
      return [questions[0][0], ["Are the rabbits in the garden?", "兔子们在花园里吗？"]];
    }
    return [questions[4][0], ["Did Mia like the apples?", "米娅喜欢刚才那些苹果吗？"]];
  }
  if (item.id === "wh-questions" && tier === 0) {
    const examples = demos.mt_6lHBTwQPrS;
    const word = source.match(/^\[([^\]]+)\]/)[1];
    return {
      Who: [examples[1][0], examples[4][2]],
      What: [examples[1][1], examples[4][1]],
      Where: [examples[2][0], examples[0][1]],
      When: [examples[2][1], ["When is the party over?", "聚会什么时候结束？"]],
      "How many": [["How many apples are there?", "有几个苹果？"], ["How many cats can you see?", "你能看到几只猫？"]]
    }[word];
  }
  if (item.id === "end-punctuation") {
    const examples = demos.mt_N8CpN1EJrP;
    const variants = [
      examples[2],
      [...examples[4], ["What a jump!", "跳得真高啊！"], ["Hurry up!", "快一点！"]],
      [["I wonder why the bird flew away.", "我好奇小鸟为什么飞走了。"],
       ["How glad I am that you came!", "你来了，我真高兴！"],
       ["Do you know where Jo went?", "你知道乔去哪儿了吗？"]]
    ][tier];
    return variants.filter(([sentence]) => !answer.includes(sentence.at(-1))
      && !model.replace(/[\[\]]/g, "").includes(sentence));
  }
  const lesson = {
    "wh-questions": [1, 4, 0], "complete-sentences": [0, 1, 1],
    "mt_u7Jxjjatkh": [0, 1, 2], "mt_2NfIKEYdbm": [3, 4, 3],
    "mt_bn5ggh84qD": [0, 1, 2], "mt_Of-WsrRQ8B": [0, 4, 3],
    [beTopic]: [0, 0, 4], "mt_mkDqmejLMw": [0, 1, 4]
  }[item.id];
  if (!lesson) return null;
  // One more context keeps at least two safe swaps when filtering a short lesson.
  const extra = {
    "mt_2NfIKEYdbm": [["I lost my key.", "我弄丢了自己的钥匙。"], ["The two shops sell fruit.", "这两家店卖水果。"], ["Leo found his boots.", "利奥找到了自己的靴子。"]],
    "mt_bn5ggh84qD": [["The hen’s egg is warm.", "这只母鸡的蛋是温热的。"], ["The twins’ room is tidy.", "双胞胎的房间很整洁。"], ["The mice’s tails are long.", "老鼠们的尾巴很长。"]],
    "mt_Of-WsrRQ8B": [null, ["We watched a film last night.", "我们昨晚看了一部电影。"]],
    [beTopic]: [null, ["I didn’t see the sign.", "我没看见那块牌子。"], ["She has eaten lunch.", "她吃过午饭了。"]],
    "mt_mkDqmejLMw": [["We are baking a cake.", "我们正在烤蛋糕。"]]
  }[item.id]?.[tier];
  const variants = [...(item.id === beTopic && tier === 0
    ? demos.mt_u7Jxjjatkh[3] : demos[item.node][lesson[tier]])];
  if (extra) variants.push(extra);
  const tokens = text => " " + text.toLowerCase().replaceAll("’", "'").replace(/[^a-z0-9']+/g, " ").trim() + " ";
  const safe = variants.filter(([sentence]) => tokens(sentence) !== tokens(model) && !tokens(sentence).includes(tokens(answer)));
  return safe.length ? safe : null;
}

function titleFor(item, tier) {
  if (tier === 0 && friendly[item.id]) return friendly[item.id];
  return item.name;
}

// Skip unfinished rounds when drawing a fresh opening puzzle. Pick another
// topic on the next visit. The fallback resumes a round if all are underway.
function pickStarter(previous, busy) {
  const choices = starters.filter(id => id !== previous);
  const free = choices.filter(id => !busy(id));
  const available = free.length ? free : choices;
  return available[Math.floor(Math.random() * available.length)];
}

