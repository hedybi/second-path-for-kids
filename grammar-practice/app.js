const $ = selector => document.querySelector(selector);
const all = selector => document.querySelectorAll(selector);
const activity = $("#activity");
const prefix = "second-path-grammar-v1:";
const languageKey = "second-path-map-language";
const themeKey = "second-path-map-theme";
const levelIds = ["easy", "medium", "hard"];
const progress = new Map();
let saved = true;

function read(key) {
  try { return localStorage.getItem(key); }
  catch { saved = false; return null; }
}

function write(key, value) {
  try { localStorage.setItem(key, value); }
  catch { saved = false; }
}

const langParam = new URLSearchParams(location.search).get("lang");
let lang = (["zh", "en"].includes(langParam) ? langParam : read(languageKey)) === "zh" ? "zh" : "en";
const t = (en, zh) => lang === "zh" ? zh : en;
const esc = text => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const marked = text => esc(text).replace(/\[([^\]]+)\]/g, "<mark>$1</mark>");
let topic, level, round;

let group = "basics";
let browsing = false;
let lastPlayed = read(prefix + "last");
let swap = -1;
let reviewing = null;
const search = $("#library-search");

function readRound(item, tier) {
  const key = item.id + "/" + levelIds[tier];
  if (progress.has(key)) return progress.get(key);
  try { return JSON.parse(read(prefix + key)); } catch { return null; }
}

function hasWork(data) {
  return Array.isArray(data?.records) && data.records.some(r => r?.attempts?.length || r?.hinted);
}

function drawQuest() {
  const previous = topic?.id || read(prefix + "draw");
  const id = pickStarter(previous, key => {
    const item = topics.find(t => t.id === key);
    const data = readRound(item, 0);
    return hasWork(data) && data.index < item.levels[0].cards.length;
  });
  write(prefix + "draw", id);
  topic = topics.find(item => item.id === id);
  group = topic.group;
  browsing = false;
  search.value = "";
  selectLevel(0, true);
}

function openTopic(initial = false) {
  const [id, slug] = location.hash.slice(1).split("/");
  // Only a specific quest link starts a round. The landing page and old
  // #games and #library bookmarks all open the picker without drawing a card.
  const item = topics.find(item => item.id === id || item.node === id);
  if (!item) {
    browsing = true;
    if (Object.hasOwn(groups, slug)) {
      group = slug;
      search.value = "";
    }
    render();
    return;
  }
  topic = item;
  group = topic.group;
  browsing = false;
  const levelId = levelIds.includes(slug) ? slug : read(prefix + topic.id);
  selectLevel(Math.max(0, levelIds.indexOf(levelId)), initial);
}

function selectLevel(index, redraw = false, restartCompleted = true) {
  level = index;
  swap = -1;
  resetLesson();
  reviewing = null;
  const key = topic.id + "/" + levelIds[level];
  const data = readRound(topic, level);
  const cards = topic.levels[level].cards;
  round = restoreRound(data, cards);
  if ((round.index === cards.length && (redraw || restartCompleted)) || (redraw && !hasWork(round))) {
    const previous = round.view === "summary" ? round.order.at(-1) : Number(read(prefix + "first:" + key) ?? -1);
    round = newRound(cards, previous);
  }
  if (!hasWork(round)) write(prefix + "first:" + key, round.order[0]);
  progress.set(key, round);
  render();
}

function remember() {
  lastPlayed = topic.id;
  write(prefix + "last", topic.id);
  write(prefix + topic.id, levelIds[level]);
}

function updateUrl(push = false) {
  const url = new URL(location.href);
  if (url.searchParams.has("lang")) url.searchParams.set("lang", lang);
  url.hash = browsing ? "library/" + group : topic.id + "/" + levelIds[level];
  try {
    if (push) history.pushState(null, "", url);
    else history.replaceState(null, "", url);
  } catch {}
}

