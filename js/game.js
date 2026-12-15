/* حِتّة — اللعبة: الحالة، الكاميرا، اللمس، الحلقة. © جمال أيمن ٢٠٢٦ */

import { parse, resolve, encode, decode, clone, EMPTY } from './jiwar.js';
import { BRUSHES, RULES, RULE_NOTES, DEFAULT_MAP, FIRST_MAP } from './rules.js';
import * as art from './art.js?v=8';
import * as sound from './sound.js';

const STORE_KEY = 'hitta.v1';
// ?postcard=1 بيوري البطاقة بدل اللعبة (للمعاينة والتصوير)
const POSTCARD_MODE = new URLSearchParams(location.search).has('postcard');
const PRESETS = ['dawn', 'noon', 'dusk', 'night'];
const PRESET_NAMES = { dawn: 'فجر', noon: 'نهار', dusk: 'عصر', night: 'ليل' };
const COATS = ['#f6efe2', '#ece3d1', '#f6efe2', '#33506e', '#8d5a3b', '#d9c7a6'];

const state = {
  grid: null,
  cells: null,
  preset: 'noon',
  fluid: 'river',
  hue: null,          // null = لون السايل الأصلي
  density: null,      // null = كثافة السايل الأصلية
  brush: 'h',
  undo: [],
  walkers: [],
  animals: [],
  riverBoats: [],
  wind: [],
  windAt: 0,
  puffs: [],
  dust: [],
  taps: [],
  harvest: [],
  coins: [],
  goal: 0,
  cursor: null,
  clockOn: false,
  clockLeft: 300,
  finished: '',
  market: null,
  well: null,
  shops: null,
  street: null,
  streetDir: null,
  buyCount: 0,
  coinCount: 0,
  coinAt: 0,
  birds: [],
  waterTiles: [],
  houses: [],
  t: 0,
  painted: false,
};

const view = { base: 1, scale: 1, zoom: 1, ox: 0, oy: 0, panX: 0, panY: 0, autoZoom: true };

// ضبابة هادية بتعدّي من وقت للتاني وتزرع حاجة في الأرض
const fog = { active: false, life: 0, t: 0, x: 0, y: 0, vx: 0, vy: 0, blobs: [], nextAt: 30, planted: 0, plantAt: 0 };

const canvas = document.getElementById('stage');
const ctx = canvas.getContext('2d');
let statics = null;
let dpr = 1;
let vw = 0;
let vh = 0;

/* ------------------------------------------------------------- الخريطة --- */

function setGrid(grid) {
  state.grid = grid;
  rebuild();
}

/* السايل الحالي: السايل الأصلي + اللي المستخدم حرّكه في السلايدرين */
function curFluid() {
  return art.mixFluid(state.fluid, state.hue, state.density, art.PRESETS[state.preset]);
}

function rebuild(fast = false) {
  const height = state.grid.length;
  const width = state.grid[0].length;
  const out = resolve(state.grid, RULES);
  state.cells = out.cells;
  // أثناء السحب بنرسم بدقّة أقل عشان الصباع ما تتلكّش، وبعد ما ترفع بترجع الدقّة الكاملة
  const __b0 = performance.now();
  statics = art.buildStatic(width, height, out.cells, state.preset, curFluid(), fast ? 1 : 2, fast);
  lastBuildMs = Math.round(performance.now() - __b0);

  state.waterTiles = [];
  state.houses = [];
  state.greenTiles = [];
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const cell = out.cells[y][x];
      if (cell.base === 'w') state.waterTiles.push({ x, y, seed: (x * 31 + y * 57) % 100 });
      if (cell.base === 'h') state.houses.push({ x, y, kind: cell.kind });
      if (cell.base === 'f' || cell.base === 'p' || cell.kind === 'palms' || cell.kind === 'grove') {
        state.greenTiles.push({ x, y });
      }
    }
  }
  // فزاعة في غيط، وكوم قش جنبه — حاجات بتخلّي الأرض فيها شغل ناس
  state.props = { scarecrow: null, haystacks: [] };
  {
    const fields = [];
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const cell = out.cells[y][x];
        if (cell.base === 'f') fields.push({ x, y });
      }
    }
    if (fields.length > 3) {
      // بنختار بلاطة جوّه الغيط مش على طرفه: أكتر جيران زرع، وبعيدة عن
      // النخل والميّة والبيوت عشان الفزاعة تبان وما تتغطاش
      const at = (x, y) => (out.cells[y] && out.cells[y][x]) || null;
      const near = (x, y, bases) => {
        for (let dy2 = -1; dy2 <= 1; dy2++) {
          for (let dx2 = -1; dx2 <= 1; dx2++) {
            const c = at(x + dx2, y + dy2);
            if (c && bases.includes(c.base)) return true;
            if (c && c.kind && (c.kind === 'palms' || c.kind === 'grove')) return true;
          }
        }
        return false;
      };
      const scored = fields.map((f) => {
        let n = 0;
        for (let dy2 = -1; dy2 <= 1; dy2++) {
          for (let dx2 = -1; dx2 <= 1; dx2++) {
            if (!dx2 && !dy2) continue;
            const c = at(f.x + dx2, f.y + dy2);
            if (c && c.base === 'f') n++;
          }
        }
        const open = near(f.x, f.y, ['w', 'h', 'p']) ? 0 : 1;
        return { f, score: n + open * 6 };
      });
      scored.sort((a, b) => b.score - a.score);
      const pick = scored[0].f;
      state.props.scarecrow = pick;
      const rest = scored
        .slice(1)
        .filter((s) => s.score >= 9)
        .filter((s) => !near(s.f.x, s.f.y, ['w', 'h']))
        .map((s) => s.f)
        .filter((f) => Math.abs(f.x - pick.x) + Math.abs(f.y - pick.y) >= 2);
      const hs = [];
      for (const f of rest) {
        if (hs.every((o) => Math.abs(o.x - f.x) + Math.abs(o.y - f.y) >= 4)) hs.push(f);
        if (hs.length === 2) break;
      }
      state.props.haystacks = hs;
      // فلاحين شغالين في الغيط، بعيد عن الفزاعة والكوم
      const busy = [pick, ...hs];
      const workers = [];
      const coats = ['#e6e0d2', '#cfd8c8', '#d8cfc0'];
      for (const s of scored) {
        const f = s.f;
        if (busy.some((o) => Math.abs(o.x - f.x) + Math.abs(o.y - f.y) < 2)) continue;
        if (workers.some((o) => Math.abs(o.x - f.x) + Math.abs(o.y - f.y) < 3)) continue;
        workers.push({ x: f.x, y: f.y, seed: workers.length * 2.1 + 0.7, coat: coats[workers.length % coats.length] });
        if (workers.length === 2) break;
      }
      state.props.workers = workers;
    }
  }

  // فراشات نور فوق الزرع، بتظهر في الليل بس
  // ظلال سحاب ماشية على الأرض
  state.cloudShadows = Array.from({ length: 3 }, (_, i) => ({
    x: (i + 0.5) / 3 + (Math.random() - 0.5) * 0.1,
    y: 0.18 + Math.random() * 0.34,
    rx: 190 + Math.random() * 150,
    ry: 90 + Math.random() * 70,
    speed: 0.006 + Math.random() * 0.005,
    seed: i * 2.3 + Math.random(),
    alpha: 0.13 + Math.random() * 0.05,
  }));
  state.fireflies = state.greenTiles
    .filter(() => Math.random() < 0.16)
    .slice(0, 22)
    .map((tile, i) => {
      const { cx, cy } = art.tileCenter(tile.x, tile.y);
      return { x: cx + (Math.random() - 0.5) * 12, y: cy - 6 - Math.random() * 14, seed: i * 1.7 + Math.random() };
    });
  // حياة نهارية: يعاسيب فوق المية وفراشات فوق الزرع
  const bfColors = ['#8f7bb5', '#f0e8d2', '#d9704a', '#e8cf7a'];
  state.critters = [];
  state.waterTiles
    .filter(() => Math.random() < 0.3)
    .slice(0, 4)
    .forEach((tile, i) => {
      const { cx, cy } = art.tileCenter(tile.x, tile.y);
      state.critters.push({ kind: 'dragonfly', tx: tile.x, ty: tile.y, x: cx + (Math.random() - 0.5) * 10, y: cy + (Math.random() - 0.5) * 6, seed: i * 2.7 + Math.random() });
    });
  state.greenTiles
    .filter(() => Math.random() < 0.1)
    .slice(0, 5)
    .forEach((tile, i) => {
      const { cx, cy } = art.tileCenter(tile.x, tile.y);
      state.critters.push({ kind: 'butterfly', tx: tile.x, ty: tile.y, x: cx + (Math.random() - 0.5) * 12, y: cy + (Math.random() - 0.5) * 8, seed: i * 1.9 + Math.random(), color: bfColors[i % bfColors.length] });
    });
  spawnWalkers();
  fit();
  if (POSTCARD_MODE) showPostcard();
  else render();
}

function roadAt(x, y) {
  const row = state.grid[y];
  return row && row[x] === 'r';
}

function nextRoad(walker) {
  const options = [];
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  for (const [dx, dy] of dirs) {
    const nx = walker.tx + dx;
    const ny = walker.ty + dy;
    if (!roadAt(nx, ny)) continue;
    if (walker.px === nx && walker.py === ny) continue;
    options.push({ x: nx, y: ny });
  }
  if (!options.length) {
    // ارجع من نفس الطريق لو ده آخر الطريق
    for (const [dx, dy] of dirs) {
      const nx = walker.tx + dx;
      const ny = walker.ty + dy;
      if (roadAt(nx, ny)) options.push({ x: nx, y: ny });
    }
  }
  if (!options.length) return false;
  const pick = options[Math.floor(Math.random() * options.length)];
  walker.px = walker.tx;
  walker.py = walker.ty;
  walker.tx = pick.x;
  walker.ty = pick.y;
  return true;
}

function spawnWalkers() {
  const roads = [];
  state.grid.forEach((row, y) => row.forEach((kind, x) => {
    if (kind === 'r') roads.push({ x, y });
  }));
  const want = Math.max(0, Math.min(14, Math.round(roads.length / 3)));
  if (state.walkers.length > want) {
    for (let i = state.walkers.length - 1; i >= 0 && state.walkers.length > want; i -= 1) {
      if (!state.walkers[i].zone) state.walkers.splice(i, 1);
    }
  }
  while (state.walkers.length < want) {
    const spot = roads[Math.floor(Math.random() * roads.length)];
    state.walkers.push({
      fx: spot.x,
      fy: spot.y,
      tx: spot.x,
      ty: spot.y,
      px: spot.x,
      py: spot.y,
      speed: 0.5 + Math.random() * 0.45,
      phase: Math.random() * 6,
      coat: COATS[Math.floor(Math.random() * COATS.length)],
    });
    nextRoad(state.walkers[state.walkers.length - 1]);
  }

  spawnLife();
  spawnChickens();

  // كام كارو حمار يمشي على الطرق
  const carts = Math.min(2, Math.floor(roads.length / 8));
  for (let i = 0; i < carts; i++) {
    const spot = roads[Math.floor(Math.random() * roads.length)];
    const cart = {
      fx: spot.x, fy: spot.y, tx: spot.x, ty: spot.y, px: spot.x, py: spot.y,
      speed: 0.26 + Math.random() * 0.12, phase: Math.random() * 6,
      coat: '#8b7a63', cart: true,
    };
    nextRoad(cart);
    state.walkers.push(cart);
  }

  state.puffs = [];
  state.birds = Array.from({ length: 6 }, (_, i) => ({
    x: -100 + i * 220,
    y: 96 + i * 21,
    vx: 8 + Math.random() * 6,
    phase: Math.random() * 6,
    flapPhase: Math.random() * 6,
    rate: 6 + Math.random() * 4,
    amp: 3 + Math.random() * 4.5,
    drift: (Math.random() - 0.5) * 5,
    size: 0.85 + Math.random() * 0.45,
    seed: Math.random() * 9,
    glide: 0.5,
  }));
}

/* --------------------------------------------------------------- الحياة --- */

