"""Bundle the bilingual practice bank for the public site and offline use."""
import json
from pathlib import Path
import sys

root = Path(__file__).resolve().parent
source = root / "grammar-practice"
sys.path.insert(0, str(source))
from lessons import read_lessons


def build_catalog():
    maps = root / "subject-maps" if (root / "subject-maps/source.json").exists() else root
    inventory = json.loads((maps / "source.json").read_text(encoding="utf-8"))
    translated = json.loads((maps / "zh.json").read_text(encoding="utf-8"))["topics"]
    grammar = {n["id"]: n for n in inventory["topics"]
               if n["subject"] == "English" and n["domain"] == "Grammar & Punctuation"}
    catalog = json.loads((source / "catalog.json").read_text(encoding="utf-8"))
    lessons = read_lessons()
    if len(catalog) != len(grammar) or {r["node"] for r in catalog} != set(grammar):
        raise ValueError("Match each grammar and punctuation node exactly once")
    for row in catalog:
        node = row["node"]
        row["label"] = [grammar[node]["name"], translated[node]["name"]]
        if "practice" not in row:
            row["levels"] = lessons.pop(node)
    if lessons:
        raise ValueError(f"Unlinked lessons: {list(lessons)}")
    return json.dumps(catalog, ensure_ascii=False, separators=(",", ":")).replace("<", "\\u003c")


def build_demos():
    """Reuse the sentence experiments, leaving the separate legacy quiz banks out."""
    materials = root / "skills/grammar-adventures/lessons.json"
    modules = json.loads(materials.read_text(encoding="utf-8"))
    demos = {m["node"]: [
        [[v["sentence"], v["zh"]] for v in lesson["variants"]]
        for lesson in m["lessons"]
    ] for m in modules}
    # The eighth game has an independent renderer. Reuse its subject swaps as data.
    demos["mt_u7Jxjjatkh"] = [
        [["She eats apples.", "她吃苹果。"], ["They eat apples.", "他们吃苹果。"]],
        [["Tom plays outside.", "汤姆在外面玩。"], ["Tom and Lily play outside.", "汤姆和莉莉在外面玩。"]],
        [["She plays every day.", "她每天玩。"], ["Does she play every day?", "她每天都玩吗？"],
         ["She doesn’t play every day.", "她并非每天都玩。"]],
        [["I am happy.", "我很开心。"], ["She is happy.", "她很开心。"], ["They are happy.", "他们很开心。"]]
    ]
    return json.dumps(demos, ensure_ascii=False, separators=(",", ":")).replace("<", "\\u003c")


def build_guides():
    guides = json.loads((source / "guides.json").read_text(encoding="utf-8"))
    expected = {item.get("practice", item["node"]) for item in
                json.loads((source / "catalog.json").read_text(encoding="utf-8"))} | {"yes-no"}
    if set(guides) != expected:
        raise ValueError("Missing or unknown quest guide")
    for key, guide in guides.items():
        if len(guide["levels"]) != 3 or any(len(level["examples"]) != 5 for level in guide["levels"]):
            raise ValueError(f"Expected three levels of five worked examples in {key}")
    return json.dumps(guides, ensure_ascii=False, separators=(",", ":")).replace("<", "\\u003c")


html = (source / "page.html").read_text(encoding="utf-8")
html = html.replace("/* CATALOG */", build_catalog())
html = html.replace("/* DEMOS */", build_demos())
html = html.replace("/* GUIDES */", build_guides())
parts = {
    "STYLES": source / "style.css",
    "LESSON_STYLES": source / "teaching.css",
    "ENGINE": root / "skills/grammar-adventures/engine.js",
    "BANK": source / "bank.js",
    "LIBRARY": source / "library.js",
    "ROUNDS": source / "rounds.js",
    "JUMPING": source / "jumping.js",
    "TEACHING": source / "teaching.js",
    "APP": source / "app.js",
}
for name, path in parts.items():
    marker = f"/* {name} */"
    if html.count(marker) != 1:
        raise ValueError(f"Missing or repeated placeholder {marker}")
    html = html.replace(marker, path.read_text(encoding="utf-8").replace("</script", "<\\/script"))

outputs = [root]
if (root / "subject-maps/source.json").exists():
    outputs.extend([root / "dist", root / "deliverables"])
for directory in outputs:
    directory.mkdir(exist_ok=True)
    path = directory / "grammar-practice.html"
    path.write_text(html, encoding="utf-8")
    print(f"Built {path.relative_to(root)} ({path.stat().st_size} bytes)")
