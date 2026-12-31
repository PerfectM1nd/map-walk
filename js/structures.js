// structures.js — архитектурная глубина: пилястры, порталы, потолки, подиумы, козырьки, двор и силуэты на горизонте.
// Настенные: (face, at, a, y, опции), как в details.js. Потолочные: top — плоскость потолка. Напольные: (x, y, z, yaw, опции).
import { MapBuilder, shade } from './kit.js';
import { tone, SMALL as F } from './props.js';
const P = MapBuilder.prototype;
const W = '#dfe1df', D = '#26282b', G = '#8d9296', LIT = '#ffffff';

// ── стены ──────────────────────────────────────────────────────
/** Пилястра: плоская колонна на стене с основанием и капителью. glow — цвет световой щели. Выступ d < 1, проходу не мешает. */
P.pilaster = function (face, at, a, y, { h = 12, w = 1.8, d = 0.7, c = W, cap = D, glow } = {}) {
  return this.on(face, at, a, y, () => { this.bx(0, 0, d / 2 - 0.05, w, h, d, c, { n: 'Pilaster', col: false }); this.bx(0, 0, d / 2, w + 0.3, 0.8, d + 0.2, cap, { ...F, n: 'PilasterFoot' }); this.bx(0, h - 0.9, d / 2, w + 0.3, 0.9, d + 0.2, cap, { ...F, n: 'PilasterHead' }); for (const k of [-1, 1]) this.bx(k * w * 0.32, 1.2, d - 0.03, 0.1, h - 2.5, 0.08, tone(c, 0.6), { ...F, n: 'PilasterLine' }); if (glow) this.bx(0, 2, d - 0.02, 0.24, h - 4, 0.1, glow, { ...F, m: 'Neon', n: 'PilasterGlow' }); });
};
/** Портал вокруг проёма: косяки, козырёк со скосами, вывеска и свет снизу. a и y — центр и низ двери, w×h — её проём. Пульт двери остаётся снаружи. */
P.portal = function (face, at, a, y, { w = 6, h = 8, d = 0.95, c = this.C.main, s = '', tc = D, glow = LIT, stripe = true } = {}) {
  return this.on(face, at, a, y, () => {
    const X = w / 2 + 0.52; for (const k of [-1, 1]) { this.bx(k * X, 0, d / 2, 0.62, h + 0.9, d, c, { n: 'Portal', col: false }); if (stripe) for (let i = 0; i < 3; i++) this.bx(k * X, 0.7 + i * 0.95, d + 0.01, 0.62, 0.5, 0.08, D, { ...F, n: 'PortalMark' }); }
    this.bx(0, h + 0.85, d * 0.65, w + 2.1, 1.7, d * 1.3, c, { n: 'Portal', col: false }); this.bx(0, h + 2.5, d * 0.65, w + 2.4, 0.26, d * 1.3 + 0.2, D, { ...F, n: 'PortalCap' }); this.bx(0, h + 0.72, d * 0.9, w - 0.6, 0.16, 0.34, glow, { ...F, m: 'Neon', n: 'PortalGlow' });
    if (s) this.text('s', 0, h + 1.72, d * 1.3 + 0.02, Math.min(w + 1, s.length * 1.05 + 0.6), 1.15, s, tc, { f: 'wide' });
  });
};
/** Неглубокая ниша: рама выступает, внутри тёмная доска со светом сверху; fn(this) расставляет содержимое в координатах ниши (z — наружу). */
P.niche = function (face, at, a, y, { w = 7, h = 6, c = W, back = D, glow = LIT, d = 0.8 } = {}, fn) {
  return this.on(face, at, a, y, () => { this.bx(0, 0.3, 0.05, w - 0.6, h - 0.6, 0.14, back, { ...F, n: 'NicheBack' }); for (const k of [-1, 1]) this.bx(k * (w / 2 - 0.2), 0, d / 2, 0.4, h, d, c, { n: 'Niche', col: false }); this.bx(0, 0, d / 2, w - 0.8, 0.4, d, c, { n: 'Niche', col: false }); this.bx(0, h - 0.4, d / 2, w - 0.8, 0.4, d, c, { n: 'Niche', col: false }); this.bx(0, h - 0.56, d * 0.5, w - 1.2, 0.14, 0.24, glow, { ...F, m: 'Neon', n: 'NicheGlow' }); if (fn) this.at(0, 0.4, 0.14, 0, fn); });
};
/** Реечная обшивка части стены: n вертикальных реек. */
P.slats = function (face, at, a, y, { w = 8, h = 8, step = 0.9, c = this.C.main, back = tone(c, 0.6) } = {}) {
  return this.on(face, at, a, y, () => { this.bx(0, 0, 0.05, w, h, 0.12, back, { ...F, n: 'SlatBack' }); const n = Math.round(w / step); for (let i = 0; i < n; i++) this.bx((i - (n - 1) / 2) * w / n, 0.12, 0.22, step * 0.56, h - 0.24, 0.3, c, { ...F, n: 'Slat' }); });
};

