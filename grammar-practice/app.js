const $ = selector => document.querySelector(selector);
const all = selector => document.querySelectorAll(selector);
const activity = $("#activity");
const prefix = "second-path-grammar-v1:";
const languageKey = "second-path-map-language";
const themeKey = "second-path-map-theme";
const levelIds = ["easy", "medium", "hard"];
const topicIcons = ["?", "Wh", "Aa", "!"];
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

function openTopic() {
  const [id, slug] = location.hash.slice(1).split("/");
  topic = topics.find(item => item.id === id) ||
    topics.find(item => item.id === read(prefix + "last")) || topics[0];
  const levelId = levelIds.includes(slug) ? slug : read(prefix + topic.id);
  selectLevel(Math.max(0, levelIds.indexOf(levelId)));
}

function selectLevel(index, invited = false) {
  level = index;
  const key = topic.id + "/" + levelIds[level];
  if (!progress.has(key)) {
    let data;
    try { data = JSON.parse(read(prefix + key)); } catch {}
    progress.set(key, restoreRound(data, topic.levels[level].cards));
  }
  round = progress.get(key);
  if (invited && round.index === topic.levels[level].cards.length) {
    round = newRound(topic.levels[level].cards, round.order.at(-1));
    progress.set(key, round);
  }
  write(prefix + "last", topic.id);
  write(prefix + topic.id, levelIds[level]);
  render();
}

function updateUrl() {
  // Preserve the selected language on shared links that specify it.
  const url = new URL(location.href);
  if (url.searchParams.has("lang")) url.searchParams.set("lang", lang);
  url.hash = topic.id + "/" + levelIds[level];
  try { history.replaceState(null, "", url); } catch {}
}

function displaySettings() {
  const theme = document.documentElement.dataset.theme;
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  document.title = t("Grammar practice", "英语语法练习") + " · Second Path for Kids";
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
  $("#title").textContent = t("Grammar practice", "英语语法练习");
  $("#intro").textContent = t("Pick a topic and a level. Try an example, then solve five questions.",
    "选一个语法点和难度，先看例题，再挑战 5 道题。");
  $("#topic-heading").textContent = t("Choose a topic", "选语法点");
  $("#level-heading").textContent = t("Choose a level", "选难度");
  $("#age-note").textContent = t("Ages are a guide. Start anywhere and switch at any time.",
    "年龄仅供参考。零基础可以从简单开始，随时换档。");
  $("#topics").innerHTML = topics.map((item, index) =>
    `<a href="#${item.id}" data-topic="${item.id}" ${item === topic ? 'aria-current="true"' : ''}>
      <i aria-hidden="true">${topicIcons[index]}</i>${t(...item.name)}
    </a>`).join("");
  $("#levels").innerHTML = levels.map((item, i) =>
    `<button data-level="${i}" aria-pressed="${level === i}">${t(...item.name)}
      <small>${t("Ages " + item.ages, "约" + item.ages + "岁")}</small>
    </button>`).join("");
}

function exampleContent(cards) {
  const card = cards[round.example];
  const finished = round.index === cards.length;
  const started = round.index > 0 || round.records.some(r => r.attempts.length || r.hinted);
  let start = t("Start practice", "开始练习");
  if (started) start = t("Resume practice", "继续练习");
  if (finished) start = t("Back to results", "返回本轮结果");
  const next = round.example + 1 === cards.length ? t("First example", "回到第一例") : t("Next example", "再看一例");
  return `<p class="goal">${t(...topic.levels[level].goal)}</p>
    <div class="example">
      <p lang="en">${marked(card.example[0])}</p>
      <strong lang="en">${marked(card.example[1])}</strong>
    </div>
    <p class="note">${t(...card.note)}</p>
    <div class="counters" role="group" aria-label="${t("Choose an example", "选择例题")}">
      ${cards.map((_, i) => `<button data-example="${i}" aria-pressed="${round.example === i}"
        aria-label="${t("Example " + (i + 1), "例题 " + (i + 1))}">${i + 1}</button>`).join("")}
    </div>
    <div class="actions">
      <button data-action="more">${next}</button>
      <button class="primary" data-action="start">${start} →</button>
    </div>`;
}