const ANIMALS = {
  buffalo: { kinds: ['s', 't'], nearWater: true, speed: 0.35, count: 3 },
  goat: { kinds: ['f', 'p'], speed: 0.6, count: 4 },
  donkey: { kinds: ['r', 't'], speed: 0.5, count: 2 },
  cat: { kinds: ['r', 'h'], speed: 0.85, count: 3 },
};

function tileKind(x, y) {
  const row = state.cells && state.cells[y];
  if (!row || !row[x]) return null;
  return row[x].base;
}

function waterNear(x, y) {
  return tileKind(x + 1, y) === 'w' || tileKind(x - 1, y) === 'w' || tileKind(x, y + 1) === 'w' || tileKind(x, y - 1) === 'w';
}

function spawnLife() {
  const height = state.grid.length;
  const width = state.grid[0].length;

  state.animals = [];
  for (const [kind, spec] of Object.entries(ANIMALS)) {
    const spots = [];
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const k = tileKind(x, y);
        if (!k || !spec.kinds.includes(k)) continue;
        if (spec.nearWater && !waterNear(x, y)) continue;
        spots.push({ x, y });
      }
    }
    if (!spots.length) continue;
    const n = Math.min(spec.count, Math.max(1, Math.round(spots.length / 6)));
    for (let i = 0; i < n; i++) {
      const spot = spots[Math.floor(Math.random() * spots.length)];
      state.animals.push({
        kind,
        fx: spot.x,
        fy: spot.y,
        tx: spot.x,
        ty: spot.y,
        speed: spec.speed * (0.8 + Math.random() * 0.5),
        phase: Math.random() * 6,
        wait: Math.random() * 3,
      });
    }
  }

  // مراكب نهر: بتتحرك على بلاطات المية بس
  const water = [];
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (tileKind(x, y) === 'w') water.push({ x, y });
    }
  }
  state.riverBoats = [];
  const boats = Math.min(4, Math.max(0, Math.round(water.length / 9)));
  for (let i = 0; i < boats; i++) {
    const spot = water[Math.floor(Math.random() * water.length)];
    state.riverBoats.push({
      fx: spot.x,
      fy: spot.y,
      dx: Math.random() > 0.5 ? 1 : -1,
      dy: 0,
      speed: 0.16 + Math.random() * 0.1,
      phase: Math.random() * 6,
      bob: Math.random() * 6,
    });
  }
}

function spawnChickens() {
  state.chickens = [];
  const spots = [];
  for (let y = 0; y < state.grid.length; y++) {
    for (let x = 0; x < state.grid[0].length; x++) {
      const k = tileKind(x, y);
      if (k !== 'p' && k !== 't' && k !== 'f') continue;
      const nearHouse = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => tileKind(x + dx, y + dy) === 'h');
      if (nearHouse) spots.push({ x, y });
    }
  }
  if (!spots.length) return;
  const n = Math.min(9, Math.max(3, Math.round(spots.length * 0.5)));
  for (let i = 0; i < n; i++) {
    const spot = spots[Math.floor(Math.random() * spots.length)];
    state.chickens.push({
      x: spot.x + (Math.random() - 0.5) * 0.8,
      y: spot.y + (Math.random() - 0.5) * 0.8,
      hx: spot.x,
      hy: spot.y,
      phase: Math.random() * 6,
      wait: Math.random() * 2,
      kind: Math.random() > 0.82 ? 'rooster' : 'hen',
    });
  }
}

function nextAnimalStep(animal) {
  const spec = ANIMALS[animal.kind];
  const options = [];
  for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    const nx = Math.round(animal.tx) + dx;
    const ny = Math.round(animal.ty) + dy;
    const k = tileKind(nx, ny);
    if (!k || !spec.kinds.includes(k)) continue;
    if (spec.nearWater && !waterNear(nx, ny)) continue;
    options.push({ x: nx, y: ny });
  }
  if (!options.length) return false;
  const pick = options[Math.floor(Math.random() * options.length)];
  animal.tx = pick.x;
  animal.ty = pick.y;
  return true;
}

function updateLife(dt) {
  for (const animal of state.animals) {
    if (animal.v === undefined) animal.v = 0;
    if (animal.graze === undefined) animal.graze = 0;
    const dx = animal.tx - animal.fx;
    const dy = animal.ty - animal.fy;
    const dist = Math.hypot(dx, dy);
    if (dist < 0.03) {
      animal.fx = animal.tx;
      animal.fy = animal.ty;
      animal.v = 0;
      animal.gait = 0;
      // بيرفع راسه من الأرض قبل ما يتحرك تاني
      animal.graze = Math.min(1, animal.graze + dt * 2.2);
      animal.wait -= dt;
      if (animal.wait <= 0) {
        animal.wait = 1.4 + Math.random() * 4.5;
        if (!nextAnimalStep(animal)) animal.wait = 4;
      }
    } else {
      const want = Math.min(animal.speed, animal.speed * (dist / 0.4) + 0.05);
      animal.v += (want - animal.v) * Math.min(1, dt * 4);
      const step = Math.min(dist, animal.v * dt);
      animal.fx += (dx / dist) * step;
      animal.fy += (dy / dist) * step;
      animal.gait = animal.v / animal.speed;
      animal.graze = Math.max(0, animal.graze - dt * 3);
      animal.phase += dt * 7 * (0.3 + 0.7 * animal.gait);
    }
  }

  for (const boat of state.riverBoats) {
    const nx = boat.fx + boat.dx * boat.speed * dt;
    const ny = boat.fy + boat.dy * boat.speed * dt;
    if (tileKind(Math.round(nx + boat.dx * 0.6), Math.round(ny + boat.dy * 0.6)) !== 'w') {
      // لفّ المركب في اتجاه تاني على طول النهر
      const turns = [[boat.dy, boat.dx], [-boat.dy, -boat.dx], [0, 1], [0, -1], [1, 0], [-1, 0]];
      for (const [dx, dy] of turns) {
        if (!dx && !dy) continue;
        if (tileKind(Math.round(boat.fx + dx), Math.round(boat.fy + dy)) === 'w') {
          boat.dx = dx;
          boat.dy = dy;
          break;
        }
      }
    } else {
      boat.fx = nx;
      boat.fy = ny;
      boat.phase += dt * 2.2;
      boat.bob += dt * 1.6;
    }
  }

  // مراوح الطواحين بتاخد سرعتها من نفس النسيم
  if (statics && statics.movers && statics.movers.sails) {
    for (const sail of statics.movers.sails) {
      sail.angle = (sail.angle || 0) + dt * (0.3 + state.gust * 1.0);
    }
  }

  // فراخ بتلقط في حوش البيوت
  for (const hen of state.chickens || []) {
    hen.phase += dt * 6;
    hen.wait -= dt;
    if (hen.wait <= 0) {
      hen.wait = 0.8 + Math.random() * 2.4;
      hen.hx += (Math.random() - 0.5) * 1.4;
      hen.hy += (Math.random() - 0.5) * 1.4;
    }
    hen.x += (hen.hx - hen.x) * Math.min(1, dt * 2.4);
    hen.y += (hen.hy - hen.y) * Math.min(1, dt * 2.4);
  }

  // نسمات ريح
  state.windAt -= dt;
  if (state.windAt <= 0) {
    state.windAt = 1.1 + Math.random() * 2.2;
    state.wind.push({
      x: -80 + Math.random() * (vw + 120),
      y: vh * (0.2 + Math.random() * 0.55),
      len: 26 + Math.random() * 46,
      vx: 26 + Math.random() * 34,
      life: 1,
    });
  }
  state.wind = state.wind.filter((w) => {
    w.x += w.vx * dt;
    w.life -= dt * 0.42;
    return w.life > 0 && w.x < vw + 90;
  });
}

/* ------------------------------------------------------------- الكاميرا --- */

function fit() {
  if (!statics) return;
  const narrow = vw < 560;
  const padX = narrow ? 4 : 16;
  const top = narrow ? Math.min(72, vh * 0.085) : Math.min(120, vh * 0.13);
  const bottom = narrow ? Math.min(140, vh * 0.17) : Math.min(190, vh * 0.22);
  const availW = Math.max(200, vw - padX * 2);
  const availH = Math.max(160, vh - top - bottom);
  const b = statics.bounds;
  // على الموبايل الجزيرة بتعدّي شوية على الجناب عشان الرمل يبقى هو الموضوع، والسما تفضل باينة فوق
  const grow = narrow ? 1.16 : 1;
  view.base = Math.min((availW / b.w) * grow, availH / b.h);
  view.scale = view.base * view.zoom;
  const mapW = b.w * view.scale;
  const mapH = b.h * view.scale;
  view.ox = (vw - mapW) / 2 + view.panX;
  view.oy = top + (availH - mapH) * (narrow ? 0.34 : 0.5) + view.panY;
}

function clampPan() {
  const b = statics.bounds;
  const mapW = b.w * view.scale;
  const mapH = b.h * view.scale;
  const maxX = Math.max(0, (mapW - vw) / 2 + 40);
  const maxY = Math.max(0, (mapH - vh) / 2 + 40);
  view.panX = Math.max(-maxX, Math.min(maxX, view.panX));
  view.panY = Math.max(-maxY, Math.min(maxY, view.panY));
}

function layout() {
  dpr = Math.min(2, window.devicePixelRatio || 1);
  vw = window.innerWidth;
  vh = window.innerHeight;
  // على الموبايل البلاطة بعرض 13 بكسل — صغيرة على الصباع، فبنبدأ مقرّبين
  // شوية، والدبل تاتش بيرجّع الجزيرة كلها
  if (view.autoZoom) view.zoom = vw < 560 ? 1.5 : 1;
  canvas.width = Math.floor(vw * dpr);
  canvas.height = Math.floor(vh * dpr);
  canvas.style.width = `${vw}px`;
  canvas.style.height = `${vh}px`;
  fit();
  render();
}

function tileFromPoint(px, py) {
  if (!statics) return null;
  const ax = (px - view.ox - (view.driftX || 0)) / view.scale + statics.bounds.minX;
  const ay = (py - view.oy - (view.driftY || 0)) / view.scale + statics.bounds.minY;
  const a = ax / (art.TW / 2);
  const b = (ay - art.TH / 2) / (art.TH / 2);
  const x = Math.round((a + b) / 2);
  const y = Math.round((b - a) / 2);
  if (!state.grid[y] || state.grid[y][x] === undefined) return null;
  return { x, y };
}

/* ---------------------------------------------------------------- اللمس --- */

let painting = false;
let dirty = false;
let lastBuildMs = 0;
let lastBuildT = -1;
let moved = false;
let startPoint = null;
let strokeUndo = null;
const pointers = new Map();
let pinchStart = null;

/** رجّة خفيفة تحت الصباع مع كل بلاطة — بتحس إن الأرض قبلت اللمسة. */
function buzz(ms) {
  try {
    if (sound.isMuted && sound.isMuted()) return;
    if (navigator.vibrate) navigator.vibrate(ms);
  } catch (err) { /* مفيش هزّاز؟ مفيش مشكلة */ }
}

function beginStroke() {
  strokeUndo = clone(state.grid);
}

function paint(x, y) {
  if (state.grid[y][x] === state.brush) return;
  const ctr = art.tileCenter(x, y);
  state.grid[y][x] = state.brush;
  const pitches = { h: 1, r: 1.12, f: 0.92, p: 1.2, w: 0.82, s: 1.05, t: 0.95, '.': 0.7 };
  sound.buildThunk(pitches[state.brush] || 1);
  buzz(7);
  state.dust.push({ x: ctr.cx, y: ctr.cy + 3, t0: null, seed: ((x * 1.7 + y * 2.3) % 6.28) });
  if (state.dust.length > 24) state.dust.shift();
  if (painting) {
    // بنأجّل البناء للفريم الجاي: البلاطات اللي بتتحط ورا بعض بتتبني مرة واحدة
    dirty = true;
  } else {
    rebuild();
  }
  if (!state.painted) {
    state.painted = true;
    document.body.classList.add('painted');
  }
  checkGoal(x, y);
  checkMilestone();
  if (state.goal >= GOALS.length) renderGoal();
}

