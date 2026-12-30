// props.js — реквизит из простых форм. Каждый метод: (x, y, z, yaw, опции); лицевая сторона смотрит на +z при yaw=0.
import { MapBuilder, shade } from './kit.js';
const P = MapBuilder.prototype;
const W = '#dfe1df', D = '#26282b', G = '#8d9296';

/** Маленький ящик с номером. w×h×d */
P.crate = function (x, y, z, yaw, { w = 4, h = 3.2, d = 3, c = W, n = '', tc = D, band } = {}) {
  return this.at(x, y, z, yaw, () => {
    this.bx(0, 0.25, 0, w, h - 0.25, d, c, { n: 'Crate' });
    this.bx(0, 0, 0, w - 0.6, 0.3, d - 0.6, D, { n: 'CrateBase', col: false });
    for (const s of [-1, 1]) this.bx(s * (w / 2 - 0.2), 0.2, 0, 0.5, h - 0.1, d + 0.12, band || D, { n: 'CrateEdge', col: false });
    this.bx(0, h * 0.62, 0, w - 0.9, 0.16, d + 0.08, D, { n: 'CrateSeam', col: false, sh: false });
    if (n) this.text('s', 0, h * 0.36, d / 2 + 0.02, w - 1.4, h * 0.4, n, tc);
  });
};
/** Контейнер: полное укрытие. l×h×d, огромный номер. */
P.container = function (x, y, z, yaw, { l = 14, h = 8, d = 7, c = W, n = '617', tc = D, hatch = true, end = D } = {}) {
  return this.at(x, y, z, yaw, () => {
    this.bx(0, 0.5, 0, l, h - 0.5, d, c, { n: 'Container' });
    this.bx(0, 0, 0, l - 1, 0.5, d - 1, D, { n: 'ContainerBase' });
    for (const s of [-1, 1]) for (const k of [-1, 1]) this.bx(s * (l / 2 - 0.45), 0.3, k * (d / 2 - 0.45), 1.1, h - 0.1, 1.1, end, { n: 'ContainerPost', col: false });
    for (const k of [-1, 1]) this.bx(0, h - 0.6, k * (d / 2 - 0.1), l - 2, 0.45, 0.4, end, { n: 'ContainerRail', col: false });
    for (const [f, k] of [['s', 1], ['n', -1]]) {
      this.text(f, k * -l * 0.12, h * 0.5, k * (d / 2 + 0.02), Math.min(l * 0.62, h * 1.3), h * 0.52, n, tc);
      if (hatch) this.hatch(f, k * l * 0.34, h * 0.24, k * (d / 2 + 0.02), l * 0.2, h * 0.22, { c: tc, step: 1 });
    }
  });
};
/** Стопка паллет/кассет — половинное укрытие. */
P.stack = function (x, y, z, yaw, { w = 5, d = 4, n = 4, c = this.C.main } = {}) {
  return this.at(x, y, z, yaw, () => { for (let i = 0; i < n; i++) { this.bx(0, i * 0.95, 0, w, 0.7, d, i % 2 ? D : c, { n: 'Pallet' }); this.bx(0, i * 0.95 + 0.7, 0, w - 1, 0.25, d - 1, D, { n: 'PalletGap', col: false }); } });
};
/** Бетонный барьер 4 studs — половинное укрытие. */
P.barrier = function (x, y, z, yaw, { l = 9, h = 4, c = W, hc = D, bg } = {}) {
  return this.at(x, y, z, yaw, () => {
    this.bx(0, 0, 0, l, h, 1.6, c, { n: 'Barrier' }); this.bx(0, 0, 0, l + 0.2, 0.9, 2.6, D, { n: 'BarrierFoot' });
    for (const [f, k] of [['s', 1], ['n', -1]]) this.hatch(f, 0, h * 0.62, k * 0.82, l - 1, 1.5, { c: hc, bg, step: 1.5 });
  });
};
/** Вертикальный бак. */
P.tank = function (x, y, z, { r = 6, h = 16, c = this.C.main, band = D, leg = 1.5, n = '', nc = D, face = 's', cap = true } = {}) {
  return this.at(x, y, z, 0, () => {
    if (leg) { this.cyl('y', 0, leg / 2, 0, r * 0.8, leg, D, { n: 'TankBase' }); this.cyl('y', 0, leg - 0.15, 0, r * 1.06, 0.5, band, { n: 'TankRing' }); }
    this.cyl('y', 0, leg + (h - leg) / 2, 0, r, h - leg, c, { n: 'Tank' });
    this.cyl('y', 0, leg + (h - leg) * 0.72, 0, r * 1.03, 0.6, band, { n: 'TankRing' });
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
    for (const s of [-1, 1]) { this.cyl('x', s * l / 2, r + lift, 0, r * 0.82, 1.4, band, { n: 'TankCap' }); this.cyl('x', s * l * 0.28, r + lift, 0, r * 1.05, 0.7, band, { n: 'TankRing' }); this.bx(s * l * 0.28, 0, 0, 1.4, lift + r * 0.5, r * 1.7, D, { n: 'TankLeg' }); }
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
    if (n) this.text('s', -1.4, 0.55, 2.52, 3.5, 0.8, n, this.C.light);
  });
};
/** Пульт со светящимся экраном. */
P.console = function (x, y, z, yaw, { w = 7, c = W, screen = '#7dffb0', i = 0.35 } = {}) {
  return this.at(x, y, z, yaw, () => {
    this.bx(0, 0, -0.4, w, 2.7, 1.9, c, { n: 'Desk' }); this.bx(0, 2.7, 0, w + 0.4, 0.3, 3, D, { n: 'DeskTop' });
    this.bx(0, 3, -0.9, w - 0.6, 2.3, 0.35, D, { n: 'Screen' });
    this.box(-w / 2 + 0.5, 3.2, -0.72, w / 2 - 0.5, 5.1, -0.66, screen, { n: 'ScreenGlow', m: 'Neon', col: false, sh: false });
    this.decal('s', 0, 4.15, -0.62, w - 1.2, 1.7, [{ t: 'rect', x: 0.2, y: 0.2, w: w * 0.34, h: 0.3, c: D }, { t: 'rect', x: 0.2, y: 0.7, w: w * 0.22, h: 0.16, c: D }, { t: 'rect', x: 0.2, y: 1.05, w: w * 0.28, h: 0.16, c: D }, { t: 'ring', x: w - 2.3, y: 0.85, r: 0.6, w: 0.14, c: D }]);
    if (i) this.light([0, 4, 1.2], [0, 4, 1.2], screen, i, 12);
  });
};
/** Стеллаж с коробками; полное укрытие с просветами. */
P.shelf = function (x, y, z, yaw, { w = 10, h = 9, d = 3, c = this.C.main, box = W, n = 3 } = {}) {
  return this.at(x, y, z, yaw, () => {
    for (const s of [-1, 1]) for (const k of [-1, 1]) this.bx(s * (w / 2 - 0.2), 0, k * (d / 2 - 0.2), 0.4, h, 0.4, c, { n: 'ShelfPost' });
    for (let i = 0; i < n; i++) {
      const yy = 0.5 + i * (h - 0.8) / n; this.bx(0, yy, 0, w, 0.3, d, D, { n: 'ShelfDeck' });
      let q = -w / 2 + 0.7; while (q < w / 2 - 1.6) { const bw = 1.4 + this.rand() * 1.6; if (this.rand() > 0.22 && q + bw < w / 2 - 0.5) this.bx(q + bw / 2, yy + 0.3, 0, bw, 1.1 + this.rand() * 0.9, d - 0.7, this.rand() > 0.72 ? c : box, { n: 'ShelfBox' }); q += bw + 0.25; }
    }
  });
};
/** Ряд шкафчиков/модулей вдоль x. */
P.lockers = function (x, y, z, yaw, { n = 5, w = 2.6, h = 8, d = 2.4, c = W, door = this.C.main, k = 3 } = {}) {
  return this.at(x, y, z, yaw, () => {
    const L = n * w; this.bx(0, 0, 0, L + 0.3, 0.6, d, D, { n: 'LockerBase' }); this.bx(0, 0.6, 0, L, h - 0.6, d, c, { n: 'Lockers' });
    for (let i = 0; i < n; i++) { const q = -L / 2 + (i + 0.5) * w; if (i) this.bx(q - w / 2, 0.7, 0, 0.14, h - 0.9, d + 0.08, D, { n: 'LockerGap', col: false, sh: false });
      if (i % k === 1) this.bx(q, 1.2, 0, w - 0.5, h - 2, d + 0.16, door, { n: 'LockerDoor', col: false }); this.bx(q + w * 0.28, h * 0.5, 0, 0.2, 0.9, d + 0.3, D, { n: 'Handle', col: false, sh: false }); }
  });
};
/** Серверная стойка с огоньками. */
P.rack = function (x, y, z, yaw, { w = 3.4, h = 9, d = 3.4, c = D, led = this.C.accent } = {}) {
  return this.at(x, y, z, yaw, () => {
    this.bx(0, 0, 0, w, h, d, c, { n: 'Rack' });
    for (let i = 0; i < 6; i++) this.bx(0, 0.9 + i * (h - 1.4) / 6, d / 2, w - 0.6, (h - 1.4) / 6 - 0.35, 0.16, i % 3 === 1 ? G : '#3a3d41', { n: 'RackUnit', col: false });
    for (let i = 0; i < 4; i++) this.bx(-w / 2 + 0.7, 1.4 + i * 1.9, d / 2 + 0.1, 0.5, 0.18, 0.1, led, { n: 'Led', m: 'Neon', col: false, sh: false });
  });
};
/** Стол. */
P.table = function (x, y, z, yaw, { w = 7, d = 3.4, h = 3, c = W, leg = D } = {}) {
  return this.at(x, y, z, yaw, () => { this.bx(0, h - 0.4, 0, w, 0.4, d, c, { n: 'TableTop' }); for (const s of [-1, 1]) this.bx(s * (w / 2 - 0.7), 0, 0, 0.5, h - 0.4, d - 0.6, leg, { n: 'TableLeg' }); });
};
P.bench = function (x, y, z, yaw, { w = 8, c = this.C.main } = {}) {
  return this.at(x, y, z, yaw, () => { this.bx(0, 1.3, 0, w, 0.5, 2, c, { n: 'Bench' }); for (const s of [-1, 1]) this.bx(s * (w / 2 - 1), 0, 0, 0.6, 1.3, 1.6, D, { n: 'BenchLeg' }); });
};
/** Капсула/койка: скруглённая ванна с крышкой. */
P.pod = function (x, y, z, yaw, { l = 8, c = W, glow = this.C.accent, open = false } = {}) {
  return this.at(x, y, z, yaw, () => {
    this.bx(0, 0, 0, 3.2, 1, l - 1.5, D, { n: 'PodBase' }); this.rbox(-2, 1, -l / 2, 2, 2.9, l / 2, 0.9, c, 'z', { n: 'Pod' });
    this.box(-1.4, 2.85, -l / 2 + 1, 1.4, 2.98, l / 2 - 1, glow, { n: 'PodGlow', m: 'Neon', col: false, sh: false });
    if (open) this.part('b', [-2.7, 4.3, 0], [0.4, 3.6, l - 1], c, { r: [0, 0, 18], n: 'PodLid' });
    else this.cyl('z', 0, 2.8, 0, 1.55, l - 1.4, '#bfe6e4', { n: 'PodGlass', m: 'Glass', t: 0.6, sh: false });
    this.light([0, 3.6, 0], [0, 3.6, 0], glow, 0.35, 9);
  });
};
/** Колонна с цветным поясом и номером. */
P.column = function (x, y, z, { s = 3, h = 12, c = this.C.light, band = this.C.main, n = '' } = {}) {
  this.bx(x, y, z, s, h, s, c, { n: 'Column' }); this.bx(x, y, z, s + 0.24, 4, s + 0.24, band, { n: 'ColumnBand' });
  if (n) for (const [f, dx, dz] of [['s', 0, 1], ['n', 0, -1], ['e', 1, 0], ['w', -1, 0]]) this.text(f, x + dx * (s / 2 + 0.03), y + h * 0.6, z + dz * (s / 2 + 0.03), s * 0.9, s * 0.8, n, D);
  return this;
};
/** Кондиционер/вентблок на крышу. */
P.hvac = function (x, y, z, yaw, { w = 8, h = 4, d = 6, c = W } = {}) {
  return this.at(x, y, z, yaw, () => { this.bx(0, 0, 0, w - 0.8, 0.5, d - 0.8, D, { n: 'HvacBase' }); this.bx(0, 0.5, 0, w, h, d, c, { n: 'Hvac' }); this.cyl('y', -w * 0.22, h + 0.7, 0, Math.min(w * 0.22, d * 0.4), 0.5, D, { n: 'Fan' });
    for (let i = 0; i < 4; i++) this.bx(w * 0.24, 1.1 + i * (h - 1.2) / 4, d / 2, w * 0.4, 0.3, 0.2, D, { n: 'Louver', col: false }); });
};
/** Вентиляционный короб под потолком вдоль x. */
P.duct = function (x, y, z, yaw, { l = 20, w = 2.6, h = 2, c = G } = {}) {
  return this.at(x, y, z, yaw, () => { this.bx(0, 0, 0, l, h, w, c, { n: 'Duct', col: false }); const n = Math.round(l / 6); for (let i = 0; i <= n; i++) this.bx(-l / 2 + i * l / n, -0.12, 0, 0.4, h + 0.24, w + 0.24, D, { n: 'DuctRing', col: false }); });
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
    this.text('s', -1.8, 5.4, 3.03, 5, 2.6, n, D); this.text('n', -1.8, 5.4, -3.03, 5, 2.6, n, D);
  });
};
/** Ребристые трубы-аккумуляторы на фасаде: ряд вертикальных цилиндров. */
P.ribs = function (x, y, z, yaw, { n = 4, r = 1.1, h = 9, c = W } = {}) {
  return this.at(x, y, z, yaw, () => { for (let i = 0; i < n; i++) { const q = (i - (n - 1) / 2) * r * 2.1; this.cyl('y', q, h / 2, 0, r, h, c, { n: 'Rib' }); this.ball(q, h, 0, r, c, { n: 'Rib' }); this.ball(q, 0, 0, r, c, { n: 'Rib' }); } });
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