function choiceButtons(card, index, record) {
  const last = record.attempts.at(-1);
  const marks = topic.id === "end-punctuation";
  const classes = marks ? "choices marks" : "choices";
  const symbols = { ".": t("Full stop", "句号"), "?": t("Question mark", "问号"), "!": t("Exclamation mark", "感叹号") };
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
  const message = solved ? t("That's right!", "答对啦！") :
    attempted ? t("Try again", "再试一次") : t("A clue", "小提示");
  const guide = t("Choose one answer. Get it right to move on.", "点选一个答案。做对了才能进入下一题哦！");
  const progressBar = round.order.map((i, position) => {
    const status = round.records[i].solved ? "done" : position === round.index ? "current" : "";
    return `<span class="${status}"></span>`;
  }).join("");
  const next = last ? t("See results", "查看结果") : t("Next question", "下一题");
  return `<div class="track" aria-hidden="true">${progressBar}</div>
    <p class="instruction">${guide}</p>
    <div id="prompt">
      <p class="task">${t(...card.ask)}</p>
      <p class="stem" lang="en">${esc(card.text)}</p>
    </div>
    ${choiceButtons(card, index, record)}
    ${help ? `<div class="feedback ${solved ? "good" : ""}" tabindex="-1" role="status">
      <strong class="feedback-title">${message}</strong>
      ${t(...(solved ? card.why : card.hint))}</div>` : ""}
    <div class="actions">
      <div class="assist">
        ${!help ? `<button data-action="hint">${t("Hint", "给我提示")}</button>` : ""}
        <button data-action="example">${t("See example", "回看例题")}</button>
      </div>
      <button class="primary" data-action="next" ${solved ? "" : "disabled"}>${next} →</button>
    </div>`;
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
  const other = topics[(topics.indexOf(topic) + 1) % topics.length];
  return `<div class="results">
      <h3>${t("You solved all five!", "5 道题都做对啦！")}</h3>
      <p>${t(`You solved <strong>${independent} of 5</strong> on your first try without help.`,
        `其中 <strong>${independent} 道</strong>是你第一次就独立答对的。`)}</p>
      <p>${message}</p>
    </div>
    ${review.length ? `<div class="review-list">
      <h3>${t("Examples to revisit", "值得回看的例题")}</h3>
      ${review.map(i => `<button data-example="${i}"><b>${t("Example", "例题")} ${i + 1} · </b>
        <span lang="en">${esc(cards[i].text)}</span> ↗</button>`).join("")}
    </div>` : ""}
    <div class="actions">
      <button data-action="again">${replay}</button>
      ${invite ? `<button class="primary" data-action="upgrade">${t("Try it", "试一试")} →</button>` :
      `<button class="primary" data-action="other">${t("Try ", "试试") + t(...other.name)} →</button>`}
    </div>`;
}

function render() {
  const cards = topic.levels[level].cards;
  const key = topic.id + "/" + levelIds[level];
  write(prefix + key, JSON.stringify(round));
  displaySettings();
  let label, body;
  if (round.view === "examples") {
    label = t("Example ", "例题 ") + (round.example + 1) + " / " + cards.length;
    body = exampleContent(cards);
  } else if (round.view === "practice") {
    label = t("Question ", "练习 ") + (round.index + 1) + " / " + cards.length;
    body = practiceContent(cards);
  } else {
    label = t("Round complete", "本轮完成");
    body = summaryContent(cards);
  }
  activity.innerHTML = `<div class="row"><h2 id="topic-name">${t(...topic.name)}</h2>
    <span class="label">${t(...levels[level].name)} · ${label}</span></div>${body}`;
  $("#save-status").textContent = saved ?
    t("Progress saved in this browser", "进度已保存在此浏览器") :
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
  if (option !== undefined && round.view === "practice" && !record.solved) {
    const choices = cards[current].choices;
    round.records[current] = GrammarEngine.answer(record, choices[Number(option)], choices[0]);
  } else if (example !== undefined) {
    round.example = Number(example);
    round.view = "examples";
  } else if (action === "more") {
    round.example = (round.example + 1) % cards.length;
  } else if (action === "start") {
    round.view = round.index === cards.length ? "summary" : "practice";
  } else if (action === "hint") {
    record.hinted = true;
  } else if (action === "example") {
    if (!record.solved) record.hinted = true;
    round.example = current;
    round.view = "examples";
  } else if (action === "next") {
    advance(round);
  } else if (action === "again") {
    const last = round.order.at(-1);
    round = newRound(cards, last);
    round.view = "practice";
    progress.set(topic.id + "/" + levelIds[level], round);
  } else if (action === "upgrade" && score(round).offerNext && level + 1 < levels.length) {
    selectLevel(level + 1, true);
    updateUrl();
    focusActivity();
    return;
  } else if (action === "other") {
    location.hash = topics[(topics.indexOf(topic) + 1) % topics.length].id;
    return;
  } else return;
  render();
  focusActivity(option !== undefined || action === "hint");
});

$("#levels").addEventListener("click", event => {
  const button = event.target.closest("[data-level]");
  if (!button) return;
  selectLevel(Number(button.dataset.level));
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
  const levelsPanel = $("#level-heading");
  if (levelsPanel.getBoundingClientRect().top < 0) levelsPanel.scrollIntoView({ block: "start" });
});
openTopic();
