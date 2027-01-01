import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const read = name => fs.readFileSync(name, "utf8");
const html = read("grammar-practice.html");
const scripts = [
  "skills/grammar-adventures/engine.js", "grammar-practice/bank.js",
  "grammar-practice/library.js", "grammar-practice/rounds.js",
  "grammar-practice/jumping.js", "grammar-practice/teaching.js", "grammar-practice/app.js"
];
for (const file of [...scripts, "grammar-practice/style.css", "grammar-practice/teaching.css"]) {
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
const demosJSON = html.match(/<script id="demos" type="application\/json">(.+?)<\/script>/s)[1];
const maps = fs.existsSync("subject-maps/source.json") ? "subject-maps/" : "";
const nodes = JSON.parse(read(maps + "source.json")).topics.filter(
  n => n.subject === "English" && n.domain === "Grammar & Punctuation");
const { topics, levels, newRound, restoreRound, score, advance, GrammarEngine, demos, demoFor, pickStarter, groups, findTopics } = vm.runInNewContext(
  scripts.slice(0, 4).map(read).join("\n") +
  "\n({topics,levels,newRound,restoreRound,score,advance,GrammarEngine,demos,demoFor,pickStarter,groups,findTopics})",
  {document:{getElementById: id => ({textContent:id==="demos" ? demosJSON : embedded})}}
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
// Exercise the same entry handler used on page load, before any buttons are clicked.
const app = read("grammar-practice/app.js");
const entry = app.slice(app.indexOf("function openTopic("), app.indexOf("function selectLevel("));
for (const hash of ["", "#games", "#library", "#library/basics", "#library/verbs", "#yes-no/easy"]) {
  const route = vm.runInNewContext(entry + `
    let topic, browsing = false, group = "basics", level;
    const search = {}, levelIds = ["easy", "medium", "hard"];
    const render = () => {}, selectLevel = i => { level = i };
    openTopic(true);
    ({ browsing, group, id: topic?.id, level });
  `, { topics, groups, location: {hash} });
  const direct = hash === "#yes-no/easy";
  assert.equal(route.browsing, !direct, hash);
  assert.equal(route.id, direct ? "yes-no" : undefined, hash);
  assert.equal(route.level, direct ? 0 : undefined, hash);
  assert.equal(route.group, hash === "#library/verbs" ? "verbs" : "basics");
}
assert.equal(Object.keys(demos).length, 8);
for (const node of Object.keys(demos)) {
  const item = topics.find(t=>t.node===node);
  assert(item);
  for(let tier=0;tier<3;tier++) {
    item.levels[tier].cards.forEach((card,i)=>{
      const variants = demoFor(item, tier, i);
      assert(variants.length >= 2);
      variants.forEach(bilingual);
      if (item.id === "wh-questions" && tier === 0) {
        const word = card.example[0].match(/^\[([^\]]+)\]/)[1];
        assert(variants.every(([sentence]) => sentence.startsWith(word + " ")));
      }
    });
  }
}
assert(!/id="(arcade|to-games)"|class="switcher"/.test(html));
assert.equal(findTopics("terms","be 动词")[0].id,"mt_ay0qkGj0jg");
const yesNo = topics.find(t => t.id === "yes-no");
for (let tier = 0; tier < 3; tier++) {
  yesNo.levels[tier].cards.forEach((_,i) => {
    const variants = demoFor(yesNo,tier,i);
    variants.forEach(bilingual);
    assert(variants.every(([question]) => /^(Is|Are|Can|Does|Did) .+\?$/.test(question)));
  });
}
assert.notEqual(pickStarter("yes-no", id=>id!=="yes-no"), "yes-no");
for (let i = 0; i < 100; i++) {
  const chosen = pickStarter("yes-no", id=>id==="complete-sentences");
  assert(!["yes-no","complete-sentences"].includes(chosen));
  assert(topics.some(t=>t.id===chosen));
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
const normalize = text => text.toLowerCase().replaceAll("’", "'").replace(/\s+/g, " ").trim();
function containsAnswer(text, answer) {
  const words = value => " " + normalize(value).replace(/[^a-z0-9']+/g, " ").trim() + " ";
  if (/[a-z0-9]/i.test(answer)) return words(text).includes(words(answer));
  return normalize(answer).split(" ").some(mark => text.includes(mark));
}
const apples = topics.find(t => t.id === "mt_4-vfMgmCVB").levels[1].cards
  .find(c => c.text === "We washed the apples. ___ we sliced them.");
assert(apples && apples.choices[0] === "Then");
assert(!/\bthen\b|washed the pears|next →/i.test([...apples.example, ...apples.note, ...apples.ask, apples.text].join(" ")));
assert(!/接着|然后|下一步/.test(apples.note[1] + apples.ask[1]));
let migrations = 0;
let swaps = 0;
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
    for (const [slot, card] of cards.entries()) {
      for (const field of ["note", "ask", "hint", "why"]) bilingual(card[field]);
      assert.equal(card.choices.length, 3);
      assert.equal(new Set(card.choices.map(choice => choice.trim())).size, 3);
      assert.equal(card.example.length, 2);
      assert(card.example.every(s => s.length));
      assert(card.example.join("").includes("["));
      const answer = card.choices[0];
      for (const line of card.example) {
        const plain = line.replace(/[\[\]]/g, "");
        assert(!containsAnswer(plain, answer), `Example gives away ${answer} in ${line}`);
        assert.notEqual(normalize(plain), normalize(card.text.replace("___", answer)));
      }
      for (const [sentence] of demoFor(topic, level, slot) || []) {
        assert(!containsAnswer(sentence, answer), `Swap gives away ${answer} in ${sentence}`);
        swaps++;
      }
      if (card.previousChoices) {
        const legacy = newRound(cards);
        const [right, wrong] = card.previousChoices;
        legacy.records[slot] = {attempts: [wrong, right], hinted: true};
        const resumed = restoreRound(legacy, cards).records[slot];
        assert.deepEqual(Array.from(resumed.attempts), [card.choices[1], answer]);
        assert(resumed.solved && resumed.hinted);
        legacy.records[slot].attempts = [wrong];
        assert(!restoreRound(legacy, cards).records[slot].solved);
        migrations++;
      }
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
      assert.equal(round.view, "practice");
      for (let i = 0; i < cards.length; i++) {
        const id = round.order[i];
        assert.equal(round.example,id);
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
      const fresh = restoreRound(null, cards);
      assert.equal(fresh.view, "practice");
      assert.equal(fresh.example, fresh.order[0]);
      const migrated = restoreRound({...fresh,view:"examples",example:0}, cards);
      assert.equal(migrated.view,"practice");
      assert.equal(migrated.example, migrated.order[0]);
    }
  }
}
assert.equal(examples.size, 1140);
assert.equal(questions.size, 1140);
assert(migrations > 0 && swaps >= 300);
console.log(`PASS: distinct answers across ${questions.size} pairs and ${swaps} swaps. Restored ${migrations} legacy choice sets.`);
assert.equal(advanced, 380);
console.log("PASS: 75 mapped topics + 1 extra, 8 integrated demos, 3 levels, 1,140 worked examples and 1,140 questions. All 380 hard pairs include clause cues.");
console.log("PASS: shuffle boundaries, retries, hints, 4/5 threshold, review, resuming, invalid records and standalone files.");

// Render the actual example and puzzle templates without a browser or external dependencies.
const guideJSON = html.match(/<script id="guides" type="application\/json">(.+?)<\/script>/s)[1];
assert.deepEqual(JSON.parse(guideJSON), JSON.parse(read("grammar-practice/guides.json")));
const payload = {catalog:embedded, demos:demosJSON, guides:guideJSON};
const ui = vm.runInNewContext(
  scripts.slice(0,-1).map(read).join("\n") + "\n" +
  app.slice(0,app.indexOf("function readRound(")) +
  app.slice(app.indexOf("function choiceButtons("), app.indexOf("function nextTopic(")) + `
  ({
    guides, compareModels, isJumping, coach, exampleLine, timeIds, resetLesson,
    start(id,tier,language) {
      topic=topics.find(t=>t.id===id);
      level=tier;
      lang=language;
      round=newRound(topic.levels[tier].cards);
      return round;
    },
    show(slot) {
      resetLesson();
      round.index=round.order.indexOf(slot);
      return topic.levels[level].cards[slot];
    },
    example: (slot,review=false)=>explainedExample(slot,review),
    render: ()=>practiceContent(topic.levels[level].cards),
    story: ()=>jumpingStories()[coach.time],
  })`, {
    document:{getElementById:id=>({textContent:payload[id]}),querySelector:()=>null},
    location:{search:"?lang=zh"}, URLSearchParams
  }
);
let comparisonCount=0, illustrated=0;
assert.deepEqual(Object.keys(ui.guides).sort(),Array.from(topics,t=>t.id).sort());
for (const item of topics) {
  const guide=ui.guides[item.id];
  bilingual(guide.question);
  bilingual(guide.answer);
  assert.equal(guide.levels.length,3);
  for(const [tier,{cards}] of item.levels.entries()) {
    const lesson=guide.levels[tier];
    bilingual(lesson.look);
    assert.equal(lesson.examples.length,5);
    for (const language of [0,1]) {
      assert.equal(new Set(lesson.examples.map(e=>e[2][language])).size,5,
        "Each worked example needs a distinct explanation in "+item.id+"/"+tier);
    }
    for(const language of ["zh","en"]) {
      const session=ui.start(item.id,tier,language);
      for (const [slot,card] of cards.entries()) {
        const where=[item.id,tier,slot,language].join("/");
        ui.show(slot);
        const [model,caption,explanation]=lesson.examples[slot];
        assert.equal(model,card.example[1],where);
        assert.match(caption,/[\u3400-\u9fff]/u,where);
        bilingual(explanation);
        const answer=card.choices[0];
        const before=JSON.stringify(session);
        for (const mode of ["brief","steps","deep"]) {
          ui.coach.mode=mode;
          const view=ui.render();
          assert(!/undefined|NaN|\[object Object\]/.test(view),where);
          assert.match(view,/data-clue="0"/,where);
          assert.match(view,/data-action="next" disabled/,where);
          assert.equal(view.includes('class="method"'),mode!=="brief",where);
          assert.equal(view.includes('class="contrast"'),mode==="deep",where);
          assert(!view.includes('class="transfer"'),where);
        }
        if(ui.isJumping(card)) {
          illustrated++;
          for (const time of ui.timeIds) {
            ui.coach.time=time;
            const story=ui.story();
            assert.equal(story.steps.length,3);
            assert(!containsAnswer("He "+story.verb+" "+story.when,answer));
            assert(ui.example(slot).includes('data-view="'+time+'"'));
          }
        } else {
          const options=ui.compareModels(cards,slot);
          assert.equal(options[0],slot);
          assert(options.length>=2 && options.length<=4,where);
          for (const [page,i] of options.entries()) {
            ui.coach.page=page;
            ui.coach.recall=page%2===1;
            const view=ui.example(slot);
            assert.match(view,/class="recall"/,where);
            assert(view.includes('data-model="'+page+'" aria-pressed="true"'),where);
            assert(!/undefined|NaN|\[object Object\]/.test(view),where);
            assert(!containsAnswer(ui.exampleLine(cards[i]).replace(/[\[\]]/g,""),answer),where);
            if(/[a-z0-9]/i.test(answer)){
              const [,translation,why]=lesson.examples[i];
              const locale=language==="zh"?1:0;
              for (const note of [translation,why[locale],lesson.look[locale],guide.answer[locale]]) {
                assert(!containsAnswer(note,answer),where+" gives away "+answer+" in "+note);
              }
            }
            if(language==="zh" && i!==slot) comparisonCount++;
          }
        }
        assert.equal(JSON.stringify(session),before,where);
        const wrong=card.choices[1];
        session.records[slot]=GrammarEngine.answer(session.records[slot],wrong,answer);
        assert.match(ui.render(),/data-action="next" disabled/,where);
        session.records[slot]=GrammarEngine.answer(session.records[slot],answer,answer);
        const solved=ui.render();
        assert(!solved.includes('data-action="next" disabled'),where);
        assert.match(solved,/class="transfer"/,where);
        assert(!solved.includes('class="blank"') && !solved.includes('undefined'),where);
        assert.match(ui.example(slot,true),/<details/,where);
      }
    }
  }
}
assert.equal(illustrated,2);
console.log(`PASS: bilingual teaching and review for all 1,140 cards in 3 reading modes, ${comparisonCount} safe comparisons and four illustrated time views.`);