// ── потолок ────────────────────────────────────────────────────
/** Подвесная панель потолка со светящимся контуром. w вдоль x, d вдоль z. */
P.raft = function (x, top, z, { w = 14, d = 8, drop = 0.9, c = W, glow = LIT } = {}) {
  this.bx(x, top - drop, z, w, 0.4, d, c, { n: 'Raft', col: false }); for (const k of [-1, 1]) { this.bx(x, top - drop + 0.3, z + k * (d / 2 - 0.25), w - 0.6, 0.36, 0.2, glow, { ...F, m: 'Neon', n: 'RaftGlow' }); this.bx(x + k * (w / 2 - 0.25), top - drop + 0.3, z, 0.2, 0.36, d - 0.9, glow, { ...F, m: 'Neon', n: 'RaftGlow' }); this.bx(x + k * w * 0.36, top - drop + 0.3, z, 0.2, drop - 0.28, 0.2, D, { ...F, n: 'Hanger' }); } this.bx(x, top - drop - 0.03, z, w - 1.6, 0.06, 0.12, tone(c), { ...F, n: 'Seam' }); return this;
};
/** Рёбра потолка поперёк комнаты: n балок вдоль оси ax ('x'|'z') в прямоугольнике. */
P.ribsceil = function (x0, z0, x1, z1, top, { ax = 'x', n = 3, h = 1, w = 0.8, c = this.C.dark } = {}) {
  for (let i = 0; i < n; i++) { const f = (i + 0.5) / n; if (ax === 'x') { this.box(x0, top - h, z0 + (z1 - z0) * f - w / 2, x1, top, z0 + (z1 - z0) * f + w / 2, c, { n: 'CeilRib', col: false }); this.box(x0, top - h - 0.1, z0 + (z1 - z0) * f - w * 0.75, x1, top - h + 0.12, z0 + (z1 - z0) * f + w * 0.75, c, { ...F, n: 'CeilRib' }); } else { this.box(x0 + (x1 - x0) * f - w / 2, top - h, z0, x0 + (x1 - x0) * f + w / 2, top, z1, c, { n: 'CeilRib', col: false }); this.box(x0 + (x1 - x0) * f - w * 0.75, top - h - 0.1, z0, x0 + (x1 - x0) * f + w * 0.75, top - h + 0.12, z1, c, { ...F, n: 'CeilRib' }); } } return this;
};
/** Опущенный короб потолка по краю комнаты (рамой): светлая середина остаётся выше. b — ширина короба. */
P.soffit = function (x0, z0, x1, z1, top, { b = 3, h = 1.2, c = this.C.light, glow } = {}) {
  this.box(x0, top - h, z0, x1, top, z0 + b, c, { n: 'Soffit', col: false }).box(x0, top - h, z1 - b, x1, top, z1, c, { n: 'Soffit', col: false }).box(x0, top - h, z0 + b, x0 + b, top, z1 - b, c, { n: 'Soffit', col: false }).box(x1 - b, top - h, z0 + b, x1, top, z1 - b, c, { n: 'Soffit', col: false });
  if (glow) { const y = top - h + 0.25; for (const [a, p, q, r] of [[x0 + b, z0 + b, x1 - b, z0 + b + 0.12], [x0 + b, z1 - b - 0.12, x1 - b, z1 - b], [x0 + b, z0 + b + 0.12, x0 + b + 0.12, z1 - b - 0.12], [x1 - b - 0.12, z0 + b + 0.12, x1 - b, z1 - b - 0.12]]) this.box(a, y, p, q, y + 0.2, r, glow, { ...F, m: 'Neon', n: 'SoffitGlow' }); } return this;
};

