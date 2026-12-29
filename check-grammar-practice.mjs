import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const read = name => fs.readFileSync(name, "utf8");
const html = read("grammar-practice.html");
const scripts = [
  "skills/grammar-adventures/engine.js", "grammar-practice/bank.js",
  "grammar-practice/library.js", "grammar-practice/rounds.js", "grammar-practice/app.js"
];
for (const file of [...scripts, "grammar-practice/style.css"]) {
  assert(html.includes(read(file)), `Rebuild the practice page after changing ${file}`);
}
if (fs.existsSync("subject-maps/source.json")) {
  for (const directory of ["dist", "deliverables"]) {
    assert.equal(read(directory + "/grammar-practice.html"), html);
  }
}
assert(!/<script[^>]+src=|<link[^>]+rel="stylesheet"/.test(html));
new vm.Script(scripts.map(read).join("\n"));
const embedded = html.match(/<script id="catalog" type="application\/json">(.+?)<\/script>/s)[1];
const maps = fs.existsSync("subject-maps/source.json") ? "subject-maps/" : "";
const nodes = JSON.parse(read(maps + "source.json")).topics.filter(
  n => n.subject === "English" && n.domain === "Grammar & Punctuation");
const { topics, levels, newRound, restoreRound, score, advance, GrammarEngine, games, groups, findTopics } = vm.runInNewContext(
  scripts.slice(0, 4).map(read).join("\n") +
  "\n({topics,levels,newRound,restoreRound,score,advance,GrammarEngine,games,groups,findTopics})",
  {document:{getElementById: () => ({textContent:embedded})}}
);
const bilingual = pair => {
  assert.equal(pair.length, 2);
  assert(/[a-z]/i.test(pair[0]));
  assert(/[\u3400-\u9fff]/u.test(pair[1]));
};
assert.deepEqual(Array.from(topics.slice(0,4), t => t.id), ["yes-no", "wh-questions", "complete-sentences", "end-punctuation"]);
assert.deepEqual(Array.from(levels, level => level.ages), ["5–8", "9–11", "12–15"]);
assert.equal(nodes.length, 75);
assert.equal(topics.length, 76);
assert.equal(new Set(topics.map(t => t.id)).size, topics.length);
assert.deepEqual(Array.from(topics.filter(t => !t.bonus), t => t.node).sort(), nodes.map(n=>n.id).sort());
assert.equal(Object.keys(groups).length, 8);
assert.equal(games.length, 8);
assert.equal(new Set(games.map(g => g.url)).size, 8);
for (const game of games) {
  const local = game.url.split("second-path-for-kids/")[1];
  if (local === "skills/subject-verb-agreement/game.html") {
    assert(read("subject-maps.html").includes(game.url));
  } else {
    assert(fs.existsSync(local), local);
  }
}
for (const item of topics) {
  assert(groups[item.group]);
  for (const title of [...item.name, ...(item.label || [])]) {
    assert(findTopics("basics", title).includes(item),title);
  }
}
assert.equal(findTopics("verbs", "一般疑问句")[0].id, "yes-no");
assert(findTopics("verbs", "特殊疑问句").some(t => t.id === "wh-questions"));
assert.deepEqual(Array.from(findTopics("verbs", "疑问句"), t => t.id), ["yes-no", "wh-questions", "mt_AfIzLRvMgW"]);
assert.equal(findTopics("verbs", "定语从句")[0].id, "mt_YQ64pzcLDl");
assert.equal(findTopics("verbs", "n0suchxyz").length, 0);
const questions = new Set();
const examples = new Set();
const clause = /\b(that|who|where|what|why|whether|when|before|if|because|although|which|whose|while|after|as|unless|until|since|than|by the time)\b/i;
let advanced = 0;
for (const [index, topic] of topics.entries()) {
  bilingual(topic.name);
  const module = index < 2 ? "question-words" : "sentence-punctuation";
  if (index < 4) assert(read(`skills/grammar-adventures/${module}.html`).includes("grammar-practice.html?lang=zh#" + topic.id));
  assert.equal(topic.levels.length, 3);
  for (const [level, { cards, goal }] of topic.levels.entries()) {
    bilingual(goal);
    assert.equal(cards.length, 5);
    for (const card of cards) {
      for (const field of ["note", "ask", "hint", "why"]) bilingual(card[field]);
      assert.equal(card.choices.length, 3);
      assert.equal(new Set(card.choices.map(choice => choice.trim())).size, 3);
      assert.equal(card.example.length, 2);
      assert(card.example.every(s => s.length));
      assert(card.example.join("").includes("["));
      assert(!questions.has(card.text), "Duplicate exercise: " + card.text);
      assert(!examples.has(card.example.join(" ")), "Duplicate example: " + card.example[1]);
      if (index >= 4) {
        assert(card.text.includes("___") && card.example[0].includes("___"));
        assert(!/[{}|]/.test(JSON.stringify(card).replace(/^\{|\}$/g,"")));
        assert.notEqual(card.text.replace("___",card.choices[0]), card.example[1].replace(/[\[\]]/g,""));
      }
      questions.add(card.text);
      examples.add(card.example.join(" "));
      if (level === 2) {
        assert.match(card.example[1], clause);
        assert.match(card.text + " " + card.choices[0], clause);
        advanced++;
      }
    }

    // Exercise every possible boundary between two rounds, including a reload mid-answer.
    for (let last = 0; last < cards.length; last++) {
      let round = newRound(cards, last);
      assert.notEqual(round.order[0], last);
      assert.equal(new Set(round.order).size, 5);
      round.view = "practice";
      for (let i = 0; i < cards.length; i++) {
        const id = round.order[i];
        const [answer, wrong] = cards[id].choices;
        advance(round);
        assert.equal(round.index, i);
        if (i < last) {
          if (i % 2) round.records[id].hinted = true;
          else round.records[id] = GrammarEngine.answer(round.records[id], wrong, answer);
          advance(round);
          assert.equal(round.index, i);
        }
        const copy = restoreRound(JSON.parse(JSON.stringify(round)), cards);
        assert.equal(JSON.stringify(copy), JSON.stringify(round));
        round = copy;
        round.records[id] = GrammarEngine.answer(round.records[id], answer, answer);
        advance(round);
        assert.equal(round.index, i + 1);
      }
      const result = score(round);
      assert.equal(round.view, "summary");
      assert.equal(result.independent, 5 - last);
      assert.equal(result.review.length, last);
      assert.equal(result.offerNext, last <= 1);
      const restored = restoreRound(JSON.parse(JSON.stringify(round)), cards);
      assert.equal(score(restored).independent, result.independent);
      restored.records[round.order[1]] = GrammarEngine.fresh();
      assert.equal(restoreRound(restored, cards).index, 1);
      assert.equal(restoreRound({ ...round, order: [0,0,1,2,3] }, cards).index, 0);
      assert.equal(restoreRound(null, cards).view, "examples");
    }
  }
}
assert.equal(examples.size, 1140);
assert.equal(questions.size, 1140);
assert.equal(advanced, 380);
console.log("PASS: 75 mapped topics + 1 extra, 8 games, 3 levels, 1,140 worked examples and 1,140 questions. All 380 hard pairs include clause cues.");
console.log("PASS: shuffle boundaries, retries, hints, 4/5 threshold, review, resuming, invalid records and standalone files.");
