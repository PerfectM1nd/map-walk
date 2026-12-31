// kit.js — конструктор карт. Чистые данные, без three.js.
// Всё, что здесь создаётся, один к одному существует в Roblox:
//   b = Block, c = CylinderPart (ось X), w = WedgePart (подъём к +Z), s = Ball.
// Единица = 1 stud. Персонаж ≈ 5 studs, дверь 6×8, этаж к этажу 14.

import { separate } from './joints.js';

export const FLOOR = 14;          // шаг этажа
const T_IN = 0.5, T_OUT = 1;      // толщина внутренней и наружной «кожи» стены
const EPS = 1e-4;

const rnd = (n) => Math.round(n * 1000) / 1000;
const over = (a0, a1, b0, b1) => Math.min(a1, b1) - Math.max(a0, b0) > EPS;

/** Прямоугольник минус дырки. rect = [a0,b0,a1,b1]. Сначала режем по первой оси. */
export function subtract(rect, holes) {
  let list = [rect];
  for (const h of holes) {
    const next = [];
    for (const r of list) {
      if (!over(r[0], r[2], h[0], h[2]) || !over(r[1], r[3], h[1], h[3])) { next.push(r); continue; }
      const m0 = Math.max(r[0], h[0]), m1 = Math.min(r[2], h[2]);
      if (m0 - r[0] > EPS) next.push([r[0], r[1], m0, r[3]]);
      if (r[2] - m1 > EPS) next.push([m1, r[1], r[2], r[3]]);
      if (h[1] - r[1] > EPS) next.push([m0, r[1], m1, h[1]]);
      if (r[3] - h[3] > EPS) next.push([m0, h[3], m1, r[3]]);
    }
    list = next;
  }
  return list;
}

/** Темнее/светлее: shade('#c6e010', 0.8) */
export function shade(hex, k) { const n = parseInt(hex.slice(1), 16); return '#' + [16, 8, 0].map((b) => Math.max(0, Math.min(255, Math.round(((n >> b) & 255) * k))).toString(16).padStart(2, '0')).join(''); }

const SIDES = {
  n: { ax: 'z', dir: -1 }, s: { ax: 'z', dir: 1 },
  w: { ax: 'x', dir: -1 }, e: { ax: 'x', dir: 1 },
};
const plane = (room, s) => ({ n: room.r[1], s: room.r[3], w: room.r[0], e: room.r[2] })[s];
const span = (room, s) => (s === 'n' || s === 's') ? [room.r[0], room.r[2]] : [room.r[1], room.r[3]];
const spec = (v, d) => v == null ? spec(d ?? '#cccccc') : typeof v === 'string' ? { c: v } : v;

export class MapBuilder {
  constructor(meta) {
    this.meta = meta;
    this.C = meta.colors;
    this.parts = []; this.decals = []; this.lights = []; this.rooms = [];
    this.openings = []; this.holes = []; this.markers = []; this.shots = [];
    this.tf = [{ x: 0, y: 0, z: 0, yaw: 0 }];
    this.group = 'Yard';
    this.seed = 7;
  }

  rand() { this.seed = (this.seed * 16807) % 2147483647; return this.seed / 2147483647; }

  // ── трансформации ──────────────────────────────────────────────
  /** Локальная система координат: внутри fn все координаты относительно (x,y,z) с поворотом yaw (градусы). */
  at(x, y, z, yaw, fn) {
    const q = this._w([x, y, z]);
    const t = this.tf[this.tf.length - 1];
    this.tf.push({ x: q[0], y: q[1], z: q[2], yaw: t.yaw + yaw });
    fn(this);
    this.tf.pop();
    return this;
  }
  _w(p) {
    const t = this.tf[this.tf.length - 1];
    const a = t.yaw * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
    return [t.x + p[0] * c + p[2] * s, t.y + p[1], t.z - p[0] * s + p[2] * c];
  }
  in(group, fn) { const g = this.group; this.group = group; fn(this); this.group = g; return this; }