canvas.addEventListener('pointerdown', (event) => {
  sound.initSound();
  canvas.setPointerCapture(event.pointerId);
  pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
  startPoint = { x: event.clientX, y: event.clientY, panX: view.panX, panY: view.panY };
  moved = false;

  if (pointers.size === 2) {
    const [a, b] = [...pointers.values()];
    pinchStart = {
      dist: Math.hypot(a.x - b.x, a.y - b.y),
      zoom: view.zoom,
      panX: view.panX,
      panY: view.panY,
      cx: (a.x + b.x) / 2,
      cy: (a.y + b.y) / 2,
    };
    painting = false;
    return;
  }

  painting = true;
  beginStroke();
  const tile = tileFromPoint(event.clientX, event.clientY);
  if (tile) state.cursor = tile;
  if (tile) {
    if (state.grid[tile.y][tile.x] === state.brush) {
      // ضغطة على بلاطة هي أصلًا كده: بنردّ بلمسة خفيفة عشان ما تحسّش إنها ضاعت
      const ctr = art.tileCenter(tile.x, tile.y);
      state.taps.push({ x: ctr.cx, y: ctr.cy, t0: null });
      if (state.taps.length > 10) state.taps.shift();
      buzz(3);
    } else {
      paint(tile.x, tile.y);
    }
  }
});

canvas.addEventListener('pointermove', (event) => {
  const hover = tileFromPoint(event.clientX, event.clientY);
  if (hover) state.cursor = hover;
  if (!pointers.has(event.pointerId)) return;
  pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });

  if (pinchStart && pointers.size === 2) {
    const [a, b] = [...pointers.values()];
    const dist = Math.hypot(a.x - b.x, a.y - b.y);
    const zoom = Math.max(1, Math.min(3.2, (pinchStart.zoom * dist) / (pinchStart.dist || 1)));
    view.zoom = zoom;
    view.autoZoom = false;
    view.panX = pinchStart.panX + ((a.x + b.x) / 2 - pinchStart.cx);
    view.panY = pinchStart.panY + ((a.y + b.y) / 2 - pinchStart.cy);
    clampPan();
    fit();
    render();
    return;
  }

  if (!startPoint) return;
  const dx = event.clientX - startPoint.x;
  const dy = event.clientY - startPoint.y;
  if (Math.hypot(dx, dy) > 8) moved = true;

  if (painting) {
    const tile = tileFromPoint(event.clientX, event.clientY);
    if (tile) paint(tile.x, tile.y);
  }
});

function endPointer(event) {
  pointers.delete(event.pointerId);
  if (pointers.size < 2) pinchStart = null;

  if (dirty) {
    dirty = false;
    lastBuildT = state.t;
    rebuild();
  }
  if (painting && strokeUndo) {
    const changed = JSON.stringify(strokeUndo) !== JSON.stringify(state.grid);
    if (changed) {
      state.undo.push(strokeUndo);
      if (state.undo.length > 40) state.undo.shift();
      save();
    }
    strokeUndo = null;
  }
  painting = false;
  startPoint = null;
}

canvas.addEventListener('pointerup', endPointer);
canvas.addEventListener('pointercancel', endPointer);

// دبل تاتش: تكبير/تصغير
let lastTap = 0;
canvas.addEventListener('pointerup', (event) => {
  if (moved || pointers.size) return;
  const now = Date.now();
  if (now - lastTap < 300) {
    view.autoZoom = false;
    view.zoom = view.zoom > 1.05 ? 1 : 2;
    if (view.zoom === 1) {
      view.panX = 0;
      view.panY = 0;
    }
    clampPan();
    fit();
    render();
  }
  lastTap = now;
});

function tileFromWorld(px, py) {
  const cx = px + statics.bounds.minX;
  const cy = py + statics.bounds.minY;
  const a = cx / (art.TW / 2);
  const b = (cy - art.TH / 2) / (art.TH / 2);
  const x = Math.round((a + b) / 2);
  const y = Math.round((b - a) / 2);
  if (!state.grid[y] || state.grid[y][x] === undefined) return null;
  return { x, y };
}

function startFog() {
  const height = state.grid.length;
  const width = state.grid[0].length;
  const fromLeft = Math.random() > 0.5;
  const mid = art.tileCenter(width / 2, height / 2);
  fog.active = true;
  fog.life = 0;
  fog.t = 0;
  fog.planted = 0;
  fog.plantAt = 0.25;
  const dx = -statics.bounds.minX;
  const dy = -statics.bounds.minY;
  fog.x = mid.cx + dx + (fromLeft ? -1 : 1) * (width + height) * 10;
  fog.y = mid.cy + dy - 20 + (Math.random() - 0.5) * 90;
  fog.vx = (fromLeft ? 1 : -1) * 26;
  fog.vy = (Math.random() - 0.5) * 5;
  fog.blobs = Array.from({ length: 11 }, () => ({
    dx: (Math.random() - 0.5) * 210,
    dy: (Math.random() - 0.5) * 90,
    r: 42 + Math.random() * 62,
    phase: Math.random() * 6.28,
  }));
}

function fogPlant() {
  // الضبابة بتسيب وراها حاجة: نخل، أو ساحة، أو بيت صغير
  for (let tries = 0; tries < 24; tries++) {
    const tile = tileFromWorld(fog.x + (Math.random() - 0.5) * 90, fog.y + (Math.random() - 0.5) * 70);
    if (!tile) continue;
    const current = state.grid[tile.y][tile.x];
    if (current !== '.' && current !== 's' && current !== 't') continue;
    state.undo.push(clone(state.grid));
    if (state.undo.length > 40) state.undo.shift();
    state.grid[tile.y][tile.x] = Math.random() > 0.22 ? 'p' : 'h';
    rebuild();
    save();
    toast('الضبابة عدّت وسابت حاجة وراها…');
    return;
  }
}

function updateFog(dt) {
  if (!fog.active) {
    if (state.t > fog.nextAt) startFog();
    return;
  }
  fog.t += dt;
  fog.life += dt / 15;
  fog.x += fog.vx * dt;
  fog.y += fog.vy * dt;

  if (fog.life > 0.22 && fog.life < 0.82 && fog.t > fog.plantAt && fog.planted < 4) {
    fog.plantAt = fog.t + 2.6 + Math.random() * 1.8;
    fog.planted++;
    fogPlant();
  }

  if (fog.life >= 1) {
    fog.active = false;
    fog.nextAt = state.t + 55 + Math.random() * 70;
  }
}

/* ------------------------------------------------------------ بذرة الصور --- */

const seedParam = new URLSearchParams(location.search).get('seed');
if (seedParam) {
  let seed = Number(seedParam) || 7;
  Math.random = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
}

/* ---------------------------------------------------------------- الحلقة --- */

function update(dt) {
  state.t += dt;
  // نسيم بطيء: بيتغيّر على مدى ثواني، والنخل والطواحين والمية بيقرأوا منه
  state.gust = 0.5 + 0.5 * Math.sin(state.t * 0.21) * Math.sin(state.t * 0.073 + 1.2);
  if (state.cloudShadows) {
    for (const cs of state.cloudShadows) {
      cs.x += cs.speed * dt * (0.6 + state.gust);
      cs.y += cs.speed * 0.35 * dt;
      if (cs.x > 1.35) { cs.x = -0.35; cs.y = Math.random(); }
    }
  }
  if (state.market && state.t > state.coinAt) {
    state.coinAt = state.t + 3.5 + Math.random() * 2;
    // كل دكان بيزوّد الدخل، وإلا السعر بيغلى والدخل ثابت فاللوب بتقف
    state.coinCount += incomePerTick();
    const ctr = art.tileCenter(state.market.x, state.market.y);
    state.coins.push({ x: ctr.cx + (Math.random() - 0.5) * 12, y: ctr.cy - 12, t0: null });
    if (state.coins.length > 6) state.coins.shift();
    renderGoal();
    renderCash(true);
    if (state.coinCount % 3 === 0) save();
  }
  updateFog(dt);
  updateLife(dt);
  sound.tickSound(dt);

  for (const walker of state.walkers) {
    if (walker.v === undefined) walker.v = 0;
    if (walker.rest === undefined) walker.rest = 0;
    const dx = walker.tx - walker.fx;
    const dy = walker.ty - walker.fy;
    const dist = Math.hypot(dx, dy);
    // وقفة قصيرة عند التقاطع، بيتلفّ فيها حوالين نفسه
    if (walker.rest > 0) {
      walker.rest -= dt;
      walker.phase += dt * 1.7;
      walker.v = 0;
      walker.gait = 0;
      continue;
    }
    if (walker.zone && !walker.arrived) {
      const near = Math.hypot(walker.fx - walker.zone.x, walker.fy - walker.zone.y);
      if (near < 1.4) {
        walker.arrived = true;
        const ctr = art.tileCenter(Math.round(walker.fx), Math.round(walker.fy));
        state.dust.push({ x: ctr.cx, y: ctr.cy + 3, t0: null, seed: walker.phase });
        sound.arriveChime();
      }
    }
    if (dist < 0.03) {
      walker.fx = walker.tx;
      walker.fy = walker.ty;
      walker.v = 0;
      if (!nextStep(walker)) break;
      if (Math.random() < 0.34) walker.rest = 0.45 + Math.random() * 1.5;
    } else {
      // بيبدأ من سكون ويهدى قبل ما يوصل، مش بيقف فجأة
      const want = Math.min(walker.speed, walker.speed * (dist / 0.5) + 0.1);
      walker.v += (want - walker.v) * Math.min(1, dt * 5.5);
      const step = Math.min(dist, walker.v * dt);
      walker.fx += (dx / dist) * step;
      walker.fy += (dy / dist) * step;
      // خطوة الرجل مربوطة بالسرعة الفعلية، فالرجل ما بتزحلقش على الأرض
      walker.gait = walker.v / walker.speed;
      walker.phase += dt * 9 * (0.35 + 0.65 * walker.gait);
    }
  }

  for (const chimney of statics.movers.chimneys) {
    if (!chimney.next || state.t > chimney.next) {
      chimney.next = state.t + 1.6 + Math.random() * 2.4;
      state.puffs.push({ x: chimney.x, y: chimney.y, life: 0, drift: ((state.gust || 0.5) - 0.45) * 13 + (Math.random() - 0.5) * 4 });
    }
  }
  state.puffs = state.puffs.filter((puff) => {
    puff.life += dt * 0.55;
    puff.y -= dt * 9;
    puff.x += puff.drift * dt;
    return puff.life < 1;
  });

  for (const bird of state.birds) {
    bird.x += bird.vx * dt;
    // الطير بيخفق شوية وبعدين ينزلق بجناح مفرود، مش خفق ثابت على طول
    bird.glide = 0.5 + 0.5 * Math.sin(state.t * 0.55 + bird.seed);
    bird.flapPhase += dt * bird.rate * (0.35 + 0.65 * bird.glide);
    bird.y += bird.drift * dt;
    if (bird.x > vw + 120) {
      bird.x = -120;
      bird.y = 84 + Math.random() * 120;
    }
  }
}