function showNavigation() {
  $("#directory").hidden = !browsing;
  $(".layout").hidden = browsing;
  $("#title").textContent = t("Grammar Quest", "小兔语法闯关");
  $("#intro").textContent = browsing
    ? t("Pick a quest, then solve five puzzles to earn stars!", "先选一关，再看例句、答题集星星！")
    : t("Try a new sentence for each star!", "先看例句，再试新句，集齐 5 颗星！");
  document.title = (browsing ? $("#title").textContent : t(...topic.name)) + " · Second Path for Kids";
  $(".quest-tools").setAttribute("aria-label", t("Quest controls", "闯关选项"));
  $("#to-library").hidden = browsing && !topic;
  $("#to-library").textContent = browsing ? t("← Back to quest", "← 返回闯关") : t("▦ Choose a quest", "▦ 选关");
  $("#shuffle").textContent = t("↝ Surprise me", browsing ? "↝ 随机选一关" : "↝ 随机换一关");
  const last = topics.find(item => item.id === lastPlayed);
  const tier = last ? Math.max(0, levelIds.indexOf(read(prefix + last.id))) : 0;
  const pending = last && readRound(last, tier);
  $("#resume").hidden = !hasWork(pending) || pending.index >= last.levels[tier].cards.length ||
    (last === topic && tier === level);
  if (!$("#resume").hidden) {
    $("#resume").href = "#" + last.id + "/" + levelIds[tier];
    $("#resume").textContent = t("Continue · ", "继续上次 · ") + t(...titleFor(last, tier)) + " →";
  }
  if (browsing) showDirectory();
}

$("#to-library").addEventListener("click", () => {
  if (!topic) return;
  browsing = !browsing;
  render();
  updateUrl();
  if (browsing) search.focus({ preventScroll: true });
  else focusActivity();
});
$("#shuffle").addEventListener("click", () => {
  const fromPicker = browsing;
  drawQuest();
  updateUrl(fromPicker);
  focusActivity();
});

function directoryTiles() {
  const matches = findTopics(group, search.value);
  const searching = Boolean(normalizeQuery(search.value));
  $("#clear-search").hidden = !search.value;
  for (const button of all("[data-group]")) {
    button.setAttribute("aria-pressed", String(!searching && button.dataset.group === group));
  }
  const heading = searching ? t("Search results", "搜索结果") : t(...groups[group]);
  const count = matches.filter(item => !item.bonus).length;
  const bonus = matches.length - count;
  $("#matches").textContent = heading + " · " +
    (count ? t(count + (count === 1 ? " topic" : " topics"), count + " 个知识点") : "") +
    (bonus ? (count ? " + " : "") + t("1 extra", "1 项加练") : "") +
    (!matches.length ? t("No matches", "没有找到") : "");
  $("#cards").innerHTML = matches.map(item => {
    const tag = item.bonus ? t("Extra", "加练") : t(...groups[item.group]);
    const pair = item.levels[0].cards[0].example;
    const model = (item.id === "wh-questions" ? pair[0] : pair[1]).replace(/[\[\]]/g, "");
    const [before, after] = model.split(" → ");
    const sample = after && /[.!?]$/.test(after) ? after : before.replace(/^noun · | · cat$/g, "");
    const status = read(prefix + item.id);
    const title = item.id === beTopic ? t("Am, is or are?", "be 动词 · am / is / are") : t(...item.name);
    const route = item.id === beTopic ? item.id + "/easy" : item.id;
    return `<a class="tile" href="#${route}" data-topic="${item.id}">
      <span class="tile-top"><b>${tag}</b><span aria-hidden="true">${status ? "↻" : "→"}</span></span>
      <strong>${esc(title)}</strong>
      <small lang="en">${esc(sample)}</small></a>`;
  }).join("") || `<p>${t("Try a shorter word like “verb”, or choose a group.", "试试搜「动词」这样短一点的词，或选一个主题。")}</p>`;
}

