// Le décor : un sol en coupe, dessiné en continu, et le lapin qui y creuse sa galerie.
const World = (() => {
  const cv = document.getElementById('world'), g = cv.getContext('2d');
  const still = matchMedia('(prefers-reduced-motion:reduce)');
  const GAP = 620, STEP = 900, TAU = Math.PI * 2;
  let W = 0, H = 0, S = 1, home = true, now = 0, last = 0;
  const holeX = (t) => t * GAP;
  const shaft = (t, y) => holeX(t) + 70 + 120 * Math.sin((Math.PI * y) / STEP) * (Math.floor(y / STEP) % 2 ? -1 : 1);
  const r = { t: 0, x: holeX(0) - 70, y: 0, dir: 1, rot: 0, mode: 'idle', squash: 0, lift: 0 };
  const cam = { x: r.x, y: 0, fx: 0.5, fy: 0.5 };
  const dug = {};            // profondeur creusée, par terrier
  let moves = [], bits = [], blink = 0;

  // Couches de terre : couleur au centre de chaque niveau.
  const soils = [[122, 78, 44], [214, 148, 66], [151, 57, 42], [96, 38, 76], [55, 34, 72], [30, 20, 48], [17, 11, 30]];
  const mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
  const css = (c, a = 1) => `rgba(${c.map((v) => v | 0).join()},${a})`;
  const soil = (y) => { const p = Math.max(0, Math.min(soils.length - 1.001, y / STEP)); return mix(soils[p | 0], soils[(p | 0) + 1], p % 1); };
  const rnd = (a, b, k) => { const v = Math.sin(a * 127.1 + b * 311.7 + k * 74.7) * 43758.5453; return v - Math.floor(v); };
  const ease = (p) => (p < 0.5 ? 2 * p * p : 1 - (2 - 2 * p) ** 2 / 2);

  const dot = (x, y, a, b = a, rot = 0) => { g.beginPath(); g.ellipse(x, y, a, b, rot, 0, TAU); g.fill(); };
  const line = (pts, w, c) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.beginPath(); pts.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](...p)); g.stroke(); };

  function resize() {
    const d = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    cv.width = W * d; cv.height = H * d;
    S = W < 860 ? 0.66 : Math.min(1.15, Math.max(0.8, W / 1300));
    g.setTransform(d, 0, 0, d, 0, 0);
    aim(1); if (still.matches) draw();
  }
  // Où le lapin se tient à l'écran.
  function aim(k) {
    const small = W < 860;
    const fx = small ? 0.5 : 0.25, fy = small ? (home ? 340 : 270) / H : home ? 0.72 : 0.6;
    cam.fx += (fx - cam.fx) * k; cam.fy += (fy - cam.fy) * k;
    cam.x += (r.x - cam.x) * k; cam.y += (r.y - cam.y) * k;
  }

  /* Trajets */
  const hop = (x, ms) => ({ kind: 'hop', x, ms });
  const run = (y) => ({ kind: 'run', y });
  function goto(t, level, jump) {
    home = level === 0;
    const y = level * STEP;
    if (jump || still.matches) {
      Object.assign(r, { t, x: holeX(t) - 70, y, rot: 0, mode: 'idle', dir: 1 });
      dug[t] = Math.max(dug[t] || 0, y); moves = []; bits = [];
      aim(1); draw();
      return 0;
    }
    moves = [];
    const from = r.y, atFloor = Math.abs(from % STEP) < 1;
    if (t !== r.t || Math.abs(from - y) > 1) {
      if (t !== r.t) {
        if (from > 1) { if (atFloor) moves.push(hop(shaft(r.t, from), 260)); moves.push(run(0)); }
      } else if (atFloor) moves.push(hop(shaft(t, from), 280));
      if (y > 0 || (t === r.t && from > 1)) { if (t !== r.t) moves.push(hop(shaft(t, 0), 700)); moves.push({ ...run(y), t }); }
    }
    moves.push({ ...hop(holeX(t) - 70, t !== r.t && y === 0 ? 700 : 340), t });
    let cur = from, total = 0;
    for (const m of moves) {
      if (m.kind === 'run') { m.ms = Math.min(2300, 500 + (Math.abs(m.y - cur) / STEP) * (m.y > cur ? 1100 : 500)); cur = m.y; }
      total += m.ms;
    }
    return total;
  }

  function step(dt) {
    const m = moves[0];
    r.mode = 'idle';
    if (m) {
      if (m.p === undefined) { m.p = 0; m.x0 = r.x; m.y0 = r.y; if (m.t !== undefined) r.t = m.t; }
      m.p = Math.min(1, m.p + dt / m.ms);
      if (m.kind === 'hop') {
        const far = Math.abs(m.x - m.x0), n = Math.max(1, Math.round(far / 210));
        r.x = m.x0 + (m.x - m.x0) * m.p;
        r.lift = Math.abs(Math.sin(m.p * Math.PI * n)) * Math.min(90, 26 + far * 0.25);
        if (far > 4) { r.dir = Math.sign(m.x - m.x0); r.mode = 'hop'; }
        r.rot = -Math.cos(m.p * Math.PI * n) * 0.18 * r.dir;
      } else {
        const down = m.y > m.y0;
        r.lift = 0;
        r.y = m.y0 + (m.y - m.y0) * ease(m.p);
        const nx = shaft(r.t, r.y);
        r.dir = nx < r.x ? -1 : 1; r.x = nx;
        r.mode = down ? 'dig' : 'climb';
        r.rot = (down ? 1.25 : -1.1) * r.dir;
        const fresh = r.y > (dug[r.t] || 0);
        if (fresh) dug[r.t] = r.y;
        if (down && bits.length < 160) for (let i = 0; i < (fresh ? 4 : 1); i++) bits.push({ x: r.x + (Math.random() - 0.5) * 70, y: r.y + 16, vx: (Math.random() - 0.5) * 420, vy: -260 - Math.random() * 420, a: 3 + Math.random() * 8, l: 1, c: soil(r.y - 200) });
      }
      if (m.p >= 1) {
        moves.shift();
        if (m.kind === 'run') { r.squash = 1; for (let i = 0; i < 22; i++) bits.push({ x: r.x, y: r.y, vx: (Math.random() - 0.5) * 520, vy: -Math.random() * 220, a: 3 + Math.random() * 6, l: 0.8, c: soil(r.y) }); }
        if (!moves.length) { r.dir = 1; r.rot = 0; r.lift = 0; }
      }
    }
    r.squash = Math.max(0, r.squash - dt / 320);
    for (const b of bits) { b.vy += 1150 * dt / 1000; b.x += b.vx * dt / 1000; b.y += b.vy * dt / 1000; b.l -= dt / 850; }
    bits = bits.filter((b) => b.l > 0);
    blink = (now / 1000) % 3.7 < 0.13;
    aim(1 - Math.exp(-dt / 130));
  }

  /* Dessin */
  function sky(top) {
    const s = g.createLinearGradient(0, 0, 0, Math.max(1, top));
    s.addColorStop(0, '#5fb4dc'); s.addColorStop(1, '#dff3ea');
    g.fillStyle = s; g.fillRect(0, 0, W, top + 40);
    g.fillStyle = '#fff1bd'; dot(W * 0.44, top - 300 * S, 44 * S);
    g.fillStyle = 'rgba(255,255,255,.9)';
    for (let i = 0; i < 5; i++) {
      const x = ((i * 431 + now * 0.012 - cam.x * 0.12) % (W + 400) + W + 400) % (W + 400) - 200, y = top - (290 + (i % 3) * 70) * S;
      dot(x, y, 52 * S, 20 * S); dot(x + 28 * S, y - 14 * S, 30 * S, 22 * S); dot(x - 24 * S, y - 8 * S, 24 * S, 16 * S);
    }
    [['#a9d8a4', 0.18, 128, 46], ['#74b878', 0.36, 74, 34], ['#4d9a62', 0.6, 36, 18]].forEach(([c, k, h, a], n) => {
      g.fillStyle = c; g.beginPath(); g.moveTo(0, top + 40);
      for (let x = 0; x <= W + 20; x += 20) g.lineTo(x, top - (h + a * Math.sin((x + cam.x * k * S) / (210 - n * 40) + n * 2)) * S);
      g.lineTo(W + 20, top + 40); g.fill();
    });
  }
  const buried = [
    () => { g.fillStyle = '#d9a441'; dot(0, 0, 20); g.fillStyle = '#fff8ee'; dot(0, 0, 15); line([[0, 0], [0, -9]], 2.5, '#2a1620'); line([[0, 0], [6, 4]], 2.5, '#2a1620'); g.strokeStyle = '#d9a441'; g.lineWidth = 4; g.beginPath(); g.arc(0, -25, 5, 0, TAU); g.stroke(); },
    () => { g.strokeStyle = '#e9c46a'; g.lineWidth = 5; g.beginPath(); g.arc(-16, 0, 9, 0, TAU); g.stroke(); line([[-7, 0], [22, 0], [22, 9]], 5, '#e9c46a'); line([[13, 0], [13, 7]], 5, '#e9c46a'); },
    () => { g.fillStyle = '#f3ead9'; for (const [a, b] of [[-20, -5], [-20, 5], [20, -5], [20, 5]]) dot(a, b, 7); g.fillRect(-20, -5, 40, 10); },
    () => { g.fillStyle = '#fff8ee'; g.beginPath(); g.roundRect(-15, -21, 30, 42, 4); g.fill(); g.fillStyle = '#d8435c'; dot(-4, -3, 5); dot(4, -3, 5); g.beginPath(); g.moveTo(-9, 0); g.lineTo(0, 12); g.lineTo(9, 0); g.fill(); },
    () => { g.strokeStyle = '#e8d3b0'; g.lineWidth = 5; g.beginPath(); for (let a = 0; a < 15; a += 0.3) g.lineTo(Math.cos(a) * a * 1.4, Math.sin(a) * a * 1.4); g.stroke(); },
    () => { g.fillStyle = '#ffd9df'; g.beginPath(); g.moveTo(-18, -10); g.lineTo(16, -10); g.quadraticCurveTo(14, 14, -1, 14); g.quadraticCurveTo(-16, 14, -18, -10); g.fill(); g.strokeStyle = '#ffd9df'; g.lineWidth = 4; g.beginPath(); g.arc(18, -1, 7, -1.4, 1.6); g.stroke(); },
  ];
  function earth(top) {
    const y0 = Math.max(0, (0 - top) / S), y1 = (H - top) / S;
    if (y1 <= 0) return;
    const s = g.createLinearGradient(0, Math.max(0, top), 0, H);
    for (let i = 0; i <= 6; i++) s.addColorStop(i / 6, css(soil(y0 + ((y1 - y0) * i) / 6)));
    g.fillStyle = s; g.fillRect(0, Math.max(0, top), W, H);
    const wx = (x) => (x - cam.x) * S + cam.fx * W, inv = (x) => (x - cam.fx * W) / S + cam.x;
    // Strates ondulées
    for (let k = Math.floor(y0 / 150); k <= y1 / 150 + 1; k++) if (k > 0) {
      g.fillStyle = k % 2 ? 'rgba(255,235,200,.07)' : 'rgba(20,5,20,.10)';
      g.beginPath();
      const w = (x, o) => top + (k * 150 + o + 16 * Math.sin(inv(x) / 170 + k * 1.9) + 8 * Math.sin(inv(x) / 61 + k)) * S;
      for (let x = 0; x <= W + 24; x += 24) g.lineTo(x, w(x, 0));
      for (let x = W + 24; x >= 0; x -= 24) g.lineTo(x, w(x, 46 + 30 * rnd(k, 1, 2)));
      g.fill();
    }
    // Cailloux et objets enfouis, toujours au même endroit
    const C = 150;
    for (let j = Math.floor(y0 / C); j <= y1 / C; j++) for (let i = Math.floor(inv(0) / C); i <= inv(W) / C; i++) {
      const x = wx((i + 0.15 + rnd(i, j, 1) * 0.7) * C), y = top + (j + 0.3 + rnd(i, j, 2) * 0.55) * C * S, v = rnd(i, j, 3), a = rnd(i, j, 4) * TAU;
      if (v > 0.83 && j > 0) { g.save(); g.translate(x, y); g.rotate(a * 0.3 - 0.9); g.scale(S, S); g.globalAlpha = 0.85; buried[(rnd(i, j, 5) * buried.length) | 0](); g.restore(); }
      else if (j * C > STEP * 3.4 && v > 0.5) { g.save(); g.translate(x, y); g.rotate(a); g.scale(S, S); g.globalAlpha = 0.55 + 0.35 * Math.sin(now / 700 + i * 3 + j); g.fillStyle = ['#ff9fb4', '#a8e0d8', '#ffd98a'][(v * 97 | 0) % 3]; g.beginPath(); g.moveTo(0, -20); g.lineTo(8, 0); g.lineTo(0, 15); g.lineTo(-8, 0); g.fill(); g.restore(); }
      else { g.fillStyle = v < 0.4 ? 'rgba(255,240,215,.16)' : 'rgba(20,5,20,.18)'; dot(x, y, (6 + v * 16) * S, (4 + v * 9) * S, a); }
    }
    if (top > -260) {
      for (let i = Math.floor(inv(0) / 90); i <= inv(W) / 90; i++) { const x = wx(i * 90 + rnd(i, 0, 7) * 50), l = (50 + 110 * rnd(i, 1, 7)) * S, b = (rnd(i, 2, 7) - 0.5) * 60 * S; g.strokeStyle = 'rgba(70,38,22,.65)'; g.lineWidth = 5 * S; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, top); g.quadraticCurveTo(x + b, top + l * 0.5, x + b * 0.4, top + l); g.stroke(); }
    }
  }
  function tunnel(t) {
    const deep = dug[t] || 0, x = holeX(t);
    if (deep > 0) {
      const pts = []; for (let y = 0; y <= deep; y += 30) pts.push([shaft(t, y), y]); pts.push([shaft(t, deep), deep]);
      g.save(); g.beginPath(); g.rect(cam.x - 3000, 0, 6000, cam.y + 4000); g.clip(); // rien ne dépasse de l'herbe
      const vis = pts.filter((p) => Math.abs(p[1] - cam.y) < H / S + 60);
      const rooms = []; for (let n = 1; n * STEP <= deep + 1; n++) rooms.push(n * STEP);
      const room = (y, k) => { g.beginPath(); g.ellipse(x, y - 105, 235 + k, 178 + k, 0, 0, TAU); };
      for (const [k, tone] of [[14, 0.62], [0, 0.3]]) {
        if (vis.length > 1) line(vis, 96 + k * 2, css(soil(cam.y).map((v) => v * tone)));
        for (const y of rooms) { g.fillStyle = css(soil(y).map((v) => v * tone)); room(y, k); g.fill(); }
      }
      for (const y of rooms) {
        g.save(); room(y, 0); g.clip();
        const l = g.createRadialGradient(x - 70, y - 120, 10, x - 70, y - 120, 260);
        l.addColorStop(0, 'rgba(255,214,160,.42)'); l.addColorStop(1, 'rgba(255,214,160,0)');
        g.fillStyle = l; g.fillRect(x - 250, y - 300, 500, 400);
        g.fillStyle = css(soil(y).map((v) => v * 0.72)); g.fillRect(x - 250, y, 500, 90);
        g.fillStyle = css(soil(y).map((v) => v * 0.9)); g.fillRect(x - 250, y, 500, 9);
        g.restore();
        if (deep > y + 40) { g.fillStyle = css(soil(y).map((v) => v * 0.22)); dot(shaft(t, y), y + 6, 54, 13); }
        g.save(); g.translate(x - 74, y - 212 + 6 * Math.sin(now / 900)); emblems[t](); g.restore();
      }
      g.restore();
    }
    g.fillStyle = '#5b3520'; dot(x + 70, 3, 76, 20);
    g.fillStyle = '#1d0f16'; dot(x + 70, 5, 58, 13);
  }
  const wave = (a, k) => { const p = []; for (let x = -70; x <= 70; x += 4) p.push([x, Math.sin(x / k + now / 260) * a * Math.cos((x / 70) * 1.4)]); return p; };
  const emblems = [
    () => { const u = 12 + 8 * Math.sin(now / 800); line([[-30, 24], [34, 24]], 17, '#fff3df'); g.fillStyle = '#fff3df'; dot(-50, 24, 11); g.globalAlpha = 0.75; line([[-26, -u], [38, -u]], 17, '#ff9fb0'); g.fillStyle = '#ff9fb0'; dot(-46, -u, 11); g.globalAlpha = 1; },
    () => { line(wave(26, 11), 5, '#ff9fb0'); line(wave(16, 6), 4, '#fff3df'); },
    () => { g.fillStyle = '#fff3df'; g.beginPath(); g.roundRect(-13, 2, 26, 38, 5); g.fill(); const f = 3 * Math.sin(now / 90); g.fillStyle = '#ffb454'; g.beginPath(); g.moveTo(-11, -10); g.quadraticCurveTo(-8 + f, -30, f, -48); g.quadraticCurveTo(14 + f, -26, 11, -10); g.quadraticCurveTo(0, 4, -11, -10); g.fill(); g.fillStyle = '#fff1bd'; dot(0, -13, 5, 9); },
    () => { g.fillStyle = '#fff3df'; g.beginPath(); g.moveTo(-56, 0); g.quadraticCurveTo(0, -46, 56, 0); g.quadraticCurveTo(0, 46, -56, 0); g.fill(); const e = 12 * Math.sin(now / 1100); g.fillStyle = '#c2314d'; dot(e, 0, 18); g.fillStyle = '#1d0f16'; dot(e, 0, 9); },
    () => { g.fillStyle = '#fff3df'; g.beginPath(); g.roundRect(-10, -4, 20, 44, 8); g.fill(); g.fillStyle = '#e2566d'; g.beginPath(); g.moveTo(-44, 2); g.quadraticCurveTo(-34, -48, 0, -48); g.quadraticCurveTo(34, -48, 44, 2); g.quadraticCurveTo(0, 14, -44, 2); g.fill(); g.fillStyle = '#fff3df'; dot(-18, -16, 7, 6); dot(8, -30, 7, 6); dot(24, -10, 6, 5); },
    () => { g.fillStyle = '#e8d3b0'; g.beginPath(); g.roundRect(-46, -44, 92, 26, 4); g.fill(); g.fillRect(-15, -18, 30, 60); g.fillStyle = '#c4a57c'; g.fillRect(3, -18, 12, 60); g.strokeStyle = '#8b6a48'; g.lineWidth = 3; g.beginPath(); g.arc(-2, 6, 7, 0, 5); g.stroke(); line([[-9, 24], [6, 24]], 3, '#8b6a48'); },
  ];

  function rabbit() {
    g.save();
    g.translate(r.x, r.y - r.lift);
    const active = r.mode !== 'idle', t = now / 1000;
    if (!active) { g.fillStyle = 'rgba(0,0,0,.25)'; dot(0, 2, 44, 7); }
    if (r.mode === 'dig' || r.mode === 'climb') g.translate(0, -34);
    g.scale(r.dir, 1); g.rotate(r.rot * r.dir);
    const q = Math.sin(r.squash * Math.PI) * 0.22, br = active ? 0 : 0.015 * Math.sin(t * 2.6);
    g.scale(1 + q, 1 - q + br);
    if (r.mode === 'dig' || r.mode === 'climb') g.translate(0, 34);
    const W1 = '#fffaf2', SH = '#e4d2cb', PK = '#ff9aa8';
    const kick = r.mode === 'hop' ? Math.min(1, r.lift / 40) : active ? 0.6 + 0.4 * Math.sin(t * 26) : 0;
    // arrière
    g.fillStyle = W1; dot(-42, -30, 12);
    g.save(); g.translate(-20, -12); g.rotate(kick * 0.9); g.fillStyle = SH; dot(4 - kick * 14, 5, 24, 8); g.restore();
    // oreilles
    const sway = active ? -0.75 : 0.06 * Math.sin(t * 1.7) + (t % 5 < 0.35 ? 0.22 * Math.sin(t * 40) : 0);
    for (const [ox, a, c] of [[22, -0.3, SH], [32, 0.02, W1]]) { g.save(); g.translate(ox, -84); g.rotate(a + sway); g.fillStyle = c; dot(0, -26, 9.5, 31); g.fillStyle = PK; dot(1, -25, 4.5, 21); g.restore(); }
    // corps et gilet
    g.fillStyle = W1; dot(-8, -32, 38, 31, -0.15);
    g.save(); g.beginPath(); g.ellipse(-8, -32, 38, 31, -0.15, 0, TAU); g.clip();
    g.fillStyle = SH; dot(-14, 0, 44, 13);
    g.fillStyle = '#c2314d'; g.beginPath(); g.moveTo(4, -70); g.quadraticCurveTo(-8, -34, 6, 4); g.lineTo(44, 4); g.lineTo(44, -70); g.fill();
    g.restore();
    g.strokeStyle = '#ffd36e'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(8, -34); g.quadraticCurveTo(12, -20, 20, -24); g.stroke();
    g.fillStyle = '#ffd36e'; dot(9, -22 + (active ? 3 * Math.sin(t * 20) : 0), 6); g.fillStyle = '#fffaf2'; dot(9, -22 + (active ? 3 * Math.sin(t * 20) : 0), 3.6);
    // cuisse et pattes avant
    g.fillStyle = W1; dot(-22, -19, 20, 18);
    const paw = active ? Math.sin(t * 34) : 0;
    for (const s of [1, -1]) { g.save(); g.translate(20, -20); g.rotate((active ? -0.9 : 0) + s * paw * 0.7); g.fillStyle = s > 0 ? SH : W1; dot(s > 0 ? 6 : 0, 11, 7, 14); g.restore(); }
    g.fillStyle = W1; if (!active) dot(-12, -4, 23, 7);
    // tête
    dot(33, -62, 25, 22, 0.1); g.fillStyle = SH; dot(38, -45, 15, 5);
    g.fillStyle = 'rgba(255,125,144,.35)'; dot(38, -54, 7, 5);
    if (blink) line([[36, -66], [45, -66]], 3, '#2a1620'); else { g.fillStyle = '#2a1620'; dot(41, -66, 4.6, 5.6); g.fillStyle = '#fff'; dot(42.6, -68, 1.7); }
    g.fillStyle = '#ff7d90'; dot(57, -61 + (active ? 0 : 0.8 * Math.sin(t * 9)), 4, 3);
    line([[50, -54], [66, -52]], 1.2, 'rgba(42,22,32,.4)'); line([[50, -56], [66, -59]], 1.2, 'rgba(42,22,32,.4)');
    g.restore();
  }

  function draw() {
    const top = cam.fy * H - cam.y * S;
    g.clearRect(0, 0, W, H);
    if (top > -40) sky(top);
    earth(top);
    g.save();
    g.translate(cam.fx * W, cam.fy * H); g.scale(S, S); g.translate(-cam.x, -cam.y);
    if (top > -60) {
      const a = cam.x - cam.fx * W / S, b = a + W / S;
      g.fillStyle = '#3c8a55'; g.beginPath(); g.moveTo(a, 16);
      for (let x = a; x <= b + 20; x += 20) g.lineTo(x, -9 - 4 * Math.sin(x / 60)); g.lineTo(b + 20, 16);
      for (let x = b + 20; x >= a; x -= 14) g.lineTo(x, 16 + 9 * Math.abs(Math.sin(x / 17))); g.fill();
      for (let i = Math.floor(a / 46); i <= b / 46; i++) {
        const x = i * 46 + rnd(i, 3, 3) * 30, w = 5 * Math.sin(now / 800 + i);
        for (const o of [-6, 0, 6]) line([[x + o, -6], [x + o * 1.7 + w, -22 - 12 * rnd(i, o, 1)]], 3, '#2f7546');
        if (rnd(i, 9, 9) > 0.72) { g.fillStyle = '#fff3df'; for (let k = 0; k < 5; k++) dot(x + w + 6 * Math.cos(k * 1.257), -36 + 6 * Math.sin(k * 1.257), 4.5); g.fillStyle = '#ffb454'; dot(x + w, -36, 4); }
      }
    }
    for (let t = 0; t < emblems.length; t++) if (top > -80 || t === r.t) tunnel(t);
    rabbit();
    for (const b of bits) { g.fillStyle = css(b.c.map((v) => Math.min(255, v * 1.15)), Math.min(1, b.l * 1.6)); dot(b.x, b.y, b.a, b.a * 0.8); }
    g.restore();
    const dark = Math.min(0.72, cam.y / STEP * 0.16);
    if (dark > 0.02) {
      const cx = cam.fx * W, cy = (r.y - cam.y) * S + cam.fy * H - 90 * S;
      const v = g.createRadialGradient(cx, cy, 130 * S, cx, cy, 620 * S);
      v.addColorStop(0, 'rgba(12,5,18,0)'); v.addColorStop(1, `rgba(12,5,18,${dark})`);
      g.fillStyle = v; g.fillRect(0, 0, W, H);
    }
  }
  function frame(ts) {
    const dt = Math.min(50, ts - last || 16); last = ts; now = ts;
    if (!still.matches) { step(dt); draw(); }
    requestAnimationFrame(frame);
  }
  addEventListener('resize', resize);
  resize();
  requestAnimationFrame(frame);
  return { goto, set home(v) { home = v; } };
})();