function render() {
  if (!statics) return;
  const s = view.scale;
  const b = statics.bounds;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  art.drawSky(ctx, vw, vh, state.preset, state.t, state.clockOn ? Math.max(0, state.clockLeft / DAY_SECONDS) : 1);
  art.drawClouds(ctx, vw, vh, state.t, state.preset);

  ctx.save();
  ctx.translate(view.ox + (view.driftX || 0), view.oy + (view.driftY || 0));
  ctx.scale(s, s);

  // الخريطة والطبقة المتحركة في نفس المساحة
  const dx = -b.minX;
  const dy = -b.minY;

  ctx.drawImage(statics.canvas, 0, 0, b.w, b.h);

  // البير والسوق: بيظهروا لما القرية توصل عشرة بيوت
  if (state.well) {
    const w = art.tileCenter(state.well.x, state.well.y);
    art.drawWell(ctx, w.cx + dx, w.cy + dy, state.t);
  }
  if (state.market) {
    const m = art.tileCenter(state.market.x, state.market.y);
    art.drawMarket(ctx, m.cx + dx, m.cy + dy, state.t);
  }
  if (state.shops && state.shops.length) {
    for (const sh of state.shops) {
      const sc = art.tileCenter(sh.x, sh.y);
      art.drawShop(ctx, sc.cx + dx, sc.cy + dy, sh.kind, state.t);
    }
  }

  // موجة النسيم على الزرع
  art.drawCropRipple(ctx, state.greenTiles, state.t, state.gust || 0.5, dx, dy);

  // ظلال السحاب: بتدخل من حرف اللوحة للتاني، مقصوصة على شكل اللوحة
  if (state.cloudShadows && state.cloudShadows.length) {
    const rows = state.grid.length;
    const cols = state.grid[0].length;
    const c00 = art.tileCenter(0, 0);
    const cR = art.tileCenter(cols - 1, 0);
    const cB = art.tileCenter(cols - 1, rows - 1);
    const cL = art.tileCenter(0, rows - 1);
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(c00.cx + dx, c00.cy - art.TH / 2 + dy);
    ctx.lineTo(cR.cx + art.TW / 2 + dx, cR.cy + dy);
    ctx.lineTo(cB.cx + dx, cB.cy + art.TH / 2 + dy);
    ctx.lineTo(cL.cx - art.TW / 2 + dx, cL.cy + dy);
    ctx.closePath();
    ctx.clip();
    ctx.globalCompositeOperation = 'multiply';
    const spanX = b.w * 1.12;
    const spanY = b.h * 0.72;
    for (const cs of state.cloudShadows) {
      art.drawCloudShade(
        ctx,
        b.minX + dx + cs.x * spanX,
        b.minY + dy + cs.y * spanY,
        cs.rx,
        cs.ry,
        cs.alpha * (0.55 + 0.45 * (state.gust || 0.5))
      );
    }
    ctx.restore();
  }

  // انعكاس القمر على الميّة، بيروح وبييجي مع الموج
  const nightNow = art.PRESETS[state.preset].night;
  if (nightNow) {
    const moon = art.skyMoon(vw, vh, state.preset);
    if (moon) {
      const moonMapX = (moon.x - (view.ox + (view.driftX || 0))) / s;
      const spread = 96;
      for (const tile of state.waterTiles) {
        const c = art.tileCenter(tile.x, tile.y);
        const tx = c.cx + dx;
        const ty = c.cy + dy;
        const d = (tx - moonMapX) / spread;
        const k = Math.exp(-d * d * 0.75);
        if (k > 0.03) {
          art.drawMoonGlint(ctx, tx, ty + 1, k, state.t, tile.seed * 0.13);
          art.drawMoonGlint(ctx, tx + 5, ty + 4, k * 0.8, state.t * 1.3, tile.seed * 0.29);
          art.drawMoonGlint(ctx, tx - 6, ty - 2, k * 0.6, state.t * 0.8, tile.seed * 0.41);
        }
      }
    }
  }

  // فراشات نور في الليل
  if (nightNow && state.fireflies && state.fireflies.length) {
    art.drawFireflies(ctx, state.fireflies, state.t, dx, dy);
  }

  // يعاسيب وفراشات بالنهار
  if (!nightNow && state.critters && state.critters.length) {
    for (const c of state.critters) {
      // الحشرة بتعيش في موطنها: لو الأرض اتغيّرت تحت إيد الرسّام، بتنتقل لحتة تانية
      const cell = state.cells && state.cells[c.ty] && state.cells[c.ty][c.tx];
      const wet = cell && cell.base === 'w';
      const green = cell && (cell.base === 'f' || cell.base === 'p' || cell.kind === 'palms' || cell.kind === 'grove');
      const ok = c.kind === 'dragonfly' ? wet : green;
      if (!ok) {
        const pool = c.kind === 'dragonfly' ? state.waterTiles : state.greenTiles;
        if (!pool.length) continue;
        const tile = pool[Math.floor(Math.random() * pool.length)];
        const ctr = art.tileCenter(tile.x, tile.y);
        c.tx = tile.x;
        c.ty = tile.y;
        c.x = ctr.cx + (Math.random() - 0.5) * 10;
        c.y = ctr.cy + (Math.random() - 0.5) * 6;
        continue;
      }
      if (c.kind === 'dragonfly') art.drawDragonfly(ctx, c.x + dx, c.y + dy, state.t, c.seed);
      else art.drawButterfly(ctx, c.x + dx, c.y + dy, state.t, c.seed, c.color);
    }
  }

  // غبار اللمس: بيطلع من البلاطة اللي لسه بتتحط
  if (state.dust.length) {
    // الساعة بتبدأ من أول فريم بعد ما الخريطة تتبني، مش من لحظة اللمس
    state.dust = state.dust.filter((d) => d.t0 === null || state.t - d.t0 < 0.9);
    const dk = 1 / (s || 1);
    for (const d of state.dust) {
      if (d.t0 === null) d.t0 = state.t;
      art.drawDustPuff(ctx, d.x + dx, d.y + dy, (state.t - d.t0) / 0.9, d.seed, dk);
    }
  }

  // لمسة على بلاطة مش بتتغيّر
  if (state.taps.length) {
    state.taps = state.taps.filter((d) => d.t0 === null || state.t - d.t0 < 0.34);
    const tk = 1 / (s || 1);
    for (const d of state.taps) {
      if (d.t0 === null) d.t0 = state.t;
      art.drawTapMark(ctx, d.x + dx, d.y + dy, (state.t - d.t0) / 0.34, tk);
    }
  }

  // عملات فوق السوق
  if (state.coins.length) {
    state.coins = state.coins.filter((c) => c.t0 === null || state.t - c.t0 < 1.1);
    const ck = 1 / (s || 1);
    for (const c of state.coins) {
      if (c.t0 === null) c.t0 = state.t;
      art.drawCoinGlint(ctx, c.x + dx, c.y + dy, (state.t - c.t0) / 1.1, ck);
    }
  }

  // سنابل بتطلع من الحقل أول ما يبقى في زرع
  if (state.harvest.length) {
    state.harvest = state.harvest.filter((d) => d.t0 === null || state.t - d.t0 < 1.6);
    const hk = 1 / (s || 1);
    for (const d of state.harvest) {
      if (d.t0 === null) d.t0 = state.t;
      art.drawHarvestMotes(ctx, d.x + dx, d.y + dy, (state.t - d.t0) / 1.6, d.seed, hk);
    }
  }

  // بوص الشط بيتمايل مع نفس النسيم (مواضعه في مساحة الخريطة المخزّنة)
  const gustNow = state.gust || 0.5;
  for (const reed of statics.movers.reeds || []) {
    art.drawReedBlade(ctx, reed, art.PRESETS[state.preset], state.t, gustNow);
  }

  // خوص النخل بيتمايل
  const palNow = art.PRESETS[state.preset];
  for (const palm of statics.movers.palms) {
    art.drawPalmCrown(ctx, palm, palNow, state.t, state.gust || 0.5);
  }

  // فزاعة وكوم القش
  if (state.props) {
    // الفزاعة والكوم مرسومين بألوان النهار، فبنطفي لونهم مع وقت اليوم
    // عشان ما يبانوش فسفوريين بالليل
    const propLight = state.preset === 'night' ? 0.52 : state.preset === 'dusk' ? 0.86 : 1;
    ctx.save();
    if (propLight < 1) ctx.filter = `brightness(${propLight}) saturate(${propLight > 0.7 ? 0.92 : 0.8})`;
    if (state.props.scarecrow) {
      const c = art.tileCenter(state.props.scarecrow.x, state.props.scarecrow.y);
      art.drawScarecrow(ctx, c.cx + dx, c.cy + dy + 4, state.t, state.gust || 0.5, 1.18);
    }
    for (const hs of state.props.haystacks || []) {
      const c = art.tileCenter(hs.x, hs.y);
      art.drawHaystack(ctx, c.cx + dx, c.cy + dy + 5, 1.12);
    }
    for (const w of state.props.workers || []) {
      const c = art.tileCenter(w.x, w.y);
      art.drawFieldWorker(ctx, c.cx + dx, c.cy + dy + 4, state.t, w.seed, w.coat, 1.3);
    }
    ctx.restore();
  }

  // لمعة المية: طبقتين بتتحركوا في اتجاهين — نفس النظام لكل السوائل،
  // الفرق في اللون والكثافة (مدى الموجة وسرعتها) اللي جايين من FLUIDS.
  const fluid = curFluid();
  ctx.lineCap = 'round';
  for (const tile of state.waterTiles) {
    const { cx, cy } = art.tileCenter(tile.x, tile.y);
    // اللمعة مش في نص كل بلاطة بنفس الشكل: مكان وطول وعرض عشوائيين
    // لكل بلاطة، وبعض البلاطات من غير لمعة خالص، عشان المية ما تبانش شبكة.
    const r1 = Math.abs(Math.sin(tile.seed * 12.9898));
    const r2 = Math.abs(Math.sin(tile.seed * 4.1414 + 1.7));
    if (r1 < 0.24) continue;
    const sx0 = cx + dx + (r1 - 0.5) * 15;
    const sy0 = cy + dy + (r2 - 0.5) * 11;
    const ln = 5 + r2 * 10;
    const wave = Math.sin(state.t * 1.4 * fluid.speed + tile.seed) * 4 * fluid.amp;
    ctx.strokeStyle = fluid.shimmer;
    ctx.lineWidth = 1.5 + r2 * 0.9;
    ctx.beginPath();
    ctx.moveTo(sx0 - ln + wave, sy0 + 3);
    ctx.quadraticCurveTo(sx0 - ln * 0.3 + wave, sy0 - 1, sx0 + ln * 0.4 + wave, sy0 + 3);
    ctx.stroke();
    if (r2 < 0.45) continue;
    const wave2 = Math.cos(state.t * 1.1 * fluid.speed + tile.seed * 1.7) * 5 * fluid.amp;
    ctx.strokeStyle = fluid.shimmer2;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(sx0 - ln * 0.7 - wave2, sy0 + 9);
    ctx.quadraticCurveTo(sx0 + 1 - wave2, sy0 + 6, sx0 + ln * 0.8 - wave2, sy0 + 9);
    ctx.stroke();
  }

  // شرر طالع من الحمم: نفس البلاطات، بس جزيئات بتطلع وتبرد
  if (fluid.embers) {
    for (const tile of state.waterTiles) {
      const { cx, cy } = art.tileCenter(tile.x, tile.y);
      // الشقوق بقت مرسومة في الطبقة الثابتة، فمش محتاجين خط متكرر هنا
      const k = (state.t * 0.55 + tile.seed * 0.37) % 1;
      const ex = cx + dx + Math.sin(tile.seed * 2.1 + k * 6) * 7;
      const ey = cy + dy - k * 26;
      ctx.globalAlpha = (1 - k) * 0.85;
      ctx.fillStyle = k > 0.55 ? '#ffd06a' : '#ff8a3c';
      ctx.beginPath();
      ctx.arc(ex, ey, 1.9 - k * 0.9, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  // رغاوي على حد الشط (بس لو السايل بيعمل رغاوي)
  if (fluid.foam) {
    for (const tile of statics.movers.water) {
      const k = (Math.sin(state.t * 0.9 * fluid.speed + tile.seed) + 1) * 0.5;
      const foamBase = fluid.foamColor.replace(/[\d.]+\)$/, '');
      ctx.strokeStyle = `${foamBase}${0.16 + k * 0.24})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(tile.x, tile.y + 12 + k * 1.2, 11 + k * 2, 2.4, 0, Math.PI * 0.15, Math.PI * 0.85);
      ctx.stroke();
    }
  }

  if (fluid.boats) {
    for (const boat of statics.movers.boats) {
      art.drawBoat(ctx, boat.x, boat.y, state.t * 1.2 + boat.x);
    }
  }

  for (const sail of statics.movers.sails) {
    art.drawSail(ctx, sail.x, sail.y, (sail.angle || 0) + sail.x * 0.35, sail.r);
  }

  const pal = art.PRESETS[state.preset];

  if (pal.night || pal.lamp > 0.3) {
    const strength = pal.night ? 0.46 : 0.14;
    const step = Math.max(1, Math.ceil(statics.movers.lamps.length / 40));
    for (let i = 0; i < statics.movers.lamps.length; i += step) {
      const lamp = statics.movers.lamps[i];
      // رعشة خفيفة في النور، زي لمبة زيت
      const flick = 0.86 + 0.14 * Math.sin(state.t * 2.3 + lamp.x * 0.07);
      art.drawGlow(ctx, lamp.x, lamp.y, lamp.r, strength * flick);
      art.drawLampPool(ctx, lamp.x, lamp.y + lamp.r * 0.55, lamp.r * 1.7, lamp.r * 0.62, (pal.night ? 0.2 : 0.1) * flick);
    }
  }

  for (const puff of state.puffs) art.drawSmoke(ctx, puff.x, puff.y, puff.life, pal);

  // حياة القرية: حيوانات ومراكب
  for (const animal of state.animals) {
    const { cx, cy } = art.tileCenter(animal.fx, animal.fy);
    art.drawAnimal(ctx, cx + dx, cy + 4 + dy, animal.kind, animal.phase, animal.gait ?? 1, animal.graze ?? 0);
  }

  if (fluid.boats) {
    for (const boat of state.riverBoats) {
      const { cx, cy } = art.tileCenter(boat.fx, boat.fy);
      const bx = cx + dx;
      const by = cy + 6 + dy;
      const ahead = art.tileCenter(boat.fx + boat.dx, boat.fy + boat.dy);
      let vx = ahead.cx - cx;
      let vy = ahead.cy - cy;
      const vl = Math.hypot(vx, vy) || 1;
      vx /= vl;
      vy /= vl;
      art.drawWake(ctx, bx - vx * 11, by - vy * 7 + 1, vx, vy, boat.phase);
      art.drawBoat(ctx, bx, by, boat.bob);
    }
  }

  for (const walker of state.walkers) {
    const { cx, cy } = art.tileCenter(walker.fx, walker.fy);
    const ahead = art.tileCenter(walker.fx + (walker.tx - walker.fx) * 0.4, walker.fy + (walker.ty - walker.fy) * 0.4);
    const dir = ahead.cx >= cx - 0.2 ? 1 : -1;
    if (walker.cart) art.drawDonkeyCart(ctx, cx + dx, cy + 1 + dy, walker.phase, dir, walker.coat, walker.gait ?? 1);
    else art.drawWalker(ctx, cx + dx, cy - 2 + dy, walker.phase, walker.coat, dir, walker.gait ?? 1);
  }

  // فانوس في إيد اللي ماشي بالليل: ده رسم، مكانه هنا مش في التحديث.
  // (كان متحطّ غلط جوه updateLife، وكان بيكسر الحلقة كلها من أول فريم.)
  if (pal.night) {
    for (const walker of state.walkers) {
      const { cx, cy } = art.tileCenter(walker.fx, walker.fy);
      const dir = walker.dir || 1;
      const lx = cx + dx + (dir === -1 ? -6 : 6);
      const ly = cy + dy - 6;
      const fl = 0.8 + 0.2 * Math.sin(state.t * 3.1 + walker.fx * 1.7);
      art.drawGlow(ctx, lx, ly, 17, 0.62 * fl);
      art.drawLampPool(ctx, lx, cy + dy + 3, 14, 5.5, 0.24 * fl);
      ctx.fillStyle = 'rgba(255, 236, 170, .95)';
      ctx.beginPath();
      ctx.arc(lx, ly, 1.4, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  for (const hen of state.chickens || []) {
    const { cx, cy } = art.tileCenter(hen.x, hen.y);
    art.drawChicken(ctx, cx + dx, cy + 2 + dy, hen.phase, hen.kind);
  }

  if (fog.active) art.drawFog(ctx, fog, state.preset);

  ctx.restore();

  // مؤشر اللاعب: البلاطة اللي تحت إيده — علامة واضحة على الشاشة
  if (state.cursor && !state.finished) {
    const c = art.tileCenter(state.cursor.x, state.cursor.y);
    const sx = view.ox + (view.driftX || 0) + (c.cx - statics.bounds.minX) * view.scale;
    const sy = view.oy + (view.driftY || 0) + (c.cy - statics.bounds.minY) * view.scale;
    const hw = (art.TW / 2) * view.scale;
    const hh = (art.TH / 2) * view.scale;
    const pulse = 0.55 + 0.45 * Math.sin(state.t * 3.4);
    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.beginPath();
    ctx.moveTo(sx, sy - hh);
    ctx.lineTo(sx + hw, sy);
    ctx.lineTo(sx, sy + hh);
    ctx.lineTo(sx - hw, sy);
    ctx.closePath();
    ctx.fillStyle = 'rgba(255,212,0,.22)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(28,22,14,.7)';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,212,0,' + pulse.toFixed(2) + ')';
    ctx.lineWidth = 1.6;
    ctx.stroke();
    // دبوس فوق البلاطة: مكان اللاعب
    ctx.beginPath();
    ctx.arc(sx, sy - hh - 10, 5, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(28,22,14,.85)';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(sx, sy - hh - 10, 3, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,212,0,1)';
    ctx.fill();
    ctx.restore();
  }

  // طيور بعيدة: في مساحة الشاشة فوق الخريطة
  for (const bird of state.birds) {
    const k = state.t * 0.9 + bird.phase;
    const bobY = Math.sin(k) * bird.amp;
    const vy = Math.cos(k) * bird.amp * 0.9;
    const flap = Math.sin(bird.flapPhase) * (0.25 + 0.75 * (bird.glide || 0.5));
    art.drawBird(ctx, bird.x, bird.y + bobY, flap, -vy * 0.022, bird.size || 1);
  }

  for (const w of state.wind) art.drawWind(ctx, w.x, w.y, w.len, w.life * 0.18);

  art.drawHaze(ctx, vw, vh, state.preset);
  art.drawVignette(ctx, vw, vh, state.preset);
  art.drawPaper(ctx, vw, vh, state.preset);
}

let last = 0;
const DEBUG = location.search.includes('debug');
// أي خطأ في فريم بيتحسب وبيتسجّل، بس الحلقة بتكمل. لعبة ساكنة أسوأ من لعبة
// فيها غلطة، والناس مش هتعرف تلاقي السبب.
window.__frameErrors = 0;
window.__err = window.__err || null;

function debugTitle() {
  document.title = `err=${window.__err || 'none'} ferr=${window.__frameErrors} t=${state.t.toFixed(2)} w0=${state.walkers[0] ? state.walkers[0].fx.toFixed(2)+','+state.walkers[0].fy.toFixed(2) : 'x'} palms=${statics ? statics.movers.palms.length : 0} anim=${state.animals.length} boats=${state.riverBoats.length} walkers=${state.walkers.length} crit=${state.critters ? state.critters.length : 0} df=${state.critters ? state.critters.filter((c) => c.kind === 'dragonfly').length : 0} dust=${state.dust ? state.dust.length : 0} hv=${state.harvest ? state.harvest.length : 0} goal=${state.goal} shops=${state.shops ? state.shops.length : 0} build=${lastBuildMs} fr=${window.__frameCount || 0} bf=${state.critters ? state.critters.filter((c) => c.kind === 'butterfly').length : 0}`;
}

function frame(now) {
  window.__frameCount = (window.__frameCount || 0) + 1;
  // بنطلب الفريم الجاي قبل أي شغل: كده أي استثناء مش هيوقف الحركة
  requestAnimationFrame(frame);
  try {
    const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
    last = now;
    update(dt);
    tickClock(dt);
    if (dirty && state.t - lastBuildT > 0.14) {
      lastBuildT = state.t;
      dirty = false;
      rebuild(true);
    }
    view.driftX = Math.sin(state.t * 0.11) * 6 + Math.sin(state.t * 0.037) * 3;
    view.driftY = Math.cos(state.t * 0.083) * 3.5;
    render();
  } catch (err) {
    window.__frameErrors += 1;
    window.__err = err && err.stack ? err.stack.split('\n').slice(0, 3).join(' | ') : String(err);
    if (window.__frameErrors <= 3) console.error(err);
  }
  if (DEBUG) debugTitle();
}

/* ?postcard=1 بيوري البطاقة في صورة على الشاشة بدل اللعبة، عشان تتشاف وتتصوّر */
function showPostcard() {
  const card = makePostcard();
  let img = document.getElementById('cardPreview');
  if (!img) {
    img = document.createElement('img');
    img.id = 'cardPreview';
    img.alt = 'بطاقة من أرضك';
    img.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;object-fit:contain;background:#1b1a17;z-index:9';
    document.body.append(img);
  }
  img.src = card.toDataURL('image/png');
}

/* ------------------------------------------------------------- البطاقة --- */

/* البطاقة: صورة من أرضك بسما ووقت اليوم، من غير أي واجهة. بتتصدّر PNG
   بنفس الرسم الموجود، مش بلقطة شاشة، فبتطلع نضيفة بحجم كبير. */
function makePostcard() {
  const W = 1200;
  const H = 900;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const c = canvas.getContext('2d');
  const pal = art.PRESETS[state.preset];

  art.drawSky(c, W, H, state.preset, state.t);
  art.drawHaze(c, W, H, state.preset);

  // الأرض في النص، بمقاس يخلي في هوا حواليها
  const b = statics.bounds;
  const pad = 64;
  const k = Math.min((W - pad * 2) / b.w, (H - 250) / b.h);
  const dw = b.w * k;
  const dh = b.h * k;
  const ox = (W - dw) / 2;
  const oy = 120 + (H - 250 - dh) / 2;
  c.drawImage(statics.canvas, ox, oy, dw, dh);

  // الحاجات اللي بتترسم في الحلقة (خوص النخل، البوص، المراكب، الفوانيس)
  // بتترسم على طبقة بنفس مقاس ومقاس الكانفس المخزّن بالظبط، عشان تطلع في مكانها
  const layer = document.createElement('canvas');
  layer.width = statics.canvas.width;
  layer.height = statics.canvas.height;
  const lc = layer.getContext('2d');
  lc.setTransform(1, 0, 0, 1, 0, 0);
  const gust = state.gust || 0.5;
  for (const palm of statics.movers.palms) art.drawPalmCrown(lc, palm, pal, state.t, gust);
  for (const reed of statics.movers.reeds || []) art.drawReedBlade(lc, reed, pal, state.t, gust);
  for (const boat of statics.movers.boats) art.drawBoat(lc, boat.x, boat.y, state.t * 1.2 + boat.x);
  for (const sail of statics.movers.sails) art.drawSail(lc, sail.x, sail.y, (sail.angle || 0) + sail.x * 0.35, sail.r);
  if (pal.night || pal.lamp > 0.3) {
    const strength = pal.night ? 0.46 : 0.14;
    for (const lamp of statics.movers.lamps) {
      art.drawGlow(lc, lamp.x, lamp.y, lamp.r, strength);
      art.drawLampPool(lc, lamp.x, lamp.y + lamp.r * 0.55, lamp.r * 1.7, lamp.r * 0.62, pal.night ? 0.2 : 0.1);
    }
  }
  c.drawImage(layer, ox, oy, dw, dh);

  art.drawPaper(c, W, H, state.preset);
  art.drawVignette(c, W, H, state.preset);

  // الاسم والوقت والتوقيع، على شريط فاتح تحت
  const bandH = 128;
  const g = c.createLinearGradient(0, H - bandH, 0, H);
  g.addColorStop(0, pal.night ? 'rgba(14, 22, 38, 0)' : 'rgba(255, 248, 236, 0)');
  g.addColorStop(1, pal.night ? 'rgba(14, 22, 38, .82)' : 'rgba(255, 248, 236, .88)');
  c.fillStyle = g;
  c.fillRect(0, H - bandH, W, bandH);

  const ink = pal.night ? '#f2e7d3' : '#3b2b1c';
  const soft = pal.night ? 'rgba(242, 231, 211, .72)' : 'rgba(59, 43, 28, .66)';
  const font = (size, weight) => `${weight || 600} ${size}px "Noto Kufi Arabic", "Cairo", system-ui, -apple-system, "Segoe UI", sans-serif`;

  c.textAlign = 'right';
  c.direction = 'rtl';
  c.fillStyle = ink;
  c.font = font(52, 700);
  c.fillText('حِتّة', W - 56, H - 56);
  c.font = font(24, 400);
  c.fillStyle = soft;
  c.fillText(`أرض ${PRESET_NAMES[state.preset]}`, W - 56, H - 22);

  c.textAlign = 'left';
  c.fillStyle = soft;
  c.font = font(20, 400);
  c.fillText('© جمال أيمن ٢٠٢٦', 56, H - 30);
  c.font = font(17, 400);
  c.fillStyle = pal.night ? 'rgba(242, 231, 211, .5)' : 'rgba(59, 43, 28, .45)';
  c.fillText('gamal215.github.io/hitta', 56, H - 58);

  return canvas;
}

function savePostcard() {
  try {
    const canvas = makePostcard();
    const a = document.createElement('a');
    a.download = `hitta-${state.preset}.png`;
    a.href = canvas.toDataURL('image/png');
    a.click();
    toast('البطاقة نزلت على جهازك');
  } catch (err) {
    toast('مقدرتش أطلع البطاقة');
    console.error(err);
  }
}

/* ---------------------------------------------------------------- التخزين --- */

function save() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify({
      map: encode(state.grid),
      preset: state.preset,
      fluid: state.fluid,
      hue: state.hue,
      density: state.density,
      coins: state.coinCount,
      buys: state.buyCount,
      shops: state.shops,
      street: state.street,
      streetDir: state.streetDir,
      well: state.well,
      market: state.market,
    }));
  } catch {
    /* التخزين مقفول؟ مفيش مشكلة، اللعبة شغالة */
  }
}

function load() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    const grid = decode(data.map);
    if (data.preset && PRESETS.includes(data.preset)) state.preset = data.preset;
    if (data.fluid && art.FLUID_KEYS.includes(data.fluid)) state.fluid = data.fluid;
    if (Number.isFinite(data.hue)) state.hue = data.hue;
    if (Number.isFinite(data.density)) state.density = data.density;
    if (Number.isFinite(data.coins)) state.coinCount = data.coins;
    if (Number.isFinite(data.buys)) state.buyCount = data.buys;
    if (Array.isArray(data.shops)) state.shops = data.shops;
    if (Array.isArray(data.street)) state.street = data.street;
    if (data.streetDir) state.streetDir = data.streetDir;
    if (data.well) state.well = data.well;
    if (data.market) state.market = data.market;
    return grid;
  } catch {
    return null;
  }
}

/* ------------------------------------------------------------------ الواجهة --- */

/* --------------------------------------------------------- خطوات البداية --- */
// سلسلة صغيرة بتعلّم اللعبة بالعمل: بيت بيجيب ناس، زرع بيأكلهم، طريق بيوصلهم
const GOALS = [
  { key: 'h', need: 1, text: 'حُط بيت', hint: 'بيجيب ساكن', reward: 'folk' },
  { key: 'f', need: 1, text: 'حُط زرع', hint: 'بيأكل الساكن', reward: 'harvest' },
  { key: 'r', need: 2, text: 'وصّلهم بطريق', hint: 'الطريق بيحرّك الناس' },
];

function countTiles(kind) {
  let n = 0;
  for (const row of state.grid) for (const k of row) if (k === kind) n += 1;
  return n;
}

const VILLAGE_GOAL = 10;
const TOWN_GOAL = 20;
const STREET_COST = 5;
const SHOP_BASE = 16;

function arabicNum(n) {
  return String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d]);
}

function houseCount() {
  return countTiles('h');
}

// مكان فاضي على الأرض عشان البير أو السوق
function freeSpot(nearX, nearY, minDist) {
  let best = null;
  let bestD = 1e9;
  state.grid.forEach((row, y) => row.forEach((kind, x) => {
    if (kind !== '.' && kind !== 't') return;
    const d = Math.hypot(x - nearX, y - nearY);
    if (d < minDist) return;
    if (d < bestD) { bestD = d; best = { x, y }; }
  }));
  return best;
}

// عشرة بيوت: القرية بتبقى قرية، البير والسوق بيظهروا والسوق يبدأ يجيب فلوس
function checkMilestone() {
  if (state.market || houseCount() < VILLAGE_GOAL) return;
  const houses = [];
  state.grid.forEach((row, y) => row.forEach((kind, x) => { if (kind === 'h') houses.push({ x, y }); }));
  const mid = houses[Math.floor(houses.length / 2)] || { x: 9, y: 7 };
  const well = freeSpot(mid.x, mid.y, 1.2);
  const market = freeSpot(mid.x, mid.y, 3);
  state.well = well;
  state.market = market;
  const ctr = market ? art.tileCenter(market.x, market.y) : art.tileCenter(mid.x, mid.y);
  state.harvest.push({ x: ctr.cx, y: ctr.cy, t0: null, seed: 1.1 });
  state.coinAt = state.t + 4;
  // لحظة التحوّل: غبار حوالين البير والسوق ونغمة، والتاج بيدخل بحركة
  const wc = well ? art.tileCenter(well.x, well.y) : null;
  const mc = market ? art.tileCenter(market.x, market.y) : null;
  if (wc) {
    for (let i = 0; i < 7; i += 1) {
      const a = (i / 7) * Math.PI * 2;
      state.dust.push({ x: wc.cx + Math.cos(a) * 17, y: wc.cy + Math.sin(a) * 8 + 2, t0: null, seed: i * 1.3 });
    }
  }
  if (mc) {
    for (let i = 0; i < 5; i += 1) {
      const a = (i / 5) * Math.PI * 2 + 0.6;
      state.dust.push({ x: mc.cx + Math.cos(a) * 21, y: mc.cy + Math.sin(a) * 10 + 2, t0: null, seed: i * 2.1 });
    }
  }
  sound.villageChime();
  renderGoal(true);
  const gbox = document.getElementById('goal');
  if (gbox) {
    gbox.classList.remove('arrive');
    void gbox.offsetWidth;
    gbox.classList.add('arrive');
  }
}

// عشرين بيت: شارع تاني بيتشق، ودكاكين بتفتح عليه
function openStreet() {
  if (state.street || !state.market) return false;
  const houses = [];
  state.grid.forEach((row, y) => row.forEach((kind, x) => { if (kind === 'h') houses.push({ x, y }); }));
  const mid = houses[Math.floor(houses.length / 2)] || { x: 9, y: 7 };
  const okLand = (x, y) => {
    const row = state.grid[y];
    if (!row) return false;
    const k = row[x];
    return k === '.' || k === 't';
  };
  const dirs = [[1, 0], [0, 1], [1, 1], [-1, 0], [0, -1], [-1, 1], [1, -1]];
  let street = null;
  for (const [ux, uy] of dirs) {
    for (let start = 2; start <= 5 && !street; start += 1) {
      const line = [];
      let good = true;
      const want = 7;
      for (let i = 0; i < want; i += 1) {
        const x = mid.x + ux * (start + i);
        const y = mid.y + uy * (start + i);
        if (!okLand(x, y)) { good = false; break; }
        line.push({ x, y });
      }
      if (good) street = line;
    }
    if (street) break;
  }
  // مفيش خط طويل؟ نجرب أقصر، وأخيرًا نستخدم طريق موجود جنب البيوت
  if (!street) {
    for (const len of [6, 5, 4]) {
      for (const [ux, uy] of dirs) {
        for (let start = 1; start <= 5 && !street; start += 1) {
          const line = [];
          let good = true;
          for (let i = 0; i < len; i += 1) {
            const x = mid.x + ux * (start + i);
            const y = mid.y + uy * (start + i);
            if (!okLand(x, y)) { good = false; break; }
            line.push({ x, y });
          }
          if (good) street = line;
        }
        if (street) break;
      }
      if (street) break;
    }
  }
  if (!street) {
    // آخر حل: أي طريق موجود، ندور حواليه مكان للدكاكين
    const roads = [];
    state.grid.forEach((row, y) => row.forEach((kind, x) => { if (kind === 'r') roads.push({ x, y }); }));
    if (roads.length) street = roads.slice(0, 4);
  }
  if (!street) return false;
  for (const tile of street) state.grid[tile.y][tile.x] = 'r';
  // دكاكين على جنب الشارع
  const shops = [];
  const used = new Set();
  const around = [[0, 1], [0, -1], [1, 0], [-1, 0]];
  for (let i = 1; i < street.length && shops.length < 3; i += 2) {
    for (const [ax, ay] of around) {
      const x = street[i].x + ax;
      const y = street[i].y + ay;
      const key = x + ',' + y;
      if (used.has(key) || !okLand(x, y)) continue;
      if (state.grid[y][x] === 'h' || state.grid[y][x] === 'r') continue;
      used.add(key);
      shops.push({ x, y, kind: shops.length });
      break;
    }
  }
  state.shops = (state.shops || []).concat(shops);
  state.street = street;
  state.streetDir = { x: street[1].x - street[0].x, y: street[1].y - street[0].y };
  rebuild();
  // نفس لحظة التحوّل، بس أوضح: غبار على الشارع ونغمة والتاج بيدخل
  for (let i = 0; i < 9; i += 1) {
    const tile = street[Math.min(street.length - 1, i)];
    const c = art.tileCenter(tile.x, tile.y);
    state.dust.push({ x: c.cx + (i % 2 ? 6 : -6), y: c.cy + 3, t0: null, seed: i * 1.7 });
  }
  sound.villageChime();
  renderGoal(true);
  const gbox = document.getElementById('goal');
  if (gbox) {
    gbox.classList.remove('arrive');
    void gbox.offsetWidth;
    gbox.classList.add('arrive');
  }
  return true;
}

// دخل التكة الواحدة — الرقم اللي اللاعب بيحسب عليه
function pulseGoal() {
  const box = document.getElementById('goal');
  if (!box) return;
  box.classList.remove('up');
  void box.offsetWidth;
  box.classList.add('up');
}

function incomePerTick() {
  return 2 + 2 * (state.shops ? state.shops.length : 0);
}

function buyCost() {
  // الشارع أول مشترى وبيتكلف قليل، وبعده الدكاكين ١٥، ٢٣، ٣٤، ٥١…
  if (!state.street) return STREET_COST;
  const n = Math.max(0, state.buyCount - 1);
  return Math.round(SHOP_BASE * Math.pow(1.5, n));
}

// زرار الشراء: بيبان بعد ما الشارع يفتح، وسعره بيغلى مع كل دكان
function renderBuy(flash) {
  const btn = document.getElementById('buyBtn');
  const txt = document.getElementById('buyText');
  if (!btn || !txt) return;
  if (!state.market) { btn.hidden = true; return; }
  if (!state.street && houseCount() < TOWN_GOAL) { btn.hidden = true; return; }
  btn.hidden = false;
  const cost = buyCost();
  txt.textContent = `${state.street ? 'دكان جديد' : 'افتح الشارع'} · ${arabicNum(cost)} فلوس`;
  btn.classList.toggle('off', state.coinCount < cost);
  if (flash) {
    btn.classList.remove('yes');
    void btn.offsetWidth;
    btn.classList.add('yes');
  }
}

// شراء دكان: الفلوس بتنقص والشارع بيطول ودكان جديد بيفتح
let lastBuyAt = -1e9;

function buyShop() {
  if (!state.market) return;
  if (!state.shops) state.shops = [];
  // نقرة واحدة = شراء واحد، حتى لو الحدث اتنادى مرتين
  const now = performance.now();
  if (now - lastBuyAt < 400) return;
  const cost = buyCost();
  const deny = () => {
    buzz(9);
    const btn = document.getElementById('buyBtn');
    if (btn) { btn.classList.remove('yes'); void btn.offsetWidth; btn.classList.add('yes'); }
  };
  if (state.coinCount < cost) { deny(); return; }
  const okLand = (x, y) => {
    const row = state.grid[y];
    if (!row) return false;
    const k = row[x];
    return k === '.' || k === 't';
  };
  // أول مشترى هو الشارع نفسه — بيتفتح لما البيوت توصل عشرين
  if (!state.street) {
    if (houseCount() < TOWN_GOAL) { deny(); return; }
    const opened = openStreet();
    if (!opened) { deny(); return; }
    lastBuyAt = now;
    state.coinCount = Math.max(0, state.coinCount - cost);
    state.buyCount += 1;
    state.coinAt = state.t + 3.5 + Math.random() * 2;
    renderCash(true);
    renderBuy(true);
    renderGoal();
    pulseGoal();
    save();
    return;
  }
  lastBuyAt = now;
  state.coinCount = Math.max(0, state.coinCount - cost);
  state.buyCount += 1;
  const dir = state.streetDir || { x: 1, y: 0 };
  const last = state.street ? state.street[state.street.length - 1] : null;
  const grown = [];
  if (last) {
    let cx = last.x;
    let cy = last.y;
    for (let i = 0; i < 3; i += 1) {
      const nx = cx + dir.x;
      const ny = cy + dir.y;
      if (!okLand(nx, ny)) break;
      state.grid[ny][nx] = 'r';
      grown.push({ x: nx, y: ny });
      cx = nx;
      cy = ny;
    }
  }
  if (state.street && grown.length) state.street = state.street.concat(grown);
  // دكان جديد على جنب آخر الشارع
  const base = grown.length ? grown[grown.length - 1] : (last || { x: 9, y: 7 });
  const around = [[0, 1], [0, -1], [1, 0], [-1, 0]];
  let spot = null;
  for (const [ax, ay] of around) {
    if (okLand(base.x + ax, base.y + ay)) { spot = { x: base.x + ax, y: base.y + ay }; break; }
  }
  if (!spot) {
    state.grid.forEach((row, y) => row.forEach((kind, x) => {
      if (spot) return;
      if (kind === '.' || kind === 't') spot = { x, y };
    }));
  }
  if (spot) {
    state.shops.push({ x: spot.x, y: spot.y, kind: state.shops.length % 3 });
    const c = art.tileCenter(spot.x, spot.y);
    for (let i = 0; i < 6; i += 1) {
      const a = (i / 6) * Math.PI * 2;
      state.dust.push({ x: c.cx + Math.cos(a) * 16, y: c.cy + Math.sin(a) * 8 + 2, t0: null, seed: i * 1.9 });
    }
  }
  rebuild();
  sound.villageChime();
  state.coinAt = state.t + 3.5 + Math.random() * 2;
  renderCash(true);
  renderBuy(true);
  renderGoal();
  pulseGoal();
  save();
}

// شارة الدخل: الفلوس ما تتجمعش في مكان اللاعب مايشوفهاش
function renderCash(bump) {
  const box = document.getElementById('cash');
  const num = document.getElementById('cashNum');
  if (!box || !num) return;
  if (!state.market) { box.hidden = true; return; }
  box.hidden = false;
  num.textContent = arabicNum(state.coinCount);
  renderBuy(false);
  if (bump) {
    box.classList.remove('bump');
    void box.offsetWidth;
    box.classList.add('bump');
  }
}

/* ------------------------------------------------- ساعة الشمس والنهاية --- */
/* المعيار: لعبة كاملة في ٥ دقايق — هدف مكتوب، حاجة تتجمع، حاجة تخسرك،
   وشاشة نهاية بالسبب وزر «من الأول». */
const DAY_SECONDS = 300;

function startClock() {
  if (state.clockOn || state.finished) return;
  state.clockOn = true;
  state.clockLeft = DAY_SECONDS;
  const box = document.getElementById('clock');
  if (box) box.hidden = false;
  renderClock();
}

function renderClock() {
  const fill = document.getElementById('clockFill');
  const num = document.getElementById('clockNum');
  const box = document.getElementById('clock');
  if (!fill || !num || !box) return;
  const left = Math.max(0, state.clockLeft);
  const pct = Math.max(0, Math.min(1, left / DAY_SECONDS));
  fill.style.width = (pct * 100).toFixed(1) + '%';
  const m = Math.floor(left / 60);
  const sec = Math.floor(left % 60);
  // أرقام العدّاد لاتينية: «٠» العربي-الهندي نقطة، فـ«٤:٠٩» بتتقري «٤:.٩»
  num.textContent = m + ':' + String(sec).padStart(2, '0');
  box.classList.toggle('late', left < 45);
}

function endGame(kind) {
  if (state.finished) return;
  state.finished = kind;
  state.clockOn = false;
  const houses = houseCount();
  const box = document.getElementById('end');
  const title = document.getElementById('endTitle');
  const why = document.getElementById('endWhy');
  const stats = document.getElementById('endStats');
  const badge = document.getElementById('endBadge');
  const keep = document.getElementById('endKeep');
  if (!box) return;
  if (kind === 'win') {
    badge.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 20h18"/><path d="M7 20v-6l5-4 5 4v6"/><path d="M10 20v-4h4v4"/><circle cx="19" cy="6" r="2"/></svg>';
    title.textContent = 'القرية كملت';
    why.textContent = 'وصلت ' + arabicNum(VILLAGE_GOAL) + ' بيوت قبل ما الشمس تغرب. الحتة بقت قرية، والفلاحين سكنوها.';
    if (keep) keep.hidden = false;
    buzz(30);
  } else {
    badge.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="4"/><path d="M3 19h18"/><path d="M12 5v2M5 8l1.4 1.4M19 8l-1.4 1.4"/></svg>';
    title.textContent = 'الشمس غربت';
    const short = Math.max(0, VILLAGE_GOAL - houses);
    why.textContent = 'القرية وقفت عند ' + arabicNum(houses) + ' بيوت، وكان فاضل ' + arabicNum(short) + ' قبل الغروب.';
    if (keep) keep.hidden = true;
    buzz(60);
  }
  if (stats) {
    stats.innerHTML = '<li><b>' + arabicNum(houses) + '</b>بيوت</li>' +
      '<li><b>' + arabicNum(state.coinCount || 0) + '</b>فلوس</li>' +
      '<li><b>' + arabicNum(VILLAGE_GOAL) + '</b>الهدف</li>';
  }
  box.hidden = false;
}

function tickClock(dt) {
  if (!state.clockOn || state.finished) return;
  state.clockLeft -= dt;
  renderClock();
  if (houseCount() >= VILLAGE_GOAL) { endGame('win'); return; }
  if (state.clockLeft <= 0) { state.clockLeft = 0; endGame('lose'); }
}

function renderGoal(justDone) {
  renderCash(false);
  renderBuy(false);
  const box = document.getElementById('goal');
  const dots = document.getElementById('goalDots');
  const text = document.getElementById('goalText');
  if (!box || !dots || !text) return;
  for (const b of document.querySelectorAll('.brush')) b.classList.remove('need');
  if (state.goal >= GOALS.length) {
    startClock();
    // بعد الخطوات: هدف القرية، والعدد باين عشان اللاعب يعرف فاضل كام
    const n = houseCount();
    box.classList.remove('done');
    if (state.street) {
      text.textContent = `الشارع شغال · ${arabicNum(incomePerTick())} دخل`;
      dots.classList.add('many');
      dots.innerHTML = '';
    } else if (state.market) {
      // الهدف التاني: عشرين بيت بيفتحوا شارع تاني ودكاكين
      const c = Math.min(n, TOWN_GOAL);
      text.textContent = `الشارع التاني · ${arabicNum(c)}/${arabicNum(TOWN_GOAL)} بيت`;
      dots.classList.add('many');
      const filled = Math.ceil(c / 2);
      dots.innerHTML = Array.from({ length: 10 }, (_, i) => `<i class="${i < filled ? 'on' : ''}"></i>`).join('');
    } else {
      text.textContent = `القرية ${arabicNum(Math.min(n, VILLAGE_GOAL))}/${arabicNum(VILLAGE_GOAL)} بيت`;
      dots.classList.add('many');
      dots.innerHTML = Array.from({ length: VILLAGE_GOAL }, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('');
    }
    if (justDone) {
      box.classList.remove('pop');
      void box.offsetWidth;
      box.classList.add('pop');
    }
    return;
  }
  dots.classList.remove('many');
  const g = GOALS[state.goal];
  text.textContent = g.text;
  dots.innerHTML = GOALS.map((_, i) => `<i class="${i < state.goal ? 'on' : i === state.goal ? 'now' : ''}"></i>`).join('');
  const brushBtn = document.querySelector(`.brush[data-key="${g.key}"]`);
  if (brushBtn) brushBtn.classList.add('need');
  box.classList.remove('done');
  if (justDone) {
    box.classList.remove('pop');
    void box.offsetWidth;
    box.classList.add('pop');
  }
}

function landAt(x, y) {
  const row = state.grid[y];
  if (!row) return false;
  const k = row[x];
  return k === '.' || k === 'f' || k === 'h' || k === 'r' || k === 't';
}

// ساكن بيتمشّى حوالين مكان معيّن، مش لازم يكون في طريق
function nextNear(walker) {
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  const near = [];
  const back = [];
  for (const [dx, dy] of dirs) {
    const nx = walker.tx + dx;
    const ny = walker.ty + dy;
    if (!landAt(nx, ny)) continue;
    if (Math.hypot(nx - walker.zone.x, ny - walker.zone.y) > walker.zone.r) continue;
    (walker.px === nx && walker.py === ny ? back : near).push({ x: nx, y: ny });
  }
  const options = near.length ? near : back;
  if (!options.length) return false;
  const pick = options[Math.floor(Math.random() * options.length)];
  walker.px = walker.tx;
  walker.py = walker.ty;
  walker.tx = pick.x;
  walker.ty = pick.y;
  return true;
}

function nextStep(walker) {
  return walker.zone ? nextNear(walker) : nextRoad(walker);
}

// ساكن جديد بيوصل ويلفّ حوالين المكان
function bringFolk(tx, ty, spread = 2.2) {
  // الساكن بيوصل من بعيد ويمشي لحد المكان، فالحركة نفسها هي الخبر
  let spot = null;
  for (let r = 3; r >= 1 && !spot; r -= 1) {
    const ring = [];
    for (let dx = -r; dx <= r; dx += 1) {
      for (let dy = -r; dy <= r; dy += 1) {
        if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
        if (landAt(tx + dx, ty + dy)) ring.push({ x: tx + dx, y: ty + dy });
      }
    }
    if (ring.length) spot = ring[Math.floor(Math.random() * ring.length)];
  }
  if (!spot) spot = { x: tx, y: ty };
  state.walkers.push({
    fx: spot.x,
    fy: spot.y,
    tx: spot.x,
    ty: spot.y,
    px: spot.x,
    py: spot.y,
    speed: 0.6 + Math.random() * 0.25,
    phase: Math.random() * 6,
    coat: COATS[Math.floor(Math.random() * COATS.length)],
    zone: { x: tx, y: ty, r: spread },
  });
  const w = state.walkers[state.walkers.length - 1];
  nextNear(w);
}

function completeGoal(g, x, y) {
  state.goal += 1;
  renderGoal(true);
  if (g.reward === 'folk') {
    // اتنين مش واحد: على زوم الموبايل شخص واحد بيضيع
    bringFolk(x, y, 2.4);
    bringFolk(x, y, 2.4);
    const ctr = art.tileCenter(x, y);
    state.harvest.push({ x: ctr.cx, y: ctr.cy, t0: null, seed: (x * 1.7 + y * 2.9) % 6.28 });
  }
  if (g.reward === 'harvest') {
    bringFolk(x, y, 1.6);
    const ctr = art.tileCenter(x, y);
    state.harvest.push({ x: ctr.cx, y: ctr.cy, t0: null, seed: (x * 2.1 + y * 1.3) % 6.28 });
  }
}

function checkGoal(x, y) {
  if (state.goal >= GOALS.length) return;
  const g = GOALS[state.goal];
  if (countTiles(g.key) < g.need) return;
  completeGoal(g, x, y);
}

function toast(message) {
  const box = document.getElementById('toast');
  box.textContent = message;
  box.classList.add('show');
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => box.classList.remove('show'), 1900);
}

function buildPalette() {
  const palette = document.getElementById('palette');
  palette.innerHTML = '';
  for (const brush of BRUSHES) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `brush brush-${brush.key === '.' ? 'erase' : brush.key}`;
    button.dataset.key = brush.key;
    button.setAttribute('aria-pressed', String(brush.key === state.brush));
    button.innerHTML = `<span class="dot"></span><span class="label">${brush.name}</span>`;
    palette.append(button);
  }
}

function setBrush(key) {
  state.brush = key;
  for (const button of document.querySelectorAll('.brush')) {
    button.setAttribute('aria-pressed', String(button.dataset.key === key));
  }
  syncWaterPanel();
}

function setFluid(key) {
  state.fluid = key;
  // السايل الجديد بيبدأ من ألوانه وكثافته الأصلية
  state.hue = null;
  state.density = null;
  const label = document.getElementById('fluidLabel');
  if (label) label.textContent = art.FLUIDS[key].name;
  syncWaterPanel();
  rebuild();
  save();
}

/* سلايدرين للمية: اللون والكثافة. اللون بيدوّر نفس تشبّع السايل، والكثافة
   بتزوّد الموجة واللمعة والرغاوي. كل حاجة بتترسم من نفس نظام FLUIDS. */
let waterRebuildQueued = false;
function queueRebuild() {
  if (waterRebuildQueued) return;
  waterRebuildQueued = true;
  requestAnimationFrame(() => {
    waterRebuildQueued = false;
    rebuild();
  });
}

function waterSwatch() {
  const fl = curFluid();
  const pal = art.PRESETS[state.preset];
  return (fl.top && fl.top[0]) || pal.water[0];
}

function syncWaterPanel() {
  const panel = document.getElementById('waterPanel');
  if (!panel) return;
  panel.hidden = state.brush !== 'w';
  document.body.classList.toggle('water-open', state.brush === 'w');
  const hueRange = document.getElementById('hueRange');
  const densRange = document.getElementById('densRange');
  const hueOut = document.getElementById('hueOut');
  const densOut = document.getElementById('densOut');
  const baseHue = art.fluidHue(state.fluid);
  const baseDens = art.fluidDensity(state.fluid);
  if (hueRange && document.activeElement !== hueRange) {
    hueRange.value = String(Math.round(state.hue == null ? baseHue : state.hue));
  }
  if (densRange && document.activeElement !== densRange) {
    densRange.value = String(Math.round((state.density == null ? baseDens : state.density) * 100));
  }
  if (hueOut) hueOut.style.background = waterSwatch();
  if (densOut) densOut.textContent = `${Math.round((state.density == null ? baseDens : state.density) * 100)}%`;
  const reset = document.getElementById('waterReset');
  if (reset) reset.hidden = state.hue == null && state.density == null;
}

function setPreset(name) {
  state.preset = name;
  document.getElementById('timeLabel').textContent = PRESET_NAMES[name];
  document.body.dataset.preset = name;
  rebuild();
  save();
}

function buildRulesSheet() {
  const list = document.getElementById('ruleList');
  list.innerHTML = '';
  for (const rule of RULES) {
    const item = document.createElement('li');
    item.textContent = RULE_NOTES[rule.id] || rule.id;
    list.append(item);
  }
}

function openSheet(id) {
  for (const sheet of document.querySelectorAll('.sheet')) {
    sheet.classList.toggle('open', sheet.id === id);
  }
  document.body.classList.toggle('sheet-open', Boolean(id));
}

function wire() {
  document.getElementById('palette').addEventListener('click', (event) => {
    const button = event.target.closest('.brush');
    if (button) setBrush(button.dataset.key);
  });

  document.getElementById('undoBtn').addEventListener('click', () => {
    const lastGrid = state.undo.pop();
    if (!lastGrid) {
      toast('مفيش حاجة أترجع');
      return;
    }
    state.grid = lastGrid;
    buzz(14);
    rebuild();
    save();
  });

  const fluidBtn = document.getElementById('fluidBtn');
  if (fluidBtn) {
    fluidBtn.addEventListener('click', () => {
      const i = art.FLUID_KEYS.indexOf(state.fluid);
      setFluid(art.FLUID_KEYS[(i + 1) % art.FLUID_KEYS.length]);
    });
  }

  const hueRange = document.getElementById('hueRange');
  if (hueRange) {
    hueRange.addEventListener('input', () => {
      state.hue = Number(hueRange.value);
      syncWaterPanel();
      queueRebuild();
    });
    hueRange.addEventListener('change', save);
  }

  const densRange = document.getElementById('densRange');
  if (densRange) {
    densRange.addEventListener('input', () => {
      state.density = Number(densRange.value) / 100;
      syncWaterPanel();
      queueRebuild();
    });
    densRange.addEventListener('change', save);
  }

  const waterReset = document.getElementById('waterReset');
  if (waterReset) {
    waterReset.addEventListener('click', () => {
      state.hue = null;
      state.density = null;
      syncWaterPanel();
      rebuild();
      save();
      toast(`المية رجعت ${art.FLUIDS[state.fluid].name} زي الأصل`);
    });
  }

  document.getElementById('timeBtn').addEventListener('click', () => {
    const i = PRESETS.indexOf(state.preset);
    setPreset(PRESETS[(i + 1) % PRESETS.length]);
  });

  const cardBtn = document.getElementById('cardBtn');
  if (cardBtn) cardBtn.addEventListener('click', savePostcard);

  document.getElementById('shareBtn').addEventListener('click', () => {
    document.getElementById('codeOut').value = encode(state.grid);
    openSheet('shareSheet');
  });

  document.getElementById('helpBtn').addEventListener('click', () => openSheet('rulesSheet'));
  const buyBtn = document.getElementById('buyBtn');
  if (buyBtn) buyBtn.addEventListener('click', buyShop);
  window.addEventListener('pagehide', save);
  document.addEventListener('visibilitychange', () => { if (document.hidden) save(); });

  const soundBtn = document.getElementById('soundBtn');
  const paintSound = () => {
    soundBtn.textContent = sound.isMuted() ? '🔇' : '🔊';
    soundBtn.setAttribute('aria-pressed', String(!sound.isMuted()));
  };
  paintSound();
  soundBtn.addEventListener('click', () => {
    sound.initSound();
    const muted = sound.setMuted(!sound.isMuted());
    try {
      localStorage.setItem('hitta.muted', muted ? '1' : '0');
    } catch {
      /* التخزين مقفول؟ مفيش مشكلة */
    }
    paintSound();
    toast(muted ? 'الصوت اتقفل' : 'الصوت فتح');
  });

  for (const closer of document.querySelectorAll('[data-close]')) {
    closer.addEventListener('click', () => openSheet(null));
  }

  document.getElementById('copyBtn').addEventListener('click', async () => {
    const code = document.getElementById('codeOut').value;
    try {
      await navigator.clipboard.writeText(code);
      toast('الكود اتنسخ');
    } catch {
      document.getElementById('codeOut').select();
      toast('حدّد الكود وانسخه');
    }
  });

  document.getElementById('importBtn').addEventListener('click', () => {
    const code = document.getElementById('codeIn').value.trim();
    if (!code) return;
    try {
      const grid = decode(code);
      state.undo.push(clone(state.grid));
      state.grid = grid;
      rebuild();
      save();
      openSheet(null);
      toast('الحتة اتحمّلت');
    } catch {
      toast('الكود مش مظبوط');
    }
  });

  document.getElementById('clearBtn').addEventListener('click', () => {
    state.undo.push(clone(state.grid));
    state.grid = state.grid.map((row) => row.map(() => EMPTY));
    rebuild();
    save();
    openSheet(null);
    toast('الأرض فاضية، ابدأ تلوّن');
  });

  window.addEventListener('resize', layout);
  window.addEventListener('orientationchange', () => setTimeout(layout, 150));
}

/* ------------------------------------------------------------------ البداية --- */

function boot() {
  try {
    if (localStorage.getItem('hitta.muted') === '1') sound.setMuted(true);
  } catch {
    /* مفيش تخزين */
  }
  wire();
  buildPalette();
  buildRulesSheet();
  // ?fresh=1 معناها ابدأ من الأول: امسح المحفوظ قبل ما تقرا
  if (new URLSearchParams(location.search).has('fresh')) {
    try { localStorage.removeItem(STORE_KEY); } catch (e) { /* مفيش تخزين */ }
  }
  const saved = load();
  const fluidParam = new URLSearchParams(location.search).get('fluid');
  if (fluidParam && art.FLUID_KEYS.includes(fluidParam)) state.fluid = fluidParam;
  // ?time=night يفتح على وقت معيّن، زي ?fluid=
  const timeParam = new URLSearchParams(location.search).get('time');
  if (timeParam && PRESETS.includes(timeParam)) state.preset = timeParam;
  // أول تشغيل: جزيرة شبه فاضية، والقرية الكاملة تبقى هي اللي اللاعب بيبنيها
  setGrid(saved || parse(FIRST_MAP.join('\n')));
  document.getElementById('timeLabel').textContent = PRESET_NAMES[state.preset];
  document.body.dataset.preset = state.preset;
  const fluidLabel = document.getElementById('fluidLabel');
  if (fluidLabel) fluidLabel.textContent = art.FLUIDS[state.fluid].name;
  // ?hue=205&dens=0.7 يفتح على مية بلون وكثافة معيّنين
  const query = new URLSearchParams(location.search);
  const hueParam = Number(query.get('hue'));
  if (query.has('hue') && Number.isFinite(hueParam)) state.hue = hueParam;
  const densParam = Number(query.get('dens'));
  if (query.has('dens') && Number.isFinite(densParam)) state.density = Math.max(0, Math.min(1, densParam));
  const brushParam = query.get('brush');
  if (brushParam && BRUSHES.some((b) => b.key === brushParam)) setBrush(brushParam);
  syncWaterPanel();
  // خريطة محفوظة: التاج لازم يرجع لخطوته الصح مش يبدأ من الأول
  {
    let g = 0;
    if (countTiles('h') >= GOALS[0].need) g = 1;
    if (g === 1 && countTiles('f') >= GOALS[1].need) g = 2;
    if (g === 2 && countTiles('r') >= GOALS[2].need) g = 3;
    state.goal = Math.max(state.goal, g);
    if (state.market) state.goal = GOALS.length;
  }
  // خريطة محفوظة: البير والسوق والدكاكين لازم يرجعوا من غير ما اللاعب يلمس حاجة
  checkMilestone();
  renderGoal();
  renderCash(false);
  renderBuy(false);
  if (DEBUG) window.__state = state;
  // السلايدرين بيغيّروا لون البلاطات المرسومة، فلازم نعيد رسم الأرض بعد ما نقراهم
  if (query.has('hue') || query.has('dens')) rebuild();
  layout();
  const framesParam = Number(new URLSearchParams(location.search).get('frames') || 0);
  // كل فريم لوحده: فريم وحش ما يخفاش اللي بعده
  for (let i = 0; i < framesParam; i++) {
    try {
      update(1 / 60);
    } catch (err) {
      window.__frameErrors += 1;
      window.__err = (err && err.stack ? err.stack.split('\n').slice(0, 3).join(' | ') : String(err));
      if (window.__frameErrors <= 3) console.error(err);
    }
  }
  if (framesParam) render();
  if (DEBUG) debugTitle();
  // ?postcard=1 بيرسم البطاقة ويوقف الحلقة، عشان تفضل معروضة زي ما هي
  if (query.has('postcard')) {
    try {
      showPostcard();
    } catch (err) {
      document.title = 'carderr=' + (err && err.message ? err.message : String(err));
      console.error(err);
    }
  }
  const again = document.getElementById('endAgain');
  if (again) again.addEventListener('click', () => {
    // «من الأول» يعني أرض فاضية فعلًا، مش نفس الحتة المحفوظة
    try { localStorage.removeItem(STORE_KEY); } catch (e) { /* مفيش تخزين */ }
    const u = new URL(location.href);
    u.searchParams.delete('code');
    u.searchParams.set('fresh', '1');
    location.replace(u.toString());
  });
  const keep = document.getElementById('endKeep');
  if (keep) keep.addEventListener('click', () => {
    document.getElementById('end').hidden = true;
    state.finished = 'free';
    state.clockOn = false;
    const clock = document.getElementById('clock');
    if (clock) clock.hidden = true;
  });

  // مؤشر اللاعب يبدأ في نص الشاشة عشان يبان من أول لحظة
  setTimeout(() => {
    if (!state.cursor) {
      const t = tileFromPoint(vw / 2, vh / 2);
      if (t) state.cursor = t;
    }
  }, 600);

  // ?debug=1 بيدي أدوات للاختبار بس (مش بيشتغل في اللعب العادي)
  if (query.has('debug')) {
    window.__hitta = {
      state, paint, houseCount, endGame,
      setBrush,
      cells: () => state.grid.map((r, y) => r.map((k, x) => (k === '.' ? null : { x, y, k })).filter(Boolean)),
    };
  }

  if (!query.has('postcard')) requestAnimationFrame(frame);
  setTimeout(() => document.body.classList.add('ready'), 60);
}

boot();