// ── пол ────────────────────────────────────────────────────────
/** Зона на полу: другая плитка в рамке, с угловыми метками. */
P.zone = function (x0, z0, x1, z1, y, { c = this.C.mid, rim = this.C.dark, marks = this.C.main } = {}) {
  this.box(x0, y - 0.1, z0, x1, y + 0.05, z1, c, { ...F, m: 'Concrete', n: 'Zone' }); for (const [a, b, p, q] of [[x0, z0, x1, z0 + 0.25], [x0, z1 - 0.25, x1, z1], [x0, z0 + 0.25, x0 + 0.25, z1 - 0.25], [x1 - 0.25, z0 + 0.25, x1, z1 - 0.25]]) this.box(a, y - 0.1, b, p, y + 0.08, q, rim, { ...F, n: 'ZoneRim' });
  if (marks) for (const a of [0, 1]) for (const b of [0, 1]) this.bx(a ? x1 - 0.95 : x0 + 0.95, y, b ? z1 - 0.95 : z0 + 0.95, 0.7, 0.09, 0.7, marks, { ...F, n: 'ZoneMark' }); return this;
};
/** Подиум: приподнятый пол h ≤ 0.45 (выше игрок без прыжка не взойдёт), кромка со светом или полосой. */
P.podium = function (x0, z0, x1, z1, y, { h = 0.42, c = this.C.light, edge = this.C.main, glow } = {}) {
  this.box(x0, y, z0, x1, y + h, z1, c, { n: 'Podium', m: 'Concrete' }); for (const [a, b, p, q] of [[x0 - 0.06, z0 - 0.06, x1 + 0.06, z0 + 0.5], [x0 - 0.06, z1 - 0.5, x1 + 0.06, z1 + 0.06], [x0 - 0.06, z0 + 0.5, x0 + 0.5, z1 - 0.5], [x1 - 0.5, z0 + 0.5, x1 + 0.06, z1 - 0.5]]) this.box(a, y + h - 0.14, b, p, y + h + 0.04, q, edge, { ...F, n: 'PodiumEdge' });
  if (glow) for (const [a, b, p, q] of [[x0, z0 - 0.08, x1, z0], [x0, z1, x1, z1 + 0.08], [x0 - 0.08, z0, x0, z1], [x1, z0, x1 + 0.08, z1]]) this.box(a, y + 0.08, b, p, y + 0.2, q, glow, { ...F, m: 'Neon', n: 'PodiumGlow' }); return this;
};
/** Кабель по полу по точкам [[x,z],…]. */
P.floorcable = function (pts, y, { c = D, r = 0.15 } = {}) { return this.pipe(pts.map(([x, z]) => [x, y + r * 0.7, z]), r, c, { ...F, n: 'FloorCable' }); };
/** Следы шин и потёртости: полупрозрачная графика. v — 0..2, рисунок один на вариант. */
P.tyres = function (x, y, z, yaw, { l = 16, w = 5, c = '#1c1d20' } = {}) { const it = []; for (const k of [0.6, w - 1.5]) for (let i = 0; i < l / 0.8; i++) it.push({ t: 'rect', x: k, y: i * 0.8, w: 0.9, h: 0.5, c, o: 0.1 + 0.08 * ((i * 7) % 3) }); return this.decal('u', x, y + 0.06, z, w, l, it, { yaw }); };
P.wear = function (x, y, z, yaw, { w = 7, d = 5, c = '#1c1d20', v = 0 } = {}) { const it = []; let k = 11 + v * 37; const R = () => (k = (k * 75 + 74) % 65537) / 65537; for (let i = 0; i < 16; i++) { const l = 0.5 + R() * 2.4; it.push({ t: 'rect', x: R() * (w - l), y: R() * (d - 0.3), w: l, h: 0.06 + R() * 0.16, c, o: 0.1 + R() * 0.16, rot: Math.round(R() * 30 - 15) }); } for (let i = 0; i < 5; i++) it.push({ t: 'disc', x: 1 + R() * (w - 2), y: 1 + R() * (d - 2), r: 0.3 + R() * 0.7, c, o: 0.07 }); return this.decal('u', x, y + 0.055, z, w, d, it, { yaw }); };

