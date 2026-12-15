"""Build the independent, offline-capable Mathematics / English map page."""
from pathlib import Path
import json

root = Path(__file__).parent
source = root / 'subject-maps'
if not (source / 'source.json').exists():
    source = root
data = json.loads((source / 'source.json').read_text())
translations = json.loads((source / 'zh.json').read_text())
bnu = json.loads((source / 'bnu2024.json').read_text())
assert set(translations['topics']) == {n['id'] for n in data['topics']}
for topic in data['topics']:
    entry = translations['topics'][topic['id']]
    assert entry['sourceName'] == topic['name'], f"Translation source changed: {topic['id']}"
    assert entry['name'] and entry['summary']
data['zh'] = translations['topics']
assert sum(n['subject'] == 'Mathematics' for n in data['topics']) == 503
assert sum(n['subject'] == 'English' for n in data['topics']) == 286
assert len(bnu['books']) == 6
assert sum(len(book['chapters']) for book in bnu['books']) == 37
assert sum(len(chapter['items']) for book in bnu['books'] for chapter in book['chapters']) == 127
topic_subject = {n['id']: n['subject'] for n in data['topics']}
for book in bnu['books']:
    assert book['source'].startswith('https://')
    for chapter in book['chapters']:
        assert chapter['zh'] and chapter['en']
        for item in chapter['items']:
            assert item[0] and item[1]
            assert all(topic_subject.get(topic_id) == 'Mathematics' for topic_id in (item[2] if len(item) > 2 else []))
html = (source / 'page.html').read_text()
html = html.replace('/* MAP_STYLES */', (source / 'style.css').read_text() + '\n' + (source / 'shanghai.css').read_text() + '\n' + (source / 'audit.css').read_text())
comparison = json.loads((source / 'shanghai.json').read_text())
audit = json.loads((source / 'audit.json').read_text())
comparison['sources'].update(audit.pop('sources'))
comparison['audit'] = audit
ids = {n['id']: n for n in data['topics']}
for row in comparison['rows']:
    assert all(i in ids and ids[i]['subject'] == row['subject'] for i in row['topics'])
    assert all(s in comparison['sources'] for s in row['sources'])
for row in audit['rows']:
    assert all(i in ids and ids[i]['subject'] == row['subject'] for i in row['topics'])
    assert all(s in comparison['sources'] for s in row['sources'])
for row in audit['policies']:
    assert all(s in comparison['sources'] for s in row['sources'])
    assert all(ids[i]['subject'] == subject for subject, items in row['topics'].items() for i in items)
html = html.replace('/* SHANGHAI_DATA */', json.dumps(comparison, ensure_ascii=False, separators=(',', ':')).replace('<', '\\u003c'))
html = html.replace('/* MAP_DATA */', json.dumps(data, ensure_ascii=False, separators=(',', ':')).replace('<', '\\u003c'))
html = html.replace('/* BNU_DATA */', json.dumps(bnu, ensure_ascii=False, separators=(',', ':')).replace('<', '\\u003c'))
html = html.replace('/* MAP_SCRIPT */', ((source / 'app.js').read_text() + '\n' + (source / 'shanghai.js').read_text() + '\n' + (source / 'audit.js').read_text()).replace('</script', '<\\/script'))
outputs = [root / 'subject-maps.html']
if source != root:
    outputs.extend([root / 'dist/subject-maps.html', root / 'deliverables/subject-maps.html'])
for path in outputs:
    path.parent.mkdir(exist_ok=True)
    path.write_text(html)
    print(f'Built {path.relative_to(root)} ({path.stat().st_size} bytes)')
