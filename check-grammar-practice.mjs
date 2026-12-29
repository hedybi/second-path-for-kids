import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const read = name => fs.readFileSync(name, "utf8");
const html = read("grammar-practice.html");
const scripts = [
  "skills/grammar-adventures/engine.js", "grammar-practice/bank.js",
  "grammar-practice/rounds.js", "grammar-practice/app.js"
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
const { topics, levels, newRound, restoreRound, score, advance, GrammarEngine } = vm.runInNewContext(
  scripts.slice(0, 3).map(read).join("\n") +
  "\n({topics,levels,newRound,restoreRound,score,advance,GrammarEngine})"
);
const bilingual = pair => {
  assert.equal(pair.length, 2);
  assert(/[a-z]/i.test(pair[0]));
  assert(/[\u3400-\u9fff]/u.test(pair[1]));
};
assert.deepEqual(Array.from(topics, t => t.id), ["yes-no", "wh-questions", "complete-sentences", "end-punctuation"]);
assert.deepEqual(Array.from(levels, level => level.ages), ["5–8", "9–11", "12–15"]);
const questions = new Set();
const examples = new Set();
const clause = /\b(that|who|where|what|why|whether|when|before|if|because|although)\b/i;
let advanced = 0;
for (const [index, topic] of topics.entries()) {
  bilingual(topic.name);
  const module = index < 2 ? "question-words" : "sentence-punctuation";
  assert(read(`skills/grammar-adventures/${module}.html`).includes("grammar-practice.html?lang=zh#" + topic.id));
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
assert.equal(examples.size, 60);
assert.equal(questions.size, 60);
assert.equal(advanced, 20);
console.log("PASS: 4 topics, 3 levels, 60 worked examples and 60 questions. All 20 hard pairs include clause cues.");
console.log("PASS: shuffle boundaries, retries, hints, 4/5 threshold, review, resuming, invalid records and standalone files.");