function showDirectory() {
  $("#groups-title").innerHTML = t("Browse by theme", "按主题选关") +
    '<span class="swipe">' + t("Swipe for more →", "左右滑动看更多 ↔") + '</span>';
  $("#groups").innerHTML = Object.entries(groups).map(([id, labels]) => {
    const count = catalog.filter(row => row.group === id).length;
    return `<button data-group="${id}"><i aria-hidden="true">${labels[2]}</i>${t(...labels)}<small>${count}</small></button>`;
  }).join("");
  search.placeholder = t("Try be or questions", "试试 be 动词、疑问句");
  search.setAttribute("aria-label", search.placeholder);
  $("#search-button").textContent = t("Search", "搜索");
  $("#clear-search").textContent = t("Clear", "清空");
  directoryTiles();
  const strip = $("#groups");
  const active = $("#groups [aria-pressed=true]");
  if (active && strip.scrollWidth > strip.clientWidth) {
    strip.scrollLeft = active.offsetLeft - (strip.clientWidth - active.offsetWidth) / 2;
  }
}

$("#groups").addEventListener("click", event => {
  const button = event.target.closest("button[data-group]");
  if (!button) return;
  group = button.dataset.group;
  search.value = "";
  directoryTiles();
  updateUrl();
  button.scrollIntoView({ block: "nearest", inline: "nearest" });
});
search.addEventListener("input", directoryTiles);
$("#find").addEventListener("submit", event => {
  event.preventDefault();
  directoryTiles();
  const result = $("#cards a");
  if (result) result.focus();
});
$("#clear-search").addEventListener("click", () => {
  search.value = "";
  directoryTiles();
  search.focus();
});

function displaySettings() {
  const theme = document.documentElement.dataset.theme;
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  $('meta[name="theme-color"]').content = theme === "dark" ? "#090d0b" : "#ffffff";
  $("#themes").setAttribute("aria-label", t("Appearance", "显示模式"));
  for (const button of all("[data-theme-choice]")) {
    const mode = button.dataset.themeChoice;
    const label = mode === "dark" ? t("Dark", "深色") : t("Light", "浅色");
    button.setAttribute("aria-label", label);
    button.title = label;
    button.querySelector("b").textContent = label;
    button.setAttribute("aria-pressed", String(mode === theme));
  }
  for (const button of all("[data-lang]")) {
    button.setAttribute("aria-pressed", String(button.dataset.lang === lang));
  }
  $("#back").textContent = $("#mobile-back").textContent = t("← English map", "← 返回英语图谱");
  showNavigation();
  if (browsing) return;
  $("#level-heading").textContent = t("Choose a level", "选难度");
  $("#age-note").textContent = t("Ages are a guide. Start anywhere and switch at any time.",
    "年龄仅供参考。零基础可以从简单开始，随时换档。");
  $("#levels").innerHTML = levels.map((item, i) =>
    `<button data-level="${i}" aria-pressed="${level === i}">${t(...item.name)}
      <small>${t("Ages " + item.ages, "约" + item.ages + "岁")}</small>
    </button>`).join("");
}

// A question and its worked example always come from the same shuffled card.
function renderTrail(cards) {
  const won = round.records.filter(r => r.solved).length;
  $("#trail").innerHTML = `<span>${t("Stars earned", "本关星星")} <b>${won} / ${cards.length}</b></span>
    <div class="stars" aria-hidden="true">${round.order.map(i =>
      `<i class="${round.records[i].solved ? "lit" : ""}">★</i>`).join("")}</div>`;
}