  // ── примитивы ──────────────────────────────────────────────────
  part(k, p, s, c, o = {}) {
    const t = this.tf[this.tf.length - 1];
    const r = o.r ? [...o.r] : [0, 0, 0];
    let size = s.map(rnd);
    let yaw = ((r[1] + t.yaw) % 360 + 360) % 360;
    if (k === 'b' && !r[0] && !r[2] && Math.abs(yaw % 90) < EPS) {   // остаёмся в осях
      if (Math.abs(yaw % 180) > EPS) size = [size[2], size[1], size[0]];
      yaw = 0;
    }
    r[1] = yaw;
    if (size.some((v) => v < 0.045)) size = size.map((v) => Math.max(v, 0.05));
    this.parts.push({
      k, p: this._w(p).map(rnd), s: size, r: r.map(rnd), c: c || '#ff00ff',
      m: o.m || 'SmoothPlastic', t: o.t || 0,
      col: o.col !== false, n: o.n || 'Part', g: o.g || this.group, sh: o.sh !== false,
    });
    return this;
  }
  /** Блок по двум углам. Основной способ строить. */
  box(x0, y0, z0, x1, y1, z1, c, o) {
    return this.part('b', [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2],
      [Math.abs(x1 - x0), Math.abs(y1 - y0), Math.abs(z1 - z0)], c, o);
  }
  /** Блок от центра низа: bx(x, y, z, ширина X, высота, глубина Z). */
  bx(x, y, z, w, h, d, c, o) { return this.part('b', [x, y + h / 2, z], [w, h, d], c, o); }
  /** Цилиндр вдоль оси 'x' | 'y' | 'z', (x,y,z) — центр. */
  cyl(ax, x, y, z, r, len, c, o = {}) {
    return this.part('c', [x, y, z], [len, r * 2, r * 2], c, { ...o, r: ax === 'x' ? [0, 0, 0] : ax === 'z' ? [0, 90, 0] : [0, 0, 90] });
  }
  ball(x, y, z, r, c, o) { return this.part('s', [x, y, z], [r * 2, r * 2, r * 2], c, o); }
  /** Клин в габарите двух углов, поднимается к стороне up: '+x' '-x' '+z' '-z'. flip — скос снизу. */
  wedge(x0, y0, z0, x1, y1, z1, up, c, o = {}) {
    const yaw = { '+z': 0, '+x': 90, '-z': 180, '-x': 270 }[up];
    const sx = Math.abs(x1 - x0), sy = Math.abs(y1 - y0), sz = Math.abs(z1 - z0);
    const s = up[1] === 'z' ? [sx, sy, sz] : [sz, sy, sx];
    return this.part('w', [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], s, c, { ...o, r: [0, yaw, o.flip ? 180 : 0] });
  }
  /** Скруглённый объём: скругление вокруг оси ax ('y' — углы в плане, 'x'/'z' — «бочонок»). */
  rbox(x0, y0, z0, x1, y1, z1, r, c, ax = 'y', o = {}) {
    if (ax === 'y') {
      this.box(x0 + r, y0, z0, x1 - r, y1, z1, c, o); 
      this.box(x0, y0, z0 + r, x0 + r, y1, z1 - r, c, o); this.box(x1 - r, y0, z0 + r, x1, y1, z1 - r, c, o);
      for (const x of [x0 + r, x1 - r]) for (const z of [z0 + r, z1 - r]) this.cyl('y', x, (y0 + y1) / 2, z, r, y1 - y0, c, o);
    } else if (ax === 'x') {
      this.box(x0, y0 + r, z0, x1, y1 - r, z1, c, o);
      this.box(x0, y0, z0 + r, x1, y0 + r, z1 - r, c, o); this.box(x0, y1 - r, z0 + r, x1, y1, z1 - r, c, o);
      for (const y of [y0 + r, y1 - r]) for (const z of [z0 + r, z1 - r]) this.cyl('x', (x0 + x1) / 2, y, z, r, x1 - x0, c, o);
    } else {
      this.box(x0, y0 + r, z0, x1, y1 - r, z1, c, o);
      this.box(x0 + r, y0, z0, x1 - r, y0 + r, z1, c, o); this.box(x0 + r, y1 - r, z0, x1 - r, y1, z1, c, o);
      for (const y of [y0 + r, y1 - r]) for (const x of [x0 + r, x1 - r]) this.cyl('z', x, y, (z0 + z1) / 2, r, z1 - z0, c, o);
    }
    return this;
  }
  /** Труба по точкам (сегменты вдоль осей), в коленях шары. flange — шаг хомутов. */
  pipe(pts, r, c, o = {}) {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
      const k = d.findIndex((v) => Math.abs(v) > EPS);
      if (k < 0) continue;
      const ax = 'xyz'[k], len = Math.abs(d[k]);
      const mid = a.map((v, j) => (v + b[j]) / 2);
      this.cyl(ax, ...mid, r, len, c, o);
      if (i < pts.length - 2) this.ball(...b, r, c, o);
      const fc = o.fc || this.C.dark, step = o.flange || 0;
      if (step && len > step * 0.8) {
        const n = Math.max(1, Math.round(len / step));
        for (let q = 0; q < n; q++) {
          const f = (q + 0.5) / n;
          this.cyl(ax, a[0] + d[0] * f, a[1] + d[1] * f, a[2] + d[2] * f, r * 1.14, Math.min(0.9, r), fc, { ...o, n: 'Flange' });
        }
      }
    }
    return this;
  }
  /** Перила по ломаной [[x,z],...] на высоте y. */
  rail(pts, y, c = this.C.main, o = {}) {
    const H = 3.4;
    for (let i = 0; i < pts.length - 1; i++) {
      const [x0, z0] = pts[i], [x1, z1] = pts[i + 1];
      const len = Math.hypot(x1 - x0, z1 - z0), yaw = Math.atan2(x1 - x0, z1 - z0) * 180 / Math.PI;
      const mx = (x0 + x1) / 2, mz = (z0 + z1) / 2;
      this.part('b', [mx, y + H, mz], [0.3, 0.3, len + 0.3], c, { r: [0, yaw, 0], n: 'Rail' });
      this.part('b', [mx, y + H * 0.52, mz], [0.16, 0.16, len], c, { r: [0, yaw, 0], n: 'Rail', col: false });
      if (o.fill) this.part('b', [mx, y + 1.45, mz], [0.12, 2.5, len], o.fill, { r: [0, yaw, 0], n: 'RailPanel', t: o.t || 0 });
      else this.part('b', [mx, y + 1.7, mz], [0.2, 3.4, len], c, { r: [0, yaw, 0], n: 'RailCollider', t: 1 });
      if (o.toe !== false) this.part('b', [mx, y + 0.3, mz], [0.12, 0.5, len], shade(c, 0.8), { r: [0, yaw, 0], n: 'ToeBoard', col: false, sh: false });
      const n = Math.max(1, Math.round(len / 7));
      for (let q = (i ? 1 : 0); q <= n; q++) this.bx(x0 + (x1 - x0) * q / n, y, z0 + (z1 - z0) * q / n, 0.3, H, 0.3, c, { n: 'RailPost' });
    }
    return this;
  }
  /** Лестница: старт (x,z) — середина нижней кромки, dir — куда поднимается. Невидимый клин даёт плавный подъём. */
  stairs(x, y, z, dir, { w = 8, rise = FLOOR, run = 20, c = this.C.mid, side = this.C.main, rails = true, open = true, nose } = {}) {
    const yaw = { '+z': 0, '+x': 90, '-z': 180, '-x': 270 }[dir];
    return this.at(x, y, z, yaw, () => {
      const n = Math.round(rise), dr = rise / n, dz = run / n;
      for (let i = 0; i < n; i++) this.box(-w / 2, dr * (i + 1) - (open ? 0.45 : dr), dz * i, w / 2, dr * (i + 1) - (i === n - 1 ? 0.03 : 0), dz * (i + 1) + 0.12, c, { n: 'Step', col: false });
      for (let i = 0; i < n; i++) this.box(-w / 2 + 0.05, dr * (i + 1) - 0.3, dz * i - 0.05, w / 2 - 0.05, dr * (i + 1) + 0.03 - (i === n - 1 ? 0.03 : 0), dz * i + 0.24, nose || shade(c, 1.45), { n: 'Nosing', col: false, sh: false });
      const L = Math.hypot(rise, run), pitch = -Math.atan2(rise, run) * 180 / Math.PI;
      for (const s of [-1, 1]) {
        this.part('b', [s * (w / 2 + 0.2), rise / 2 - 0.35, run / 2], [0.4, 1.7, L], side, { r: [pitch, 0, 0], n: 'Stringer' });
        if (rails) {
          this.part('b', [s * (w / 2 + 0.2), rise / 2 + 3.5, run / 2], [0.3, 0.3, L], side, { r: [pitch, 0, 0], n: 'Rail' });
          for (let q = 0; q <= 3; q++) this.bx(s * (w / 2 + 0.2), rise * q / 3 - 0.2, run * q / 3, 0.3, 3.7, 0.3, side, { n: 'RailPost', col: false });
          this.part('b', [s * (w / 2 + 0.2), rise / 2 + 1.7, run / 2], [0.3, 3.2, L], side, { r: [pitch, 0, 0], n: 'RailCollider', t: 1 });
        }
      }
      this.wedge(-w / 2, 0, 0, w / 2, rise, run, '+z', side, { t: 1, n: 'StairCollider' });
    });
  }
  /** Сплошной пандус. */
  ramp(x, y, z, dir, { w = 8, rise = 4, run = 12, c = this.C.mid, hatch } = {}) {
    const yaw = { '+z': 0, '+x': 90, '-z': 180, '-x': 270 }[dir];
    return this.at(x, y, z, yaw, () => {
      this.wedge(-w / 2, 0, 0, w / 2, rise, run, '+z', c, { n: 'Ramp' });
    });
  }

  // ── комнаты и проёмы ──────────────────────────────────────────
  /**
   * room({ id, name, r:[x0,z0,x1,z1], y=0, h=12, wall, walls:{n,s,w,e}, floor, ceil, ext, exts, light, skirt, seams, tag })
   * wall: '#цвет' | { c, lo, loH, hi, hiH } — низ/верх другим цветом.
   */
  room(o) {
    const d = { y: 0, h: FLOOR - 2, walls: {}, exts: {}, grid: 8, ...o };
    d.idx = this.rooms.length + 1;
    this.rooms.push(d);
    return d;
  }
  /** Сквозная дыра в перекрытиях между высотами y0..y1 (лестничный проём, атриум). */
  hole(r, y0, y1) { this.holes.push({ r, y0, y1 }); return this; }
  /** Проём в стене. axis 'x' — стена на плоскости x=at (тянется вдоль z), 'z' — на z=at. a — центр, b — низ (y). */
  door(axis, at, a, o = {}) {
    this.openings.push({ type: 'door', axis, at, a0: a - (o.w || 6) / 2, a1: a + (o.w || 6) / 2, y0: o.y || 0, y1: (o.y || 0) + (o.h || 8), o });
    return this;
  }
  /** Большие ворота с рулонной шторой. drop — насколько штора опущена. */
  gate(axis, at, a, o = {}) {
    const w = o.w || 16, h = o.h || 11;
    this.openings.push({ type: 'gate', axis, at, a0: a - w / 2, a1: a + w / 2, y0: o.y || 0, y1: (o.y || 0) + h, o });
    return this;
  }
  /** Окно от a0 до a1 вдоль стены, y0..y1 по высоте. mull — шаг импостов. open — без стекла. */
  window(axis, at, a0, a1, y0, y1, o = {}) {
    this.openings.push({ type: 'window', axis, at, a0, a1, y0, y1, o });
    return this;
  }
  /** Просто дыра в стене (широкая арка, проём без рамы). */
  cut(axis, at, a0, a1, y0, y1) { this.openings.push({ type: 'cut', axis, at, a0, a1, y0, y1, o: {} }); return this; }

  roomAt(x, y, z) {
    return this.rooms.find((q) => x > q.r[0] && x < q.r[2] && z > q.r[1] && z < q.r[3] && y > q.y - 1 && y < q.y + q.h + 1);
  }

  // бокс, заданный вдоль стены: a — вдоль, t — поперёк (мировая координата), y — вверх
  _slab(ax, a0, a1, y0, y1, t0, t1, c, o) {
    return ax === 'x' ? this.box(t0, y0, a0, t1, y1, a1, c, o) : this.box(a0, y0, t0, a1, y1, t1, c, o);
  }
  _bands(sp, y0, y1, baseY) {
    const out = [], lo = baseY + (sp.loH || 0), hi = sp.top != null ? sp.top : y1 - (sp.hiH || 0);
    const cuts = [y0, y1];
    if (sp.lo && lo > y0 && lo < y1) cuts.push(lo);
    if (sp.hi && hi > y0 && hi < y1) cuts.push(hi);
    cuts.sort((a, b) => a - b);
    for (let i = 0; i < cuts.length - 1; i++) {
      const m = (cuts[i] + cuts[i + 1]) / 2;
      out.push([cuts[i], cuts[i + 1], sp.lo && m < lo ? sp.lo : sp.hi && m > hi ? sp.hi : sp.c]);
    }
    return out;
  }

  _buildRooms() {
    const C = this.C, extDef = this.meta.ext || { c: C.main };
    for (const q of this.rooms) {
      this.group = q.id;
      const top = q.y + q.h;
      const holes = (ya, yb) => this.holes.filter((h) => h.y0 < yb && h.y1 > ya).map((h) => h.r);
      // пол и потолок
      if (q.floor !== false) for (const r of subtract(q.r, holes(q.y - 1, q.y)))
        this.box(r[0], q.y - 1, r[1], r[2], q.y, r[3], q.floor || C.floor, { n: 'Floor', m: q.floorM || 'Concrete' });
      if (q.ceil !== false) for (const r of subtract(q.r, holes(top, top + 1)))
        this.box(r[0], top, r[1], r[2], top + 1, r[3], q.ceil || C.ceil || C.light, { n: 'Ceiling' });
      // крыша там, где сверху нет комнат
      const above = this.rooms.filter((k) => k !== q && Math.abs(k.y - (top + 2)) < 0.01).map((k) => k.r);
      if (q.roof !== false && q.ceil !== false) for (const r of subtract(q.r, [...above, ...holes(top + 1, top + 2)]))
        this._roof(r, top + 2, q.roof || C.roof || C.mid);
      // стыки плит на полу и на потолке
      if (q.grid && q.floor !== false) this._grid(q, holes(q.y - 1, q.y));
      if (q.grid && q.ceil !== false && this._tr(q).ceil) this._ceilGrid(q, holes(top, top + 1), top);

      for (const s of 'nswe') {
        const { ax, dir } = SIDES[s], at = plane(q, s), [a0, a1] = span(q, s);
        const ops = this.openings.filter((o) => o.axis === ax && Math.abs(o.at - at) < 0.02 && over(o.a0, o.a1, a0, a1) && over(o.y0, o.y1, q.y - 1, top + 3.5));
        const cuts = ops.map((o) => [o.a0, o.y0, o.a1, o.y1]);
        // внутренняя кожа
        const sp = spec(q.walls[s] ?? q.wall, C.light);
        if (sp.c !== 'none') for (const [y0, y1, col] of this._bands(sp, q.y, top, q.y))
          for (const r of subtract([a0, y0, a1, y1], cuts))
            this._slab(ax, r[0], r[2], r[1], r[3], at, at - dir * T_IN, col, { n: 'Wall' });
        if (sp.c !== 'none') this._trim(q, s, sp, cuts, top);
        // плинтус
        if (q.skirt !== false && sp.c !== 'none') for (const r of subtract([a0 + T_IN, q.y, a1 - T_IN, q.y + 0.7], cuts))
          this._slab(ax, r[0], r[2], r[1], r[3], at - dir * T_IN, at - dir * (T_IN + 0.12), q.skirt || C.dark, { n: 'Skirting', col: false });
        // наружная кожа
        const nb = this.rooms.filter((k) => k !== q && Math.abs(plane(k, { n: 's', s: 'n', w: 'e', e: 'w' }[s]) - at) < 0.02)
          .map((k) => { const [b0, b1] = span(k, s); return [b0, k.y - 1, b1, k.y + k.h + 1]; });
        const es = { ...extDef, ...spec(q.ext, extDef), ...(q.exts[s] ? spec(q.exts[s]) : {}) };
        if (q.exts[s] === false || q.ext === false) continue;
        const inside = (a, y) => { const t = at + dir * 0.5; return ax === 'x' ? this.roomAt(t, y, a) : this.roomAt(a, y, t); };
        const put = (r, y0b, y1b, base, cap) => {
          let [b0, , b1] = r;
          const ym = (y0b + y1b) / 2;
          if (Math.abs(b0 - a0) < EPS && !inside(a0 - 0.5, ym) && !this._nearRoom(ax, at, dir, a0 - 0.5, ym)) b0 -= (ax === 'z' ? T_OUT : 0);
          if (Math.abs(b1 - a1) < EPS && !inside(a1 + 0.5, ym) && !this._nearRoom(ax, at, dir, a1 + 0.5, ym)) b1 += (ax === 'z' ? T_OUT : 0);
          const e0 = b0 < a0 - EPS && Math.abs(r[0] - a0) < EPS ? 0.22 : 0, e1 = b1 > a1 + EPS && Math.abs(r[2] - a1) < EPS ? 0.22 : 0;
          if (cap) for (const k of subtract([b0 - e0, y1b, b1 + e1, y1b + 0.3], cuts)) this._slab(ax, k[0], k[2], k[1], k[3], at - dir * 0.22, at + dir * (T_OUT + 0.22), cap, { n: 'ParapetCap' });
          const ly = es.lo ? base + (es.loH || 0) : 0; // отлив над цоколем
          if (es.lo && this.meta.ledge !== false && ly > y0b + 0.5 && ly < y1b - 0.5) for (const k of subtract([b0 - e0, ly - 0.1, b1 + e1, ly + 0.14], cuts)) this._slab(ax, k[0], k[2], k[1], k[3], at + dir * (T_OUT - 0.1), at + dir * (T_OUT + 0.22), shade(es.c, 0.55), { n: 'Ledge', col: false });
          for (const [y0, y1, col] of this._bands(es, y0b, y1b, base))
            for (const k of subtract([b0, y0, b1, y1], cuts))
            {
              this._slab(ax, k[0], k[2], k[1], k[3], at, at + dir * T_OUT, col, { n: 'Facade' });
              const st = this.meta.seam ?? 12; // вертикальные стыки панелей
              if (st && k[3] - k[1] > 3) for (let a = Math.ceil((k[0] + 2) / st) * st; a < k[2] - 1.5; a += st)
                this._slab(ax, a - 0.07, a + 0.07, k[1], k[3], at + dir * T_OUT, at + dir * (T_OUT + 0.03), shade(col, 0.66), { n: 'Seam', col: false, sh: false });
            }
        };
        const body = subtract([a0, q.y - 1, a1, top + 1], nb);
        for (const r of body) put(r, r[1], r[3], es.base ?? 0);
        // парапет
        const ab = this.rooms.filter((k) => Math.abs(k.y - (top + 2)) < 0.01 && over(k.r[0], k.r[2], q.r[0], q.r[2]) && over(k.r[1], k.r[3], q.r[1], q.r[3])
          && (ax === 'x' ? at - dir * 0.5 > k.r[0] && at - dir * 0.5 < k.r[2] : at - dir * 0.5 > k.r[1] && at - dir * 0.5 < k.r[3]))
          .map((k) => { const [b0, b1] = span(k, s); return [b0, -999, b1, 999]; });
        const nbTop = this.rooms.filter((k) => k !== q && k.y + k.h + 1 > top + 1.5 && k.y - 1 < top + 1.5 && Math.abs(plane(k, { n: 's', s: 'n', w: 'e', e: 'w' }[s]) - at) < 0.02)
          .concat(this.rooms.filter((k) => k !== q && Math.abs(k.y + k.h - top) < 0.01 && Math.abs(plane(k, { n: 's', s: 'n', w: 'e', e: 'w' }[s]) - at) < 0.02))
          .map((k) => { const [b0, b1] = span(k, s); return [b0, -999, b1, 999]; });
        const ph = q.parapet ?? this.meta.parapet ?? 1.5;
        if (q.roof !== false && q.ceil !== false) for (const r of subtract([a0, top + 1, a1, top + 2 + ph], [...ab, ...nbTop]))
          put(r, r[1], r[3], es.base ?? 0, ph > 0.6 && this.meta.cap !== false ? this.meta.cap || C.dark : null);
      }
      if (q.light) this._roomLight(q);
    }
  }
  /** Настройки отделки комнаты: room({ trim: { belt, seam, corn, ceil } }) или meta.trim; false выключает. */
  _tr(q) { return { belt: true, seam: true, corn: true, ceil: true, tint: true, ...(this.meta.trim || {}), ...(q.trim === false ? { belt: false, seam: false, corn: false, ceil: false, tint: false } : q.trim || {}) }; }
  _trim(q, s, sp, cuts, top) {
    const { ax, dir } = SIDES[s], at = plane(q, s), [a0, a1] = span(q, s), T = this._tr(q), o = { col: false, sh: false };
    const lo = sp.lo ? q.y + (sp.loH || 0) : q.y, hi = sp.hi ? (sp.top != null ? sp.top : top - (sp.hiH || 0)) : top, face = at - dir * T_IN;
    const strip = (y0, y1, d, c, n) => { for (const r of subtract([a0 + T_IN, y0, a1 - T_IN, y1], cuts)) if (r[2] - r[0] > 0.3 && r[3] - r[1] > 0.08) this._slab(ax, r[0], r[2], r[1], r[3], face + dir * 0.05, face - dir * d, c, { ...o, n }); };
    if (T.belt) for (const y of [sp.lo && lo, sp.hi && hi]) if (y && y > q.y + 0.9 && y < top - 0.6) strip(y - 0.14, y + 0.14, 0.13, T.beltC || shade(sp.c, 0.6), 'Belt');
    if (T.corn) strip(top - 0.42, top, 0.24, T.cornC || this.C.dark, 'Cornice');
    const g = T.step || q.grid || 8, y0 = lo + (sp.lo ? 0.14 : 0.7), y1 = hi - (sp.hi ? 0.14 : T.corn ? 0.42 : 0); // стык идёт в линию со швами пола
    if (T.seam && T.tint && y1 - y0 > 3) for (let a = Math.floor(a0 / g) * g; a < a1; a += g) { // отдельные панели стены на тон темнее; панели с проёмами не трогаем
      const b0 = Math.max(a, a0 + T_IN) + 0.08, b1 = Math.min(a + g, a1 - T_IN) - 0.08; if (b1 - b0 < 3 || this._hash(a, at, q.y + dir * 3) > 0.17 || cuts.some((c) => c[0] - 0.9 < b1 && c[2] + 0.9 > b0 && c[1] < y1 && c[3] + 0.9 > y0)) continue;
      this._slab(ax, b0, b1, y0, y1, face + dir * 0.04, face - dir * 0.02, shade(sp.c, 0.955), { ...o, n: 'WallTint' }); }
    if (T.seam && y1 - y0 > 2) for (let a = Math.ceil((a0 + 2) / g) * g; a < a1 - 1.6; a += g)
      for (const r of subtract([a - 0.06, y0, a + 0.06, y1], cuts.map((c) => [c[0] - 0.9, c[1], c[2] + 0.9, c[3] + 0.9]))) if (r[3] - r[1] > 0.6)
        this._slab(ax, r[0], r[2], r[1], r[3], face + dir * 0.04, face - dir * 0.025, shade(sp.c, 0.7), { ...o, n: 'Seam' });
  }
  _ceilGrid(q, holes, top) {
    holes = holes.map((h) => [h[0] - 0.15, h[1] - 0.15, h[2] + 0.15, h[3] + 0.15]); const g = q.grid, c = shade(q.ceil || this.C.ceil || this.C.light, 0.74), [x0, z0, x1, z1] = q.r, o = { n: 'Seam', col: false, sh: false };
    for (let x = Math.ceil((x0 + 2) / g) * g; x < x1 - 1; x += g) for (const r of subtract([x - 0.07, z0 + T_IN, x + 0.07, z1 - T_IN], holes)) this.box(r[0], top - 0.03, r[1], r[2], top + 0.1, r[3], c, o);
    for (let z = Math.ceil((z0 + 2) / g) * g; z < z1 - 1; z += g) for (const r of subtract([x0 + T_IN, z - 0.07, x1 - T_IN, z + 0.07], holes)) this.box(r[0], top - 0.03, r[1], r[2], top + 0.1, r[3], c, o);
  }
  _roof(r, y, c) {
    this.box(r[0], y - 1, r[1], r[2], y, r[3], c, { n: 'Roof', m: 'Concrete' });
    const g = this.meta.roofGrid ?? 10, l = shade(c, 0.7), o = { n: 'Seam', col: false, sh: false };
    if (!g) return;
    for (let x = Math.ceil((r[0] + 1) / g) * g; x < r[2] - 0.5; x += g) this.box(x - 0.1, y - 0.1, r[1], x + 0.1, y + 0.04, r[3], l, o);
    for (let z = Math.ceil((r[1] + 1) / g) * g; z < r[3] - 0.5; z += g) this.box(r[0], y - 0.1, z - 0.1, r[2], y + 0.04, z + 0.1, l, o);
  }
  _nearRoom(ax, at, dir, a, y) { const t = at - dir * 0.5; return ax === 'x' ? this.roomAt(t, y, a) : this.roomAt(a, y, t); }

  _grid(q, holes) {
    const g = q.grid, c = q.gridC || this.C.line || this.C.dark, y = q.y;
    const [x0, z0, x1, z1] = q.r;
    for (let x = Math.ceil((x0 + 2) / g) * g; x < x1 - 1; x += g)
      for (const r of subtract([x - 0.06, z0 + T_IN, x + 0.06, z1 - T_IN], holes)) this.box(r[0], y - 0.1, r[1], r[2], y + 0.03, r[3], c, { n: 'Seam', col: false, sh: false });
    for (let z = Math.ceil((z0 + 2) / g) * g; z < z1 - 1; z += g)
      for (const r of subtract([x0 + T_IN, z - 0.06, x1 - T_IN, z + 0.06], holes)) this.box(r[0], y - 0.1, r[1], r[2], y + 0.03, r[3], c, { n: 'Seam', col: false, sh: false });
    if (!this._tr(q).tint) return; const f = q.floor || this.C.floor; // часть плит чуть темнее или светлее: пол не выглядит залитым одной краской
    for (let x = Math.floor(x0 / g) * g; x < x1; x += g) for (let z = Math.floor(z0 / g) * g; z < z1; z += g) { const v = this._hash(x, z, y); if (v > 0.2) continue;
      const a = [Math.max(x, x0 + T_IN) + 0.07, Math.max(z, z0 + T_IN) + 0.07, Math.min(x + g, x1 - T_IN) - 0.07, Math.min(z + g, z1 - T_IN) - 0.07]; if (a[2] - a[0] < 2 || a[3] - a[1] < 2) continue;
      for (const r of subtract(a, holes)) this.box(r[0], y - 0.1, r[1], r[2], y + 0.02, r[3], shade(f, v < 0.13 ? 0.93 : 1.05), { n: 'Tile', m: q.floorM || 'Concrete', col: false, sh: false }); }
  }
  /** Число 0…1, зависящее только от места: одинаково при каждой сборке. */
  _hash(a, b, c = 0) { const v = Math.sin(a * 12.9898 + b * 78.233 + c * 37.719) * 43758.5453; return v - Math.floor(v); }

  /** light: { c, i, n, dir, len, amb, haze, hd } — световые полосы под потолком и цветная дымка комнаты. */
  _roomLight(q) {
    const L = { c: '#ffffff', i: 1, n: 2, amb: 0.35, ...q.light };
    q.light = L;
    const [x0, z0, x1, z1] = q.r, w = x1 - x0, d = z1 - z0;
    const dir = L.dir || (w >= d ? 'x' : 'z');
    const len = L.len || Math.min((dir === 'x' ? w : d) * 0.6, 26), y = q.y + q.h - 0.02;
    for (let i = 0; i < L.n; i++) {
      const f = (i + 0.5) / L.n;
      const cx = dir === 'x' ? (x0 + x1) / 2 : x0 + w * f, cz = dir === 'x' ? z0 + d * f : (z0 + z1) / 2;
      if (this.holes.some((h) => h.y0 < y + 1 && h.y1 > y && cx > h.r[0] - 1 && cx < h.r[2] + 1 && cz > h.r[1] - 1 && cz < h.r[3] + 1)) continue;
      this.lamp(cx, y, cz, dir, len, L.c, L.i, q, L.kind);
    }
  }
  /** Потолочная полоса света: (x,y,z) — точка на потолке. */
  /**
   * Вид светильника (room.light.kind); сам свет от вида не зависит:
   * strip — полоса, twin — две тонкие линии, panels — ряд квадратных панелей, round — круглые, pendant — подвесные колпаки, cage — плафоны с решёткой, ring — восьмиугольное кольцо.
   */
  lamp(x, y, z, dir, len, c = '#ffffff', i = 1, room = null, kind = 'strip') {
    const h = len / 2, X = dir === 'x', K = this.C.dark, T = { n: 'LampTube', m: 'Neon', col: false, sh: false }, B = { n: 'LampBody', col: false }, s = { n: 'LampPart', col: false, sh: false };
    const bar = (a0, a1, y0, y1, t0, t1, cc, o) => this._slab(X ? 'z' : 'x', (X ? x : z) + a0, (X ? x : z) + a1, y0, y1, (X ? z : x) + t0, (X ? z : x) + t1, cc, o); // a — вдоль светильника, t — поперёк
    const at = (a) => X ? [x + a, z] : [x, z + a], row = (step) => { const n = Math.max(1, Math.round(len / step)); return Array.from({ length: n }, (_, k) => -h + (k + 0.5) * len / n); };
    if (kind === 'twin') { bar(-h - 0.3, h + 0.3, y - 0.22, y + 0.02, -1.1, 1.1, K, B); for (const k of [-1, 1]) bar(-h, h, y - 0.36, y - 0.16, k * 0.72 - 0.17, k * 0.72 + 0.17, c, T); }
    else if (kind === 'panels') for (const a of row(5.5)) { bar(a - 1.7, a + 1.7, y - 0.22, y + 0.02, -1.7, 1.7, K, B); bar(a - 1.4, a + 1.4, y - 0.34, y - 0.16, -1.4, 1.4, c, T); }
    else if (kind === 'round') for (const a of row(6)) { const [px, pz] = at(a); this.cyl('y', px, y - 0.15, pz, 1.5, 0.34, K, B).cyl('y', px, y - 0.3, pz, 1.18, 0.2, c, T); }
    else if (kind === 'pendant') for (const a of row(7)) { const [px, pz] = at(a); this.bx(px, y - 1.1, pz, 0.14, 1.1, 0.14, K, s).cyl('y', px, y - 1.2, pz, 0.55, 0.5, K, s).cyl('y', px, y - 1.65, pz, 1.35, 0.5, room?.light?.shade || this.C.main, B).cyl('y', px, y - 1.93, pz, 1.08, 0.12, c, T); }
    else if (kind === 'cage') for (const a of row(5)) { bar(a - 1.9, a + 1.9, y - 0.3, y + 0.02, -0.85, 0.85, K, B); bar(a - 1.6, a + 1.6, y - 0.62, y - 0.26, -0.5, 0.5, c, T); for (const q of [-1, 0, 1]) bar(a + q * 1.05 - 0.07, a + q * 1.05 + 0.07, y - 0.74, y - 0.2, -0.66, 0.66, K, s); }
    else if (kind === 'ring') { const R = Math.min(5, Math.max(2.6, len * 0.26)), w = 2 * R * Math.tan(Math.PI / 8); for (let k = 0; k < 8; k++) { const q = k * Math.PI / 4, px = x + Math.sin(q) * R, pz = z + Math.cos(q) * R, o = { r: [0, k * 45, 0] }; this.part('b', [px, y - 0.16, pz], [w + 0.5, 0.36, 1.1], K, { ...B, ...o }); this.part('b', [px, y - 0.4, pz], [w + 0.14, 0.2, 0.5], c, { ...T, ...o }); } }
    else { bar(-h - 0.4, h + 0.4, y - 0.35, y + 0.02, -0.75, 0.75, K, B); bar(-h, h, y - 0.5, y - 0.3, -0.45, 0.45, c, T); for (const k of [-1, 1]) bar(k * (h + 0.1) - 0.3, k * (h + 0.1) + 0.3, y - 0.56, y - 0.1, -0.6, 0.6, K, s); }
    return this.light(dir === 'x' ? [x - h, y - 1, z] : [x, y - 1, z - h], dir === 'x' ? [x + h, y - 1, z] : [x, y - 1, z + h], c, i, 30, room);
  }
  /** Источник света-отрезок без геометрии (координаты с учётом at()). */
  light(p0, p1, c, i = 1, range = 26, room = null) { this.lights.push({ a: this._w(p0), b: this._w(p1), c, i, range, room: room ? room.idx : 0 }); return this; }
  /** Неоновый брусок + свет от него. */
  neon(x0, y0, z0, x1, y1, z1, c, i = 0, range = 16) {
    this.box(x0, y0, z0, x1, y1, z1, c, { m: 'Neon', n: 'Neon', col: false, sh: false });
    if (i) { const m = [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2]; this.light(m, m, c, i, range); }
    return this;
  }

  _buildOpenings() {
    const C = this.C;
    for (const o of this.openings) {
      if (o.type === 'cut') continue;
      const mid = (o.a0 + o.a1) / 2, ym = (o.y0 + o.y1) / 2;
      const probe = (d) => o.axis === 'x' ? this.roomAt(o.at + d, ym, mid) : this.roomAt(mid, ym, o.at + d);
      const rn = probe(-1.2), rp = probe(1.2);
      const lo = o.at - (rn ? T_IN : T_OUT), hi = o.at + (rp ? T_IN : T_OUT);
      this.group = (rn || rp || { id: 'Openings' }).id;
      const f = o.o.frame || C.dark;
      const S = (a0, a1, y0, y1, t0, t1, c, x) => this._slab(o.axis, a0, a1, y0, y1, t0, t1, c, x);
      if (o.type === 'door') {
        const e = 0.22, w = 0.55;
        S(o.a0 - 0.35, o.a0 + w - 0.35, o.y0, o.y1, lo - e, hi + e, f, { n: 'DoorFrame' });
        S(o.a1 - w + 0.35, o.a1 + 0.35, o.y0, o.y1, lo - e, hi + e, f, { n: 'DoorFrame' });
        S(o.a0 - 0.35, o.a1 + 0.35, o.y1 - 0.05, o.y1 + 0.8, lo - e, hi + e, f, { n: 'DoorFrame' });
        S(o.a0, o.a1, o.y0 - 0.1, o.y0 + 0.09, lo - e, hi + e, o.o.sill || C.main, { n: 'Threshold', col: false, sh: false });
        if (o.o.leaf !== false) { // створки, уехавшие в стену
          const lc = o.o.leaf || C.light;
          S(o.a0 + 0.2, o.a0 + 0.9, o.y0, o.y1 - 0.05, o.at - 0.16, o.at + 0.16, lc, { n: 'DoorLeaf' });
          S(o.a1 - 0.9, o.a1 - 0.2, o.y0, o.y1 - 0.05, o.at - 0.16, o.at + 0.16, lc, { n: 'DoorLeaf' });
          for (const [e, k] of [[o.a0 + 0.9, 1], [o.a1 - 0.9, -1]]) { S(e - 0.06, e + 0.06, o.y0, o.y1 - 0.05, o.at - 0.1, o.at + 0.1, C.dark, { n: 'DoorSeal', col: false, sh: false }); const m = e - k * 0.36; S(m - 0.3, m + 0.3, o.y0 + 1, o.y0 + 1.7, o.at - 0.2, o.at + 0.2, o.o.sill || C.main, { n: 'LeafBand', col: false, sh: false }); S(m - 0.16, m + 0.16, o.y0 + 4.4, o.y0 + 6.2, o.at - 0.2, o.at + 0.2, C.dark, { n: 'LeafSlit', col: false, sh: false }); }
        }
        const lc = o.o.lamp || '#e9ffe0';
        for (const t of [lo - e, hi + e]) S(mid - 1.2, mid + 1.2, o.y1 + 0.25, o.y1 + 0.5, t - 0.05, t + 0.05, lc, { n: 'DoorLamp', m: 'Neon', col: false, sh: false });
        if (o.o.pad !== false) for (const [t, k, q] of [[lo, -1, rn], [hi, 1, rp]]) { // пульт с индикатором; если сбоку тесно — с другой стороны, иначе не ставим
          const n = q || rn || rp; if (!n) continue; const [s0, s1] = o.axis === 'x' ? [n.r[1], n.r[3]] : [n.r[0], n.r[2]];
          const ok = (a) => a > s0 + 1.1 && a < s1 - 1.1 && !this.openings.some((w) => w !== o && w.axis === o.axis && Math.abs(w.at - o.at) < 0.02 && over(w.a0 - 0.9, w.a1 + 0.9, a - 0.5, a + 0.5) && over(w.y0, w.y1, o.y0 + 3, o.y0 + 5.5));
          const a = [k > 0 ? o.a1 + 1.35 : o.a0 - 1.35, k > 0 ? o.a0 - 1.35 : o.a1 + 1.35].find(ok); if (a == null) continue;
          S(a - 0.42, a + 0.42, o.y0 + 3.6, o.y0 + 5, t, t + k * 0.2, f, { n: 'DoorPad', col: false, sh: false });
          S(a - 0.26, a + 0.26, o.y0 + 4.55, o.y0 + 4.75, t + k * 0.15, t + k * 0.24, lc, { n: 'PadLed', m: 'Neon', col: false, sh: false });
          S(a - 0.26, a + 0.26, o.y0 + 3.8, o.y0 + 4.35, t + k * 0.15, t + k * 0.23, C.mid, { n: 'PadKeys', col: false, sh: false });
        }
        if (o.o.label) for (const [t, face] of [[lo - 0.02, o.axis === 'x' ? 'w' : 'n'], [hi + 0.02, o.axis === 'x' ? 'e' : 's']]) {
          const p = o.axis === 'x' ? [t, o.y1 + 1.75, mid] : [mid, o.y1 + 1.75, t];
          this.text(face, ...p, Math.max(6, o.o.label.length * 1.1), 1.5, o.o.label, o.o.labelC || C.dark, { });
        }
      } else if (o.type === 'gate') {
        const e = 0.35, drop = o.o.drop ?? 1.6;
        S(o.a0 - 0.9, o.a0 + 0.08, o.y0, o.y1 + 0.9, lo - e, hi + e, f, { n: 'GateFrame' });
        S(o.a1 - 0.08, o.a1 + 0.9, o.y0, o.y1 + 0.9, lo - e, hi + e, f, { n: 'GateFrame' });
        S(o.a0, o.a1, o.y1 - 0.08, o.y1 + 0.88, lo - e + 0.03, hi + e - 0.03, f, { n: 'GateFrame' });
        const sc = o.o.shutter || C.light;
        if (drop) for (let i = 0; i < drop / 0.8; i++) S(o.a0, o.a1, o.y1 - 0.8 * (i + 1) + 0.06, o.y1 - 0.8 * i, o.at - (i % 2 ? 0.16 : 0.22), o.at + (i % 2 ? 0.16 : 0.22), sc, { n: 'Shutter' });
        S(o.a0, o.a1, o.y0 - 0.1, o.y0 + 0.09, lo - e, hi + e, o.o.sill || C.main, { n: 'Threshold', col: false, sh: false });
        if (o.o.trim !== false) for (const [t, k, q] of [[lo - e, -1, rn], [hi + e, 1, rp]]) {
          for (const a of [o.a0 - 0.41, o.a1 + 0.41]) for (let i = 0; i < 4; i++) S(a - 0.3, a + 0.3, o.y0 + 0.7 + i * 1.1, o.y0 + 1.25 + i * 1.1, t - k * 0.05, t + k * 0.06, o.o.sill || C.main, { n: 'GateMark', col: false, sh: false });
          if (q && o.y1 + 2.5 < q.y + q.h) { // короб шторы и два маячка
            S(o.a0 - 0.6, o.a1 + 0.6, o.y1 + 0.9, o.y1 + 2.2, t - k * 0.3, t + k * 0.75, C.mid, { n: 'ShutterBox', col: false });
            for (const a of [o.a0 + 0.5, o.a1 - 0.5]) S(a - 0.35, a + 0.35, o.y1 + 1.3, o.y1 + 1.8, t + k * 0.7, t + k * 0.95, o.o.lamp || '#ffb52e', { n: 'Beacon', m: 'Neon', col: false, sh: false });
          }
        }
      } else if (o.type === 'window') {
        const e = o.o.e ?? 0.25, w = o.o.fw ?? 0.6;
        S(o.a0, o.a1, o.y0, o.y0 + w, lo - e, hi + e, f, { n: 'WindowFrame' });
        S(o.a0, o.a1, o.y1 - w, o.y1, lo - e, hi + e, f, { n: 'WindowFrame' });
        S(o.a0, o.a0 + w, o.y0 + w, o.y1 - w, lo - e, hi + e, f, { n: 'WindowFrame' });
        S(o.a1 - w, o.a1, o.y0 + w, o.y1 - w, lo - e, hi + e, f, { n: 'WindowFrame' });
        if (o.o.ledge !== false && o.y0 > 1.2) for (const [t, k] of [[lo, -1], [hi, 1]]) S(o.a0 - 0.25, o.a1 + 0.25, o.y0 - 0.24, o.y0 + 0.02, t - k * 0.05, t + k * 0.55, C.mid, { n: 'Sill', col: false });
        const m = o.o.mull || 8, n = Math.max(1, Math.round((o.a1 - o.a0) / m));
        for (let i = 1; i < n; i++) { const a = o.a0 + (o.a1 - o.a0) * i / n; S(a - 0.2, a + 0.2, o.y0 + w, o.y1 - w, o.at - 0.3, o.at + 0.3, f, { n: 'Mullion' }); }
        if (!o.o.open) S(o.a0 + w, o.a1 - w, o.y0 + w, o.y1 - w, o.at - 0.1, o.at + 0.1, o.o.glass || C.glass || '#9fc4c9', { n: 'Glass', m: 'Glass', t: o.o.t ?? 0.72, sh: false });
      }
    }
  }

  // ── графика (в Roblox — SurfaceGui, загрузка картинок не нужна) ─
  /**
   * Плоская графика. face: 'n' смотрит на −z, 's' +z, 'w' −x, 'e' +x, 'u' вверх (пол). (x,y,z) — центр на поверхности.
   * items в studs от левого верхнего угла: rect{x,y,w,h,c,rot,o} text{x,y,w,h,s,c,f,al} ring{x,y,r,w,c} disc{x,y,r,c}
   */
  decal(face, x, y, z, w, h, items, o = {}) {
    const t = this.tf[this.tf.length - 1], yaw = { n: 0, s: 180, w: 90, e: 270, u: 0 }[face];
    this.decals.push({ p: this._w([x, y, z]).map(rnd), up: face === 'u', yaw: ((yaw + (o.yaw || 0) + t.yaw) % 360 + 360) % 360, w: rnd(w), h: rnd(h), items, g: o.g || this.group });
    return this;
  }
  text(face, x, y, z, w, h, s, c = this.C.dark, o = {}) {
    const items = [];
    if (o.bg) items.push({ t: 'rect', x: 0, y: 0, w, h, c: o.bg });
    items.push({ t: 'text', x: 0, y: 0, w, h, s, c, f: o.f || 'mono', al: o.al || 'center', rot: o.rot || 0 });
    return this.decal(face, x, y, z, w, h, items, o);
  }
  /** Диагональная штриховка. step — шаг, k — доля полосы, ang — угол. */
  hatch(face, x, y, z, w, h, { c = this.C.dark, bg, step = 2, k = 0.5, ang = 45, yaw } = {}) {
    const items = []; if (bg) items.push({ t: 'rect', x: 0, y: 0, w, h, c: bg });
    const a = ang * Math.PI / 180, R = w * Math.abs(Math.cos(a)) + h * Math.abs(Math.sin(a)), L = w + h + 2;
    const n = Math.max(1, Math.round(R / step)), st = R / n;
    for (let i = 0; i < n; i++) {
      const d = -R / 2 + (i + 0.5) * st, cx = w / 2 + d * Math.cos(a), cy = h / 2 + d * Math.sin(a);
      items.push({ t: 'rect', x: cx - st * k / 2, y: cy - L / 2, w: st * k, h: L, c, rot: ang });
    }
    return this.decal(face, x, y, z, w, h, items, { yaw });
  }
  /** Метка-перекрестие. */
  cross(face, x, y, z, s = 2.4, c = this.C.dark, w = 0.16) {
    return this.decal(face, x, y, z, s, s, [{ t: 'rect', x: 0, y: s / 2 - w / 2, w: s, h: w, c }, { t: 'rect', x: s / 2 - w / 2, y: 0, w, h: s, c }]);
  }
  dots(face, x, y, z, w, h, { c = this.C.light, step = 1.5, r = 0.18, sq = true } = {}) {
    const items = []; const nx = Math.floor(w / step), ny = Math.floor(h / step);
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      const px = (w - (nx - 1) * step) / 2 + i * step, py = (h - (ny - 1) * step) / 2 + j * step;
      items.push(sq ? { t: 'rect', x: px - r, y: py - r, w: 2 * r, h: 2 * r, c } : { t: 'disc', x: px, y: py, r, c });
    }
    return this.decal(face, x, y, z, w, h, items);
  }
  checker(face, x, y, z, w, h, n, c = this.C.dark, bg) {
    const items = bg ? [{ t: 'rect', x: 0, y: 0, w, h, c: bg }] : []; const s = w / n, m = Math.round(h / s);
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) if ((i + j) % 2 === 0) items.push({ t: 'rect', x: i * s, y: j * s, w: s, h: s, c });
    return this.decal(face, x, y, z, w, h, items);
  }
  /** Собственный абстрактный знак на сетке 5×5: строка из 25 символов 0/1. */
  glyph(face, x, y, z, s, bits, c = this.C.light, o = {}) {
    const u = s / 5, items = o.bg ? [{ t: 'rect', x: 0, y: 0, w: s, h: s, c: o.bg }] : [];
    for (let j = 0; j < 5; j++) { // склеиваем горизонтальные ряды
      let i = 0; while (i < 5) { if (bits[j * 5 + i] !== '1') { i++; continue; } let k = i; while (k < 5 && bits[j * 5 + k] === '1') k++; items.push({ t: 'rect', x: i * u, y: j * u, w: (k - i) * u + 0.01, h: u + 0.01, c }); i = k; }
    }
    return this.decal(face, x, y, z, s, s, items, o);
  }
  /** Собственный знак станции: три ступени и точка. */
  roundel(face, x, y, z, d, c, c2) {
    const u = d / 7;
    return this.decal(face, x, y, z, d, d, [{ t: 'rect', x: 0, y: 0, w: d, h: d, c: c2 }, ...[0, 1, 2].map((i) => ({ t: 'rect', x: u, y: u * (4.9 - i * 1.5), w: u * (1.7 + i * 1.65), h: u * 1.1, c })), { t: 'disc', x: u * 5.1, y: u * 5.1, r: u * 0.85, c }]);
  }
  /** Стрелка-шеврон на полу или стене; yaw поворачивает (для пола). */
  chevron(face, x, y, z, s, c = this.C.main, yaw = 0, n = 1) {
    const items = [], h = s * (0.62 + 0.42 * (n - 1)), w0 = s * 0.2;
    for (let i = 0; i < n; i++) for (const k of [-1, 1]) items.push({ t: 'rect', x: s / 2 + k * s * 0.19 - w0 / 2, y: h - s * 0.31 - i * s * 0.42 - s * 0.3, w: w0, h: s * 0.6, c, rot: k * -45 });
    return this.decal(face, x, y, z, s, h, items, { yaw });
  }
  barcode(face, x, y, z, w, h, c = this.C.dark) {
    const items = []; let p = 0; while (p < w) { const k = 0.08 + this.rand() * 0.34; if (p + k < w) items.push({ t: 'rect', x: p, y: 0, w: k, h, c }); p += k + 0.1 + this.rand() * 0.25; }
    return this.decal(face, x, y, z, w, h, items);
  }
  /** Покрашенная полоса/плашка на полу (тонкая деталь, не gui). */
  paint(x0, z0, x1, z1, y, c, o = {}) { return this.box(x0, y - 0.2, z0, x1, y + (o.up || 0.06), z1, c, { n: 'Paint', col: false, sh: false, m: o.m || 'Concrete' }); }
  /** Плашка цвета на стене: face — куда смотрит, (a0..a1) вдоль, y0..y1, at — плоскость стены. */
  panel(face, at, a0, a1, y0, y1, c, o = {}) {
    const d = (o.d || 0.1) * (face === 'n' || face === 'w' ? -1 : 1), ax = face === 'n' || face === 's' ? 'z' : 'x';
    return this._slab(ax, a0, a1, y0, y1, at, at + d, c, { n: 'Panel', col: !!o.col, m: o.m });
  }

  /** Земля с вырезами под бассейны, подвалы и т. п. holes: [[x0,z0,x1,z1],…] */
  ground(x0, z0, x1, z1, y0, y1, c, holes = [], o = {}) { for (const r of subtract([x0, z0, x1, z1], holes)) this.box(r[0], y0, r[1], r[2], y1, r[3], c, { n: 'Ground', m: 'Concrete', ...o }); return this; }

  // ── маркеры ────────────────────────────────────────────────────
  spawn(x, y, z, yaw = 0, team = 'A') { this.markers.push({ type: 'spawn', p: [x, y, z], yaw, team }); return this; }
  loot(x, y, z, tier = 1) { this.markers.push({ type: 'loot', p: [x, y, z], tier }); return this; }
  exit(x, y, z, r = 5) { this.markers.push({ type: 'exit', p: [x, y, z], r }); return this; }
  /** Заготовленный ракурс: eye и look в studs; cut — высота среза (null = без среза). */
  shot(name, eye, look, o = {}) { this.shots.push({ name, eye, look, cut: o.cut ?? null, fov: o.fov || 60 }); return this; }

  finish() {
    this._buildRooms();
    this._buildOpenings();
    for (const l of this.lights) if (!l.room) { // привязка света к комнате
      const m = l.a.map((v, i) => (v + l.b[i]) / 2), q = this.roomAt(...m); l.room = q ? q.idx : 0;
    }
    this.moved = separate(this.parts);
    return { meta: this.meta, parts: this.parts, decals: this.decals, lights: this.lights, rooms: this.rooms, openings: this.openings, markers: this.markers, shots: this.shots };
  }
}
