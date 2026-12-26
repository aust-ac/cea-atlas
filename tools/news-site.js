  // On the website there's no "since you last looked": the newest two versions are open, the rest wait under Earlier versions.
  // Under each version is the full list of its changes, which the page holds already in #log so it reads without the script.
  const now = root.dataset.version;
  // Drawings made of the extension's own pictures stay in the extension. The rank slides are among them, so the site shows their icon instead.
  const OWN = new Set(['rkn']);
  // Fixes the site wants easy to find, shown first under the version that carries them.
  const FIX = { '0.57': [['list-check', 'CEA’s own reports open again', 'A report opened from the Reports list could show “CEA has nothing on this page”. It was fixed in 0.56.4 and is in this version.', '', 'Open <b>Reports</b>, then any report']] };
  const draw = () => {
    const all = NEWS.filter((n) => num(n.v) <= num(now)), top = all.slice(0, 2), rest = all.slice(2);
    const log = [...document.querySelectorAll('#log .entry')], oldest = all.length ? num(all[all.length - 1].v) : 0;
    const every = (list) => list.length ? h('div', 'every', ...list.map((e) => {
      const d = h('details', 'all', h('summary', '', glyph('list-check'), h('span', '', `All the changes in ${e.id.slice(1)}`), glyph('chevron-down')));
      const t = e.querySelector('h2'); if (t && t.textContent.trim() !== e.id.slice(1)) d.querySelector('span').append(h('small', '', t.textContent.replace(e.id.slice(1), '').trim()));
      d.append(e.querySelector('ul')); d.id = e.id; return d; })) : null;
    NEWS.forEach((n) => { if (FIX[n.v]) n.items = [...FIX[n.v], ...n.items]; });
    const part = (n, list) => h('section', 'ver', h('div', 'stop', h('span', 'num', n.v)), h('div', '', h('h2', '', n.t), n.items.length ? h('div', 'items', ...n.items.map(([ico, t, x, pic0, where]) => { const pic = OWN.has(pic0) ? null : pic0;
      const el = h('article', pic ? 'big' : 'small', pic ? h('div', `pic ${pic}`, ...DRAW[pic]()) : icon(ico), h('div', 'say', h('h3', '', t), h('p', '', x), where ? hint(where) : null)); if (pic) el.firstElementChild.setAttribute('aria-hidden', 'true'); return el; })) : null, every(list)));
    const mine = (n) => log.filter((e) => e.dataset.v === n.v);
    document.getElementById('lead').replaceChildren(h('b', '', `Version ${now}. `), 'What changed, newest first, each with its full list.');
    const main = document.getElementById('main'); main.replaceChildren(...top.map((n) => part(n, mine(n))));
    const first = log.filter((e) => num(e.dataset.v) < oldest);
    const older = [...rest.map((n) => part(n, mine(n))), ...(first.length ? [part({ v: 'Before', t: 'The first versions', items: [] }, first)] : [])];
    if (older.length) main.append(h('details', 'more', h('summary', '', 'Earlier versions', glyph('chevron-down')), ...older));
    document.getElementById('log').remove();
    const seen = new IntersectionObserver((l) => l.forEach((e) => e.target.classList.toggle('on', e.isIntersecting)), { threshold: 0.25 }); // the drawings only move while they're on screen
    main.querySelectorAll('.pic').forEach((p) => seen.observe(p));
  };
  // A link to one version (changelog.html#v0.45.0) opens it, and whatever it's folded inside.
  const show = () => {
    const t = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (!t) return;
    for (let d = t; d; d = d.parentElement) if (d.tagName === 'DETAILS') d.open = true;
    t.scrollIntoView({ block: 'start' });
  };
  const dark = matchMedia('(prefers-color-scheme: dark)');
  wear('auto'); dark.addEventListener('change', () => wear('auto'));
  scene(); draw(); root.dataset.ready = ''; show(); addEventListener('hashchange', show);
})();