function choiceButtons(card, index, record) {
  const last = record.attempts.at(-1);
  const symbols = {
    ".": t("Full stop", "句号"), "?": t("Question mark", "问号"), "!": t("Exclamation mark", "感叹号"),
    ",": t("Comma", "逗号"), ":": t("Colon", "冒号"), ";": t("Semicolon", "分号"),
    "—": t("Dash", "破折号"), "…": t("Ellipsis", "省略号"),
    "(": t("Opening bracket", "左括号"), ")": t("Closing bracket", "右括号")
  };
  const marks = card.choices.every(value => value.trim().split(/ +/).every(mark => Object.hasOwn(symbols, mark)));
  const short = card.choices.every(v => v.length <= 8 && !v.includes(" "));
  const classes = marks ? "choices marks" : short ? "choices short" : "choices";
  return `<div role="group" aria-labelledby="prompt" class="${classes}">
    ${round.options[index].map((option, position) => {
      const value = card.choices[option];
      const selected = value === last;
      const status = selected ? (record.solved ? "correct" : "wrong") : "";
      const badge = selected ? (record.solved ? "✓" : "×") : "ABC"[position];
      const accessible = marks ? `aria-label="${value.trim().split(/ +/).map(mark => symbols[mark]).join(", ")}"` : "";
      return `<button class="choice ${status}" data-option="${option}" ${accessible} ${record.solved ? "disabled" : ""}>
        <b aria-hidden="true">${badge}</b><span lang="en">${esc(value)}</span>
      </button>`;
    }).join("")}
  </div>`;
}

function practiceContent(cards) {
  const index = round.order[round.index];
  const card = cards[index];
  const record = round.records[index];
  const solved = record.solved;
  const last = round.index + 1 === cards.length;
  const attempted = record.attempts.length > 0;
  const help = record.hinted || attempted;
  const message = solved ? t("★ You earned a star!", "★ 答对啦！收下一颗星") :
    attempted ? t("Try again", "再试一次") : t("A clue", "小提示");
  const guide = t("Pick an answer. Get it right to move on.", "选一个答案，做对了才能进入下一题哦！");
  const next = last ? t("See results", "查看结果") : t("Next question", "下一题");
  const response = solved ? t(...card.why) : attempted ? correction(card,record.attempts.at(-1)) : t(...card.hint);
  return `<div class="spread">${explainedExample(index,false)}
    <section class="exercise" aria-labelledby="turn" tabindex="-1"><h3 id="turn"><span>2</span>${t("Your turn","轮到你啦")}</h3>
    <div id="prompt">
      <p class="task">${esc(t(...card.ask))}</p>
      ${questionLine(card,record)}
    </div>
    ${choiceButtons(card, index, record)}
    ${help ? `<div class="feedback ${solved ? "good" : ""}" tabindex="-1" role="status">
      <strong class="feedback-title">${message}</strong>
      ${esc(response)}</div>` : `<p class="instruction">${guide}</p>`}
    <div class="actions">
      <div class="assist">
        ${!help ? `<button data-action="hint">${t("Hint", "给我提示")}</button>` : ""}
      </div>
      <button class="primary" data-action="next" ${solved ? "" : "disabled"}>${next} →</button>
    </div>
    ${solved?afterAnswer(card,index):""}
    </section></div>`;
}

function nextTopic() {
  const related = findTopics(topic.group, "");
  return related[(related.indexOf(topic) + 1) % related.length];
}

