// details.js — мелкая проработка поверх крупных форм: настенные узлы, потолок, пол, мебель, двор.
// Настенные методы: (face, at, a, y, опции). face — куда смотрит стена ('n' −z, 's' +z, 'w' −x, 'e' +x),
// at — координата поверхности стены (внутри комнаты: плоскость комнаты ∓0.5; фасад: плоскость +1), a — центр вдоль стены, y — низ узла.
// Напольные: (x, y, z, yaw, опции), лицо смотрит на +z при yaw=0. Всё с пометкой SMALL не держит игрока и не бросает тень.
import { MapBuilder, shade } from './kit.js';
import { bars, tone, SMALL as F } from './props.js';
const P = MapBuilder.prototype;
const W = '#dfe1df', D = '#26282b', G = '#8d9296', RED = '#e0392b';
const YAW = { s: 0, e: 90, n: 180, w: 270 };

/** Локальные координаты на стене: x вдоль (для s и n — ±x мира, для e и w — ∓z), y вверх от y, +z наружу из стены. */
P.on = function (face, at, a, y, fn) { return face === 's' || face === 'n' ? this.at(a, y, at, YAW[face], fn) : this.at(at, y, a, YAW[face], fn); };

// ── графика ────────────────────────────────────────────────────
/** Табличка мелкой графики одним листом. v: 0 — крест, код и штрихкод; 1 — код крупно и линейка; 2 — стрелка с подписью; 3 — точки и код; 4 — «внимание». */
P.mark = function (face, x, y, z, { w = 4, h = 2, s = 'A-01', c = this.C.dark, v = 0, bg, yaw } = {}) {
  const R = (x, y, w, h, o = {}) => ({ t: 'rect', x, y, w, h, c, ...o }), T = (x, y, w, h, s, al = 'left') => ({ t: 'text', x, y, w, h, s, c, f: 'mono', al }), k = Math.min(h, w / 2), l = k * 0.05, it = bg ? [{ t: 'rect', x: 0, y: 0, w, h, c: bg }] : [];
  const p = bg ? k * 0.12 : 0, X = p, Y = p, WW = w - 2 * p, H = h - 2 * p;
  if (v === 0) it.push(R(X, Y + H * 0.2, H * 0.4, l), R(X + H * 0.2 - l / 2, Y, l, H * 0.4), T(X + H * 0.55, Y, WW - H * 0.55, H * 0.42, s), R(X, Y + H * 0.54, WW, l), ...bars(X, Y + H * 0.68, WW * 0.7, H * 0.32, c, s));
  if (v === 1) it.push(T(X, Y, WW, H * 0.66, s), R(X, Y + H * 0.74, WW, l * 1.4), ...Array.from({ length: 9 }, (_, i) => R(X + (WW - l) * i / 8, Y + H * 0.74, l, H * (i % 4 ? 0.12 : 0.24))));
  if (v === 2) it.push(R(X, Y + H * 0.46, H * 0.72, H * 0.1), R(X + H * 0.42, Y + H * 0.3, H * 0.36, H * 0.1, { rot: 45 }), R(X + H * 0.42, Y + H * 0.62, H * 0.36, H * 0.1, { rot: -45 }), T(X + H * 0.95, Y + H * 0.18, WW - H * 0.95, H * 0.64, s));
  if (v === 3) { for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) it.push(R(X + i * H * 0.17, Y + j * H * 0.17, H * 0.08, H * 0.08)); it.push(T(X, Y + H * 0.58, WW, H * 0.42, s), R(X + H * 0.95, Y + H * 0.05, WW - H * 0.95, l), R(X + H * 0.95, Y + H * 0.22, (WW - H * 0.95) * 0.6, l)); }
  if (v === 4) it.push(R(X, Y, H, l * 1.6), R(X, Y + H - l * 1.6, H, l * 1.6), R(X, Y, l * 1.6, H), R(X + H - l * 1.6, Y, l * 1.6, H), R(X + H * 0.45, Y + H * 0.18, H * 0.1, H * 0.4), R(X + H * 0.45, Y + H * 0.68, H * 0.1, H * 0.12), T(X + H * 1.15, Y + H * 0.05, WW - H * 1.15, H * 0.45, s), R(X + H * 1.15, Y + H * 0.62, WW - H * 1.15, l), R(X + H * 1.15, Y + H * 0.8, (WW - H * 1.15) * 0.7, l));
  return this.decal(face, x, y, z, w, h, it, { yaw });
};