// ── фасад ──────────────────────────────────────────────────────
/** Козырёк над входом: плита, скошенная кромка, кронштейны, свет снизу. */
P.canopy = function (face, at, a, y, { w = 12, d = 4.5, c = this.C.main, glow = LIT, s = '', tc = D } = {}) {
  return this.on(face, at, a, y, () => { this.bx(0, 0, d / 2, w, 0.7, d, c, { n: 'Canopy', col: false }); this.wedge(-w / 2, -0.7, d - 1.2, w / 2, 0, d, '+z', c, { flip: true, n: 'Canopy', col: false }); this.bx(0, 0.68, d / 2, w + 0.3, 0.22, d + 0.3, D, { ...F, n: 'CanopyCap' }); for (const k of [-1, 1]) this.wedge(k * w * 0.4 - 0.3, -2.4, 0, k * w * 0.4 + 0.3, 0, 2.2, '-z', D, { flip: true, n: 'Bracket', col: false }); this.bx(0, -0.12, d * 0.45, w - 2.4, 0.16, 0.5, glow, { ...F, m: 'Neon', n: 'CanopyGlow' }); if (s) this.text('s', 0, 0, d + 0.02, Math.min(w - 1, s.length * 1.1), 1, s, tc, { f: 'wide' }); });
};
/** Солнцезащитные вертикальные рёбра перед окном или на глухой стене. */
P.fins = function (face, at, a, y, { w = 14, h = 8, n = 8, d = 1.1, c = this.C.main } = {}) { return this.on(face, at, a, y, () => { for (let i = 0; i < n; i++) this.bx((i - (n - 1) / 2) * w / (n - 1), 0, d / 2, 0.36, h, d, c, { n: 'Fin', col: false }); for (const q of [0, h - 0.3]) this.bx(0, q, d * 0.35, w + 0.5, 0.3, d * 0.7, D, { ...F, n: 'FinRail' }); }); };
/** Выступающая рама вокруг окна (наличник): w×h — проём окна, y — его низ. */
P.oriel = function (face, at, a, y, { w = 12, h = 6, d = 1.2, c = this.C.dark } = {}) { return this.on(face, at, a, y, () => { for (const k of [-1, 1]) this.bx(k * (w / 2 + 0.45), -0.7, d / 2, 0.9, h + 1.4, d, c, { n: 'Oriel', col: false }); this.bx(0, h, d * 0.6, w + 1.8, 0.7, d * 1.2, c, { n: 'Oriel', col: false }); this.bx(0, -0.7, d / 2, w, 0.7, d, c, { n: 'Oriel', col: false }); this.wedge(-w / 2 - 0.9, h + 0.7, 0, w / 2 + 0.9, h + 1.5, d * 1.2, '-z', c, { n: 'Oriel', col: false }); }); };

// ── двор ───────────────────────────────────────────────────────
/** Бордюр по прямой вдоль оси. */
P.curb = function (x0, z0, x1, z1, y = 0, { h = 0.45, w = 0.8, c = '#c9ccc8', mark } = {}) { const X = Math.abs(x1 - x0) > Math.abs(z1 - z0), L = X ? Math.abs(x1 - x0) : Math.abs(z1 - z0), cx = (x0 + x1) / 2, cz = (z0 + z1) / 2; this.bx(cx, y, cz, X ? L : w, h, X ? w : L, c, { n: 'Curb', m: 'Concrete' }); if (mark) for (let i = 0; i < L / 4 - 0.5; i++) { const q = -L / 2 + 2 + i * 4; this.bx(cx + (X ? q : 0), y, cz + (X ? 0 : q), X ? 1.6 : w + 0.06, h + 0.04, X ? w + 0.06 : 1.6, mark, { ...F, n: 'CurbMark' }); } return this; };
/** Куст или трава из тонких лезвий. */
P.tuft = function (x, y, z, { s = 1, c = '#7d9a3c', n = 7 } = {}) { for (let i = 0; i < n; i++) { const a = i * 137.5, h = s * (1 + ((i * 53) % 7) / 6), t = 16 + (i * 29) % 26; this.part('b', [x + Math.sin(a * Math.PI / 180) * s * 0.42, y + h * 0.44, z + Math.cos(a * Math.PI / 180) * s * 0.42], [s * 0.3, h, 0.1], i % 3 ? c : shade(c, 0.78), { ...F, sh: i % 2 === 0, r: [t, a % 360, 0], n: 'Grass', m: 'Fabric' }); } return this; };
/** Камень из трёх повёрнутых блоков. */
P.rock = function (x, y, z, { s = 3, c = '#777b7c', yaw = 0, col = true } = {}) { return this.at(x, y, z, yaw, () => { this.part('b', [0, s * 0.3, 0], [s * 1.5, s * 0.9, s], c, { r: [6, 14, 9], n: 'Rock', m: 'Rock', col }); this.part('b', [s * 0.62, s * 0.16, s * 0.3], [s * 0.8, s * 0.6, s * 0.7], shade(c, 0.88), { r: [-9, 50, 12], n: 'Rock', m: 'Rock', col: false }); this.part('b', [-s * 0.55, s * 0.14, -s * 0.25], [s * 0.7, s * 0.5, s * 0.8], shade(c, 1.1), { r: [12, -34, -8], n: 'Rock', m: 'Rock', col: false }); }); };
/** Кадка с растениями: низкое укрытие. */
P.planter = function (x, y, z, yaw, { l = 8, w = 2.6, h = 2, c = W, leaf = '#7d9a3c' } = {}) { return this.at(x, y, z, yaw, () => { this.bx(0, 0, 0, l, h, w, c, { n: 'Planter' }); this.bx(0, 0, 0, l + 0.1, 0.4, w + 0.1, D, { ...F, n: 'PlanterFoot' }); this.bx(0, h - 0.02, 0, l - 0.6, 0.1, w - 0.6, '#3b3630', { ...F, n: 'Soil', m: 'Ground' }); this.bx(0, h * 0.55, 0, l + 0.08, 0.16, w + 0.08, this.C.main, { ...F, n: 'PlanterLine' }); const n = Math.max(2, Math.round(l / 2.4)); for (let i = 0; i < n; i++) this.tuft((i - (n - 1) / 2) * l / n, h, 0, { s: 1.1, c: leaf, n: 5 }); }); };
/** Щит с надписью на двух опорах. */
P.billboard = function (x, y, z, yaw, { w = 12, h = 6, up = 5, c = this.C.dark, tc = this.C.main, s = '01', t = '' } = {}) { return this.at(x, y, z, yaw, () => { for (const k of [-1, 1]) this.bx(k * w * 0.34, 0, -0.3, 0.7, up + h, 0.7, D, { n: 'BoardPost' }); this.bx(0, up, 0, w, h, 0.6, c, { n: 'Board', col: false }); this.bx(0, up + h - 0.02, 0, w + 0.3, 0.3, 1.1, tc, { ...F, n: 'BoardCap' }); this.text('s', t ? -w * 0.2 : 0, up + h * 0.52, 0.32, t ? w * 0.5 : w - 1.5, h * 0.66, s, tc); if (t) this.mark('s', w * 0.27, up + h * 0.5, 0.32, { w: w * 0.34, h: h * 0.4, s: t, c: tc, v: 0 }); }); };