function summaryContent(cards) {
  const { independent, review, offerNext } = score(round);
  const next = levels[level + 1];
  const invite = offerNext && next;
  let message = t("Try the examples below, then see how you do in a new round.", "回看下面的例题，再来一轮试试吧。");
  if (level === levels.length - 1 && offerNext) {
    message = t("You handled sentences with clauses! Try another topic or play again.", "你读懂了带从句的句子！可以换个语法点，也可以再练一轮。");
  }
  if (invite) {
    message = t(`Ready to try ${next.name[0]} (about ages ${next.ages})?`,
      `想试试${next.name[1]}档吗？这组题大约适合 ${next.ages} 岁的孩子。`);
  }
  const replay = invite ? t(`Stay on ${levels[level].name[0]}`, `继续练${levels[level].name[1]}`) : t("Play again", "再练一轮");
  const other = nextTopic();
  return `<div class="results">
      <h3>${t("Five stars! Quest complete!", "集齐 5 颗星，闯关成功！")}</h3>
      <p>${t(`You solved <strong>${independent} of 5</strong> on your first try without help.`,
        `其中 <strong>${independent} 道</strong>是你第一次就独立答对的。`)}</p>
      <p>${message}</p>
    </div>
    ${review.length ? `<div class="review-list">
      <h3>${t("Examples to revisit", "值得回看的例题")}</h3>
      ${review.map(i => `<button data-example="${i}" aria-expanded="${reviewing === i}"><b>${t("Puzzle", "第")} ${round.order.indexOf(i) + 1}${t("", " 题")} · </b>
        <span lang="en">${esc(cards[i].text)}</span> ${reviewing === i ? "−" : "+"}</button>
        ${reviewing === i ? explainedExample(i,true) + `<p>${esc(t(...cards[i].why))}</p>` : ""}`).join("")}
    </div>` : ""}
    <div class="actions">
      <button data-action="again">${replay}</button>
      ${invite ? `<button class="primary" data-action="upgrade">${t("Try it", "试一试")} →</button>` :
      `<button class="primary" data-action="other">${t("Try ", "试试") + t(...other.name)} →</button>`}
    </div>`;
}

function render() {
  if (browsing) {
    displaySettings();
    $("#save-status").textContent = saved ? t("Practice progress stays in this browser.", "练习进度保存在此浏览器。")
      : t("Storage unavailable. Progress lasts only on this page.", "无法存储，离开或刷新后进度会丢失。");
    return;
  }
  const cards = topic.levels[level].cards;
  const key = topic.id + "/" + levelIds[level];
  if (hasWork(round)) write(prefix + key, JSON.stringify(round));
  renderTrail(cards);
  displaySettings();
  let label, body;
  if (round.view === "practice") {
    label = t("Puzzle ", "第 ") + (round.index + 1) + " / " + cards.length + t("", " 题");
    body = practiceContent(cards);
  } else {
    label = t("Round complete", "本轮完成");
    body = summaryContent(cards);
  }
  activity.classList.toggle("playing",round.view==="practice");
  activity.innerHTML = `<div class="row"><h2 id="topic-name">${esc(t(...titleFor(topic, level)))}</h2>
    <span class="label">${t(...levels[level].name)} · ${label}</span>
    ${round.view==="practice"?`<button class="to-puzzle" data-action="to-puzzle">${t("Try the puzzle","去答题")} ↓</button>`:""}</div>${body}`;
  $("#save-status").textContent = saved ?
    t("Progress stays in this browser", "答题进度保存在此浏览器") :
    t("Storage unavailable. Progress lasts until you close or reload this page.", "浏览器无法存储，刷新或关闭页面后进度会丢失。");
}

function focusActivity(feedback = false) {
  const target = feedback ? $(".feedback") : activity;
  target.focus({ preventScroll: true });
  if (feedback) {
    $(".actions").scrollIntoView({ block: "nearest" });
  } else if (activity.getBoundingClientRect().top < 0 || activity.getBoundingClientRect().bottom > innerHeight) {
    activity.scrollIntoView({ block: "start" });
  }
}