// ── стена ──────────────────────────────────────────────────────
/** Вентрешётка. */
P.vent = function (face, at, a, y, { w = 4, h = 2.2, c = D, k = G } = {}) {
  return this.on(face, at, a, y, () => { this.bx(0, 0, 0.1, w, h, 0.24, c, { ...F, n: 'Vent' }); const n = Math.max(2, Math.round(h / 0.55)); for (let i = 0; i < n; i++) this.bx(0, 0.22 + i * (h - 0.4) / n, 0.2, w - 0.6, 0.2, 0.18, k, { ...F, n: 'VentSlat' }); });
};
/** Электрощиток; up — высота кабеля вверх до потолка. */
P.ebox = function (face, at, a, y, { w = 2.6, h = 3.6, c = W, led = this.C.accent, up = 0, s = '' } = {}) {
  return this.on(face, at, a, y, () => { this.bx(0, 0, 0.3, w, h, 0.64, c, { ...F, n: 'EBox' }); this.bx(0, 0.25, 0.62, w - 0.45, h - 0.5, 0.1, tone(c, 0.88), { ...F, n: 'EBoxDoor' }); this.bx(w * 0.28, h * 0.42, 0.7, 0.18, 0.7, 0.16, D, { ...F, n: 'Handle' }); this.bx(-w * 0.2, h - 0.75, 0.67, 0.5, 0.18, 0.08, led, { ...F, m: 'Neon', n: 'Led' });
    if (up) for (const q of [-0.35, 0.35]) this.cyl('y', q, h + up / 2, 0.24, 0.17, up, D, { ...F, n: 'Conduit' }); if (s) this.text('s', -w * 0.05, h * 0.3, 0.69, w * 0.5, h * 0.22, s, D); });
};
/** Накладная панель с рамкой и прорезями — чтобы разбить большую голую стену. v: 0 — плита, 1 — две половины, 2 — с рёбрами. */
P.bay = function (face, at, a, y, { w = 7, h = 5, c = W, v = 0, trim = tone(c, 0.6), s = '' } = {}) {
  return this.on(face, at, a, y, () => {
    this.bx(0, 0, 0.06, w, h, 0.18, trim, { ...F, n: 'BayFrame' });
    if (v === 1) for (const k of [-1, 1]) this.bx(k * w * 0.245, 0.22, 0.16, w * 0.47, h - 0.44, 0.16, c, { ...F, n: 'BayPlate' }); else this.bx(0, 0.22, 0.16, w - 0.44, h - 0.44, 0.16, c, { ...F, n: 'BayPlate' });
    if (v === 2) { const n = Math.max(3, Math.round(w / 1.5)); for (let i = 0; i < n; i++) this.bx((i - (n - 1) / 2) * (w - 1) / n, 0.7, 0.28, 0.5, h - 1.4, 0.2, tone(c, 0.86), { ...F, n: 'BayRib' }); }
    else for (const k of [-1, 1]) this.bx(k * (w / 2 - 0.9), h - 0.75, 0.25, 0.8, 0.2, 0.08, trim, { ...F, n: 'BaySlot' });
    if (s) this.mark('s', 0, h * 0.34, 0.26, { w: Math.min(w - 1.6, 4.6), h: Math.min(h * 0.3, 1.8), s, c: trim, v: 0 });
  });
};
/** Настенный экран с графиком. i — сила света (0 — без лампы). */
P.screen = function (face, at, a, y, { w = 6, h = 3.4, c = this.C.main, i = 0, v = 0 } = {}) {
  return this.on(face, at, a, y, () => {
    this.bx(0, 0, 0.2, w, h, 0.4, D, { ...F, n: 'Monitor' }); this.box(-w / 2 + 0.25, 0.25, 0.38, w / 2 - 0.25, h - 0.25, 0.44, c, { ...F, m: 'Neon', n: 'MonitorGlow' }); const q = w - 0.8, z = h - 0.8, R = (x, y, w, h) => ({ t: 'rect', x, y, w, h, c: D });
    const it = [R(0, 0, q * 0.4, z * 0.12), R(0, z * 0.18, q * 0.26, z * 0.05)];
    if (v === 0) it.push(...[0.3, 0.55, 0.42, 0.7, 0.62, 0.9, 0.5, 0.78].map((k, j) => R(j * q * 0.075, z * (1 - k * 0.6), q * 0.05, z * k * 0.6)), { t: 'ring', x: q * 0.81, y: z * 0.5, r: Math.min(q * 0.17, z * 0.4), w: z * 0.07, c: D });
    if (v === 1) { for (let j = 0; j < 5; j++) it.push(R(0, z * (0.36 + j * 0.15), q * (0.9 - (j * 37 % 50) / 100), z * 0.05)); it.push(R(q * 0.72, 0, q * 0.28, z * 0.24)); }
    if (v === 2) it.push(...[[0, 0.4, 0.3, 0.55], [0.34, 0.4, 0.26, 0.24], [0.34, 0.7, 0.26, 0.25], [0.64, 0.4, 0.36, 0.55]].flatMap(([x, y, w, h]) => [R(q * x, z * y, q * w, z * 0.04), R(q * x, z * (y + h), q * w, z * 0.04), R(q * x, z * y, z * 0.04, z * h), R(q * (x + w) - z * 0.04, z * y, z * 0.04, z * (h + 0.04))]));
    this.decal('s', 0, h / 2, 0.47, q, z, it); if (i) this.light([0, h / 2, 1.6], [0, h / 2, 1.6], c, i, 12);
  });
};
/** Огнетушитель в нише. */
P.extinguisher = function (face, at, a, y = 1.6) {
  return this.on(face, at, a, y, () => { this.bx(0, 0, 0.08, 1.7, 3.4, 0.2, W, { ...F, n: 'FirePlate' }); this.cyl('y', 0, 1.35, 0.55, 0.42, 2, RED, { ...F, n: 'Extinguisher' }); this.cyl('y', 0, 2.55, 0.55, 0.18, 0.5, D, { ...F, n: 'Extinguisher' }); this.bx(0.2, 2.6, 0.6, 0.8, 0.16, 0.2, D, { ...F, n: 'Extinguisher' }); this.bx(0, 1.5, 0.3, 1.1, 0.2, 0.5, D, { ...F, n: 'FireClamp' }); });
};
/** Шланг на катушке. */
P.hose = function (face, at, a, y = 2.4, { c = this.C.hot || this.C.main } = {}) {
  return this.on(face, at, a, y, () => { this.bx(0, 0, 0.12, 3, 3, 0.3, D, { ...F, n: 'HosePlate' }); this.cyl('z', 0, 1.5, 0.55, 1.35, 0.6, c, { ...F, n: 'Hose' }); this.cyl('z', 0, 1.5, 0.6, 0.8, 0.66, W, { ...F, n: 'HoseReel' }); this.cyl('z', 0, 1.5, 0.95, 0.22, 0.2, D, { ...F, n: 'HoseHub' }); this.cyl('y', 1.2, 0.4, 0.5, 0.16, 2, c, { ...F, n: 'Hose' }); });
};
/** Пучок вертикальных труб от пола до h, с хомутами. */
P.risers = function (face, at, a, y, { h = 12, n = 3, r = 0.28, c = [this.C.accent, W, D] } = {}) {
  return this.on(face, at, a, y, () => { for (let i = 0; i < n; i++) this.cyl('y', (i - (n - 1) / 2) * r * 3, h / 2, r + 0.12, r * (i === 1 ? 1.3 : 1), h, Array.isArray(c) ? c[i % c.length] : c, { ...F, n: 'Riser' }); for (const f of [0.16, 0.52, 0.86]) this.bx(0, h * f, r * 0.9, n * r * 3 + 0.3, 0.32, r * 1.9, D, { ...F, n: 'Clamp' }); });
};
/** Горизонтальный кабельный лоток на стене. l — длина. */
P.wiring = function (face, at, a, y, { l = 12, c = [this.C.main, D, G] } = {}) {
  return this.on(face, at, a, y, () => { this.bx(0, 0, 0.06, l, 1, 0.14, G, { ...F, n: 'WireTray' }); c.forEach((q, i) => this.cyl('x', 0, 0.22 + i * 0.28, 0.24, 0.12, l, q, { ...F, n: 'Wire' })); const n = Math.max(2, Math.round(l / 5)); for (let i = 0; i <= n; i++) this.bx(-l / 2 + 0.2 + (l - 0.4) * i / n, -0.08, 0.2, 0.3, 1.16, 0.42, D, { ...F, n: 'Clamp' }); });
};
/** Настенный светильник (без источника; i>0 добавит свет). */
P.sconce = function (face, at, a, y, { w = 2.4, c = '#ffffff', i = 0 } = {}) {
  return this.on(face, at, a, y, () => { this.bx(0, 0, 0.25, w, 0.7, 0.5, D, { ...F, n: 'Sconce' }); this.bx(0, 0.1, 0.48, w - 0.4, 0.4, 0.14, c, { ...F, m: 'Neon', n: 'SconceGlow' }); if (i) this.light([0, 0.3, 1.2], [0, 0.3, 1.2], c, i, 14); });
};
/** Декоративная лесенка на стене (по ней не взобраться). */
P.rungs = function (face, at, a, y, { h = 12, c = this.C.main } = {}) {
  return this.on(face, at, a, y, () => { for (const k of [-1, 1]) this.bx(k * 0.9, 0, 0.6, 0.18, h, 0.18, c, { ...F, n: 'Ladder' }); for (let i = 0; i < h / 1.5; i++) this.bx(0, 0.7 + i * 1.5, 0.6, 1.8, 0.16, 0.16, c, { ...F, n: 'Ladder' }); for (const f of [0.1, 0.9]) this.bx(0, h * f, 0.3, 2, 0.2, 0.6, D, { ...F, n: 'Clamp' }); });
};
/** Полка с мелочами. */
P.wallshelf = function (face, at, a, y, { w = 6, c = W } = {}) {
  return this.on(face, at, a, y, () => { this.bx(0, 0, 0.7, w, 0.24, 1.4, c, { ...F, n: 'WallShelf' }); for (const k of [-1, 1]) this.bx(k * w * 0.36, -0.7, 0.35, 0.2, 0.7, 0.7, D, { ...F, n: 'Bracket' }); this.trinkets(0, 0.24, 0.7, 0, { w: w - 0.8, d: 0.9 }); });
};