// ── горизонт: только силуэты, без коллизии; имя Cliff — их рисует дальний слой ──
const FAR = { m: 'Concrete', n: 'Cliff', col: false, sh: false };
/** Далёкая промзона: группа корпусов и труб. */
P.farplant = function (x, z, { c = '#7c868a', w = 70, h = 34, yaw = 0, n = 6, lit } = {}) { return this.at(x, 0, z, yaw, () => { for (let i = 0; i < n; i++) { const q = -w / 2 + w * (i + 0.5) / n, hh = h * (0.4 + 0.6 * this.rand()), ww = w / n * (0.8 + this.rand() * 0.5); this.bx(q, -4, (this.rand() - 0.5) * 16, ww, hh + 4, 12 + this.rand() * 10, shade(c, 0.94 + this.rand() * 0.12), FAR); if (i % 2) this.cyl('y', q + ww * 0.2, hh * 0.75, 6, ww * 0.12, hh * 1.5, shade(c, 0.9), FAR); if (lit && i % 2 === 0) this.bx(q, hh * 0.6, 11.5, ww * 0.6, 0.8, 0.4, lit, { ...FAR, m: 'Neon' }); } this.bx(0, h * 0.3, 2, w, 2, 3, shade(c, 0.86), FAR); }); };
/** Далёкая вышка с ретранслятором. */
P.farmast = function (x, z, { c = '#7c868a', h = 110, lamp = '#ff3b30' } = {}) { for (let i = 0; i < 4; i++) { const f = i / 4; this.bx(x, h * f, z, 5 * (1 - f) + 1, h / 4 + 0.2, 5 * (1 - f) + 1, shade(c, 0.9 + i * 0.03), FAR); this.bx(x, h * (f + 0.18), z, 12 * (1 - f) + 3, 0.8, 0.8, c, FAR); } return this.bx(x, h, z, 1.4, 1.4, 1.4, lamp, { ...FAR, m: 'Neon' }); };
/** Далёкая эстакада на опорах вдоль x. */
P.farbridge = function (x, z, { c = '#7c868a', l = 220, h = 26, yaw = 0, n = 6 } = {}) { return this.at(x, 0, z, yaw, () => { this.bx(0, h, 0, l, 3, 7, c, FAR); for (let i = 0; i < n; i++) this.bx(-l / 2 + l * (i + 0.5) / n, -4, 0, 4, h + 4, 5, shade(c, 0.9), FAR); }); };
