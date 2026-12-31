// props.js — реквизит из простых форм. Каждый метод: (x, y, z, yaw, опции); лицевая сторона смотрит на +z при yaw=0.
import { MapBuilder, shade } from './kit.js';
const P = MapBuilder.prototype;
const W = '#dfe1df', D = '#26282b', G = '#8d9296';
const F = { col: false, sh: false }; // мелкая деталь: без коллизии и тени
const lum = (h) => { const n = parseInt(h.slice(1), 16); return ((n >> 16) * 0.3 + ((n >> 8) & 255) * 0.59 + (n & 255) * 0.11) / 255; };
const tone = (h, k = 0.78) => lum(h) < 0.22 ? shade(h, 1.7) : shade(h, k); // чуть темнее, а для тёмных — чуть светлее

/** Штрихкод в прямоугольнике графики; рисунок зависит только от строки s. */
function bars(x, y, w, h, c, s) { const out = []; let k = 7; for (const q of s) k = (k * 31 + q.charCodeAt(0)) % 9973; let p = 0; while (p < w - 0.05) { k = (k * 75 + 74) % 65537; const b = Math.min(0.06 + (k % 5) * 0.045, w - p); out.push({ t: 'rect', x: +(x + p).toFixed(3), y, w: +b.toFixed(3), h, c }); p += b + 0.07 + (k % 3) * 0.05; } return out; }
export { bars, tone, F as SMALL };
/** Маленький ящик с номером. w×h×d */
P.crate = function (x, y, z, yaw, { w = 4, h = 3.2, d = 3, c = W, n = '', tc = D, band } = {}) {
  return this.at(x, y, z, yaw, () => {
    const e = band || D, X = w / 2 - 0.22, Z = d / 2 - 0.22;
    this.bx(0, 0.25, 0, w, h - 0.25, d, c, { n: 'Crate' });
    this.bx(0, 0, 0, w - 0.6, 0.3, d - 0.6, D, { n: 'CrateBase', col: false });
    for (const a of [-1, 1]) for (const b of [-1, 1]) this.bx(a * X, 0.12, b * Z, 0.56, h + 0.02, 0.56, e, { n: 'CrateEdge', col: false });
    this.bx(0, h - 0.62, 0, w + 0.06, 0.14, d + 0.06, D, { ...F, n: 'CrateSeam' }); this.bx(0, h - 0.02, 0, w - 1.3, 0.1, d - 1.1, tone(c), { ...F, n: 'CrateLid' });
    for (const a of [-1, 1]) this.bx(a * w * 0.24, h - 0.95, d / 2 + 0.02, 0.5, 0.7, 0.16, e, { ...F, n: 'Latch' });
    for (const a of [-1, 1]) this.bx(a * (w / 2 + 0.02), h * 0.42, 0, 0.12, 0.5, d * 0.42, D, { ...F, n: 'Handle' });
    if (n) this.decal('s', 0, h * 0.4, d / 2 + 0.02, w - 1.3, h * 0.46, [{ t: 'text', x: 0, y: 0, w: (w - 1.3) * 0.72, h: h * 0.46, s: n, c: tc, f: 'mono', al: 'left' }, ...bars((w - 1.3) * 0.78, h * 0.06, (w - 1.3) * 0.2, h * 0.2, tc, n), { t: 'rect', x: (w - 1.3) * 0.78, y: h * 0.32, w: (w - 1.3) * 0.2, h: 0.07, c: tc }, { t: 'rect', x: (w - 1.3) * 0.78, y: h * 0.38, w: (w - 1.3) * 0.12, h: 0.07, c: tc }]);
  });
};
/** Контейнер: полное укрытие. l×h×d, огромный номер. */
P.container = function (x, y, z, yaw, { l = 14, h = 8, d = 7, c = W, n = '617', tc = D, hatch = true, end = D } = {}) {
  return this.at(x, y, z, yaw, () => {
    const t = tone(c, 0.82), S = { n: 'ContainerRail', col: false };
    this.bx(0, 0.5, 0, l, h - 0.5, d, c, { n: 'Container' });
    this.bx(0, 0, 0, l - 1, 0.5, d - 1, D, { n: 'ContainerBase' });
    for (const s of [-1, 1]) for (const k of [-1, 1]) this.bx(s * (l / 2 - 0.45), 0.3, k * (d / 2 - 0.45), 1.1, h - 0.1, 1.1, end, { n: 'ContainerPost', col: false });
    for (const k of [-1, 1]) { this.bx(0, h - 0.6, k * (d / 2 - 0.1), l - 2, 0.45, 0.4, end, S); this.bx(0, 0.5, k * (d / 2 - 0.1), l - 2, 0.35, 0.36, end, S); }
    for (const s of [-1, 1]) this.bx(s * (l / 2 - 0.1), h - 0.6, 0, 0.4, 0.45, d - 2, end, S);
    // торец с дверями: шов, запорные штанги, ручки; второй торец — рёбра
    const X = l / 2; this.bx(X + 0.01, 0.9, 0, 0.1, h - 1.6, 0.14, D, { ...F, n: 'DoorSeam' });
    for (const k of [-1, 1]) for (const q of [0.12, 0.28]) this.bx(X + 0.1, 0.8, k * d * q, 0.2, h - 1.5, 0.2, tone(c, 0.6), { ...F, n: 'LockBar' });
    for (const k of [-1, 1]) this.bx(X + 0.2, h * 0.4, k * d * 0.2, 0.16, 0.3, d * 0.2, end, { ...F, n: 'LockHandle' });
    for (const q of [-0.27, -0.09, 0.09, 0.27]) this.bx(-X - 0.0, 1, q * d, 0.14, h - 1.8, d * 0.09, t, { ...F, n: 'Rib' });
    for (const q of [-0.3, 0, 0.3]) this.bx(q * l, h - 0.02, 0, l * 0.2, 0.12, d - 1.6, t, { ...F, n: 'RoofRib' });
    const w = l - 2.6, nw = Math.min(l * 0.62, h * 1.3), u = tc;
    for (const [f, k] of [['s', 1], ['n', -1]]) {
      this.decal(f, k * -l * 0.12, h * 0.5, k * (d / 2 + 0.02), nw, h * 0.66, [{ t: 'text', x: 0, y: h * 0.09, w: nw, h: h * 0.52, s: n, c: tc, f: 'mono', al: 'center' }, { t: 'rect', x: nw * 0.1, y: 0.1, w: 0.7, h: 0.12, c: u }, { t: 'rect', x: nw * 0.1 + 0.29, y: -0.19, w: 0.12, h: 0.7, c: u }, ...bars(nw * 0.1, h * 0.6, nw * 0.34, h * 0.055, u, n + 'x'), { t: 'rect', x: nw * 0.5, y: h * 0.62, w: nw * 0.4, h: 0.09, c: u }]);
      if (hatch) this.hatch(f, k * l * 0.34, h * 0.24, k * (d / 2 + 0.02), l * 0.2, h * 0.22, { c: tc, step: 1 });
    }
  });
};
/** Стопка паллет/кассет — половинное укрытие. */
P.stack = function (x, y, z, yaw, { w = 5, d = 4, n = 4, c = this.C.main } = {}) {
  return this.at(x, y, z, yaw, () => { for (let i = 0; i < n; i++) { const c1 = i % 2 ? D : c; this.bx(0, i * 0.95, 0, w, 0.7, d, c1, { n: 'Pallet' }); this.bx(0, i * 0.95 + 0.7, 0, w - 1, 0.25, d - 1, D, { n: 'PalletGap', col: false }); for (const k of [-1, 1]) this.bx(k * w * 0.27, i * 0.95 + 0.17, 0, w * 0.2, 0.36, d + 0.08, tone(c1, 0.55), { ...F, n: 'PalletSlot' }); }
    const H = n * 0.95; this.bx(0, 0, 0, 0.36, H + 0.05, d + 0.14, W, { ...F, n: 'Strap' }); this.bx(0, H * 0.5, d / 2 + 0.06, 0.7, 0.5, 0.2, G, { ...F, n: 'Buckle' }); });
};
/** Бетонный барьер 4 studs — половинное укрытие. */
P.barrier = function (x, y, z, yaw, { l = 9, h = 4, c = W, hc = D, bg } = {}) {
  return this.at(x, y, z, yaw, () => {
    this.bx(0, 0, 0, l, h, 1.6, c, { n: 'Barrier' }); this.bx(0, 0, 0, l + 0.2, 0.9, 2.6, D, { n: 'BarrierFoot' });
    for (const k of [-1, 1]) this.wedge(-l / 2, 0.9, k > 0 ? 0.78 : -1.28, l / 2, 1.5, k > 0 ? 1.28 : -0.78, k > 0 ? '-z' : '+z', tone(c), { n: 'BarrierSkirt', col: false, sh: false });
    this.bx(0, h - 0.02, 0, l - 1.6, 0.16, 0.8, D, { ...F, n: 'BarrierCap' });
    for (const s of [-1, 1]) { this.bx(s * (l / 2 + 0.02), 1.4, 0, 0.24, h - 2.2, 0.7, D, { ...F, n: 'BarrierLink' }); for (const k of [-1, 1]) this.bx(s * (l / 2 - 0.9), 0.3, k * 1.31, 0.9, 0.3, 0.08, this.C.main, { ...F, n: 'Reflector' }); }
    for (const [f, k] of [['s', 1], ['n', -1]]) this.hatch(f, 0, h * 0.66, k * 0.82, l - 1, 1.4, { c: hc, bg, step: 1.5 });
  });
};
/** Вертикальный бак. */
P.tank = function (x, y, z, { r = 6, h = 16, c = this.C.main, band = D, leg = 1.5, n = '', nc = D, face = 's', cap = true } = {}) {
  return this.at(x, y, z, 0, () => {
    if (leg) { this.cyl('y', 0, leg / 2, 0, r * 0.8, leg, D, { n: 'TankBase' }); this.cyl('y', 0, leg - 0.15, 0, r * 1.06, 0.5, band, { n: 'TankRing' }); }
    this.cyl('y', 0, leg + (h - leg) / 2, 0, r, h - leg, c, { n: 'Tank' });
    this.cyl('y', 0, leg + (h - leg) * 0.72, 0, r * 1.03, 0.6, band, { n: 'TankRing' });
    this.cyl('y', 0, leg + (h - leg) * 0.12, 0, r * 1.015, 0.16, tone(c, 0.6), { ...F, n: 'TankSeam' });
    if (r >= 4) { // лесенка и люк
      const q = r + 0.45, hh = h - leg; for (const k of [-1, 1]) this.bx(-q, leg, k * 0.75, 0.16, hh, 0.16, band, { ...F, n: 'Ladder' }); for (let i = 1; i < hh / 1.6; i++) this.bx(-q, leg + i * 1.6, 0, 0.12, 0.12, 1.5, band, { ...F, n: 'Ladder' });
      this.cyl('x', r * 0.99, leg + 2.6, 0, 1.15, 0.5, band, { ...F, n: 'Hatch' }); this.cyl('x', r * 0.99 + 0.3, leg + 2.6, 0, 0.8, 0.4, tone(c), { ...F, n: 'Hatch' }); }
    if (cap) { this.cyl('y', 0, h + 0.3, 0, r * 0.86, 0.6, band, { n: 'TankCap' }); this.cyl('y', 0, h + 1, 0, r * 0.4, 1, c, { n: 'TankCap' }); }
    if (n) { const o = { n: [0, 0, -1], s: [0, 0, 1], w: [-1, 0, 0], e: [1, 0, 0] }[face]; const k = r + 0.12;
      const w = r * 1.05, hh = Math.min(h * 0.3, r * 1.1), q = k; // табличка перед цилиндром
      if (face === 's' || face === 'n') this.box(-w / 2 - 0.3, h * 0.42 - hh / 2 - 0.3, o[2] * (r * 0.8), w / 2 + 0.3, h * 0.42 + hh / 2 + 0.3, o[2] * q, band, { n: 'TankPlate' });
      else this.box(o[0] * (r * 0.8), h * 0.42 - hh / 2 - 0.3, -w / 2 - 0.3, o[0] * q, h * 0.42 + hh / 2 + 0.3, w / 2 + 0.3, band, { n: 'TankPlate' });
      this.text(face, o[0] * (q + 0.03), h * 0.42, o[2] * (q + 0.03), w, hh, n, nc === D ? c : nc); }
  });
};
/** Горизонтальный бак на опорах, вдоль x. */
P.htank = function (x, y, z, yaw, { l = 14, r = 3, c = W, band = D, lift = 1 } = {}) {
  return this.at(x, y, z, yaw, () => {
    this.cyl('x', 0, r + lift, 0, r, l, c, { n: 'Tank' });
    for (const s of [-1, 1]) { this.cyl('x', s * l / 2, r + lift, 0, r * 0.82, 1.4, band, { n: 'TankCap' }); this.cyl('x', s * l * 0.28, r + lift, 0, r * 1.05, 0.7, band, { n: 'TankRing' }); this.bx(s * l * 0.28, 0, 0, 1.4, lift + r * 0.5, r * 1.7, D, { n: 'TankLeg' }); this.bx(s * l * 0.28, 0, 0, 2, 0.25, r * 1.95, D, { ...F, n: 'TankFoot' }); this.cyl('x', s * (l / 2 + 0.75), r + lift, 0, r * 0.3, 0.5, tone(c), { ...F, n: 'TankPort' }); }
    this.cyl('y', 0, r * 2 + lift, 0, r * 0.34, 0.9, band, { ...F, n: 'Hatch' }); this.cyl('y', 0, r * 2 + lift + 0.5, 0, r * 0.42, 0.18, tone(c), { ...F, n: 'Hatch' }); for (const k of [-1, 1]) this.bx(0, r + lift - 0.3, k * r * 0.985, l * 0.34, 0.6, 0.14, band, { ...F, n: 'TankPlate' });
  });
};
/** Насосный агрегат: мотор + улитка + стояк. */
P.pump = function (x, y, z, yaw, { c = this.C.main, h = 12, n = '' } = {}) {
  return this.at(x, y, z, yaw, () => {
    this.bx(0, 0, 0, 9, 1, 5, D, { n: 'PumpBase' });
    this.cyl('x', -1.4, 3.3, 0, 1.9, 5, W, { n: 'Motor' });
    for (let i = 0; i < 4; i++) this.cyl('x', -3 + i * 1.05, 3.3, 0, 2.05, 0.35, D, { n: 'MotorFin' });
    this.cyl('z', 2.7, 3.4, 0, 2.3, 2.6, c, { n: 'Volute' }); this.cyl('z', 2.7, 3.4, 0, 0.9, 3.4, D, { n: 'Shaft' });
    this.pipe([[2.7, 3.4, 0], [2.7, h, 0]], 1, c, { flange: 6 });
    this.cyl('x', -4.1, 3.3, 0, 1.3, 0.5, D, { ...F, n: 'MotorCap' }); this.bx(-1.4, 5, 0, 2, 0.9, 1.5, G, { ...F, n: 'JunctionBox' }); this.cyl('z', 2.7, 3.4, 1.42, 1.5, 0.3, D, { ...F, n: 'VoluteCover' });
    for (const a of [-1, 1]) for (const b of [-1, 1]) this.cyl('y', a * 4, 1.06, b * 2, 0.28, 0.24, G, { ...F, n: 'Bolt' });
    this.cyl('z', 2.7, 7.4, 1.1, 0.75, 0.24, this.C.hot || this.C.accent, { ...F, n: 'Valve' }); this.cyl('z', 2.7, 7.4, 0.95, 0.18, 0.5, D, { ...F, n: 'Valve' });
    if (n) this.text('s', -1.4, 0.55, 2.52, 3.5, 0.8, n, this.C.light);
  });
};
/** Пульт со светящимся экраном. */
P.console = function (x, y, z, yaw, { w = 7, c = W, screen = '#7dffb0', i = 0.35 } = {}) {
  return this.at(x, y, z, yaw, () => {
    this.bx(0, 0, -0.4, w, 2.7, 1.9, c, { n: 'Desk' }); this.bx(0, 2.7, 0, w + 0.4, 0.3, 3, D, { n: 'DeskTop' });
    this.bx(0, 0, -0.4, w + 0.1, 0.4, 2, D, { ...F, n: 'DeskBase' }); for (const s of [-1, 1]) this.bx(s * w * 0.25, 0.7, 0.57, w * 0.4, 1.7, 0.08, tone(c, 0.86), { ...F, n: 'DeskPanel' }); this.bx(-w * 0.25, 1.9, 0.63, w * 0.16, 0.16, 0.08, D, { ...F, n: 'Handle' });
    this.bx(-w * 0.12, 3, 0.55, w * 0.42, 0.12, 0.9, G, { ...F, n: 'Keyboard' }); this.bx(w * 0.3, 3, 0.5, w * 0.16, 0.22, 0.8, tone(c), { ...F, n: 'Keypad' }); this.bx(w * 0.3, 3.2, 0.35, 0.3, 0.12, 0.3, this.C.hot || this.C.main, { ...F, n: 'Button' });
    this.bx(0, 3, -0.9, w - 0.6, 2.3, 0.35, D, { n: 'Screen' });
    this.box(-w / 2 + 0.5, 3.2, -0.72, w / 2 - 0.5, 5.1, -0.66, screen, { n: 'ScreenGlow', m: 'Neon', col: false, sh: false });
    const a = w - 1.2; this.decal('s', 0, 4.15, -0.62, a, 1.7, [{ t: 'rect', x: 0.2, y: 0.2, w: a * 0.34, h: 0.3, c: D }, { t: 'rect', x: 0.2, y: 0.7, w: a * 0.22, h: 0.12, c: D }, { t: 'rect', x: 0.2, y: 0.95, w: a * 0.28, h: 0.12, c: D }, { t: 'rect', x: 0.2, y: 1.2, w: a * 0.17, h: 0.12, c: D },
      ...[0.35, 0.8, 0.55, 1.05, 0.7, 0.9].map((h, k) => ({ t: 'rect', x: a * 0.42 + k * a * 0.05, y: 1.5 - h, w: a * 0.032, h, c: D })), { t: 'rect', x: a * 0.42, y: 1.52, w: a * 0.29, h: 0.05, c: D }, { t: 'ring', x: a - 0.95, y: 0.85, r: 0.62, w: 0.13, c: D }, { t: 'disc', x: a - 0.95, y: 0.85, r: 0.2, c: D }]);
    if (i) this.light([0, 4, 1.2], [0, 4, 1.2], screen, i, 12);
  });
};
/** Стеллаж с коробками; полное укрытие с просветами. */
P.shelf = function (x, y, z, yaw, { w = 10, h = 9, d = 3, c = this.C.main, box = W, n = 3 } = {}) {
  return this.at(x, y, z, yaw, () => {
    for (const s of [-1, 1]) for (const k of [-1, 1]) this.bx(s * (w / 2 - 0.2), 0, k * (d / 2 - 0.2), 0.4, h, 0.4, c, { n: 'ShelfPost' });
    for (let i = 0; i < n; i++) {
      const yy = 0.5 + i * (h - 0.8) / n; this.bx(0, yy, 0, w, 0.3, d, D, { n: 'ShelfDeck' }); this.bx(-w * 0.28, yy + 0.02, d / 2, w * 0.16, 0.26, 0.08, W, { ...F, n: 'ShelfTag' });
      let q = -w / 2 + 0.7; while (q < w / 2 - 1.6) { const bw = 1.4 + this.rand() * 1.6; if (this.rand() > 0.22 && q + bw < w / 2 - 0.5) this.bx(q + bw / 2, yy + 0.3, 0, bw, 1.1 + this.rand() * 0.9, d - 0.7, this.rand() > 0.72 ? c : box, { n: 'ShelfBox' }); q += bw + 0.25; }
    }
    const L = Math.hypot(w - 0.6, h - 1.4), a = Math.atan2(h - 1.4, w - 0.6) * 180 / Math.PI; for (const k of [-1, 1]) this.part('b', [0, h / 2, -d / 2 + 0.12], [L, 0.16, 0.1], tone(c, 0.7), { ...F, r: [0, 0, k * a], n: 'ShelfBrace' });
    for (const s of [-1, 1]) this.bx(s * (w / 2 - 0.2), h - 0.35, 0, 0.3, 0.3, d - 0.7, c, { ...F, n: 'ShelfTie' });
  });
};
/** Ряд шкафчиков/модулей вдоль x. */
P.lockers = function (x, y, z, yaw, { n = 5, w = 2.6, h = 8, d = 2.4, c = W, door = this.C.main, k = 3 } = {}) {
  return this.at(x, y, z, yaw, () => {
    const L = n * w; this.bx(0, 0, 0, L + 0.3, 0.6, d, D, { n: 'LockerBase' }); this.bx(0, 0.6, 0, L, h - 0.6, d, c, { n: 'Lockers' }); this.bx(0, h - 0.02, 0, L + 0.16, 0.22, d + 0.16, D, { ...F, n: 'LockerTop' });
    const tags = []; for (let i = 0; i < n; i++) { const q = -L / 2 + (i + 0.5) * w, paint = i % k === 1; if (i) this.bx(q - w / 2, 0.7, 0, 0.14, h - 0.9, d + 0.08, D, { n: 'LockerGap', col: false, sh: false });
      if (paint) this.bx(q, 1.2, 0, w - 0.5, h - 2, d + 0.16, door, { n: 'LockerDoor', col: false }); this.bx(q + w * 0.28, h * 0.46, 0, 0.2, 0.9, d + 0.3, D, { n: 'Handle', col: false, sh: false });
      for (let j = 0; j < 3; j++) this.bx(q - w * 0.06, h * 0.72 + j * 0.34, d / 2 + 0.05, w * 0.46, 0.13, 0.12, D, { ...F, n: 'Vent' });
      this.bx(q - w * 0.12, h * 0.6, d / 2 + 0.05, w * 0.26, 0.42, 0.1, i % 4 === 2 ? this.C.main : tone(paint ? door : c, 0.6), { ...F, n: 'LockerTag' }); }
  });
};
/** Серверная стойка с огоньками. */
P.rack = function (x, y, z, yaw, { w = 3.4, h = 9, d = 3.4, c = D, led = this.C.accent } = {}) {
  return this.at(x, y, z, yaw, () => {
    this.bx(0, 0, 0, w, h, d, c, { n: 'Rack' }); this.bx(0, h - 0.02, 0, w - 0.7, 0.35, d - 0.7, G, { ...F, n: 'RackVent' });
    for (const s of [-1, 1]) this.bx(s * (w / 2 - 0.12), 0.3, d / 2 + 0.05, 0.2, h - 0.5, 0.24, tone(c, 0.55), { ...F, n: 'RackRail' });
    for (let i = 0; i < 6; i++) this.bx(0, 0.9 + i * (h - 1.4) / 6, d / 2, w - 0.6, (h - 1.4) / 6 - 0.35, 0.16, i % 3 === 1 ? G : '#3a3d41', { n: 'RackUnit', col: false });
    for (let i = 0; i < 4; i++) this.bx(-w / 2 + 0.7, 1.4 + i * 1.9, d / 2 + 0.1, 0.5, 0.18, 0.1, led, { n: 'Led', m: 'Neon', col: false, sh: false });
    for (const i of [0, 3]) this.bx(w * 0.2, 1.25 + i * (h - 1.4) / 6, d / 2 + 0.09, w * 0.3, 0.3, 0.1, D, { ...F, n: 'RackGrille' }); for (const s of [-1, 1]) this.bx(s * (w / 2 + 0.01), h * 0.3, 0, 0.1, h * 0.5, d * 0.5, tone(c, 0.7), { ...F, n: 'RackSide' });
  });
};
/** Стол. */
P.table = function (x, y, z, yaw, { w = 7, d = 3.4, h = 3, c = W, leg = D } = {}) {
  return this.at(x, y, z, yaw, () => { this.bx(0, h - 0.4, 0, w, 0.4, d, c, { n: 'TableTop' }); this.bx(0, h - 0.32, 0, w + 0.08, 0.16, d + 0.08, leg, { ...F, n: 'TableEdge' });
    for (const s of [-1, 1]) { this.bx(s * (w / 2 - 0.7), 0, 0, 0.5, h - 0.4, d - 0.6, leg, { n: 'TableLeg' }); this.bx(s * (w / 2 - 0.7), 0, 0, 1, 0.2, d - 0.2, tone(leg), { ...F, n: 'TableFoot' }); }
    this.bx(0, h - 0.95, 0, w - 1.6, 0.5, 0.24, leg, { ...F, n: 'TableBeam' }); if (h >= 2.8 && w >= 6) { this.bx(w * 0.22, h - 1.3, d * 0.12, w * 0.24, 0.9, d * 0.6, tone(c, 0.86), { ...F, n: 'Drawer' }); this.bx(w * 0.22, h - 0.95, d * 0.42 + 0.05, w * 0.1, 0.12, 0.12, D, { ...F, n: 'Handle' }); } });
};
P.bench = function (x, y, z, yaw, { w = 8, c = this.C.main } = {}) {
  return this.at(x, y, z, yaw, () => { this.bx(0, 1.3, 0, w, 0.5, 2, c, { n: 'Bench' }); this.bx(0, 1.77, 0, w + 0.02, 0.06, 0.16, D, { ...F, n: 'BenchGap' }); this.bx(0, 0.5, 0, w - 2.2, 0.2, 0.3, D, { ...F, n: 'BenchBar' }); for (const s of [-1, 1]) { this.bx(s * (w / 2 - 1), 0, 0, 0.6, 1.3, 1.6, D, { n: 'BenchLeg' }); this.bx(s * (w / 2 - 0.2), 1.26, 0, 0.44, 0.58, 2.06, D, { ...F, n: 'BenchEnd' }); } });
};
/** Капсула/койка: скруглённая ванна с крышкой. */
P.pod = function (x, y, z, yaw, { l = 8, c = W, glow = this.C.accent, open = false } = {}) {
  return this.at(x, y, z, yaw, () => {
    this.bx(0, 0, 0, 3.2, 1, l - 1.5, D, { n: 'PodBase' }); this.rbox(-2, 1, -l / 2, 2, 2.9, l / 2, 0.9, c, 'z', { n: 'Pod' });
    this.box(-1.4, 2.85, -l / 2 + 1, 1.4, 2.98, l / 2 - 1, glow, { n: 'PodGlow', m: 'Neon', col: false, sh: false });
    for (const s of [-1, 1]) { this.bx(s * 1.98, 1.75, 0, 0.16, 0.34, l - 2.4, D, { ...F, n: 'PodRail' }); this.bx(0, 1.1, s * (l / 2 + 0.01), 2.1, 1.4, 0.1, tone(c), { ...F, n: 'PodCap' }); }
    this.bx(1.2, 0, -l / 2 - 0.7, 1.3, 3.7, 0.7, D, { ...F, n: 'PodPanel' }); this.bx(1.2, 2.6, -l / 2 - 0.32, 0.9, 0.7, 0.08, glow, { ...F, m: 'Neon', n: 'PodScreen' }); this.pipe([[-1.1, 0.5, -l / 2 - 0.9], [-1.1, 0.5, -l / 2 + 0.4]], 0.24, G, { ...F });
    if (open) this.part('b', [-2.7, 4.3, 0], [0.4, 3.6, l - 1], c, { r: [0, 0, 18], n: 'PodLid' });
    else this.cyl('z', 0, 2.8, 0, 1.55, l - 1.4, '#bfe6e4', { n: 'PodGlass', m: 'Glass', t: 0.6, sh: false });
    this.light([0, 3.6, 0], [0, 3.6, 0], glow, 0.35, 9);
  });
};
/** Колонна с цветным поясом и номером. */
P.column = function (x, y, z, { s = 3, h = 12, c = this.C.light, band = this.C.main, n = '' } = {}) {
  this.bx(x, y, z, s, h, s, c, { n: 'Column' }); this.bx(x, y, z, s + 0.24, 4, s + 0.24, band, { n: 'ColumnBand' });
  this.bx(x, y, z, s + 0.8, 0.4, s + 0.8, D, { ...F, n: 'ColumnFoot' }); this.bx(x, y + 4, z, s + 0.34, 0.24, s + 0.34, D, { ...F, n: 'ColumnRing' }); this.bx(x, y + h - 0.9, z, s + 0.5, 0.9, s + 0.5, D, { ...F, n: 'ColumnHead' });
  for (const a of [-1, 1]) for (const b of [-1, 1]) this.bx(x + a * s / 2, y + 0.4, z + b * s / 2, 0.34, 3.6, 0.34, D, { ...F, n: 'ColumnGuard' });
  if (n) for (const [f, dx, dz] of [['s', 0, 1], ['n', 0, -1], ['e', 1, 0], ['w', -1, 0]]) this.text(f, x + dx * (s / 2 + 0.03), y + h * 0.6, z + dz * (s / 2 + 0.03), s * 0.9, s * 0.8, n, D);
  return this;
};
/** Кондиционер/вентблок на крышу. */
P.hvac = function (x, y, z, yaw, { w = 8, h = 4, d = 6, c = W } = {}) {
  return this.at(x, y, z, yaw, () => { this.bx(0, 0, 0, w - 0.8, 0.5, d - 0.8, D, { n: 'HvacBase' }); this.bx(0, 0.5, 0, w, h, d, c, { n: 'Hvac' }); const r = Math.min(w * 0.22, d * 0.4); this.cyl('y', -w * 0.22, h + 0.7, 0, r, 0.5, D, { n: 'Fan' });
    this.cyl('y', -w * 0.22, h + 0.98, 0, r * 0.82, 0.1, G, { ...F, n: 'FanGuard' }); this.cyl('y', -w * 0.22, h + 1.03, 0, r * 0.3, 0.14, D, { ...F, n: 'FanHub' }); for (const a of [0, 60, 120]) this.part('b', [-w * 0.22, h + 1.04, 0], [r * 1.64, 0.08, 0.14], D, { ...F, r: [0, a, 0], n: 'FanGuard' });
    for (let i = 0; i < 4; i++) this.bx(w * 0.24, 1.1 + i * (h - 1.2) / 4, d / 2, w * 0.4, 0.3, 0.2, D, { n: 'Louver', col: false });
    this.bx(0, h + 0.36, 0, w + 0.12, 0.16, d + 0.12, tone(c), { ...F, n: 'HvacLip' }); this.bx(-w * 0.24, 1, d / 2, w * 0.36, h - 1.1, 0.1, tone(c, 0.88), { ...F, n: 'HvacDoor' }); this.bx(-w * 0.1, h * 0.5, d / 2 + 0.05, 0.2, 0.8, 0.16, D, { ...F, n: 'Handle' });
    this.bx(w * 0.26, h + 0.5, 0, w * 0.22, 0.5, d * 0.5, tone(c), { ...F, n: 'HvacBox' }); this.pipe([[w / 2 + 0.5, 0, -d * 0.25], [w / 2 + 0.5, h * 0.6, -d * 0.25], [w / 2 - 0.2, h * 0.6, -d * 0.25]], 0.28, G, { ...F }); });
};
/** Вентиляционный короб под потолком вдоль x. */
P.duct = function (x, y, z, yaw, { l = 20, w = 2.6, h = 2, c = G } = {}) {
  return this.at(x, y, z, yaw, () => { this.bx(0, 0, 0, l, h, w, c, { n: 'Duct', col: false }); const n = Math.round(l / 6); for (let i = 0; i <= n; i++) { this.bx(-l / 2 + i * l / n, -0.12, 0, 0.4, h + 0.24, w + 0.24, D, { n: 'DuctRing', col: false }); if (i < n && i % 2 === 0) { const q = -l / 2 + (i + 0.5) * l / n; this.bx(q, -0.08, 0, Math.min(3, l / n - 1.4), 0.12, w * 0.6, D, { ...F, n: 'DuctGrille' }); for (const k of [-0.18, 0, 0.18]) this.bx(q, -0.12, k * w, Math.min(2.7, l / n - 1.6), 0.08, w * 0.07, W, { ...F, n: 'DuctGrille' }); } } });
};
/** Антенная мачта. */
P.mast = function (x, y, z, { h = 26, c = D } = {}) {
  this.bx(x, y, z, 3, 1.4, 3, this.C.main, { n: 'MastBase' }); this.bx(x, y, z, 0.9, h * 0.55, 0.9, c, { n: 'Mast' }); this.bx(x, y + h * 0.55, z, 0.4, h * 0.45, 0.4, c, { n: 'Mast' });
  for (let i = 0; i < 3; i++) this.bx(x, y + h * (0.3 + i * 0.12), z, 4 - i, 0.25, 0.25, c, { n: 'MastArm', col: false });
  return this.neon(x - 0.35, y + h, z - 0.35, x + 0.35, y + h + 0.7, z + 0.35, '#ff3b30');
};
/** Погрузчик/ровер — крупное укрытие. */
P.rover = function (x, y, z, yaw, { c = W, a = this.C.main, n = '31' } = {}) {
  return this.at(x, y, z, yaw, () => {
    this.box(-6, 1.6, -3, 6, 3.2, 3, D, { n: 'Chassis' });
    for (const s of [-4, 0, 4]) for (const k of [-1, 1]) { this.cyl('z', s, 1.6, k * 3.2, 1.6, 1.5, '#17181a', { n: 'Wheel' }); this.cyl('z', s, 1.6, k * 3.95, 0.75, 0.2, a, { n: 'Hub', col: false }); }
    this.box(-6, 3.2, -3, 1.6, 7.4, 3, c, { n: 'Body' }); this.rbox(2, 3.2, -2.8, 6.4, 6.6, 2.8, 1.1, c, 'z', { n: 'Cab' });
    this.box(3, 4.6, -2.95, 5.6, 6, 2.95, D, { n: 'CabWindow', col: false }); this.box(-6.1, 3.2, -3.08, -5, 7.5, 3.08, a, { n: 'BodyBand', col: false });
    for (const k of [-1, 1]) { this.box(6.3, 3.9, k * 1.9 - 0.45, 6.5, 4.4, k * 1.9 + 0.45, '#fff4d6', { ...F, m: 'Neon', n: 'HeadLight' }); this.box(-6.18, 3.6, k * 2.3 - 0.4, -6.02, 4.1, k * 2.3 + 0.4, '#ff3b30', { ...F, m: 'Neon', n: 'TailLight' });
      this.box(-4.6, 3.35, k * 3.02 - 0.06, 1.2, 3.75, k * 3.02 + 0.06, a, { ...F, n: 'BodyStripe' }); this.box(1.1, 3.4, k * 3.02 - 0.05, 1.24, 7.2, k * 3.02 + 0.05, D, { ...F, n: 'BodySeam' }); this.box(-5.6, 2, k * 3 - 0.2, 5.6, 2.3, k * 3 + 0.2, G, { ...F, n: 'Step' }); }
    this.box(6.2, 1.9, -2.6, 6.8, 3, 2.6, D, { n: 'Bumper', col: false }); this.box(-4.6, 7.36, -2, 0.4, 7.6, 2, tone(c), { ...F, n: 'RoofPanel' }); this.box(6.36, 4.7, -1.7, 6.44, 6, 1.7, D, { ...F, n: 'WindShield' }); this.cyl('y', 0.9, 8.2, 2.2, 0.08, 1.8, D, { ...F, n: 'Antenna' });
    this.text('s', -1.8, 5.4, 3.03, 5, 2.6, n, D); this.text('n', -1.8, 5.4, -3.03, 5, 2.6, n, D);
  });
};
/** Ребристые трубы-аккумуляторы на фасаде: ряд вертикальных цилиндров. */
P.ribs = function (x, y, z, yaw, { n = 4, r = 1.1, h = 9, c = W } = {}) {
  return this.at(x, y, z, yaw, () => { for (let i = 0; i < n; i++) { const q = (i - (n - 1) / 2) * r * 2.1; this.cyl('y', q, h / 2, 0, r, h, c, { n: 'Rib' }); this.ball(q, h, 0, r, c, { n: 'Rib' }); this.ball(q, 0, 0, r, c, { n: 'Rib' }); } const L = n * r * 2.1 + 0.3; for (const f of [0.22, 0.78]) this.bx(0, h * f - 0.25, 0, L, 0.5, r * 2.12, D, { ...F, n: 'RibClamp' }); });
};
/** Скальное плато на фоне: широкие перекрывающиеся блоки близкой высоты с осыпью у подножия. */
P.mesa = function (x, z, { w = 60, d = 50, h = 50, c = '#6f7680', yaw = 0, n = 7 } = {}) {
  return this.at(x, 0, z, yaw, () => {
    for (let i = 0; i < n; i++) {
      const f = (i + 0.5) / n, e = Math.min(1, 0.45 + 2.2 * Math.min(f, 1 - f)), hh = h * e * (0.86 + 0.14 * this.rand()) + 6, ww = w / n * (2 + this.rand() * 0.8), dd = d * (0.6 + this.rand() * 0.4);
      const px = -w / 2 + w * f, pz = (this.rand() - 0.5) * d * 0.35, a = (this.rand() - 0.5) * 40, o = { m: 'Rock', n: 'Cliff', col: false, sh: false };
      this.part('b', [px, hh / 2 - 6, pz], [ww, hh, dd], shade(c, 0.95 + this.rand() * 0.1), { ...o, r: [0, a, 0] });
      this.part('w', [px, hh * 0.24 - 6, pz + dd * 0.5 + hh * 0.2], [ww * 0.95, hh * 0.48, hh * 0.5], shade(c, 0.9 + this.rand() * 0.08), { ...o, r: [0, a * 0.5 + 180, 0] });
    }
  });
};