// ── потолок (y — плоскость потолка) ────────────────────────────
/** Потолочная решётка вентиляции. */
P.cvent = function (x, y, z, { s = 4, c = D, k = G } = {}) { this.bx(x, y - 0.24, z, s, 0.26, s, c, { ...F, n: 'CeilVent' }); for (let i = 0; i < 5; i++) this.bx(x, y - 0.32, z + (i - 2) * s * 0.17, s - 0.8, 0.12, s * 0.09, k, { ...F, n: 'VentSlat' }); return this; };
/** Кабельный лоток под потолком вдоль x. */
P.tray = function (x, y, z, yaw, { l = 20, w = 1.8, drop = 1, c = [this.C.main, D, this.C.accent] } = {}) {
  return this.at(x, y - drop, z, yaw, () => { for (const k of [-1, 1]) this.bx(0, 0, k * w / 2, l, 0.4, 0.12, G, { ...F, n: 'Tray' }); this.bx(0, 0, 0, l, 0.08, w, tone(G), { ...F, n: 'Tray' }); c.forEach((q, i) => this.cyl('x', 0, 0.2, (i - (c.length - 1) / 2) * w * 0.27, 0.16, l, q, { ...F, n: 'Wire' })); const n = Math.max(1, Math.round(l / 9)); for (let i = 0; i <= n; i++) for (const k of [-1, 1]) this.bx(-l / 2 + 0.6 + (l - 1.2) * i / n, 0.1, k * (w / 2 + 0.08), 0.12, drop - 0.1, 0.12, D, { ...F, n: 'Hanger' }); });
};
/** Подвес трубы: хомут на оси (x, y, z) и тяга до потолка top. ax — ось трубы 'x'|'z'. */
P.hanger = function (x, y, z, top, { r = 1, ax = 'x', c = D } = {}) { this.cyl(ax, x, y, z, r * 1.12, 0.4, c, { ...F, n: 'PipeClamp' }); this.bx(x, y + r * 0.9, z, 0.2, top - y - r * 0.9, 0.2, c, { ...F, n: 'Hanger' }); return this; };
/** Двутавровая балка под потолком вдоль x. */
P.girder = function (x, y, z, yaw, { l = 24, h = 1.5, c = this.C.dark } = {}) { return this.at(x, y - h, z, yaw, () => { this.bx(0, 0, 0, l, 0.26, 1, c, { ...F, n: 'Girder' }); this.bx(0, 0.2, 0, l, h - 0.3, 0.3, tone(c), { ...F, n: 'Girder' }); this.bx(0, h - 0.26, 0, l, 0.26, 1, c, { ...F, n: 'Girder' }); const n = Math.round(l / 6); for (let i = 1; i < n; i++) this.bx(-l / 2 + i * l / n, 0.2, 0, 0.2, h - 0.4, 0.8, c, { ...F, n: 'Girder' }); }); };
/** Подвесной знак: двусторонняя табличка. */
P.hang = function (x, y, z, yaw, { w = 7, h = 1.9, s = 'A-1', c = this.C.main, tc = this.C.dark, drop = 1.4 } = {}) { return this.at(x, y - drop - h, z, yaw, () => { this.bx(0, 0, 0, w, h, 0.3, c, { ...F, n: 'HangSign' }); for (const k of [-1, 1]) this.bx(k * w * 0.36, h, 0, 0.14, drop, 0.14, D, { ...F, n: 'Hanger' }); for (const [f, k] of [['s', 1], ['n', -1]]) this.mark(f, 0, h / 2, k * 0.17, { w: w - 0.8, h: h - 0.5, s, c: tc, v: 2 }); }); };

