// 🧩 Puzzle Corner (holiday): problem-solving games she can play by herself.
// Memory Match, Picture Sudoku, Slide Puzzle, Maze, Word Search and Mystery Numbers.
// Every puzzle solved wins coins; every 3 puzzles solved wins a 🎟️ Fun Zone ticket.
// Each puzzle gets a little harder (level 1 → 3) every time she solves it.
import { pick, shuffle, esc, rnd } from './util.js';

const STYLE = `
.pz-grid{display:grid;gap:8px;margin:10px auto;justify-content:center}
.pz-card{width:clamp(62px,17vw,96px);height:clamp(62px,17vw,96px);border-radius:16px;border:0;font-size:clamp(30px,8vw,50px);background:linear-gradient(#8f7bff,#6a55e8);color:#fff;box-shadow:0 5px 0 rgba(0,0,0,.18);display:flex;align-items:center;justify-content:center;font-family:var(--fun);cursor:pointer;transition:transform .2s}
.pz-card.open{background:#fff;color:#333}
.pz-card.done{background:#d6f7e6;color:#333;opacity:.85}
.pz-card .w{font-size:clamp(18px,4.6vw,28px);font-weight:700}
.pz-cell{width:clamp(58px,16vw,84px);height:clamp(58px,16vw,84px);border-radius:12px;border:3px solid #d8d0ff;background:#fff;font-size:clamp(30px,8vw,46px);display:flex;align-items:center;justify-content:center;cursor:pointer}
.pz-cell.given{background:#f0edff;cursor:default}
.pz-cell.sel{border-color:#ff8c00;box-shadow:0 0 0 3px #ffd08a}
.pz-cell.bad{animation:pzshake .4s}
.pz-sud{display:grid;grid-template-columns:repeat(4,auto);gap:4px;justify-content:center;margin:10px auto}
.pz-sud .pz-cell:nth-child(4n+2){margin-right:8px}
.pz-sud .pz-cell:nth-child(n+5):nth-child(-n+8){margin-bottom:8px}
.pz-tile{width:clamp(80px,24vw,110px);height:clamp(80px,24vw,110px);border-radius:16px;border:0;font-size:clamp(36px,10vw,54px);font-weight:800;color:#fff;box-shadow:0 5px 0 rgba(0,0,0,.18);cursor:pointer;font-family:var(--fun)}
.pz-tile.blank{background:transparent;box-shadow:none;cursor:default}
.pz-maze{display:grid;margin:10px auto;background:#fff;border:4px solid #5b4bc4;border-radius:8px;width:max-content}
.pz-m{display:flex;align-items:center;justify-content:center;box-sizing:border-box}
.pz-ws{display:grid;gap:4px;justify-content:center;margin:10px auto}
.pz-l{width:clamp(40px,11vw,60px);height:clamp(40px,11vw,60px);border-radius:10px;border:0;background:#fff;font-size:clamp(22px,6vw,32px);font-weight:800;text-transform:lowercase;cursor:pointer;font-family:var(--fun);color:#333}
.pz-l.start{background:#ffd08a}
.pz-l.found{background:#9be8c0}
.pz-words{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;font-size:24px}
.pz-words span{background:#fff;border-radius:14px;padding:4px 12px}
.pz-words span.got{background:#9be8c0;text-decoration:line-through}
.pz-pad{display:grid;grid-template-columns:repeat(3,72px);gap:6px;justify-content:center;margin-top:8px}
.pz-pad button{height:64px;font-size:34px;border-radius:16px;border:0;background:#fff;box-shadow:0 4px 0 rgba(0,0,0,.15)}
.pz-eq{font-size:clamp(34px,9vw,52px);background:#fff;border-radius:20px;padding:10px 18px;margin:8px auto;display:inline-block}
@keyframes pzshake{0%,100%{transform:translateX(0)}25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
`;

const PUZZLES = [
  { id: 'memory', name: 'Memory Match', emo: '🃏', col: '#8f7bff', about: 'Find the pairs' },
  { id: 'sudoku', name: 'Picture Sudoku', emo: '🍎', col: '#ff7b9c', about: 'Every fruit once in each row' },
  { id: 'slide', name: 'Slide Puzzle', emo: '🔢', col: '#ffb020', about: 'Put the numbers in order' },
  { id: 'maze', name: 'Maze', emo: '🦉', col: '#2bb58f', about: 'Help Ollie get home' },
  { id: 'words', name: 'Word Search', emo: '🔤', col: '#4aa8ff', about: 'Find the hidden words' },
  { id: 'mystery', name: 'Mystery Numbers', emo: '🍌', col: '#c77dff', about: 'Picture maths puzzles' },
];

