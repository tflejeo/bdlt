{
  const $ = (id) => document.getElementById(id);
  const KEY = 'rabbit-hole:decorporation';
  const levels = [...document.querySelectorAll('.level')];

  // Réponses gardées dans le navigateur seulement (le site marche aussi sans).
  let state = { start: 2, end: null, deepest: 0, answers: {} };
  try { state = { ...state, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {} };

  // Illustrations : un tunnel vu d'en haut, avec un objet au centre pour chaque niveau.
  const rings = {
    lit: ['#c98a34', '#a9682a', '#824822', '#5b2e1b', '#351a14'],
    lune: ['#7b2a20', '#63201d', '#4b181d', '#34111c', '#210b18'],
    cerveau: ['#47193a', '#38122f', '#2b0d26', '#1f091d', '#140614'],
    dossier: ['#271733', '#201229', '#190e20', '#130a19', '#0d0712'],
    etoiles: ['#241432', '#321c4a', '#432a66', '#5b3d86', '#7a5aa6'],
    fond: ['#241432', '#4a2750', '#8a4468', '#d5758a', '#ffd3b8'],
  };
  const star = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff8ee"/>`;
  const things = {
    lit: `<g transform="rotate(-18 200 200)"><rect x="118" y="150" width="14" height="112" rx="6" fill="#8a4f2a"/><rect x="276" y="182" width="12" height="80" rx="6" fill="#6b3a20"/>
      <rect x="126" y="206" width="156" height="34" rx="8" fill="#fff8ee"/><rect x="134" y="188" width="46" height="24" rx="11" fill="#fff"/><circle cx="170" cy="184" r="15" fill="#f0b48f"/><path d="M155 182q2-18 18-16q14 2 12 14q-14-6-30 2z" fill="#3a1c14"/>
      <path d="M176 198q24-20 50-10q30 8 56 6v34H176z" fill="#ff8fa3"/><path d="M176 218q50 10 106-4v14H176z" fill="#d9627a"/></g>`,
    lune: `<path d="M222 122a66 66 0 1 0 50 96a54 54 0 1 1-50-96z" fill="#ffe9b8"/><path d="M118 262q30-26 82-22t88 22q-20 18-86 18t-84-18z" fill="#fff8ee"/><circle cx="140" cy="250" r="14" fill="#f0b48f"/>
      <path d="M132 220q26-18 74-14t74 20" stroke="#ff8fa3" stroke-width="5" stroke-dasharray="2 12" stroke-linecap="round" fill="none"/>${star(262, 146, 4)}${star(290, 186, 3)}${star(150, 120, 3)}`,
    cerveau: `<path d="M134 216q-22-20-4-44q2-32 36-32q18-22 46-10q34-6 42 24q28 14 16 46q0 28-32 28q-14 18-38 8q-20 12-34-2q-24 4-32-18z" fill="#ff9fb0"/><path d="M134 216q50 6 136-16q0 28-32 28q-14 18-38 8q-20 12-34-2q-24 4-32-18z" fill="#d96f88"/>
      <path d="M160 160q18 0 16 20M200 138q-4 20 14 26M184 200q14-14 30 0M226 176q16-8 26 6M146 194q12-6 18 6" stroke="#a03f5b" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M214 230q0 28 16 40" stroke="#d96f88" stroke-width="14" stroke-linecap="round" fill="none"/>
      <path d="M306 92L244 164" stroke="#fff8ee" stroke-width="5" stroke-linecap="round"/><circle cx="242" cy="166" r="9" fill="#ffe27a"/>`,
    dossier: `<g transform="rotate(-6 200 200)"><path d="M122 142h58l14 16h86v112H122z" fill="#c9995a"/><rect x="138" y="124" width="122" height="130" rx="3" fill="#fff8ee"/><path d="M154 148h72M154 164h90M154 180h84M154 196h90M154 212h60" stroke="#b9a99c" stroke-width="5"/><path d="M154 164h52M178 196h66" stroke="#2a1620" stroke-width="9"/>
      <path d="M118 178h166l-8 96H126z" fill="#dfb274" opacity=".96"/><path d="M118 178h166l-2 14H119z" fill="#f2cd95"/></g><g transform="rotate(14 274 120)"><rect x="244" y="82" width="62" height="78" rx="3" fill="none" stroke="#ff8fa3" stroke-width="4" stroke-dasharray="8 7"/><text x="275" y="131" text-anchor="middle" font-family="Caprasimo,Georgia,serif" font-size="27" fill="#ff8fa3">25</text></g>`,
    etoiles: `${[[130, 140, 3], [160, 100, 4], [260, 120, 3], [290, 180, 4], [110, 210, 3], [275, 270, 3]].map((s) => star(...s)).join('')}
      <path d="M200 238q-34-30 6-62" stroke="#ffd3b8" stroke-width="3" stroke-dasharray="4 6" fill="none"/>
      <g fill="#fff8ee"><circle cx="150" cy="256" r="13"/><rect x="164" y="246" width="92" height="21" rx="10"/></g><g fill="#ff8fa3"><circle cx="158" cy="160" r="13"/><rect x="172" y="150" width="92" height="21" rx="10"/></g>`,
    fond: `<use href="#rabbit" x="142" y="122" width="116" height="143"/>`,
  };
  const blob = (r, seed) => {
    const p = Array.from({ length: 10 }, (_, i) => {
      const a = (i / 10) * Math.PI * 2, d = r * (1 + 0.045 * Math.sin(i * 2.4 + seed * 1.7));
      return [200 + d * Math.cos(a), 200 + d * Math.sin(a)];
    });
    const mid = (a, b) => `${((a[0] + b[0]) / 2).toFixed(1)} ${((a[1] + b[1]) / 2).toFixed(1)}`;
    return `M${mid(p[9], p[0])}` + p.map((q, i) => `Q${q.map((v) => v.toFixed(1)).join(' ')} ${mid(q, p[(i + 1) % 10])}`).join('') + 'z';
  };
  const picture = (name) => `<svg viewBox="0 0 400 400" aria-hidden="true">${rings[name].map((c, i) =>
    `<path class="ring" style="animation-delay:${i * 60}ms" d="${blob(194 - i * 17, i)}" fill="${c}"/>`).join('')}${things[name]}</svg>`;

  for (const s of levels) {
    if (s.dataset.art) {
      const art = document.createElement('div');
      art.className = 'art';
      art.innerHTML = picture(s.dataset.art);
      s.prepend(art);
    }
    const ask = s.querySelector('.ask');
    if (ask) {
      const reply = document.createElement('p');
      reply.className = 'reply';
      reply.setAttribute('aria-live', 'polite');
      ask.append(reply);
      const buttons = [...ask.querySelectorAll('button')];
      const choose = (i) => {
        buttons.forEach((b, j) => b.setAttribute('aria-pressed', i === j));
        reply.textContent = buttons[i]?.dataset.r ?? '';
      };
      buttons.forEach((b, i) => b.addEventListener('click', () => { choose(i); state.answers[s.id] = i; save(); }));
      choose(state.answers[s.id]);
    }
    if (s.dataset.next) {
      const move = document.createElement('div');
      move.className = 'move';
      move.innerHTML = `<a class="ghost" href="#${s.dataset.prev}">Remonter</a><p>${s.dataset.tease}</p><a class="go" href="#${s.dataset.next}">Descendre</a>`;
      s.append(move);
    }
  }

  const show = (focus) => {
    const s = levels.find((l) => l.id === location.hash.slice(1)) ?? levels[0];
    const n = Number(s.dataset.n);
    levels.forEach((l) => { l.hidden = l !== s; });
    document.body.dataset.level = n;
    if (n > state.deepest) { state.deepest = n; save(); }
    $('rail').innerHTML = levels.slice(1).map((l) => {
      const k = Number(l.dataset.n), name = k === 6 ? 'Le fond' : `Niveau ${k}`;
      return `<a ${k <= state.deepest ? `href="#${l.id}"` : 'aria-disabled="true"'} ${k === n ? 'aria-current="page"' : ''} aria-label="${name}"><span>${k === 6 ? '?' : k}</span></a>`;
    }).join('');
    if (focus) {
      scrollTo(0, 0);
      const h = s.querySelector('h1');
      h.tabIndex = -1;
      h.style.outline = 'none';
      h.focus({ preventScroll: true });
    }
  };

  const result = () => {
    $('result').hidden = state.end === null;
    if (state.end === null) return;
    for (const k of ['start', 'end']) {
      $(`b-${k}`).style.width = `${state[k] * 10}%`;
      $(`v-${k}`).textContent = state[k];
    }
    const d = state.end - state.start, pts = `${Math.abs(d)} point${Math.abs(d) > 1 ? 's' : ''}`;
    $('verdict').textContent = d > 0 ? `Tu y crois ${pts} de plus qu'en entrant. Reste à savoir quel niveau t'a fait bouger.`
      : d < 0 ? `Tu y crois ${pts} de moins. Descendre au fond rend parfois plus sceptique, et c'est très bien.`
      : `Tu n'as pas bougé d'un point, mais tu sais maintenant pourquoi.`;
  };

  for (const k of ['start', 'end']) {
    const input = $(k), out = document.querySelector(`output[for=${k}]`);
    const paint = () => { out.textContent = input.value; };
    if (state[k] !== null) input.value = state[k];
    paint();
    input.addEventListener('input', () => { paint(); if (k === 'start') { state.start = Number(input.value); save(); result(); } });
  }
  $('start-form').addEventListener('submit', (e) => { e.preventDefault(); location.hash = 'niveau-1'; });
  $('end-form').addEventListener('submit', (e) => { e.preventDefault(); state.end = Number($('end').value); save(); result(); });
  $('again').addEventListener('click', () => { try { localStorage.removeItem(KEY); } catch {} location.hash = ''; location.reload(); });

  addEventListener('hashchange', () => show(true));
  result();
  show(false);
}