// ── пол ────────────────────────────────────────────────────────
/** Решётка трапа. l×w вдоль x. */
P.drain = function (x, y, z, yaw, { l = 8, w = 1.6, c = D, k = G } = {}) { return this.at(x, y, z, yaw, () => { this.box(-l / 2, -0.1, -w / 2, l / 2, 0.05, w / 2, c, { ...F, n: 'Drain' }); const n = Math.round(l / 0.9); for (let i = 0; i < n; i++) this.box(-l / 2 + 0.3 + i * (l - 0.6) / n, -0.05, -w / 2 + 0.2, -l / 2 + 0.55 + i * (l - 0.6) / n, 0.09, w / 2 - 0.2, k, { ...F, n: 'DrainBar' }); }); };
/** Люк в полу. */
P.manhole = function (x, y, z, { r = 1.8, c = D } = {}) { this.cyl('y', x, y, z, r, 0.14, c, { ...F, n: 'Manhole' }); this.cyl('y', x, y + 0.02, z, r * 0.78, 0.16, tone(c), { ...F, n: 'Manhole' }); for (const k of [-1, 1]) this.bx(x + k * r * 0.4, y + 0.04, z, 0.5, 0.1, 0.18, c, { ...F, n: 'Manhole' }); return this; };
/** Съёмная плита пола/крышка кабельного канала. */
P.plate = function (x, y, z, yaw, { w = 5, d = 3, c = G } = {}) { return this.at(x, y, z, yaw, () => { this.box(-w / 2, -0.1, -d / 2, w / 2, 0.06, d / 2, c, { ...F, m: 'DiamondPlate', n: 'FloorPlate' }); for (const a of [-1, 1]) for (const b of [-1, 1]) this.bx(a * (w / 2 - 0.35), 0.02, b * (d / 2 - 0.35), 0.24, 0.08, 0.24, D, { ...F, n: 'Bolt' }); }); };

