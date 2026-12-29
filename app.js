{
  const $ = (id) => document.getElementById(id);
  const KEY = 'terrier-lapin-blanc';
  const FACETS = ["Ce qu'on raconte", "Ce qu'on a étudié", "L'avis du sceptique", 'Ce qui reste ouvert'];
  // Réponses gardées dans le navigateur seulement (le site marche aussi sans).
  let state = {};
  try { state = JSON.parse(localStorage.getItem(KEY)) || {}; } catch {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {} };
  const of = (id) => (state[id] ??= { deepest: 0, answers: {} });

  const HARE = '<svg viewBox="0 0 40 44" aria-hidden="true"><g fill="#fffaf2" stroke="#2a1620" stroke-width="2"><ellipse cx="15" cy="13" rx="5" ry="12" transform="rotate(-10 15 13)"/><ellipse cx="26" cy="13" rx="5" ry="12" transform="rotate(8 26 13)"/><circle cx="20" cy="30" r="12.500"/></g><circle cx="16" cy="29" r="1.800" fill="#2a1620"/><circle cx="25" cy="29" r="1.800" fill="#2a1620"/><ellipse cx="20.500" cy="34" rx="2.200" ry="1.600" fill="#ff7d90"/></svg>';
  const gauge = (id, label, value) => `<div class="gauge"><label for="${id}">${label}</label><div><input id="${id}" type="range" min="0" max="10" value="${value ?? 5}"><output for="${id}">${value ?? '?'}</output></div><p><span>0, foutaises</span><span>10, j'en suis sûr</span></p></div>`;
  const link = (s) => `<a href="${s[1]}">${s[0]}</a>`;

  $('themes').innerHTML = THEMES.map((t) => `<li><a href="#${t.id}-1" data-id="${t.id}"><strong>${t.name}</strong><span>${t.hint}</span><em></em></a></li>`).join('');
  $('themes').addEventListener('pointerover', (e) => peek(e, 'mouse'));
  $('themes').addEventListener('focusin', (e) => peek(e));
  let peekTimer, seen = 0;
  function peek(e, only) {
    const a = e.target.closest('a');
    if (!a || (only && e.pointerType !== only) || a.contains(e.relatedTarget)) return;
    clearTimeout(peekTimer);
    peekTimer = setTimeout(() => { if (route().home) World.goto(seen = THEMES.findIndex((t) => t.id === a.dataset.id), 0); }, 140);
  }

  function route() {
    const [, id, part] = location.hash.match(/^#([a-z]+)-(\d|fond)$/) ?? [];
    const i = THEMES.findIndex((t) => t.id === id), t = THEMES[i];
    if (!t) return { home: true };
    const end = t.levels.length + 1, n = part === 'fond' ? end : Number(part);
    return n >= 1 && n <= end ? { t, i, n, end } : { home: true };
  }
  const href = (t, n) => (n < 1 ? '#surface' : `#${t.id}-${n > t.levels.length ? 'fond' : n}`);

  function levelView(t, n) {
    const l = t.levels[n - 1], mem = of(t.id);
    return `<p class="where">${t.name}, niveau ${n} sur ${t.levels.length}</p>
      <h1>${l.title}</h1><p class="lead">${l.lead}</p>
      ${n === 1 ? gauge('start', `Avant de creuser : ${t.belief.charAt(0).toLowerCase()}${t.belief.slice(1)}`, mem.start) : ''}
      <fieldset class="ask"><legend>${l.ask}</legend>${l.answers.map((a, i) => `<button data-i="${i}" aria-pressed="false">${a[0]}</button>`).join('')}<p class="reply" aria-live="polite"></p></fieldset>
      <div class="facets">${l.facets.map((f, i) => `<section><h2>${FACETS[i]}</h2><p>${f}</p></section>`).join('')}</div>
      ${(l.shelves ?? []).map((s) => `<section class="shelf"><h2>${s.title}</h2><dl>${s.items.map((x) => `<dt>${x[2] ? `<a href="${x[2]}">${x[0]}</a>` : x[0]}</dt><dd>${x[1]}</dd>`).join('')}</dl></section>`).join('')}
      ${l.care ? `<p class="care"><strong>Prudence.</strong> ${l.care}</p>` : ''}
      ${l.sources ? `<p class="src">Sources : ${l.sources.map(link).join(', ')}.</p>` : ''}
      <div class="move"><p>${l.tease ?? 'Plus bas : le fond, et ta réponse.'}</p><a class="dig" href="${href(t, n + 1)}">Creuser</a><a class="up" href="${href(t, n - 1)}">Remonter</a></div>`;
  }
  function endView(t) {
    const mem = of(t.id), rest = THEMES.filter((o) => o !== t);
    return `<p class="where">${t.name}</p><h1>Le fond du terrier</h1><p class="lead">Même question qu'à l'entrée, sans bonne réponse.</p>
      ${gauge('end', t.belief, mem.end)}<div id="result" aria-live="polite"></div>
      <section class="shelf"><h2>Un autre trou ?</h2><p class="chips">${rest.map((o) => `<a href="#${o.id}-1">${o.name}</a>`).join('')}</p></section>
      <div class="move"><a class="dig" href="#surface">Remonter à la surface</a><a class="up" href="${href(t, t.levels.length)}">Un niveau plus haut</a></div>`;
  }
  function result(mem) {
    if (mem.end == null) return;
    const bar = (name, v) => `<div class="bar"><span>${name}</span><i><b style="width:${v * 10}%"></b></i><strong>${v}</strong></div>`;
    const d = mem.end - mem.start, pts = `${Math.abs(d)} point${Math.abs(d) > 1 ? 's' : ''}`;
    $('result').innerHTML = mem.start == null ? '<p>Tu n\'avais pas répondu en entrant : impossible de savoir si tu as bougé.</p>'
      : bar('En entrant', mem.start) + bar('Au fond', mem.end) + `<p>${d > 0 ? `Tu y crois ${pts} de plus. Reste à savoir quel niveau t'a fait bouger.` : d < 0 ? `Tu y crois ${pts} de moins. Creuser rend parfois plus sceptique, et c'est très bien.` : "Tu n'as pas bougé, mais tu sais mieux pourquoi."}</p>`;
  }

  function depth(at) {
    if (at.home) { $('depth').innerHTML = ''; return; }
    const mem = of(at.t.id);
    $('depth').innerHTML = `<i style="--at:${(at.n - 1) / (at.end - 1)}">${HARE}</i>` + Array.from({ length: at.end }, (_, k) => {
      const n = k + 1, name = n === at.end ? 'Le fond' : `Niveau ${n}`;
      return `<a ${n <= mem.deepest ? `href="${href(at.t, n)}"` : 'aria-disabled="true"'} ${n === at.n ? 'aria-current="page"' : ''} aria-label="${name}"><span>${n === at.end ? '?' : n}</span></a>`;
    }).join('');
  }

  let timer;
  function show(first) {
    const at = route(), panel = $('panel');
    clearTimeout(timer); clearTimeout(peekTimer);
    if (at.home) {
      for (const a of document.querySelectorAll('#themes a')) { const m = state[a.dataset.id]; a.querySelector('em').textContent = m?.deepest ? (m.deepest > THEMES.find((t) => t.id === a.dataset.id).levels.length ? 'Fond atteint' : `Creusé au niveau ${m.deepest}`) : ''; }
      World.goto(seen, 0, first);
      panel.hidden = true; $('home').hidden = false;
      document.title = 'Bienvenue dans le terrier';
    } else {
      const mem = of(at.t.id);
      seen = at.i;
      const wait = World.goto(at.i, at.n, first);
      mem.deepest = Math.max(mem.deepest, at.n); save();
      $('home').hidden = true; panel.hidden = true;
      document.title = `${at.n === at.end ? 'Le fond' : at.t.levels[at.n - 1].title} | Le terrier`;
      timer = setTimeout(() => {
        panel.innerHTML = at.n === at.end ? endView(at.t) : levelView(at.t, at.n);
        panel.hidden = false;
        if (at.n === at.end) result(mem);
        else if (mem.answers[at.n] != null) answer(at, mem.answers[at.n]);
        if (!first) { const h = panel.querySelector('h1'); h.tabIndex = -1; h.focus({ preventScroll: true }); }
      }, Math.max(0, wait - 420));
    }
    depth(at);
    if (!first) scrollTo(0, 0);
  }
  function answer(at, i) {
    const f = document.querySelector('.ask');
    f.querySelectorAll('button').forEach((b, j) => b.setAttribute('aria-pressed', i === j));
    f.querySelector('.reply').textContent = at.t.levels[at.n - 1].answers[i][1];
  }
  $('panel').addEventListener('click', (e) => {
    const b = e.target.closest('.ask button');
    if (!b) return;
    const at = route(), i = Number(b.dataset.i);
    answer(at, i); of(at.t.id).answers[at.n] = i; save();
  });
  $('panel').addEventListener('input', (e) => {
    if (e.target.type !== 'range') return;
    const mem = of(route().t.id), v = Number(e.target.value);
    mem[e.target.id] = v; e.target.parentElement.querySelector('output').textContent = v; save();
    if (e.target.id === 'end') result(mem);
  });
  addEventListener('hashchange', () => show(false));
  show(true);
}
