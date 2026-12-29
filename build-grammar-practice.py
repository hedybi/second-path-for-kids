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


html = (source / "page.html").read_text(encoding="utf-8")
html = html.replace("/* CATALOG */", build_catalog())
parts = {
    "STYLES": source / "style.css",
    "ENGINE": root / "skills/grammar-adventures/engine.js",
    "BANK": source / "bank.js",
    "LIBRARY": source / "library.js",
    "ROUNDS": source / "rounds.js",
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