// ── мебель и мелочи ────────────────────────────────────────────
/** Мелочи на столе: кубики, стаканы, планшет, папка. Набор зависит от rand карты. */
P.trinkets = function (x, y, z, yaw, { w = 5, d = 2, n = Math.max(3, Math.round(w / 1.5)), c = [W, D, this.C.main, this.C.accent, G] } = {}) {
  return this.at(x, y, z, yaw, () => { for (let i = 0; i < n; i++) { const q = -w / 2 + (i + 0.5) * w / n, r = this.rand(), col = c[Math.floor(this.rand() * c.length)], zz = (this.rand() - 0.5) * d * 0.5, o = { ...F, n: 'Trinket' };
    if (r < 0.28) this.cyl('y', q, 0.35, zz, 0.24, 0.7, col, o); else if (r < 0.5) this.part('b', [q, 0.07, zz], [1, 0.14, 0.75], col, { ...o, r: [0, this.rand() * 40 - 20, 0] }); else if (r < 0.75) this.bx(q, 0, zz, 0.7 + this.rand() * 0.5, 0.5 + this.rand() * 0.6, 0.7, col, o); else { this.bx(q, 0, zz, 0.9, 0.34, 0.6, col, o); this.bx(q, 0.34, zz, 0.6, 0.3, 0.4, D, o); } } });
};
/** Настольный монитор. */
P.monitor = function (x, y, z, yaw, { w = 2.6, c = this.C.main } = {}) { return this.at(x, y, z, yaw, () => { this.bx(0, 0, 0, 1, 0.12, 0.7, D, { ...F, n: 'MonitorFoot' }); this.bx(0, 0.1, -0.1, 0.24, 0.6, 0.2, D, { ...F, n: 'MonitorArm' }); this.bx(0, 0.6, 0, w, 1.6, 0.2, D, { ...F, n: 'Monitor' }); this.bx(0, 0.75, 0.08, w - 0.3, 1.3, 0.08, c, { ...F, m: 'Neon', n: 'MonitorGlow' }); }); };
/** Стул на одной ноге. Держит только сиденье. */
P.chair = function (x, y, z, yaw, { c = this.C.main } = {}) { return this.at(x, y, z, yaw, () => { this.cyl('y', 0, 0.12, 0, 0.85, 0.24, D, { ...F, n: 'ChairFoot' }); this.cyl('y', 0, 0.8, 0, 0.16, 1.3, G, { ...F, n: 'ChairPost' }); this.bx(0, 1.35, 0, 1.7, 0.36, 1.6, c, { n: 'Chair', col: false }); this.bx(0, 1.9, -0.75, 1.6, 1.5, 0.28, c, { n: 'Chair', col: false }); this.bx(0, 1.5, -0.72, 0.4, 0.6, 0.2, D, { ...F, n: 'ChairPost' }); }); };
/** Бочка. */
P.drum = function (x, y, z, { r = 1.15, h = 3.4, c = this.C.main } = {}) { this.cyl('y', x, y + h / 2, z, r, h, c, { n: 'Drum' }); for (const f of [0.04, 0.35, 0.65, 0.96]) this.cyl('y', x, y + h * f, z, r * 1.06, 0.16, tone(c, 0.65), { ...F, n: 'DrumRing' }); this.cyl('y', x + r * 0.45, y + h + 0.02, z, 0.22, 0.16, D, { ...F, n: 'DrumCap' }); return this; };
/** Баллоны в стойке. */
P.bottles = function (x, y, z, yaw, { n = 3, h = 5.6, c = [this.C.main, W, this.C.accent] } = {}) { return this.at(x, y, z, yaw, () => { const L = n * 1.35 + 0.3; this.bx(0, 0, 0, L, 0.3, 1.5, D, { n: 'BottleRack' }); this.bx(0, 0.3, -0.7, L, h * 0.62, 0.16, D, { n: 'BottleRack' }); for (let i = 0; i < n; i++) { const q = (i - (n - 1) / 2) * 1.35; this.cyl('y', q, 0.3 + (h - 1) / 2, 0, 0.56, h - 1, c[i % c.length], { n: 'Bottle' }); this.ball(q, h - 0.7, 0, 0.56, c[i % c.length], { n: 'Bottle', col: false }); this.cyl('y', q, h - 0.05, 0, 0.18, 0.6, G, { ...F, n: 'BottleValve' }); } for (const f of [0.28, 0.6]) this.bx(0, h * f, 0.5, L, 0.24, 0.16, D, { ...F, n: 'BottleBar' }); }); };
/** Катушка кабеля на боку. */
P.spool = function (x, y, z, yaw, { r = 2.2, w = 2.6, c = this.C.main } = {}) { return this.at(x, y, z, yaw, () => { this.cyl('x', 0, r, 0, r * 0.7, w, c, { n: 'Spool' }); for (const k of [-1, 1]) { this.cyl('x', k * w / 2, r, 0, r, 0.36, W, { n: 'SpoolSide' }); this.cyl('x', k * (w / 2 + 0.2), r, 0, r * 0.3, 0.12, D, { ...F, n: 'SpoolHub' }); } for (const k of [-1, 1]) this.bx(0, 0, k * r * 0.55, w + 0.4, 0.5, 0.6, D, { ...F, n: 'Chock' }); }); };
/** Грузовая тележка; load — ящики сверху. */
P.cart = function (x, y, z, yaw, { l = 6, w = 3.2, c = this.C.main, load = true } = {}) { return this.at(x, y, z, yaw, () => { this.bx(0, 0.75, 0, l, 0.35, w, c, { n: 'Cart' }); for (const a of [-1, 1]) this.cyl('z', a * (l / 2 - 0.9), 0.45, 0, 0.45, w - 0.3, D, { ...F, n: 'CartWheel' }); for (const k of [-1, 1]) this.bx(-l / 2 + 0.2, 1.1, k * (w / 2 - 0.3), 0.2, 2.8, 0.2, D, { ...F, n: 'CartHandle' }); this.bx(-l / 2 + 0.2, 3.7, 0, 0.26, 0.26, w - 0.3, c, { ...F, n: 'CartHandle' }); if (load) { this.crate(0.9, 1.1, 0, 0, { w: 3, h: 1.9, d: 2.4 }); this.bx(-1.6, 1.1, 0.2, 1.4, 1.1, 1.8, D, { ...F, n: 'CartBox' }); } }); };
/** Мягкий скруглённый кейс с ремнями — низкое укрытие. */
P.softcase = function (x, y, z, yaw, { w = 6, h = 3.6, d = 3.4, c = W, band = D, s = '' } = {}) { return this.at(x, y, z, yaw, () => { this.rbox(-w / 2, 0.2, -d / 2, w / 2, h, d / 2, Math.min(0.9, d * 0.27), c, 'x', { n: 'Case' }); for (const k of [-1, 1]) { this.bx(k * w * 0.28, 0, 0, 0.6, h + 0.08, d + 0.14, band, { n: 'CaseBand', col: false }); this.bx(k * w * 0.28, h * 0.45, d / 2 + 0.06, 0.8, 0.7, 0.14, this.C.main, { ...F, n: 'CaseLatch' }); } if (s) this.mark('s', 0, h * 0.5, d / 2 + 0.02, { w: w * 0.4, h: h * 0.4, s, v: 1, c: band }); }); };
/** Торговый/раздаточный автомат. */
P.dispenser = function (x, y, z, yaw, { w = 4.2, h = 8, d = 3, c = this.C.main, glow = '#eafff4', s = 'H2O', i = 0.4 } = {}) { return this.at(x, y, z, yaw, () => { this.bx(0, 0, 0, w, h, d, c, { n: 'Dispenser' }); this.bx(0, 0, 0, w + 0.1, 0.5, d + 0.1, D, { ...F, n: 'DispenserBase' }); this.bx(-w * 0.12, h * 0.42, d / 2, w * 0.64, h * 0.46, 0.12, glow, { ...F, m: 'Neon', n: 'DispenserGlow' }); for (let j = 0; j < 3; j++) this.bx(-w * 0.12, h * 0.42 + j * h * 0.155, d / 2 + 0.06, w * 0.66, 0.16, 0.14, D, { ...F, n: 'DispenserShelf' }); this.bx(-w * 0.12, h * 0.16, d / 2, w * 0.6, h * 0.14, 0.14, D, { ...F, n: 'DispenserSlot' }); this.bx(w * 0.36, h * 0.5, d / 2, w * 0.16, h * 0.2, 0.14, D, { ...F, n: 'DispenserPanel' }); this.text('s', -w * 0.05, h * 0.36, d / 2 + 0.03, w * 0.6, h * 0.09, s, D); if (i) this.light([0, h * 0.6, d / 2 + 1.2], [0, h * 0.6, d / 2 + 1.2], glow, i, 11); }); };
/** Верстачный блок: ящики с ручками, сверху рабочая плита. */
P.cabinet = function (x, y, z, yaw, { w = 6, h = 3.4, d = 2.6, c = this.C.main, k = 3 } = {}) { return this.at(x, y, z, yaw, () => { this.bx(0, 0.3, 0, w, h - 0.6, d, c, { n: 'Cabinet' }); this.bx(0, 0, 0, w - 0.3, 0.3, d - 0.3, D, { ...F, n: 'CabinetBase' }); this.bx(0, h - 0.3, 0, w + 0.2, 0.3, d + 0.2, D, { n: 'CabinetTop' }); const n = Math.max(1, Math.round(w / 3)); for (let i = 0; i < n; i++) for (let j = 0; j < k; j++) { const q = (i - (n - 1) / 2) * w / n, yy = 0.45 + j * (h - 0.9) / k; this.bx(q, yy, d / 2, w / n - 0.25, (h - 0.9) / k - 0.12, 0.12, tone(c, 0.86), { ...F, n: 'Drawer' }); this.bx(q, yy + (h - 0.9) / k * 0.5, d / 2 + 0.08, w / n * 0.4, 0.14, 0.16, D, { ...F, n: 'Handle' }); } }); };
/** Невысокая перегородка с пластиковой рамой. */
P.partition = function (x, y, z, yaw, { l = 8, h = 7, c = this.C.main, s = '' } = {}) { return this.at(x, y, z, yaw, () => { this.bx(0, 0.5, 0, l, h - 0.5, 0.5, c, { n: 'Partition' }); for (const k of [-1, 1]) { this.bx(k * (l / 2 - 0.2), 0, 0, 0.5, h + 0.2, 0.8, D, { n: 'PartitionPost' }); this.bx(k * (l / 2 - 0.2), 0, 0, 0.8, 0.3, 2.4, D, { ...F, n: 'PartitionFoot' }); } this.bx(0, h - 0.1, 0, l, 0.3, 0.7, D, { ...F, n: 'PartitionTop' }); this.bx(0, h * 0.45, 0, l - 0.6, 0.18, 0.62, tone(c, 0.7), { ...F, n: 'PartitionSeam' }); if (s) for (const [f, k] of [['s', 1], ['n', -1]]) this.mark(f, 0, h * 0.7, k * 0.27, { w: Math.min(5, l - 2), h: 2, s, v: 1 }); }); };

