#!/usr/bin/env python3
"""Rebuild the What's new page from a release of CEA Atlas.

    python3 tools/news.py "/path/to/CEA Atlas" [changes-X.md ...]

The folder is an unzipped release. Its own What's new page (news/) gives the
drawings, the words and the look. Each changes-X.md adds a full list of changes
for that version to changelog.html, unless it is there already.
"""
import html, json, re, shutil, subprocess, sys
from pathlib import Path

SITE = Path(__file__).resolve().parent.parent
ext = Path(sys.argv[1])
changes = [Path(p) for p in sys.argv[2:]]
version = json.loads((ext / 'manifest.json').read_text())['version']
news_js = (ext / 'news/whats-new.js').read_text()
news_css = (ext / 'news/whats-new.css').read_text()


def inline(t):
    t = html.escape(t, quote=False)
    t = re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', t)
    return re.sub(r'`([^`]+)`', r'<code>\1</code>', t)


def entry_from_md(md):
    """Bullets of a changes-X.md as list items. The paragraphs after them are about permissions and tests, which privacy.html covers."""
    out, sub = [], False
    for line in md.splitlines():
        if line.startswith('  - '):
            if not sub: out[-1] = out[-1][:-5] + '<ul>'; sub = True
            out.append(f'<li>{inline(line[4:])}</li>')
        elif line.startswith('- '):
            if sub: out.append('</ul></li>'); sub = False
            out.append(f'<li>{inline(line[2:])}</li>')
    if sub: out.append('</ul></li>')
    return '\n'.join(out)


# 1. The full changes, kept from the page as it was, plus any new versions.
page = (SITE / 'changelog.html').read_text()
entries = {}
for m in re.finditer(r'<article class="(?:ver|entry)" id="v([\d.]+)"[^>]*>(.*?)</article>', page, re.S):
    body = m.group(2)
    items = re.search(r'<ul>(.*)</ul>', body, re.S).group(1).strip()
    t = re.search(r'</span>(.*?)</h2>', body, re.S)
    entries[m.group(1)] = re.sub(r'\s*<small>.*?</small>', '', t.group(1)).strip() if t else '', items
for p in changes:
    v = re.search(r'changes-([\d.]+)\.md', p.name).group(1)
    if v not in entries: entries[v] = '', entry_from_md(p.read_text())
key = lambda v: tuple(int(x) for x in v.split('.'))
order = sorted(entries, key=key, reverse=True)


def article(v):
    t, items = entries[v]
    minor = '.'.join(v.split('.')[:2])
    head = f'<span class="vb">{v}</span>{t}' if t else f'<span class="vb">{v}</span>'
    return (f'    <article class="entry" id="v{v}" data-v="{minor}">\n      <h2>{head}</h2>\n'
            f'      <ul>\n      {items}\n    </ul>\n    </article>')


# 2. The drawings: the extension's page, with what only works inside the extension taken out.
start = news_js.index('  const draw = (from) =>')
site_js = news_js[:start] + (SITE / 'tools/news-site.js').read_text()
site_js = site_js.replace(" * What's new: opens once after an update (background.js), or from the foot of any CEA Atlas page.",
                          " * What's new, on the CEA Atlas website. Made by tools/news.py from the extension's own page: change it there.")
(SITE / 'news').mkdir(exist_ok=True)
(SITE / 'news/news.js').write_text(site_js)
(SITE / 'news/news.css').write_text(news_css + '\n' + (SITE / 'tools/news-site.css').read_text())
dump = subprocess.run(['node', '-e', '''
const fs=require("fs");global.window={};eval(fs.readFileSync(process.argv[1],"utf8"));const A=window.__aacCea;
const js=fs.readFileSync(process.argv[2],"utf8");const used=new Set(["star","arrow-left","arrow-right","chevron-down","triangle-exclamation"]);
for(const m of js.matchAll(/\\[\\s*'([a-z0-9-]+)',\\s*'/g))used.add(m[1]);for(const m of js.matchAll(/(?:icon|glyph)\\('([a-z0-9-]+)'\\)/g))used.add(m[1]);
const icons={};for(const n of [...used].sort())if(A.icons[n])icons[n]=A.icons[n];process.stdout.write(JSON.stringify({icons,ridges:A.ridges}));
''', str(ext / 'content/assets.js'), str(ext / 'news/whats-new.js')], capture_output=True, text=True, check=True).stdout
d = json.loads(dump)
(SITE / 'news/assets.js').write_text(
    '/* Drawings for the What\'s new page, taken from CEA Atlas by tools/news.py.\n'
    '   Icons: Font Awesome Free by @fontawesome, https://fontawesome.com, CC BY 4.0. */\n'
    f'window.__aacCea = {{ icons: {json.dumps(d["icons"], separators=(",", ":"))}, ridges: {json.dumps(d["ridges"])} }};\n')
for f in ['BarlowCondensed-800.woff2', 'OFL-BarlowCondensed.txt', 'Inter-Variable.woff2', 'OFL-Inter.txt']:
    shutil.copy(ext / 'fonts' / f, SITE / 'fonts' / f)
shutil.copy(ext / 'img/atlas.png', SITE / 'img/atlas.png')

# 3. The page.
log = '\n'.join(article(v) for v in order)
out = (SITE / 'tools/news-page.html').read_text().replace('{{VERSION}}', version).replace('{{LOG}}', log)
(SITE / 'changelog.html').write_text(out)
print(f'changelog.html: {version}, {len(order)} versions, {len(d["icons"])} icons')
