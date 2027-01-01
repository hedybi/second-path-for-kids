# Second Path

A bilingual family learning project based on Marble Skill Taxonomy. Explore learning habits, mathematics and English through separate tools.

Second Path helps families observe how learning happens through everyday activities, explore subject skills, and ask informed questions using referenced curriculum materials.

**Designed by Lianghuan Bi(Hedy Bi).** English is the default interface language, with a Chinese option.

[GitHub repository](https://github.com/hedybi/second-path-for-kids) · [Feedback and suggestions](https://github.com/hedybi/second-path-for-kids/issues) · [Marble source project](https://github.com/withmarbleapp/os-taxonomy)

## Start with one of the two main tools

Use the top navigation to switch between **Learning to Learn** and **Maths & English**. The current tool is highlighted. The language buttons work on both pages and your choice carries over when you switch tools.

| Tool | What it offers | Website entry | Local build |
| --- | --- | --- | --- |
| **Learning to Learn** | Family activity cases, one flexible observation template, individual reports and a cumulative learner summary | [Open Learning to Learn](https://hedybi.github.io/second-path-for-kids/) | `dist/index.html`; `dist/studio.html` contains the same version |
| **Maths & English** | Mathematics and English skill maps, separate provisional Shanghai comparisons, a BNU junior-secondary maths comparison, and Grammar Quest | [Open Maths & English](https://hedybi.github.io/second-path-for-kids/subject-maps.html) | `subject-maps.html` |

**Practising English today?** Play [Grammar Quest in English](https://hedybi.github.io/second-path-for-kids/grammar-practice.html?lang=en) or [小兔语法闯关 in Chinese](https://hedybi.github.io/second-path-for-kids/grammar-practice.html?lang=zh). Start with a highlighted example and solve five related puzzles to collect five stars.

**The maths game is a separate prototype and is excluded from the Maths & English map release.** Its local file is `dist/math-play.html`; see its description below.

## Shanghai sources and comparison: important limitations

> **The collection of Shanghai textbooks and related materials is incomplete. This is a provisional comparison based on the sources found so far, not a complete Shanghai syllabus, a full review of the new textbook series, or an official curriculum evaluation.**

- The intended scope is **ages 0–12 within Shanghai's education system**, with attention to the **new-textbook pathway for children who entered school in 2024**. It is not limited to Grade 3. Source availability varies across stages.
- Sources include national curriculum and education policies, Shanghai policies and teaching research, selected school teaching examples, and explicitly labelled third-party textbook contents or lesson-plan leads. **Policy goals, textbook content and actual classroom teaching are different kinds of evidence.**
- The new textbooks and their knowledge points have not been checked in full across all grades and terms. Some records are supported only by contents lists or teaching reports, which cannot establish the complete sequence of a textbook series. Current selection catalogues also cannot confirm every future edition a child will use.
- **“No corresponding source found” or “not yet matched” does not mean “Shanghai does not teach this,” “Marble does not contain this,” or “the child cannot do this.”** Identifying a difference requires checking both sides, their level of detail, age scope and supporting sources.
- The page includes the complete imported Marble mathematics and English inventories, but matching them to Shanghai content remains unfinished. A complete inventory is not a complete curriculum comparison, and match counts are not coverage percentages.
- General preschool language-development guidance is not an English syllabus. Reference ages in the imported Marble subjects begin at 4; no requirements for ages 0–3 have been extrapolated. Reference ages are not mastery deadlines.

Contributions of verifiable Shanghai textbook references, official curriculum documents and teaching research are welcome. Please include the **subject, grade, term, publisher, edition or year, and relevant page numbers or official links**. References and brief explanations are sufficient; there is no need to upload entire textbooks.

## Learning to Learn

Start with a small shared experience and observe how learning unfolds. A child does not need to have a problem that requires correction to use this tool.

- **22 activity cases:** 18 relate to Learning to Learn skills, with 4 additional family activities. Cases include materials, steps, questions and observable behaviours.
- **One flexible template:** children can invent an activity and record its title, materials, plan and what happened. Custom activities are not automatically assigned to a Marble skill.
- **Observation records and reports:** generate an individual report, download HTML or print to PDF, and export or import JSON backups.
- **A cumulative learner summary:** review observed behaviours and support needs. At least three distinct sessions across two dates are required before the summary describes repeated independent performance.
- **A Learning to Learn map:** preserves 18 Marble nodes, 22 internal prerequisite relationships and 3 mathematics prerequisites.

Reports use entered observations and fixed rules without calling an AI model. They are family observation notes, not standardized assessments, diagnoses or fixed learning-style classifications. Missing observations are not evidence of inability.

Records are stored in the current browser. Enable “Keep records on this device” to retain generated sessions, and export JSON backups regularly. Records do not automatically sync across devices, browsers, or local files and the published website.

## Maths & English

The standalone map page contains five tabs:

| Tab | Content |
| --- | --- |
| Mathematics | All 503 Marble mathematics topics in the original skill map |
| English | All 286 English topics in the imported Marble inventory, one Grammar Quest covering all 75 Grammar & Punctuation topics and an extra yes/no quest |
| Shanghai Mathematics Comparison | Analysed differences, the complete Marble inventory, policy and learning goals, and available textbook evidence |
| Shanghai English Comparison | The same four views, with separate English sources and outstanding verification needs |
| BNU Mathematics Comparison | A standalone, bidirectional table comparing 127 contents headings from six 2024-revised BNU junior-secondary books with Marble mathematics topics |

The page supports English and Chinese, search and filters, topic descriptions, prerequisite relationships and original references. Chinese content includes adaptations; original English references remain available. In the BNU comparison tab, switch between **BNU textbook → Marble** and **Marble → BNU textbook**, then search in either language or filter by one of six volumes and reference status. The comparison covers six 2024-revised Grade 7–9 books, 37 chapters and 127 contents headings; 28 headings have 30 curated links to 23 Marble topics. This is a contents-level index, not a full skill-by-skill decomposition. The source headings come from public third-party contents pages; check the printed book actually used. The [Ministry of Education's 2024 textbook list](https://www.moe.gov.cn/srcsite/A26/s8001/202408/W020240805496325238752.pdf) and [2022 mathematics curriculum-standard notice](https://www.moe.gov.cn/srcsite/A26/s8001/202204/t20220420_619921.html?fromColId=204) provide official context. Curated links are editorial navigation aids, not official equivalences, prerequisites or evidence of full coverage. An unmapped heading or Marble topic is unresolved, not proof of a missing skill. The Shanghai-comparison tabs remain separate. The map page does not collect learner records or include the maths game.

Choose **Light** or **Dark** beside the language buttons on any of the five tabs or on the Grammar Quest page. The first visit uses light mode. Each reference starting age on the map has a matching column colour and card border, with the age printed on every card. Dark mode uses green on black. Switching preserves your current topic, search results, comparison filters or active question. The map and practice page share the appearance preference in the same browser when local storage is available.

On the Mathematics and English tabs, type a topic in either language to see matches. Press **Enter** or choose **Search** to open a single match or browse the results. **Reset** clears the query and domain filter.

### Topic search fix

Thanks to **Yikai Tang** for reporting the unresponsive search field, which we [fixed on December 27, 2026](https://github.com/hedybi/second-path-for-kids/commit/77006180bb403d560cedb7185c4b609edfdd3641) by enabling Enter, adding a **Search** button and showing matches below the field.

### Grammar Quest

From the [English map](https://hedybi.github.io/second-path-for-kids/subject-maps.html#english), open **Grammar Quest** to choose a quest first. Browse eight themes or search in English or Chinese, then tap a card to see its example and first puzzle. **Surprise me** picks an Easy quest from ten beginner topics. During play, **Choose a quest** takes you back to the picker. Links on individual map cards still open their specific quests directly.

Each puzzle has its own worked example on the same skill and level. The example uses a different situation and keeps the correct choice out of the worked sentence. In [Connecting sentences](https://hedybi.github.io/second-path-for-kids/grammar-practice.html?lang=en#mt_4-vfMgmCVB/medium), a child might see “The sky was dark. **However**, it did not rain.” and then `We washed the apples. ___ we sliced them.` Ask how the second action relates to the first. The clue and explanation appear separately.

**Explore** opens by default. Read the example, find the clue and talk through why the highlighted words work. Try saying the missing words aloud, then tap the line to check. Open the sentence breakdown or the question underneath for extra help. **Steps** keeps the guided explanation and **Short** gives a quick reminder. Switch examples or languages without changing the puzzle. Chinese mode includes a short explanation of what the sentence means.

Try the [tenses quest on Medium](https://hedybi.github.io/second-path-for-kids/grammar-practice.html?lang=en#mt_enj1sMcfOT/medium). One of the five puzzles pairs a sentence about a laughing group with an illustrated example about a jumping bunny. Tap the time buttons to compare a habit, an action happening now, a past event and an action in progress yesterday. After solving the puzzle, change the people and the time to see which verb changes.

In [am, is or are](https://hedybi.github.io/second-path-for-kids/grammar-practice.html?lang=en#mt_ay0qkGj0jg/easy), the child can try first. The matching table appears after a hint or an attempt. Some punctuation puzzles ask where a mark belongs within a phrase.

- **Try the puzzle** jumps past the example on a small screen. Tap underlined words for reading clues. Exploring the example or those words does not record an attempt. The **Hint** button counts as help.
- **Earn a star** by solving a puzzle. A wrong answer gives a clue and another try. Solve it to unlock the next puzzle and see the explanation. Compare the answer choices or explore the time grid without losing your star.
- **Collect five stars** to finish. The result also counts first tries without hints and lets you revisit tricky examples. Four or five independent answers unlock an invitation to try the next level. Children can choose any level at any time.
- **Continue** a recent unfinished quest in the same browser. The game saves question order, choices and attempts separately by topic and difficulty. Clearing site data removes that progress. The game also runs offline, with no account, backend or AI calls.

The game reuses sentence demonstrations from the [seven Grammar Adventures modules](skills/grammar-adventures/README.md) and the [subject–verb agreement activity](skills/subject-verb-agreement/README.md). On related quests, **Swap the sentence** shows another example while keeping the current puzzle. Earlier activity links still work and keep their own progress.

The age ranges below are rough guides. Start wherever the child feels comfortable.

| Try a topic | Easy · about 5–8 | Medium · about 9–11 | Hard · about 12–15 |
| --- | --- | --- | --- |
| [Verb forms](https://hedybi.github.io/second-path-for-kids/grammar-practice.html#mt_ay0qkGj0jg/easy) | Pair *I*, *she* and *they* with *am*, *is* and *are* | Match *was/were* and *do/does* to the subject | Use past participles in sentences with clauses |
| [Yes/no questions](https://hedybi.github.io/second-path-for-kids/grammar-practice.html#yes-no) | Ask with *is*, *are* or *can* | Choose *do*, *does* or *did* | Find the main verb in *The boy who is waving has found his dog.* |
| [Wh-questions](https://hedybi.github.io/second-path-for-kids/grammar-practice.html#wh-questions) | Ask about a person, thing, place, time or number | Compare asking about the subject and the object | Turn *Where is the exit?* into *Could you tell me where the exit is?* |
| [Complete sentences](https://hedybi.github.io/second-path-for-kids/grammar-practice.html#complete-sentences) | Find who did what | Recognise commands and join complete ideas | Spot the missing main clause in *Because our torch went out …* |
| [End punctuation](https://hedybi.github.io/second-path-for-kids/grammar-practice.html#end-punctuation) | Choose between `.`, `?` and `!` | Use the speaker's tone and intention | Compare *Do you know where the key is?* with *I wonder where the key is.* |

**Coverage.** All 75 Grammar & Punctuation topics in the imported Marble snapshot are represented, including wh-questions under *Question Words*. Yes/no questions have an extra quest. Each of the 76 quests has three levels and five example–question pairs per level, for **1,140 worked examples and 1,140 questions**. Each new round shuffles the same five pairs and their answer choices in the browser. Hard puzzles include clauses.

Second Path created the examples, Chinese reading notes, explanations, exercises, groupings and levels. Marble supplies the skill framework. Topic counts describe coverage of the map. Stars record completed puzzles and give no formal assessment of mastery.

### Comparison coverage

The current comparison data contains 15 selected textbook and teaching evidence records, 19 detailed comparisons and 6 policy comparisons. In mathematics, 95 topics have selected content-evidence associations and 408 remain unassociated; the English counts are 71 and 215. **These are editorial association counts, not measures of Shanghai textbook coverage or missing curriculum content.**

Nine mathematics topics have a Marble reference starting age of 13; the other 494 start at 12 or below. All 286 English topics start at 12 or below. These ages are not directly converted into Shanghai grades. Some findings based on an early national mathematics curriculum PDF still require checking against the corrected edition and original Shanghai textbooks.

The published map uses the [source topics](source.json), [Chinese reading guides](zh.json) and [comparison records](audit.json).

## Child-friendly edition: Discovery Club

A separate, bright interface for the same 503 mathematics and 286 English topics is available locally at `deliverables/kids-maps.html` (also `dist/kids-maps.html`). It includes domain islands, bilingual search, original references and prerequisite links, with no Shanghai comparisons or games.

Children can keep a local stamp book using “Want to try,” “Exploring,” and “Can explain it,” with an optional note per topic and JSON backup import/export. Stamps record personal exploration, not measured mastery; there are no daily streaks. This edition has not been deployed.

## Separate prototype: Maths Adventures

Local build: `dist/math-play.html`. **This page is excluded from the Maths & English map release.**

Five challenges cover budgets, perimeter, equivalent fractions, equal-step patterns and data comparisons, each with two fixed situations. Second Path authored the challenges and linked them to selected Marble nodes. They are not an official Marble question bank and cannot assess the complete mathematics taxonomy or Shanghai curriculum.

A separate “Parent observation guide” tab within the prototype covers the 8 nodes linked to the challenges. It provides observable evidence (`evidence`), assessment questions (`assessmentPrompt`), all 16 direct prerequisite relationships and their reasons, and relevant domain summaries and curriculum associations. Chinese adaptations and upstream originals remain separate.

Completion states describe the current attempt and whether support was used. There are no rankings, age norms or overall mastery percentages. Records are stored in the browser and can be downloaded as text.

## Project files

The two main tools and the Grammar Quest page each have an HTML entry point at the repository root.

| File or directory | Purpose |
| --- | --- |
| `README.md` | Project navigation, tool descriptions, source limitations and usage instructions |
| `templates/studio.html` | Editable HTML template for Learning to Learn |
| `templates/site-nav.css`, `templates/site-nav.js` | Shared navigation and language preference. Rebuild both main pages after changes. |
| `dist/studio.js`, `dist/content.js`, `dist/reports.js`, `dist/learning-map.js`, `dist/studio.css`, `dist/data/` | Editable Learning to Learn code, styles and data; these currently live in `dist/`, so do not delete that entire directory as a build cache |
| `subject-maps.html` | The public Maths & English map |
| `page.html`, `style.css`, `app.js`, `source.json`, `zh.json` | Map template, presentation, topic data and translations |
| `shanghai.*`, `audit.*`, `bnu2024.json` | Shanghai and BNU comparison sources |
| `grammar-practice.html`, `grammar-practice/` | Self-contained Grammar Quest and editable sources. Edit `catalog.json`, the eight `.lesson` files and `bank.js` to maintain topic mappings, worked examples and questions. |
| `grammar-practice/guides.json`, `teaching.js`, `teaching.css`, `jumping.js` | Bilingual teaching notes, sentence comparisons, interactive explanations and the illustrated time example |
| `build-grammar-practice.py`, `check-grammar-practice.mjs` | Bundle and check the graded practice page |
| `skills/grammar-adventures/` | Editable lessons, generated game pages, documentation and the shared scoring engine |
| `build-subject-maps.py`, `check-subject-maps.mjs` | Build and check the public map |
| `LICENSE`, `NOTICE.md` | Code licensing and attribution for data and content |

Each standalone HTML file embeds its required styles, scripts and data, so publishing that page does not require a separate `audit.js` or similar runtime file. For open-source maintenance, retain the editable source, data, build scripts and license files so others can inspect, modify and rebuild the project.

## Local use and builds

Open a generated HTML file directly in a browser. No server installation, database or AI API key is required. Source links and GitHub feedback require internet access.

Use Python 3 and Node.js to build and check the maps. Run the following commands from the repository root.

### Learning to Learn

```sh
python3 build-learning-map.py
python3 make-offline.py
node check-learning-map.mjs
node check-reports.mjs
```

The build writes `index.html`, `dist/index.html`, `dist/studio.html` and `deliverables/一起长大.html`. For offline navigation keep `index.html` and `subject-maps.html` together in the same folder.

### Maths & English maps

```sh
python3 build-subject-maps.py
node check-subject-maps.mjs
```

The public repository keeps the map sources and generated `subject-maps.html` at the root. The build also supports a local checkout with map sources under `subject-maps/`. In that layout the build writes additional copies to `dist/` and `deliverables/`.

### Build Grammar Quest

```sh
python3 build-grammar-practice.py
node check-grammar-practice.mjs
node skills/grammar-adventures/verify.cjs
```

Keep `grammar-practice.html` next to `subject-maps.html` to follow links between the two offline. The practice build reads the map inventory (`source.json`, `zh.json`) and checks the 75 IDs in `grammar-practice/catalog.json`. The original four routes and their saved progress use `bank.js`. The eight `.lesson` files provide the remaining 72 topics. Each block contains three levels, with a bilingual rule, an optional task and five pairs. Keep the card order stable because saved rounds refer to those positions.

A row such as `He [is/are/am] happy. || I [am] ready.` puts the puzzle first in the source and the worked example second. The learner sees the example first. The first option is correct in the source. Brackets in the example mark its teaching focus. Use `::` for a bilingual hint and `<<` for previous choices in their original order if editing an existing answer set. A line starting with `+ ` adds a child-facing tip after the level rule or an explanation after a specific example. A line starting with `! ` adds feedback for a solved puzzle. Run `node check-grammar-practice.mjs` after rebuilding to check for repeated answers in examples and sentence swaps, as well as saved progress.

When changing an example, update the matching topic, level and position in `grammar-practice/guides.json`. Each example stores the highlighted English model, its Chinese reading note and a pair of explanations in English and Chinese. Keep the English model, including its square brackets, in sync with the lesson. The practice checks render all three reading modes in both languages, test answer gating and review, and check the comparison sentences against the current answer.

The build embeds the scoring engine, guides, illustrations, paired examples, questions and interface in one HTML file. It reads sentence variants from `skills/grammar-adventures/lessons.json` and includes subject–verb examples in `build-grammar-practice.py`.

If you change a Grammar Adventures game, follow the [grammar build instructions](skills/grammar-adventures/README.md#maintain) to regenerate the shared game, standalone pages, guides and question bank together. Opening the prebuilt activities requires only a browser.

## Publishing and updating GitHub Pages

Publish the generated HTML for each changed page together with its editable sources. The map links to the practice page by relative path. Existing standalone activity links still point to the corresponding quests on GitHub Pages.

| Repository file | Public page |
| --- | --- |
| `index.html` | [Learning to Learn](https://hedybi.github.io/second-path-for-kids/) |
| `subject-maps.html` | [Maths & English](https://hedybi.github.io/second-path-for-kids/subject-maps.html) |
| `grammar-practice.html` | [Grammar Quest](https://hedybi.github.io/second-path-for-kids/grammar-practice.html) |

The single-page Maths & English HTML embeds its own map data, styles and scripts; those are not needed just to run that file. Keep the editable map source and grammar activity sources in the repository for open-source maintenance and rebuilding. Check the live pages after committing. A successful commit alone does not confirm that every page has finished publishing.

## Frequently asked questions

**Where did Learning to Learn go?**

Try the Learning to Learn link above. If the homepage displays Maths & English, check whether `index.html` in the publishing directory was replaced. The local Learning to Learn build remains `dist/index.html` or `dist/studio.html`. Replacing a README and replacing a website entry point are separate issues.

**Which HTML copy should I edit: `dist/`, `deliverables/` or the repository root?**

Edit the corresponding module's source and rebuild, then copy the latest generated page into the actual publishing directory. Avoid manually editing several HTML copies independently. Updating source files alone does not update an already uploaded standalone HTML file.

**Why does GitHub show code when I open an HTML file?**

The repository view displays files. Use the GitHub Pages links above, or download the HTML and open it in a browser.

## Feedback and contributions

Share suggestions, bugs or source references through [GitHub Issues](https://github.com/hedybi/second-path-for-kids/issues), where the maintainer can read and reply. Pull requests are also welcome.

Please name the tool, interface language and issue or suggestion. For curriculum comparisons, include a specific source and edition. For interface issues, describe the steps, expected result and actual result. Public feedback does not need a child's name, school or complete personal learning report.

## Sources and licenses

This project is based on [Marble Skill Taxonomy v1](https://github.com/withmarbleapp/os-taxonomy), copyright **Generative Spark, Inc. (Marble)**. Second Path adds bilingual interfaces, content adaptations, family activities, observation records and curriculum-source organization.

- Database and derived topic/dependency mappings: **ODbL 1.0**.
- Marble-authored learning content, translations and related activity adaptations: **CC BY-SA 4.0**.
- Original application code, styles and artwork: **MIT**, see [LICENSE](LICENSE).
- Third-party standards, textbooks and other sources retain their own terms; consult [upstream PROVENANCE](https://github.com/withmarbleapp/os-taxonomy/blob/main/PROVENANCE.md) and the individual sources.

See [NOTICE.md](NOTICE.md). Generated HTML contains both code and separately licensed data and content; the MIT license does not apply to every included material. The Shanghai comparison provides brief summaries, editorial interpretations and source links, not entire textbooks.

**Design and maintenance: Lianghuan Bi(Hedy Bi)**

[OpenAI Codex](https://openai.com/codex/) assisted with the documentation. [View all contributors](https://github.com/hedybi/second-path-for-kids/graphs/contributors).