// ── двор и крыша ───────────────────────────────────────────────
/** Столбик-ограничитель. */
P.bollard = function (x, y, z, { h = 3.2, c = this.C.main } = {}) { this.cyl('y', x, y + h / 2, z, 0.45, h, c, { n: 'Bollard' }); this.cyl('y', x, y + 0.12, z, 0.75, 0.24, D, { ...F, n: 'BollardFoot' }); this.cyl('y', x, y + h * 0.74, z, 0.48, 0.5, D, { ...F, n: 'BollardBand' }); return this; };
/** Конус. */
P.cone = function (x, y, z, { c = this.C.hot || this.C.main } = {}) { this.bx(x, y, z, 1.3, 0.2, 1.3, D, { ...F, n: 'Cone' }); for (const [r, h, q] of [[0.46, 0.2, c], [0.34, 0.8, W], [0.22, 1.4, c]]) this.cyl('y', x, y + h + 0.3, z, r, 0.62, q, { ...F, n: 'Cone' }); return this; };
/** Переносная световая мачта. */
P.floodlight = function (x, y, z, yaw, { h = 11, c = this.C.main, glow = '#fff6dc' } = {}) { return this.at(x, y, z, yaw, () => { this.bx(0, 0.8, 0, 4.4, 2.2, 2.8, c, { n: 'FloodBase' }); for (const k of [-1, 1]) { this.cyl('z', k * 1.4, 0.7, 0, 0.7, 3, D, { n: 'FloodWheel' }); this.bx(k * 1.2, 1.2, 1.42, 1.2, 1.2, 0.1, D, { ...F, n: 'FloodGrille' }); } this.bx(0, 3, 0, 0.5, h - 3, 0.5, D, { n: 'FloodMast' }); this.bx(0, h, 0, 5, 0.3, 0.5, D, { ...F, n: 'FloodBar' }); for (const k of [-1, 1]) { this.bx(k * 1.4, h - 0.7, 0.4, 2.2, 1.6, 0.6, D, { ...F, n: 'FloodHead' }); this.bx(k * 1.4, h - 0.55, 0.72, 1.9, 1.3, 0.1, glow, { ...F, m: 'Neon', n: 'FloodGlow' }); } }); };
/** Трубный пучок по земле/крыше вдоль x на низких опорах. */
P.pipes = function (x, y, z, yaw, { l = 24, n = 3, r = 0.5, c = [this.C.main, W, this.C.accent], lift = 0.7 } = {}) { return this.at(x, y, z, yaw, () => { for (let i = 0; i < n; i++) this.cyl('x', 0, lift + r, (i - (n - 1) / 2) * r * 2.5, r, l, Array.isArray(c) ? c[i % c.length] : c, { n: 'Pipe', col: false }); const k = Math.max(2, Math.round(l / 9)); for (let i = 0; i <= k; i++) this.bx(-l / 2 + 0.8 + (l - 1.6) * i / k, 0, 0, 0.6, lift + r * 0.8, n * r * 2.5 + 0.6, D, { n: 'PipeSleeper', col: false }); }); };
/** Спутниковая тарелка. */
P.dish = function (x, y, z, yaw, { r = 3, c = W } = {}) { return this.at(x, y, z, yaw, () => { this.bx(0, 0, 0, 2.4, 0.6, 2.4, D, { n: 'DishBase' }); this.cyl('y', 0, 1.8, 0, 0.4, 2.8, D, { n: 'DishPost' }); const a = 35 * Math.PI / 180, q = (d, rr, len, col, n, k = 'c', sh = false) => this.part(k, [0, 4 + d * Math.sin(a), d * Math.cos(a)], k === 'c' ? [len, rr * 2, rr * 2] : [len, rr, rr], col, { ...F, sh, r: [0, -90, 35], n }); // тарелка из дисков: шар в Roblox не сплющить
    q(0, r, 0.3, c, 'Dish', 'c', true); q(0.17, r * 0.8, 0.12, tone(c, 0.88), 'Dish'); q(0.24, r * 0.3, 0.14, D, 'Dish'); q(r * 0.55, 0.16, r, D, 'DishArm', 'b'); q(r * 1.08, 0.7, 0.5, this.C.main, 'DishHead', 'b'); }); };