activity.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button || button.disabled) return;
  const { action, example, option } = button.dataset;
  const cards = topic.levels[level].cards;
  const current = round.order[round.index];
  const record = round.records[current];
  const data = button.dataset;
  const active = round.view==="practice" ? current : reviewing;
  if (button.closest(".example") && active != null) {
    let selector;
    if (data.mode) {
      coach.mode=data.mode;
      selector="[data-mode="+data.mode+"]";
    } else if (data.time) {
      coach.time=data.time;
      selector="[data-time="+data.time+"]";
    } else if (data.model) {
      coach.page=Number(data.model);
      coach.recall=false;
      swap=-1;
      selector=`[data-model="${data.model}"]`;
    } else if (action==="recall") {
      coach.recall=!coach.recall;
      selector=".recall";
    } else if (action==="swap" && record) {
      swap = (swap + 1) % demoFor(topic, level, current).length;
      selector=".swap";
    } else return;
    const bringBack=button.classList.contains("to-model");
    const opened=Array.from(all(".example details"),el=>el.open);
    $(".example").outerHTML=explainedExample(active,round.view==="summary");
    if(!data.time && !data.model) all(".example details").forEach((el,i)=>el.open=opened[i]);
    const focus=$(".example "+selector);
    focus.focus({preventScroll:true});
    if(bringBack) $(".example").scrollIntoView({block:"start"});
    return;
  }
  if(action==="to-puzzle" && record) {
    $(".exercise").focus({preventScroll:true});
    $(".exercise").scrollIntoView({block:"start"});
    return;
  }
  if(data.clue!==undefined && record) {
    const which=Number(data.clue);
    coach.clue=coach.clue===which ? -1 : which;
    all("[data-clue]").forEach(b=>b.setAttribute("aria-pressed",String(Number(b.dataset.clue)===coach.clue)));
    const part=readPuzzle(cards[current])[coach.clue];
    $("#clue-copy").textContent=part ? part[1] : t("Tap underlined words for a clue.","点点虚线上的词，找一找线索。");
    return;
  }
  if(record?.solved && (data.cell!==undefined || data.compare!==undefined)) {
    const key=data.cell!==undefined?"cell":"compare";
    if(key==="cell") coach.cell=Number(data.cell);
    else coach.explained=Number(data.compare);
    $(".transfer").outerHTML=afterAnswer(cards[current],current);
    $(`[data-${key}="${data[key]}"]`).focus({preventScroll:true});
    return;
  }
  if (option !== undefined && round.view === "practice" && !record.solved) {
    remember();
    const choices = cards[current].choices;
    round.records[current] = GrammarEngine.answer(record, choices[Number(option)], choices[0]);
  } else if (example !== undefined) {
    const id = Number(example);
    reviewing = reviewing === id ? null : id;
    resetLesson();
  } else if (action === "hint" && record && !record.solved) {
    remember();
    record.hinted = true;
  } else if (action === "next") {
    advance(round);
    swap = -1;
    resetLesson();
  } else if (action === "again") {
    const last = round.order.at(-1);
    round = newRound(cards, last);
    swap = -1;
    resetLesson();
    reviewing = null;
    remember();
    write(prefix + topic.id + "/" + levelIds[level], JSON.stringify(round));
    progress.set(topic.id + "/" + levelIds[level], round);
  } else if (action === "upgrade" && score(round).offerNext && level + 1 < levels.length) {
    selectLevel(level + 1, true);
    remember();
    updateUrl();
    focusActivity();
    return;
  } else if (action === "other") {
    location.hash = nextTopic().id;
    return;
  } else return;
  render();
  if (example !== undefined) {
    $(`[data-example="${example}"]`).focus({preventScroll:true});
    if(reviewing!==null) $(".example").scrollIntoView({block:"start"});
  } else focusActivity(option !== undefined || action === "hint");
});

$("#levels").addEventListener("click", event => {
  const button = event.target.closest("[data-level]");
  if (!button) return;
  selectLevel(Number(button.dataset.level), false, false);
  updateUrl();
  focusActivity();
});

for (const button of all("[data-lang]")) {
  button.addEventListener("click", () => {
    lang = button.dataset.lang;
    write(languageKey, lang);
    updateUrl();
    render();
  });
}

for (const button of all("[data-theme-choice]")) {
  button.addEventListener("click", () => {
    document.documentElement.dataset.theme = button.dataset.themeChoice;
    write(themeKey, button.dataset.themeChoice);
    render();
  });
}

window.addEventListener("hashchange", () => {
  openTopic();
  const levelsPanel = $(".quest-tools");
  if (levelsPanel.getBoundingClientRect().top < 0) levelsPanel.scrollIntoView({ block: "start" });
});
openTopic(true);
