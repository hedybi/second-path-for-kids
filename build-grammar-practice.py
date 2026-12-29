"""Bundle the bilingual practice bank for the public site and offline use."""
from pathlib import Path

root = Path(__file__).resolve().parent
source = root / "grammar-practice"
html = (source / "page.html").read_text(encoding="utf-8")
parts = {
    "STYLES": source / "style.css",
    "ENGINE": root / "skills/grammar-adventures/engine.js",
    "BANK": source / "bank.js",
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