/** Световой люк на крыше. */
P.skylight = function (x, y, z, yaw, { w = 8, d = 5, c = '#bfe0e2' } = {}) { return this.at(x, y, z, yaw, () => { this.bx(0, 0, 0, w, 0.9, d, D, { n: 'SkylightFrame' }); this.bx(0, 0.85, 0, w - 0.7, 0.2, d - 0.7, c, { ...F, n: 'SkylightGlass' }); for (const k of [-1, 1]) this.bx(k * w * 0.17, 0.9, 0, 0.25, 0.24, d - 0.6, D, { ...F, n: 'SkylightBar' }); }); };
/** Секция сетчатого забора: рама, прутья. */
P.fence = function (x, y, z, yaw, { l = 10, h = 7, c = this.C.main } = {}) { return this.at(x, y, z, yaw, () => { for (const k of [-1, 1]) this.bx(k * l / 2, 0, 0, 0.5, h + 0.3, 0.5, D, { n: 'FencePost' }); for (const q of [0.5, h - 0.3]) this.bx(0, q, 0, l, 0.3, 0.3, c, { ...F, n: 'FenceRail' }); const n = Math.round(l / 1.1); for (let i = 1; i < n; i++) this.bx(-l / 2 + i * l / n, 0.6, 0, 0.14, h - 0.8, 0.14, c, { ...F, n: 'FenceBar' }); this.bx(0, 0.2, 0, l, h - 0.2, 0.3, c, { t: 1, n: 'FenceCollider' }); }); };
