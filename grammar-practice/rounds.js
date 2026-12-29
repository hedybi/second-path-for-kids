// Store each topic and level separately, including the exact order seen by the learner.
const levels = [
  { name: ["Easy", "简单"], ages: "5–8" },
  { name: ["Medium", "中等"], ages: "9–11" },
  { name: ["Hard", "难"], ages: "12–15" }
];

function shuffledIndices(count) {
  const order = Array.from({ length: count }, (_, index) => index);
  for (let i = count - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

function newRound(cards, lastCard) {
  const order = shuffledIndices(cards.length);
  if (order[0] === lastCard && cards.length > 1) {
    const swap = 1 + Math.floor(Math.random() * (order.length - 1));
    [order[0], order[swap]] = [order[swap], order[0]];
  }
  return {
    order, options: cards.map(card => shuffledIndices(card.choices.length)),
    records: cards.map(() => GrammarEngine.fresh()),
    index: 0, example: order[0], view: "practice"
  };
}

function isIndex(i, length) {
  return Number.isInteger(i) && i >= 0 && i < length;
}

function permutation(order, length) {
  return Array.isArray(order) && order.length === length &&
    new Set(order).size === length && order.every(i => isIndex(i, length));
}

function restoreRound(saved, cards) {
  const size = cards.length;
  if (!permutation(saved?.order, size) || !isIndex(saved.index, size + 1) ||
      !isIndex(saved.example, size) || !["examples", "practice", "summary"].includes(saved.view) ||
      !cards.every((card, i) => permutation(saved.options?.[i], card.choices.length))) {
    return newRound(cards);
  }
  const records = cards.map((card, i) => {
    const record = saved.records?.[i];
    // Older rounds may record a single mark where we now ask for its position in a phrase.
    const attempts = Array.isArray(record?.attempts) ? record.attempts.slice(-8)
      .map(value => card.choices.includes(value) ? value : card.choices[card.previousChoices?.indexOf(value)])
      .filter(value => value !== undefined) : [];
    return { attempts, hinted: !!record?.hinted, solved: attempts.at(-1) === card.choices[0] };
  });
  // Never skip an unanswered card if a stored round is incomplete or damaged.
  const gap = saved.order.findIndex(i => !records[i].solved);
  const index = gap < 0 ? saved.index : Math.min(saved.index, gap);
  // Older rounds stored a separate example screen. Always pair it with the active card.
  const view = index === size ? "summary" : "practice";
  return { order: saved.order, options: saved.options, records, index,
    example: saved.order[Math.min(index, size - 1)], view };
}

function score(round) {
  const independent = round.records.filter(GrammarEngine.independent).length;
  const review = round.order.filter(i => GrammarEngine.assisted(round.records[i]));
  return { independent, review, offerNext: independent >= 4 && round.index === round.order.length };
}

function advance(round) {
  const current = round.records[round.order[round.index]];
  if (round.view !== "practice" || !current?.solved) return;
  round.index++;
  if (round.index === round.order.length) round.view = "summary";
  else round.example = round.order[round.index];
}
