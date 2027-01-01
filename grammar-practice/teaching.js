// Teaching uses the original card positions. Looking at an example never records an attempt.
const guides = JSON.parse(document.getElementById("guides").textContent);
const jumpingId = "mt_enj1sMcfOT";
const lessonModes = [["brief","Short","简版"],["steps","Steps","分步"],["deep","Explore","精讲"]];
const timeIds = ["routine","now","past","then"];
const coach = {mode:"deep"};
function resetLesson() {
  Object.assign(coach, {page:0, clue:-1, cell:3, explained:false, recall:false, time:"then"});
}
resetLesson();

function focusWords(card) {
  const [first,last] = card.example;
  return [...(last.includes("[") ? last : first).matchAll(/\[([^\]]+)\]/g)].map(m=>m[1]);
}

function carriesChoice(line, answer) {
  const words = value => " " + value.toLowerCase().replaceAll("’","'").replace(/[^a-z0-9']+/g," ").trim() + " ";
  if (/[a-z0-9]/i.test(answer)) return words(line).includes(words(answer));
  return answer.trim().split(/\s+/).some(mark=>line.includes(mark));
}

// Other models must be equally safe when placed beside this particular question.
// Prefer a different focus, and never show an exercise's completed sentence as a swap.
function compareModels(cards, index) {
  const current = cards[index];
  const focus = focusWords(current).join(" ");
  const safe = cards.map((card,i)=>i).filter(i=>{
    const other = cards[i];
    if (i === index) return false;
    const text = other.example.join(" ").replace(/[\[\]]/g,"");
    return !carriesChoice(text,current.choices[0]);
  });
  safe.sort((a,b)=>Number(focusWords(cards[a]).join(" ")===focus) - Number(focusWords(cards[b]).join(" ")===focus));
  return [index,...safe.slice(0,3)];
}

const jobs = {
  noun:["Names someone or something.","给人或事物起名字。"],
  verb:["Tells what happens or how things are.","说明动作或状态。"],
  adjective:["Gives a quality of a person or thing.","说明人或东西有什么特点。"],
  adverbial:["Adds a detail about when, where or how.","补充时间、地点、方式等细节。"],
  determiner:["Points to or narrows down a noun.","和名词一起说，指明哪一个或谁的。"],
  pronoun:["Stands in for a name or a whole group of words.","接过一个名字或一组名词的工作。"],
  "possessive pronoun":["Stands for an owner’s thing without repeating the thing.","把主人和物品一起代替掉。"],
  preposition:["Introduces a noun group to show a relationship.","带出名词或词组，说明它和别的词的关系。"],
  conjunction:["Joins words or clauses.","连接词或小句。"],
  exclamation:["Shows a strong feeling.","用强烈的语气表达感受。"],
  statement:["Tells you something.","告诉你一件事。"],
  command:["Asks the listener to act.","请听话的人做事。"],
  question:["Asks for an answer.","希望对方回答。"],
  subject:["Names who or what the verb is about.","动词说的是谁或什么。"],
  object:["Receives the action in this example.","在这个例子里接受动作。"],
  main:["A complete message that can stand alone.","能独立表达完整意思的主句。"],
  subordinate:["A clause that depends on another part.","需要依靠其他部分的小句。"],
  clause:["Here you can find a subject and its verb.","这组词里能找到主语和它的动词。"],
  "relative clause":["A little clause that describes a noun.","一个小句，给前面的名词加介绍。"],
  phrase:["Words working together as one unit.","几个词组队，一起做一份工作。"],
  sentence:["A complete message.","一句意思完整的话。"],
  simple:["One independent clause, no dependent clause.","一个独立的主干，没有从句。"],
  compound:["Two or more independent clauses joined together.","至少两个能各自站住的分句连在一起。"],
  complex:["One main clause with at least one dependent clause.","一个主句带一个或多个从句。"],
  "compound-complex":["Two or more main clauses and at least one dependent clause.","至少两个主干，还有从句。"],
  fragment:["A piece left waiting for the rest of the message.","只有一截，读完还想听下文。"],
  active:["The subject does this action.","主语是做这个动作的一方。"],
  passive:["The subject receives this action.","主语受到这个动作的影响。"],
  past:["Look back at something that happened.","回头看之前发生的事。"],
  present:["A fact or habit that is true now.","说现在的情况或习惯。"],
  future:["Look ahead to something still to come.","说以后才发生的事。"],
  progressive:["Look at an action in progress at a particular time.","看某一刻正在进行的动作。"],
  singular:["Just one.","只有一个。"], plural:["More than one.","不止一个。"],
  rule:["Something you have to do.","规定必须做的事。"], possibility:["It could happen, but we are not sure.","有可能，还不能确定。"],
  ability:["Something a person knows how to do.","某人会做的事。"],
  modal:["A helper for possibility, ability, advice or rules.","用来讲可能、本领、建议或要求的小词。"],
  parenthesis:["An extra thought tucked inside.","夹在中间的补充说明。"],
  clear:["There is one clear match for the little word.","只有一个说得通的指向。"],
  ambiguous:["Two readings make sense. Try naming the person.","有两种读法都说得通，试试说出名字。"],
  "word family":["Related words built on a shared part.","有共同词根、意思相关的一家词。"],
  "direct speech":["Someone’s exact words.","说话人的原话。"], prefix:["A piece at the front changes the meaning.","加在词头、能改变意思的一小块。"],
  time:["Tells when.","交代时间。"],place:["Tells where.","交代地点。"],cause:["Explains why.","交代原因。"],
  feeling:["A burst of emotion.","直接说出一种情绪。"],link:["Brings ideas together.","把意思连在一起。"],
  quotes:["A pair of marks around the title of a short work here.","本关用成对的双引号标出短篇标题。"],
  italics:["Sloping letters for a whole work in this style.","本关用倾斜的字体标出整部作品。"],
  simile:["Compares two things with a signal such as like or as.","用像、如同一类的信号来比。"],
  metaphor:["Pictures one thing as another.","把一样东西直接说成另一样。"],
  personification:["Gives a human action to something nonhuman.","让不是人的事物做人的动作。"],
  repetition:["Echoes a word or phrase for effect.","反复说一段话，让它更有力量。"],
  "rhetorical question":["Asks to make you think, without expecting a reply.","用提问引人思考，不等着别人回答。"],
  "question mark":["A curved mark over a dot. The speaker asks a question.","弯钩下有个点，标出问题的结尾。"],
  semicolon:["A dot above a small tail. It can connect closely related clauses.","上点下逗，可以连接紧密相关的独立分句。"],
  colon:["Two dots, one above the other. Expect more detail.","上下两点，后面会有更具体的内容。"],
  ellipsis:["Three dots suggest a voice trailing off here.","三个点，这里表示声音渐渐停住。"]
};

const linkJobs = {
  however:["You expected one result and got a surprise.","结果和先前的预想不同。"],
  instead:["One plan takes the place of another.","原来的办法换成了另一个。"],
  therefore:["The first event explains the result that follows.","前面的原因带来了后面的结果。"],
  then:["The second event follows the first.","先做前一件，再做后一件。"],
  next:["Move to the following step.","从前一步走到后一步。"],
  first:["Begin the sequence.","从第一步开始。"],
  finally:["Finish the sequence.","事情到了收尾的一步。"],
  meanwhile:["Switch scenes while the clock stays still.","换了画面，时间却还在同一刻。"],
  although:["Something happens despite an obstacle.","虽然有阻碍，事情还是发生了。"],
  because:["Introduces the reason for the event.","后面交代为什么。"],
  if:["The result depends on a condition.","引出条件，看它满足后会怎样。"],
  when:["Locates the action in time.","交代事情发生的时间。"],
  and:["Both parts belong in the message.","两边的内容都算。"],
  but:["The next thought goes against an expectation.","后半句出现转折。"],
  so:["Shows the result.","引出前一件事的结果。"]
};

function exampleLine(card) {
  const [source,model] = card.example;
  return (source.includes("___") ? "" : source+" → ") + model;
}

// Keep the model and both explanations together, with no parsing of the lesson text at runtime.
function insight(item,tier,slot) {
  return t(...guides[item.id].levels[tier].examples[slot][2]);
}

// Icons and the illustration change with the kind of clue being investigated.
const iconPaths = {
  basics:"M4 5h16v12H9l-5 4V5z M8 9h8m-8 4h5",
  marks:"M5 8h5v6H5z M5 14q0 4 4 4M14 8h5v6h-5zM14 14q0 4 4 4",
  nouns:"M12 21V8M6 14a5 5 0 1 1 6-7 5 5 0 1 1 6 7q-3 1-6-1-3 2-6 1M8 21h8",
  terms:"M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15M5 9h3m-3 4h3m8-4h3m-3 4h3",
  verbs:"M12 3a9 9 0 1 1-9 9 9 9 0 0 1 9-9M12 7v5l4 2",
  words:"M3 13 14 2h7v7L10 20zM17 6h.1M6 10l7 7",
  clauses:"M9 15l6-6m-3-3 2-2a5 5 0 0 1 7 7l-3 3m-6 4-2 2a5 5 0 0 1-7-7l3-3",
  writing:"M3 21l2-6L17 3a3 3 0 0 1 4 4L9 19l-6 2zM14 6l4 4M5 15l4 4"
};
function icon(key) {
  return `<svg class="mini" viewBox="0 0 24 24" aria-hidden="true"><path d="${iconPaths[key]}"/></svg>`;
}

function unpackRows(card, slot) {
  const [source,model]=card.example;
  // An arrow can mean changing a sentence, naming a part or answering a question.
  // Give the two sides the roles that the learner actually sees.
  const row=(part,role)=>`<p class="pair"><b lang="en">${marked(part)}</b>${esc(role)}</p>`;
  const pair=(a,b)=>row(source,a)+row(model,b);
  if(topic.id==="wh-questions" && level===0) return pair(
    t("Ask about ","想知道")+t(...[["a place.","地点。"],["a number.","数量。"],["a person.","人物。"],["a thing.","是什么。"],["a time.","时间。"]][slot]),
    t("The answer gives that particular detail.","回答正好补上了想知道的那一块。"));
  if(topic.id==="yes-no" || topic.id==="wh-questions") return pair(
    t("Read these words first.","先读这句，找出想问或想答的内容。"),t("Notice which words changed position or form.","再读这一句，看看哪个词换了位置或变了样。"));
  if(topic.id==="complete-sentences") return pair(
    t("Try stopping here. What is missing?","读到这里停一停，有没有什么还没说清楚？"),
    t("The highlighted part completes the thought.","把绿色的部分加回来，再听听意思。"));
  const clean=model.replace(/[\[\]]/g,"");
  if(topic.id===beTopic && level===0) {
    const [who,link,description]=clean.split(/ (am|is|are) /);
    return row(who,t(...[["A group.","他们，好几个人。"],["One van.","那辆面包车，只有一辆。"],["The speaker.","我，正在说话的人。"],["One girl.","她，一个女孩。"],["The listener.","你，正在听我说话的人。"]][slot]))+
      row("["+link+"]",t("A form of be. It joins the two sides.","这是 be 动词的一种形式，负责把左右两边连起来。"))+
      row(description.slice(0,-1),t(...[["Past the expected time.","迟到了。"],["At this place.","在这里。"],["Able to start.","准备好了。"],["Wanting food.","肚子饿了。"],["Good to other people.","待人友善。"]][slot]))+
      row(".",t("A full stop finishes the statement.","说完了，用句号收尾。"));
  }
  if(topic.id==="end-punctuation") {
    if(clean.endsWith("”")) {
      const [ask,reply]=model.split("” “");
      return row(ask+"”",t("The first speaker waits for an answer.","第一位说话的人在等回答，问号在引号里面。"))+
        row("“"+reply,t("The second speaker gives a calm reply.","第二位平静地回答，句号也在引号里面。"));
    }
    const last=clean.slice(-1);
    return row(clean.slice(0,-1),t("Read it aloud without any mark. Listen to your voice.","先不看标点，读出你觉得合适的语气。"))+row("["+last+"]",t(...{
      "!":["A strong feeling or an urgent warning.","在表达强烈感受或紧急提醒。"],
      "?":["A direct question for someone to answer.","在直接问对方一个问题。"],
      ".":["A calm ending to a message or an instruction.","把一句话或一条指令平静地说完。"]
    }[last]));
  }
  const parts=model.split(" → ");
  const second=parts.at(-1);
  if(parts.length>1 && second.startsWith("[") && second.endsWith("]") && topic.group==="terms")
    return row(parts[0],t("Read the whole example.","先看例子，找一找要观察的地方。"))+row(second,t("The name for what you noticed.","用这个名字说出刚才的发现。"));
  if (topic.id==="mt_4-vfMgmCVB" && level===1) {
    const [a,b]=model.split(". ");
    return row(a+".",t("Pause here and imagine what might happen next.","先停一下，想想接下来可能发生什么。"))+
      row(b,t("Read what actually happened. Did you guess right?","再看真正发生的事，和你猜的一样吗？"));
  }
  const cuts=second.split(/(\[[^\]]+\]| ¶ )/).map(x=>x.trim()).filter(Boolean);
  const label=t(...{
    basics:["What makes the words work together?","这些词是怎样拼成一句话的？"],
    terms:["What job does the highlighted part do?","绿色部分叫什么？它在句子里做什么？"],
    verbs:["Find the subject and the time of the action.","指一指主角，再说说事情发生在什么时候。"],
    marks:["Try reading aloud with a different pause or tone.","换个地方停一停，或换一种语气，再念一遍。"],
    nouns:["Which person or thing do you picture?","想一想，这里说的是谁，或者哪样东西？"],
    words:["Point to the word that the highlight goes with.","找出跟绿色部分搭配的词，把它们一起读出来。"],
    clauses:["Which parts make sense on their own?","哪一段能独立讲完一件事？哪一段还需要别的词？"],
    writing:["How are the two ideas connected?","前后的意思是怎样连起来的？"]
  }[topic.group]);
  const pieces=cuts.map(part=>part==="¶"?`<small>${t("New paragraph","另起一段")}</small>`:`<span lang="en">${marked(part)}</span>`).join("");
  const start=parts.length>1 ? row(parts[0],t("Start from this clue.","从这里的线索开始。")):"";
  return start+`<div class="pieces">${pieces}</div><p>${label}</p>`+
    `<p>${t("Read the full line again. This time, put the parts back together.","把小块再连起来，不停顿地读一遍。")} <b lang="en">${marked(second)}</b></p>`;
}

function block(title,body,attr="") {
  return `<details ${attr}><summary>${esc(title)}</summary><div class="extra">${body}</div></details>`;
}

function steps(list) {
  return `<ol class="method">${list.map(([title,body])=>`<li><div><h4>${esc(title)}</h4><p>${body}</p></div></li>`).join("")}</ol>`;
}

function switchBar() {
  return `<div class="reading" role="group" aria-label="${t("Example detail","讲解方式")}">${lessonModes.map(([id,en,zh])=>
    `<button type="button" data-mode="${id}" aria-pressed="${coach.mode===id}">${t(en,zh)}</button>`).join("")}</div>`;
}

function jumpingCard() {
  const stories=jumpingStories(), current=stories[coach.time];
  const past=["past","then"].includes(coach.time);
  const lines = (past ? ["past","then"] : ["routine","now"]).map(k=>{
    const s=stories[k];
    return `<p>${s.tense}<b lang="en">He ${s.verb} ${s.when}.</b></p>`;
  }).join("");
  const chunks=[["He",t("This means Bunny.","他，指这只小兔。")],...current.chunks,[".",t("The statement ends here.","陈述结束，写句号。")]];
  return `<p class="try">${t("Pick a time. What happens to jump?","点一个时间，看看同一只小兔的 jump 怎么变。")}</p>
    <div class="time-tabs" role="group" aria-label="${t("Time","时间")}">${timeIds.map(k=>`<button data-time="${k}" aria-pressed="${coach.time===k}">${stories[k].tab}</button>`).join("")}</div>
    <div class="scene" data-view="${coach.time}" aria-live="polite">${jumpArt}<div>
      <b>${current.tense}</b>
      <strong lang="en">He <mark>${current.verb}</mark> <span class="clock">${current.when}</span>.</strong>
      <p>${current.caption}</p></div></div>
    ${coach.mode==="brief"?"":steps(current.steps)}
    ${coach.mode!=="deep"?"":`<div class="contrast"><h4>${past?t("One day, two views","同样是昨天，为什么有两种说法？"):t("A habit or right now?","每天都跳，和眼下正在跳一样吗？")}</h4>${lines}</div>
      ${block(t("Read in small pieces","把例句拆开读"),chunks.map(([w,v])=>`<p class="pair"><b lang="en">${w}</b>${v}</p>`).join(""))}
      ${block(current.why,current.note)}
      ${coach.time==="past"?"":block(t(...guides[jumpingId].question),t(...guides[jumpingId].answer))}`}`;
}

function isJumping(card) {
  return card.example[1] === "He [was jumping] at eight yesterday morning.";
}

function modelLabel(card) {
  const model=card.example[1].replace(/[\[\]]/g,"");
  if(topic.id===beTopic && level===0) return model.split(" ").slice(0,-1).join(" ");
  if(topic.id==="end-punctuation") return "";
  const key=focusWords(card).join(" … ");
  return key.length<=15 && /^[A-Za-z0-9]/.test(key) ? key : "";
}

function cardFace(card) {
  const [source,model] = card.example;
  const preview = !source.includes("___") && topic.id!=="end-punctuation";
  const answer = marked(model).replace(/ ¶ /g,'<br><span class="turn">¶</span> ');
  return `${preview?`<div class="source" lang="en">${marked(source)} <span aria-hidden="true">↓</span></div>`:""}<strong lang="en">${answer}</strong>`;
}

function explainedExample(index,review) {
  const cards=topic.levels[level].cards;
  const guide=guides[topic.id];
  const teaching=guide.levels[level];
  const record=round.records[index];
  const order=compareModels(cards,index);
  const active=order[coach.page] ?? index;
  const card=cards[active];
  const focus=focusWords(card).join(" ");
  const caption=teaching.examples[active][1];
  const specific=insight(topic,level,active);
  const compare=order.find(j=>j!==active && focusWords(cards[j]).join(" ")!==focus) ?? order.find(j=>j!==active);
  const counterpart=cards[compare];
  const otherNote=teaching.examples[compare][1];
  const look=t(...teaching.look);
  const groups = {
    basics:t("Read it out loud","开口读一读"),verbs:t("Who does what, and when?","谁在做，什么时候做？"),
    nouns:t("Who or what is it?","说的是谁或什么？"),words:t("Look at the neighbours","看看旁边的词"),
    terms:t("What job does it do?","在这里做什么工作？"),marks:t("Read the pauses","听听哪里要停"),
    writing:t("Picture the scene","想一想画面"),clauses:t("Find the main idea","先找主要意思")
  };
  const special = isJumping(cards[index]);
  const lab = !review && demoFor(topic,level,index);
  const variant = lab && lab[swap];
  const alt = !lab?"":`<div class="more-demo"><button type="button" class="swap" data-action="swap">${t("Swap the sentence","换个例子看变化")} ↻</button>
    ${variant?`<div class="experiment" aria-live="polite"><b lang="en">${esc(variant[0])}</b>${lang==="zh"?esc(variant[1]):""}</div>`:""}</div>`;
  const showBe = topic.id===beTopic && level===0 && (review||record.hinted||record.attempts.length);
  const table=showBe?`<div class="be-row"><span>I <b>am</b></span><span>He / She / It <b>is</b></span><span>You / We / They <b>are</b></span></div>`:"";
  const intro=`<div class="lesson-head"><h3><span>1</span>${t("Look first","先看例句")}</h3>${switchBar()}</div>`;
  if(special) return `<section class="example">${intro}${jumpingCard()}</section>`;
  const question = t(...guide.question);
  const questionAnswer = t(...guide.answer);
  const labels=order.map(n=>modelLabel(cards[n]));
  const nav = `<div class="model-tabs" role="group" aria-label="${t("Switch examples","切换例句")}">${order.map((n,k)=>{
    const label=labels[k];
    const name=label && labels.indexOf(label)===labels.lastIndexOf(label) ? label :
        (k===0?t("Our example","本题例句"):t("Compare ","对照 ")+k);
    return `<button type="button" data-model="${k}" aria-pressed="${n===active}">${esc(name)}</button>`;
  }).join("")}</div>`;
  const pieces = unpackRows(card,active);
  const compareText = `<div class="contrast"><h4>${t("What changes?","换个例子，哪里变了？")}</h4>
    <p><b lang="en">${marked(exampleLine(counterpart))}</b>${esc(lang==="zh"?otherNote:insight(topic,level,compare))}</p>
    <button class="to-model" data-model="${order.indexOf(compare)}">${t("Show the steps","看看这句怎么想")} →</button></div>`;
  const details = block(t("Read in small pieces","把例句拆开读"),pieces)+block(question,esc(questionAnswer));
  const guideSteps = [
    [topic.id===beTopic && level===0 ? t("Who are we describing?","先看看说的是谁") : groups[topic.group], esc(look)],
    [t("Why this part?","这里为什么这样写？"), esc(specific)],
    [t("Say it from memory","试着自己说一遍"),`<button class="recall" data-action="recall" aria-pressed="${coach.recall}" lang="en">${coach.recall ? marked(exampleLine(card)):esc(exampleLine(card).replace(/\[[^\]]+\]/g,"____"))}</button>
      <small>${coach.recall?t("Tap to cover it again.","点一下，再遮住。"):t("Say what is missing. Tap the line to check.","把缺的部分说出来，点句子核对。")}</small>`]
  ];
  return `<section class="example">${intro}${nav}
    <div class="scene" aria-live="polite"><div class="glyph" aria-hidden="true">${icon(topic.group)}</div><div>
      ${cardFace(card)}<p class="note">${esc(lang==="zh"?caption:coach.mode==="brief"?specific:t(...topic.name))}</p>
    </div></div>
    ${coach.mode==="brief"? (lang==="zh"?`<p class="short-note">${esc(specific)}</p>`:""):steps(guideSteps)}
    ${coach.mode==="deep"?compareText+details:""}${table}${alt}</section>`;
}

// The puzzle is always the original card. Changes to the teaching panel are independent.
function readPuzzle(card) {
  if(isJumping(card)) return [
    ["They",t("Here “they” refers to a group of people.","谁在笑？They 是他们，这里有好几个人。")],
    ["laughing",t("A form of be goes before laughing to show an action in progress.","laugh 是笑。laughing 前面要有 be 的一种形式，合起来说正在笑。")],
    ["at noon yesterday",t("Picture a photo taken at twelve in the middle of the day before today.","at noon 是在中午，yesterday 是昨天。想象昨天中午的照片。")]
  ];
  if(card.text==="We washed the apples. ___ we sliced them.") return [
    ["We washed the apples.",t("Imagine the apples under the tap. What has already happened?","水龙头下，苹果已经洗过了。")],
    ["we sliced them.",t("What does them stand for? Do we still have the same fruit?","them 指那些苹果。两件事都做了，想想哪件在前。")]
  ];
  if(topic.id===beTopic && level===0) {
    const [who,rest]=card.text.split(" ___ ");
    return [[who,t("Who is being described? Are you talking about yourself, the listener or someone else?","这里说的是自己、听话的人，还是别人或东西？")],
      [rest,t("This part tells us how or where. The gap is the bridge to the subject.","这里在说状态或位置。空格需要一个小词把它和主角连起来。")]];
  }
  if (card.text==="___!") return [["!",t("Who is joining you for the meal? Leave a pause for their name.","想请谁来一起吃饭？喊名字的时候，别忘了停一下。")]];
  const look=t(...guides[topic.id].levels[level].look);
  const bits=card.text.split(/___| → | ¶ | · | \/ /).map(s=>s.trim()).filter(s=>/[a-z0-9]/i.test(s));
  return bits.map((s,i)=>{
    if (/\byesterday\b|\blast (night|year|week|month)\b/i.test(s))
      return [s,t("Think back to a time that has passed. Is this a whole event or a moment inside it?","回到过去想一想。这里说的是整件事，还是其中某一刻？")];
    if (/\b(?:every (?:day|morning)|daily|often)\b/i.test(s))
      return [s,t("Imagine ticking a calendar each time. How often does it happen?","每发生一次，就在日历上打个勾。这样的事常发生吗？")];
    if (/\bright now\b/i.test(s)) return [s,t("Freeze the scene right now. What is happening?","把眼前的画面定住。这一刻，什么事正在发生？")];
    if (/\b(?:tomorrow|next week)\b/i.test(s)) return [s,t("Has this time arrived yet?","这个时间到了吗？在日历上往后找找看。")];
    if (topic.id==="mt_2l06snztdP" && i) return [s,t("Say just the very first sound. Ignore the spelling for a moment.","暂时不看拼写，慢慢念，听第一个音。")];
    if (topic.id==="wh-questions" && !level && s.includes("At three")) return [s,t("What kind of information does the clock give you?","三点钟。看看钟面，它能告诉你什么？")];
    if (topic.id==="yes-no" && level===2) return [s,t("Read the subject and main action together. Skip the description for a moment.","把主角和主要动作连在一起读，暂时跳过中间的描述。")];
    return [s,i===0?look:t(...{
      verbs:["Read back to see who the verb belongs to.","读回去，看看这个动词应该和谁搭档。"],
      marks:["What does the next voice or thought add?","听听后面是谁在说，接着说了什么。"],
      clauses:["Can this part stand on its own?","把这一段单独读出来，意思完整吗？"],
      terms:["Which name describes what you found?","用哪个名称能说出刚才的发现？"],
      words:["Read the words on both sides of the gap together.","把空格前后的词连在一起读读看。"],
      writing:["Think about how the second idea connects to the first.","想想后面的内容和前面有什么联系。"],
      nouns:["Which person or thing do these words describe?","这些词在说谁，或什么东西？"],
      basics:["Read the sentence aloud. What information do you still need?","读一读，想想还差哪一块信息。"]
    }[topic.group])];
  });
}

function questionLine(card,record) {
  const parts=readPuzzle(card);
  const selected=parts[coach.clue];
  const answers=card.text.split("___").length===3 ? card.choices[0].split(/\s+/) : [card.choices[0]];
  let at=0, text="", next=0;
  const gap = s=>esc(s).replaceAll("___",()=>record.solved?`<mark>${esc(answers[next++])}</mark>`:'<span class="blank">___</span>');
  for(const [i,[word]] of parts.entries()) {
    const pos = card.text.indexOf(word,at);
    if(pos<0) continue;
    text += gap(card.text.slice(at,pos)) + `<button type="button" data-clue="${i}" aria-controls="clue-copy" aria-pressed="${coach.clue===i}">${esc(word)}</button>`;
    at=pos+word.length;
  }
  const translation = isJumping(card) && lang==="zh"?"<p>昨天中午，他们正在笑。</p>":"";
  return `<div class="puzzle"><p class="stem" lang="en">${text}${gap(card.text.slice(at))}</p>${translation}
    ${parts.length?`<div class="clue" id="clue-copy" role="status">${selected?esc(selected[1]):t("Tap underlined words for a clue.","点点虚线上的词，找一找线索。")}</div>`:""}</div>`;
}

function correction(card,wrong) {
  const k=wrong.toLowerCase().replaceAll("’","'");
  const id=topic.id;
  if(isJumping(card)) return wrong==="was"
    ? t("You found the past! “He was” fits one bunny. Look at “they”. Which past form fits a whole group?","你找对了过去的时间！小兔一个人说 He was。照片里是 They，好几个人。再找一个能和他们搭档的过去式。")
    : t("“They are” works for a group right now. Check “yesterday” at the end. How would you take “are” back in time?","你找对了“他们”！They are 适合眼下的动作。再看句末的 yesterday，回到昨天要把 are 变成什么？");
  if(card.text==="We washed the apples. ___ we sliced them.") return wrong==="Instead"
    ? t("Instead replaces a plan. Did we give up washing the apples, or did we do both things?","Instead 在说换了一个办法。我们放弃洗苹果了吗？两件事是不是都做了？")
    : t("However introduces a surprise. Is slicing the clean fruit surprising, or is it the next action?","However 表示出乎意料。苹果洗好以后切开，是意料之外，还是顺着做下去？");
  const be = {
    am:["“Am” follows “I” when you talk about yourself.","am 和 I 搭档，用来说自己。"],
    is:["Use “is” for one person or thing, such as “she” or “a bike”.","is 常跟 he、she、it 或单个事物搭档。"],
    are:["Use “are” with “you”, “we” and “they”.","are 常跟 you、we、they 搭档。"],
    was:["“Was” can describe one person or thing in the past.","was 可以说过去的我、他、她或一个东西。"],
    were:["Use “were” with “you”, “we” or “they” in the past.","were 可以说过去的你、我们或他们。"]
  };
  const end = {
    ".":["A full stop can close a calm message or instruction.","句号可以收住平静的陈述或指令。"],
    "?":["A question mark asks the reader for a reply.","问号说明在向听话人提问。"],
    "!":["An exclamation mark adds strong feeling or urgency.","感叹号可以表现强烈感受或紧迫。"],
    ",":["A comma gives a short break inside a sentence.","逗号表示句子中的短暂停顿。"],
    ":":["A colon can introduce an explanation or list.","冒号能引出解释或清单。"],
    ";":["A semicolon can balance whole thoughts or separate complex list items.","分号可以连接意思相关的完整句子或隔开复杂的清单项目。"],
    "—":["A dash can mark a sudden break or frame extra information.","破折号可以让话突然停住，也能围住补充信息。"],
    "…":["Three dots can let a voice trail off.","省略号能让说话的声音渐渐停下。"]
  };
  const shortWords = {
    who:["Asks you to name a person.","在问谁。"],what:["Asks for information about a thing or action.","在问什么。"],
    when:["Asks for a time.","在问时间。"],where:["Asks about a place.","在问地点。"],
    why:["Asks for a reason.","在问原因。"],"how many":["Asks you to count.","在问数量。"]
  };
  const meaning = id==="wh-questions" && level===0 ? shortWords :
    id===beTopic || id===jumpingId || id==="mt_mkDqmejLMw" || id==="mt_u7Jxjjatkh" ? be :
    topic.group==="marks" || id==="end-punctuation" ? end :
    id==="mt_4-vfMgmCVB" || id==="mt_wq-1OJ_8s5" || id==="mt_uvILgZq9HN" ? linkJobs : jobs;
  const n=card.choices.indexOf(wrong);
  if (id==="mt_VMS3kDQ8sA" && card.text==="___!") return wrong.includes(",") ?
    t("You left a pause after Let’s. Say Let’s eat in one breath, then call the person.","你在 Let’s 后面停了。请把 Let’s eat 一口气说完，再喊名字。") :
    t("Without a pause, Grandma sounds like the food. Where would you pause to invite her?","不停一下，听起来像要把奶奶吃掉。想邀请奶奶吃饭，应该在哪里停一下？");
  let check=t(...card.hint);
  if(id==="mt_of2GggtxFl") {
    return wrong.split(" ").length<2?t("These words have run together. Tap once for each word and leave room between them.","两个词挤在一起了。一个词拍一下，在两拍之间留空。"):
      t("A space has cut into a word. Try putting its letters back together.","这个空格切进单词里了。试着把同一个词里的字母拼回去。");
  }
  if(id==="mt_2l06snztdP" && /^(an|a)$/.test(k)) {
    const sound=card.text.split("___")[1].trim().split(" ")[0].replace(/[^a-z]/gi,"");
    return (k==="a"?t("A goes before a consonant sound.","a 用在辅音开头的词前。"):t("An goes before a vowel sound.","an 用在元音开头的词前。"))+t(" Listen to the start of "," 再念念紧挨着的 ")+sound+t(".","，听第一个音。");
  }
  if(Object.hasOwn(meaning,k)) return t(...meaning[k])+" "+check;
  if(card.choices[0].toLowerCase().replace(/[^a-z0-9]/g,"")===k.replace(/[^a-z0-9]/g,"") && /[a-z]/.test(k)) {
    return t("Check the spacing, capitals and small marks in “","看看「")+wrong+t("”. ","」的空格、大小写和标点位置。")+check;
  }
  return t("Check “","看看「")+wrong+t("”. ","」。")+(n===1 ? check : t(...guides[id].levels[level].look));
}

function reviewJump() {
  const cells = [["He","is"],["They","are"],["He","was"],["They","were"]];
  const [who,verb]=cells[coach.cell];
  const time=coach.cell<2?"now":"at noon yesterday";
  const descriptions=[
    ["He is laughing in the photo we’re taking now. Pair he with is.","他现在正在笑。He 和 is 搭档。"],
    ["Change the subject to a group. Use are with they now.","他们现在正在笑。主角换成他们，is 变成 are。"],
    ["Move he is into the past with was.","昨天中午，他正在笑。回到昨天，is 变成 was。"],
    ["Move they are into the past with were. Laughing stays the same.","昨天中午，他们正在笑。are 变成 were，laughing 保持不变。"]
  ];
  return `<div class="transfer"><h4>${t("Change the people or the time","换主角，换时间，哪个词跟着变？")}</h4>
    <p>${t("Move across to change who, down to change when.","横着换主角，竖着换时间。点一格，读一读。")}</p>
    <div class="four">${cells.map(([s,v],i)=>`<button data-cell="${i}" aria-pressed="${i===coach.cell}">
      <small>${i<2?t("Now","现在"):t("Yesterday at noon","昨天中午")}</small>${s} ${v}</button>`).join("")}</div>
    <div aria-live="polite"><b lang="en">${who} <mark>${verb}</mark> laughing ${time}.</b><p>${t(...descriptions[coach.cell])}</p></div></div>`;
}

function afterAnswer(card,index) {
  if(isJumping(card)) return reviewJump();
  const current=round.records[index];
  const choices=round.options[index];
  const previous=card.choices.indexOf(current.attempts.at(-2));
  const idx=coach.explained===false?(previous>0 ? previous : 1):coach.explained;
  const choice=card.choices[idx];
  const reason=idx===0?t(...card.why):correction(card,choice);
  return `<div class="transfer"><h4>${t("Why this choice?","另外两个选项呢？")}</h4>
    <p>${t("Pick a choice to compare. Your star is safe.","点选项，看它为什么合适或哪里不对。星星不会丢。")}</p>
    <div class="reflect">${choices.map((j,i)=>`<button data-compare="${j}" aria-pressed="${idx===j}">${"ABC"[i]} · ${j===0?"✓":"×"}</button>`).join("")}</div>
    <div aria-live="polite"><b lang="en">${esc(choice)}</b><p>${esc(reason)}</p></div></div>`;
}