export function puzzleCorner(ctx) {
  const { app, h, say, sfx, store, save, back, confetti, name } = ctx;
  if (!document.getElementById('pz-style')) { const st = document.createElement('style'); st.id = 'pz-style'; st.textContent = STYLE; document.head.append(st); }
  const P = (store.puzzles ||= { solved: 0, level: {}, toTicket: 0 });
  P.level ||= {};
  const lvl = id => Math.min(3, P.level[id] || 1);

  function shell(title, sub) {
    app.innerHTML = '';
    document.getElementById('confetti').innerHTML = '';
    const s = h(`<div class="screen center">
      <div class="topbar" style="width:100%"><button class="icon-btn" data-a="back" aria-label="Back">⬅️</button>
        <div class="pill">🪙 ${store.coins}</div><div class="pill">🧩 ${P.solved}</div><div class="pill">🎟️ ${store.fun?.tickets ?? 1}</div><div class="spacer"></div>
        <button class="icon-btn" data-a="new" aria-label="New puzzle" style="font-size:18px">🔄 New</button></div>
      <div class="title" style="font-size:clamp(28px,6vw,44px)">${title}</div>
      ${sub ? `<div class="bubble" style="margin:4px 0 8px;font-size:20px">${sub}</div>` : ''}
      <div class="pz-body" style="width:100%"></div>
    </div>`);
    s.querySelector('[data-a=back]').onclick = () => { sfx.tap(); menu(); };
    app.append(s);
    return { s, body: s.querySelector('.pz-body'), onNew: f => (s.querySelector('[data-a=new]').onclick = () => { sfx.tap(); f(); }) };
  }

  // ---------- Win ----------
  function win(id, again, extra = '') {
    P.solved++; P.toTicket = (P.toTicket || 0) + 1;
    const lv = lvl(id);
    const coins = 5 + (lv - 1) * 2;
    store.coins += coins;
    P.level[id] = Math.min(3, lv + 1);
    let ticket = false;
    if (P.toTicket >= 3) { P.toTicket = 0; store.fun ||= {}; store.fun.tickets = (store.fun.tickets ?? 1) + 1; ticket = true; }
    save();
    sfx.fanfare(); confetti(50);
    const left = 3 - P.toTicket;
    const msg = `${pick(['Brilliant', 'You did it', 'Super thinking', 'Well done', 'Amazing'])}, ${name()}! ${extra}`;
    const box = h(`<div class="screen center" style="position:fixed;inset:0;background:rgba(40,20,90,.55);z-index:50;justify-content:center">
      <div class="mission" style="max-width:420px;text-align:center">
        <div style="font-size:64px">🏆</div>
        <h3>Puzzle solved!</h3>
        <div style="font-size:22px">+${coins} 🪙 ${ticket ? '<br>🎟️ You won a Fun Zone ticket!' : `<br><small>${left} more puzzle${left === 1 ? '' : 's'} to win a 🎟️ ticket</small>`}</div>
        ${lv < 3 ? '<div style="font-size:18px;margin-top:6px">⬆️ The next one will be a little harder!</div>' : ''}
        <div style="display:flex;gap:10px;justify-content:center;margin-top:14px;flex-wrap:wrap">
          <button class="big-btn green" data-a="again" style="margin:0">▶ Play again</button>
          <button class="big-btn" data-a="menu" style="margin:0">🧩 Puzzles</button></div>
      </div></div>`);
    box.querySelector('[data-a=again]').onclick = () => { sfx.tap(); again(); };
    box.querySelector('[data-a=menu]').onclick = () => { sfx.tap(); menu(); };
    app.append(box);
    say(msg + (ticket ? ' And you won a Fun Zone ticket!' : ''));
  }

  // ---------- Menu ----------
  function menu() {
    app.innerHTML = '';
    const s = h(`<div class="screen">
      <div class="topbar"><button class="icon-btn" data-a="back" aria-label="Back">⬅️</button>
        <div class="pill">🪙 ${store.coins}</div><div class="pill">🧩 ${P.solved} solved</div><div class="pill">🎟️ ${store.fun?.tickets ?? 1}</div></div>
      <div class="title" style="text-align:center">🧩 Puzzle Corner</div>
      <div class="bubble" style="text-align:center;margin-bottom:10px">Solve puzzles to win coins. Every 3 puzzles wins a 🎟️ ticket! (${3 - (P.toTicket || 0)} to go)</div>
      <div class="islands"></div>
    </div>`);
    s.querySelector('[data-a=back]').onclick = () => { sfx.tap(); back(); };
    const g = s.querySelector('.islands');
    for (const p of PUZZLES) {
      const b = h(`<button class="island" style="background:${p.col}"><div class="emo">${p.emo}</div><div class="name">${p.name}</div><div class="stars" style="font-size:16px">${p.about}<br>Level ${lvl(p.id)} of 3</div></button>`);
      b.onclick = () => { sfx.tap(); GAMES[p.id](); };
      g.append(b);
    }
    app.append(s);
    say('Welcome to Puzzle Corner! Pick a puzzle.');
  }

  // ---------- 1. Memory Match ----------
  const MEM_SETS = [
    { kind: 'same', items: ['🍎', '🍌', '🥭', '🍍', '🐶', '🐱', '🐟', '🐦', '⭐', '🌈', '🚗', '⚽', '🌺', '🐢', '🦋', '🌻'] },
    { kind: 'word', items: [['🐱', 'cat'], ['🐶', 'dog'], ['☀️', 'sun'], ['🚗', 'car'], ['⭐', 'star'], ['🐦', 'bird'], ['🌙', 'moon'], ['📕', 'book'], ['🐄', 'cow'], ['🐟', 'fish'], ['🧸', 'toy'], ['🌳', 'tree']] },
    { kind: 'sum', items: null },
  ];
  function memory() {
    const lv = lvl('memory');
    const pairs = [4, 6, 8][lv - 1];
    const set = lv === 1 ? MEM_SETS[0] : pick(lv === 2 ? [MEM_SETS[0], MEM_SETS[1], MEM_SETS[1]] : MEM_SETS);
    let cards;
    if (set.kind === 'same') cards = shuffle(set.items).slice(0, pairs).flatMap((e, i) => [{ k: i, face: e }, { k: i, face: e }]);
    else if (set.kind === 'word') cards = shuffle(set.items).slice(0, pairs).flatMap(([e, w], i) => [{ k: i, face: e }, { k: i, face: `<span class="w">${w}</span>`, say: w }]);
    else {
      const used = new Set(); cards = [];
      while (used.size < pairs) { const a = rnd(1, 6), b = rnd(1, 4); if (used.has(a + b)) continue; used.add(a + b); cards.push({ k: a + b, face: `<span class="w">${a}+${b}</span>`, say: `${a} plus ${b}` }, { k: a + b, face: `<span class="w">${a + b}</span>`, say: String(a + b) }); }
    }
    cards = shuffle(cards);
    const tip = set.kind === 'same' ? 'Tap two cards. Find the pictures that match!' : set.kind === 'word' ? 'Match each picture to its word!' : 'Match each sum to its answer!';
    const { body, onNew } = shell('🃏 Memory Match', tip);
    onNew(memory);
    const grid = h(`<div class="pz-grid" style="grid-template-columns:repeat(4,auto)"></div>`);
    body.append(grid);
    let open = [], busy = false, got = 0, tries = 0;
    cards.forEach(c => {
      const b = h(`<button class="pz-card">🦉</button>`);
      c.el = b;
      b.onclick = () => {
        if (busy || c.done || open.includes(c)) return;
        sfx.pop(); b.classList.add('open'); b.innerHTML = c.face;
        if (c.say) say(c.say);
        open.push(c);
        if (open.length < 2) return;
        tries++;
        const [x, y] = open;
        if (x.k === y.k) {
          x.done = y.done = true; open = [];
          setTimeout(() => { sfx.correct(); x.el.classList.add('done'); y.el.classList.add('done'); }, 250);
          if (++got === pairs) setTimeout(() => win('memory', memory, `You found all ${pairs} pairs in ${tries} tries!`), 900);
        } else {
          busy = true;
          setTimeout(() => { [x, y].forEach(z => { z.el.classList.remove('open'); z.el.textContent = '🦉'; }); open = []; busy = false; }, 1000);
        }
      };
      grid.append(b);
    });
    say(tip);
  }

  // ---------- 2. Picture Sudoku (4 × 4) ----------
  const FRUIT_SETS = [['🍎', '🍌', '🍇', '🥭'], ['🐶', '🐱', '🐟', '🐦'], ['⭐', '🌙', '☀️', '☁️'], ['🔴', '🟡', '🔵', '🟢']];
  function sudokuGrid() {
    let g = [[0, 1, 2, 3], [2, 3, 0, 1], [1, 0, 3, 2], [3, 2, 1, 0]];
    const sym = shuffle([0, 1, 2, 3]);
    g = g.map(r => r.map(v => sym[v]));
    if (Math.random() < 0.5) [g[0], g[1]] = [g[1], g[0]];
    if (Math.random() < 0.5) [g[2], g[3]] = [g[3], g[2]];
    if (Math.random() < 0.5) g = [g[2], g[3], g[0], g[1]];
    if (Math.random() < 0.5) g = g[0].map((_, c) => g.map(r => r[c])); // flip the grid over
    if (Math.random() < 0.5) g = g.map(r => [r[1], r[0], r[2], r[3]]);
    if (Math.random() < 0.5) g = g.map(r => [r[0], r[1], r[3], r[2]]);
    return g;
  }
  function sudoku() {
    const lv = lvl('sudoku');
    const sol = sudokuGrid();
    const set = pick(FRUIT_SETS);
    const blanks = new Set(shuffle([...Array(16).keys()]).slice(0, [5, 7, 9][lv - 1]));
    const cur = sol.flat().map((v, i) => (blanks.has(i) ? null : v));
    const tip = 'Each row, each column and each box of 4 has every picture once. Tap an empty square, then pick a picture.';
    const { body, onNew } = shell('🍎 Picture Sudoku', tip);
    onNew(sudoku);
    const grid = h('<div class="pz-sud"></div>');
    const pad = h(`<div style="display:flex;gap:10px;justify-content:center;margin-top:6px">${set.map((e, v) => `<button class="pz-card open" data-v="${v}" style="width:72px;height:72px;font-size:40px">${e}</button>`).join('')}<button class="pz-card" data-v="x" style="width:72px;height:72px;font-size:30px">⌫</button></div>`);
    body.append(grid, pad);
    let sel = null;
    const cells = cur.map((v, i) => {
      const b = h(`<button class="pz-cell ${v === null ? '' : 'given'}">${v === null ? '' : set[v]}</button>`);
      b.onclick = () => { if (!blanks.has(i)) return; sfx.tap(); cells.forEach(c => c.classList.remove('sel')); b.classList.add('sel'); sel = i; };
      grid.append(b);
      return b;
    });
    const clash = (i, v) => {
      const r = Math.floor(i / 4), c = i % 4, br = r - (r % 2), bc = c - (c % 2);
      for (let j = 0; j < 16; j++) {
        if (j === i || cur[j] !== v) continue;
        const rj = Math.floor(j / 4), cj = j % 4;
        if (rj === r) return 'row';
        if (cj === c) return 'column';
        if (rj - (rj % 2) === br && cj - (cj % 2) === bc) return 'box';
      }
      return null;
    };
    pad.querySelectorAll('button').forEach(b => {
      b.onclick = () => {
        if (sel === null) { say('First tap an empty square.'); return; }
        if (b.dataset.v === 'x') { cur[sel] = null; cells[sel].textContent = ''; sfx.pop(); return; }
        const v = Number(b.dataset.v);
        const why = clash(sel, v);
        if (why) {
          sfx.wrong(); cells[sel].classList.remove('bad'); void cells[sel].offsetWidth; cells[sel].classList.add('bad');
          say(`Oops! That picture is already in this ${why}. Try another one.`);
          return;
        }
        sfx.pop(); cur[sel] = v; cells[sel].textContent = set[v];
        if (cur.every(x => x !== null)) setTimeout(() => win('sudoku', sudoku, 'Every row and column is just right!'), 500);
      };
    });
    say(tip);
  }

  // ---------- 3. Slide Puzzle (3 × 3) ----------
  const TILE_COLS = ['#ff7b9c', '#ffb020', '#2bb58f', '#4aa8ff', '#8f7bff', '#ff8c42', '#c77dff', '#3cc7d6'];
  function slide() {
    const lv = lvl('slide');
    let t = [1, 2, 3, 4, 5, 6, 7, 8, 0];
    const nb = i => [i - 3, i + 3, i % 3 ? i - 1 : -1, i % 3 < 2 ? i + 1 : -1].filter(j => j >= 0 && j < 9);
    let blank = 8, prev = -1;
    for (let k = 0; k < [12, 25, 50][lv - 1]; k++) { // random moves from solved, so it can always be solved
      const opts = nb(blank).filter(j => j !== prev);
      const j = pick(opts); t[blank] = t[j]; t[j] = 0; prev = blank; blank = j;
    }
    if (t.join() === '1,2,3,4,5,6,7,8,0') return slide();
    const tip = 'Tap a number next to the empty space to slide it. Put the numbers in order: 1 to 8!';
    const { body, onNew } = shell('🔢 Slide Puzzle', tip);
    onNew(slide);
    const grid = h('<div class="pz-grid" style="grid-template-columns:repeat(3,auto)"></div>');
    const moves = h('<div class="white" style="font-size:20px">Moves: 0</div>');
    body.append(grid, moves);
    let n = 0;
    const draw = () => {
      grid.innerHTML = '';
      t.forEach((v, i) => {
        const b = h(`<button class="pz-tile ${v ? '' : 'blank'}" style="${v ? `background:${TILE_COLS[v - 1]}` : ''}">${v || ''}</button>`);
        b.onclick = () => {
          const z = t.indexOf(0);
          if (!v || !nb(z).includes(i)) { if (v) sfx.wrong(); return; }
          sfx.pop(); t[z] = v; t[i] = 0; n++; moves.textContent = `Moves: ${n}`; draw();
          if (t.join() === '1,2,3,4,5,6,7,8,0') setTimeout(() => win('slide', slide, `You did it in ${n} moves!`), 400);
        };
        grid.append(b);
      });
    };
    draw();
    say(tip);
  }

  // ---------- 4. Maze ----------
  const MAZE_GOALS = [['🏠', 'home'], ['🍎', 'the apple'], ['🎁', 'the present'], ['⛪', 'church'], ['🏫', 'school'], ['🌳', 'the tree']];
  function maze() {
    const lv = lvl('maze');
    const N = [5, 7, 9][lv - 1];
    // walls: each cell has [top, right, bottom, left]
    const W = Array.from({ length: N * N }, () => [1, 1, 1, 1]);
    const seen = new Set([0]), stack = [0];
    while (stack.length) {
      const c = stack[stack.length - 1], r = Math.floor(c / N), k = c % N;
      const nbrs = [[r - 1, k, 0, 2], [r, k + 1, 1, 3], [r + 1, k, 2, 0], [r, k - 1, 3, 1]].filter(([y, x]) => y >= 0 && x >= 0 && y < N && x < N && !seen.has(y * N + x));
      if (!nbrs.length) { stack.pop(); continue; }
      const [y, x, w1, w2] = pick(nbrs), j = y * N + x;
      W[c][w1] = 0; W[j][w2] = 0; seen.add(j); stack.push(j);
    }
    const [gEmo, gName] = pick(MAZE_GOALS);
    const goal = N * N - 1;
    let pos = 0, steps = 0;
    const tip = `Help Ollie get to ${gName}! Tap the arrows, or tap the square next to Ollie.`;
    const { body, onNew } = shell('🦉 Maze', tip);
    onNew(maze);
    const size = Math.floor(Math.min(64, (Math.min(window.innerWidth, 700) - 40) / N));
    const grid = h(`<div class="pz-maze" style="grid-template-columns:repeat(${N},${size}px);grid-auto-rows:${size}px"></div>`);
    const trail = new Set([0]);
    const cells = W.map((w, i) => {
      const d = h(`<div class="pz-m" style="font-size:${Math.round(size * 0.66)}px;border-top:${w[0] ? 4 : 0}px solid #5b4bc4;border-right:${w[1] ? 4 : 0}px solid #5b4bc4;border-bottom:${w[2] ? 4 : 0}px solid #5b4bc4;border-left:${w[3] ? 4 : 0}px solid #5b4bc4"></div>`);
      d.onclick = () => { const r = Math.floor(pos / N), k = pos % N, y = Math.floor(i / N), x = i % N; if (Math.abs(r - y) + Math.abs(k - x) !== 1) return; go(y < r ? 0 : x > k ? 1 : y > r ? 2 : 3); };
      grid.append(d);
      return d;
    });
    const draw = () => cells.forEach((d, i) => { d.textContent = i === pos ? '🦉' : i === goal ? gEmo : ''; d.style.background = i !== pos && trail.has(i) ? '#fff3c4' : ''; });
    const go = dir => {
      if (W[pos][dir]) { sfx.wrong(); return; }
      pos = pos + [-N, 1, N, -1][dir]; steps++; trail.add(pos); sfx.pop(); draw();
      if (pos === goal) setTimeout(() => win('maze', maze, `Ollie got to ${gName}!`), 300);
    };
    const pad = h(`<div class="pz-pad"><span></span><button data-d="0">⬆️</button><span></span><button data-d="3">⬅️</button><span></span><button data-d="1">➡️</button><span></span><button data-d="2">⬇️</button><span></span></div>`);
    pad.querySelectorAll('button').forEach(b => (b.onclick = () => go(Number(b.dataset.d))));
    body.append(grid, pad);
    draw();
    say(tip);
  }

  // ---------- 5. Word Search ----------
  const WS_WORDS = [['cat', '🐱'], ['dog', '🐶'], ['sun', '☀️'], ['car', '🚗'], ['star', '⭐'], ['bird', '🐦'], ['moon', '🌙'], ['book', '📕'],
    ['cow', '🐄'], ['fish', '🐟'], ['toy', '🧸'], ['tree', '🌳'], ['frog', '🐸'], ['duck', '🦆'], ['cake', '🎂'], ['ship', '🚢'], ['coin', '🪙'],
    ['hat', '🎩'], ['bus', '🚌'], ['egg', '🥚'], ['pig', '🐷'], ['bed', '🛏️'], ['corn', '🌽'], ['farm', '🚜'], ['owl', '🦉'], ['jam', '🍓'], ['nest', '🪺'], ['rain', '🌧️']];
  function words() {
    const lv = lvl('words');
    const N = lv === 3 ? 7 : 6, nw = [3, 4, 5][lv - 1], dirs = lv === 1 ? [[0, 1]] : [[0, 1], [1, 0]];
    let grid, list;
    for (let tryN = 0; tryN < 50; tryN++) {
      grid = Array(N * N).fill(null); list = [];
      for (const [w, e] of shuffle(WS_WORDS)) {
        if (list.length >= nw) break;
        let placed = false;
        for (let k = 0; k < 40 && !placed; k++) {
          const [dy, dx] = pick(dirs), r = rnd(0, N - 1 - dy * (w.length - 1)), c = rnd(0, N - 1 - dx * (w.length - 1));
          const at = [...w].map((_, i) => (r + dy * i) * N + c + dx * i);
          if (at.every((p, i) => grid[p] === null || grid[p] === w[i])) { at.forEach((p, i) => (grid[p] = w[i])); list.push({ w, e, at }); placed = true; }
        }
      }
      if (list.length === nw) break;
    }
    const abc = 'bcdfghjklmnprstvwz'; // no vowels in the filler, so no extra words hide by accident
    grid = grid.map(x => x || pick([...abc]));
    const tip = 'Find the hidden words! Tap the first letter of a word, then tap the last letter.';
    const { body, onNew } = shell('🔤 Word Search', tip);
    onNew(words);
    const wl = h(`<div class="pz-words">${list.map((x, i) => `<span data-i="${i}">${x.e} ${x.w}</span>`).join('')}</div>`);
    const g = h(`<div class="pz-ws" style="grid-template-columns:repeat(${N},auto)"></div>`);
    body.append(wl, g);
    wl.querySelectorAll('span').forEach(sp => (sp.onclick = () => say(list[sp.dataset.i].w)));
    let start = null, found = 0;
    const btns = grid.map((ch, i) => {
      const b = h(`<button class="pz-l">${ch}</button>`);
      b.onclick = () => {
        sfx.tap();
        if (start === null) { start = i; b.classList.add('start'); return; }
        const a = start; start = null; btns[a].classList.remove('start');
        if (a === i) return;
        const hit = list.find(x => !x.got && ((x.at[0] === a && x.at[x.at.length - 1] === i) || (x.at[0] === i && x.at[x.at.length - 1] === a)));
        if (!hit) { sfx.wrong(); say('Not that one. Try again!'); return; }
        hit.got = true; found++;
        hit.at.forEach(p => btns[p].classList.add('found'));
        wl.querySelector(`[data-i="${list.indexOf(hit)}"]`).classList.add('got');
        sfx.correct(); say(`You found ${hit.w}! ${[...hit.w].join(', ')}.`);
        if (found === list.length) setTimeout(() => win('words', words, 'You found every word!'), 1200);
      };
      g.append(b);
      return b;
    });
    say(tip);
  }

  // ---------- 6. Mystery Numbers (picture maths) ----------
  const MYS = ['🍎', '🍌', '🥭', '🍇', '⭐', '🐟', '🌺', '🍍'];
  function mysteryQ(lv) {
    const [A, B, C] = shuffle(MYS);
    if (lv === 1) {
      const a = rnd(1, 5);
      return { lines: [`${A} + ${A} = ${a * 2}`], ask: A, ans: a, say: `Two of the same picture make ${a * 2}. What number is one picture?`, explain: `${a} + ${a} = ${a * 2}, so ${A} = ${a}.` };
    }
    if (lv === 2) {
      const a = rnd(1, 5), b = rnd(1, 6);
      return { lines: [`${A} + ${A} = ${a * 2}`, `${A} + ${B} = ${a + b}`], ask: B, ans: b, say: `Two of the same picture make ${a * 2}. Then the first picture and a new picture make ${a + b}. What number is the new picture?`, explain: `${A} = ${a} (because ${a} + ${a} = ${a * 2}). Then ${a} + ${b} = ${a + b}, so ${B} = ${b}.` };
    }
    const a = rnd(1, 4), b = rnd(1, 5), c = rnd(1, 5);
    return { lines: [`${A} + ${A} + ${A} = ${a * 3}`, `${A} + ${B} = ${a + b}`, `${B} + ${C} = ${b + c}`], ask: C, ans: c, say: 'Work out each picture, one line at a time. What number is the last picture?', explain: `${A} = ${a}, ${B} = ${b}, so ${C} = ${c}.` };
  }
  function mystery() {
    const lv = lvl('mystery');
    let n = 0, right = 0;
    const tip = 'Each picture stands for a number. Can you work it out?';
    const { body, onNew } = shell('🍌 Mystery Numbers', tip);
    onNew(mystery);
    const next = () => {
      body.innerHTML = '';
      const q = mysteryQ(lv);
      const opts = [q.ans, ...shuffle([q.ans - 1, q.ans + 1, q.ans + 2].filter(v => v >= 1)).slice(0, 2)];
      body.append(h(`<div class="white" style="font-size:20px">Puzzle ${n + 1} of 3</div>`));
      body.append(h(`<div>${q.lines.map(l => `<div class="pz-eq">${l}</div>`).join('<br>')}</div>`));
      body.append(h(`<div style="font-size:clamp(30px,8vw,46px);margin:10px 0" class="white">${q.ask} = ?</div>`));
      const row = h('<div style="display:flex;gap:12px;justify-content:center"></div>');
      let tries = 0;
      for (const v of shuffle(opts)) {
        const b = h(`<button class="pz-card open" style="font-size:44px">${v}</button>`);
        b.onclick = () => {
          if (v === q.ans) {
            sfx.correct(); if (!tries) right++;
            say(`Yes! ${q.explain}`);
            row.querySelectorAll('button').forEach(x => (x.onclick = null));
            b.style.background = '#9be8c0';
            setTimeout(() => (++n === 3 ? win('mystery', mystery, `You solved ${right} of 3 on the first try!`) : next()), 2600);
          } else { tries++; sfx.wrong(); b.style.opacity = '.35'; say(lv === 1 ? 'Not quite. Which number plus itself makes that?' : 'Not quite. Work out the first picture first, then the next one.'); }
        };
        row.append(b);
      }
      body.append(row);
      say(q.say);
    };
    next();
  }

  const GAMES = { memory, sudoku, slide, maze, words, mystery };
  menu();
}
