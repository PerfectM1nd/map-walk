// DEPOT 14 — ремонтное депо. Схема «ангар + сервисный тоннель под ним»: высокий сквозной ангар, два ремонтных крыла, внизу яма и тоннели.
import { MapBuilder } from '../kit.js';
export const id = 'depot-14', name = 'Depot 14', color = '#e5281e';

const DEG = 180 / Math.PI;

export function make() {
  const C = { main: '#e5281e', dark: '#25272a', light: '#e2e3e0', mid: '#8d9296', accent: '#c6e010', deep: '#8f1410', floor: '#d5d6d3', ceil: '#d3d5d2', roof: '#b4b9ba', line: '#a3a7a8', glass: '#a9c3cc', cut: '#1b1c1f' };
  const shell = '#e3e5e2', Wh = '#eceeeb';
  const M = new MapBuilder({
    id, name, colors: C, onMain: '#ffffff', players: '8–12', size: [168, 108, 37],
    desc: 'Ремонтное депо. Высокий сквозной ангар с красной лестничной башней, по бокам два крыла мастерских, а под полом смотровая яма и тоннели с выездом наружу.',
    bounds: [-124, -92, 124, 98], planH: 178, planTilt: [0, 78], planCenter: [0, -2],
    ext: { c: C.main, lo: C.dark, loH: 2.4 }, parapet: 1.4, roofGrid: 14, seam: 14,
    walk: { p: [-9, 0, 76], yaw: 0 }, // откуда начинается прогулка в просмотрщике
    levels: [{ name: 'Тоннели', y: -14, cut: -4.5, h: 150, tilt: 56, center: [20, 2] }, { name: '1 этаж', y: 0, cut: 9.5 }, { name: '2 этаж', y: 14, cut: 23.2 }],
    view: { eye: [-54, 64, 172], look: [-8, 11, 8] },
    env: { sky: ['#6f8fa6', '#cfd9dc', '#a7b0b2'], fog: { c: '#c3ced2', d: 0.003 }, hemi: ['#e4edf5', '#a7a49c', 1.9], sun: { c: '#fff4e2', i: 3.3, dir: [-0.42, 0.72, 0.62] }, planet: { dir: [0.55, 0.36, -0.9], size: 0.24, c: '#9b9dbb', c2: '#dcc9cc' }, exposure: 1.15, bloom: 0.24, gain: 0.66 },
  });
  const L = (o) => ({ c: '#ffffff', i: 1.5, n: 2, amb: 0.44, haze: '#d6dadb', hd: 0.004, ...o });
  const RED = (o) => ({ c: '#ff3a28', i: 1.5, n: 2, amb: 0.3, haze: '#5a0f0b', hd: 0.016, ...o });
  const pale = { c: shell, lo: null, loH: 0 }, y = 14, b = -14;

  // ── местные формы ──────────────────────────────────────────────
  /** Брусок между двумя точками. */
  const bar = (p, q, w, h, c, o = {}) => { const d = q.map((v, i) => v - p[i]), H = Math.hypot(d[0], d[2]); return M.part('b', p.map((v, i) => (v + q[i]) / 2), [w, h, Math.hypot(H, d[1])], c, { ...o, r: [-Math.atan2(d[1], H) * DEG, Math.atan2(d[0], d[2]) * DEG, 0] }); };
  /** Наклонная плита вдоль x: верхняя грань идёт от (x0,y0) к (x1,y1), x0<x1. t0..t1 — доля длины, up — подъём над гранью. */
  const slab = (S, z0, z1, th, up, c, o = {}, t0 = 0, t1 = 1) => {
    const [x0, y0, x1, y1] = S, a = Math.atan2(y1 - y0, x1 - x0), t = (t0 + t1) / 2, k = up - th / 2;
    return M.part('b', [x0 + (x1 - x0) * t - Math.sin(a) * k, y0 + (y1 - y0) * t + Math.cos(a) * k, (z0 + z1) / 2], [Math.hypot(x1 - x0, y1 - y0) * (t1 - t0), th, z1 - z0], c, { ...o, r: [0, 0, a * DEG] });
  };
  /** Транспортный кофр со скруглёнными рёбрами: фирменное укрытие депо. */
  const cask = (x, yy, z, yaw, { l = 7, n = '', c = Wh, a = C.main } = {}) => M.at(x, yy, z, yaw, () => {
    M.rbox(-l / 2, 0, -2.1, l / 2, 4.3, 2.1, 1.2, c, 'x', { n: 'Cask' });
    for (const s of [-1, 1]) { M.box(s * l * 0.3 - 0.45, 0, -2.18, s * l * 0.3 + 0.45, 4.38, 2.18, C.dark, { n: 'CaskBelt', col: false }); M.bx(s * l * 0.3, 1.7, 0, 0.6, 1, 4.56, a, { n: 'CaskLock', col: false, sh: false }); M.bx(s * (l / 2 + 0.02), 1.55, 0, 0.12, 1.3, 2, C.dark, { ...SM, n: 'CaskGrip' }); M.bx(s * (l / 2 + 0.1), 2.05, 0, 0.16, 0.3, 1.5, c, { ...SM, n: 'CaskHandle' }); }
    if (n) M.text('s', 0, 2.35, 2.12, l * 0.42, 1.7, n, C.dark);
  });
  /** Ремонтная рука. */
  const arm = (x, yy, z, yaw, { c = C.main, h = 6 } = {}) => M.at(x, yy, z, yaw, () => {
    M.cyl('y', 0, 0.7, 0, 1.9, 1.4, C.dark, { n: 'ArmBase' }); M.bx(0, 1.4, 0, 2, h - 1, 2, c, { n: 'ArmPost' }); M.cyl('x', 0, h, 0, 1.5, 3, C.dark, { n: 'ArmJoint' });
    const t = M.tf.at(-1); const w = (p) => M._w(p), q = (p1, p2, ww, hh, cc) => { M.tf.push({ x: 0, y: 0, z: 0, yaw: 0 }); bar(w2(p1), w2(p2), ww, hh, cc, { n: 'Arm' }); M.tf.pop(); }; const w2 = (p) => { M.tf.push(t); const r = w(p); M.tf.pop(); return r; };
    q([0, h, 0], [0, h + 6.4, 3.4], 1.4, 2, c); M.cyl('x', 0, h + 6.4, 3.4, 1.2, 2.4, C.dark, { n: 'ArmJoint', col: false }); q([0, h + 6.4, 3.4], [0, h + 2.4, 8.6], 1.1, 1.5, Wh); M.bx(0, h + 1.2, 8.6, 1.6, 1.4, 1.6, C.dark, { n: 'ArmHead', col: false }); M.neon(-0.4, h + 1, 8.2, 0.4, h + 1.2, 9, '#fff3d8', 0);
  });
  /** Номерная табличка: белая плашка с крупной цифрой. */
  const plate = (face, at, a, yy, w, h, s, c = C.main, bg = Wh) => { const k = face === 'n' || face === 'w' ? -1 : 1; M.panel(face, at, a - w / 2, a + w / 2, yy, yy + h, bg, { d: 0.18 }); return face === 'n' || face === 's' ? M.text(face, a, yy + h / 2, at + k * 0.2, w * 0.94, h * 0.94, s, c) : M.text(face, at + k * 0.2, yy + h / 2, a, w * 0.94, h * 0.94, s, c); };
  const SM = { col: false, sh: false }, steel = '#c9cbc8'; // мелочь: без коллизии и тени
  const barrel = (x, yy, z, c = C.main) => { M.cyl('y', x, yy + 1.7, z, 1.15, 3.4, c, { n: 'Barrel' }); for (const h of [1.15, 2.3]) M.cyl('y', x, yy + h, z, 1.22, 0.24, C.dark, { ...SM, n: 'BarrelRing' }); M.cyl('y', x + 0.4, yy + 3.42, z, 0.24, 0.16, C.dark, { ...SM, n: 'BarrelCap' }); };
  /** Щит с дверцами и светодиодами; up — короб кабеля вверх. */
  const board = (face, at, a, yy, { w = 6, h = 4.4, n = 3, c = '#6a6d72', led = C.accent, up = 0 } = {}) => M.on(face, at, a, yy, () => {
    M.bx(0, 0, 0.3, w, h, 0.64, C.dark, { ...SM, n: 'Board' }); if (up) M.bx(0, h, 0.3, 1.3, up, 0.5, C.dark, { ...SM, n: 'BoardConduit' });
    for (let i = 0; i < n; i++) { const k = (w - 0.4) / n, q = (i - (n - 1) / 2) * k; M.bx(q, 0.3, 0.64, k - 0.2, h - 0.6, 0.16, c, { ...SM, n: 'BoardDoor' }); M.bx(q, h - 1.05, 0.72, k * 0.5, 0.26, 0.12, Array.isArray(led) ? led[i % led.length] : led, { ...SM, m: 'Neon', n: 'Led' }); }
  });
  /** Трап в полу: рама и три прута вдоль. */
  const trench = (x, yy, z, yaw, l, w = 1.4) => M.at(x, yy, z, yaw, () => { M.box(-l / 2, -0.1, -w / 2, l / 2, 0.05, w / 2, C.dark, { ...SM, n: 'Drain' }); for (const k of [-1, 0, 1]) M.box(-l / 2 + 0.25, -0.05, k * w * 0.28 - w * 0.09, l / 2 - 0.25, 0.09, k * w * 0.28 + w * 0.09, C.mid, { ...SM, n: 'DrainBar' }); });
  /** Инструмент на щите в плоскости стены: ключи, молотки, отвёртки. Вызывать внутри M.on. */
  const tools = (n, w, h) => { for (let i = 0; i < n; i++) { const q = (i - (n - 1) / 2) * w / n, o = { ...SM, n: 'Tool' };
    if (i % 3 === 0) { M.bx(q, 0.5, 0.1, 0.3, h * 0.48, 0.18, steel, o); M.cyl('z', q, 0.5 + h * 0.48 + 0.2, 0.1, 0.42, 0.18, steel, o); }
    if (i % 3 === 1) { M.bx(q, 0.5, 0.1, 0.24, h * 0.56, 0.18, C.accent, o); M.bx(q, 0.5 + h * 0.52, 0.16, 1.05, 0.46, 0.34, steel, o); }
    if (i % 3 === 2) { M.bx(q, 0.5, 0.1, 0.16, h * 0.42, 0.16, steel, o); M.bx(q, 0.5 + h * 0.4, 0.16, 0.42, 1, 0.32, C.main, o); } } };
  const pegs = (face, at, a, yy, { w = 8, h = 3.4, n = 6 } = {}) => M.on(face, at, a, yy, () => { M.bx(0, 0, 0.04, w, h, 0.18, C.dark, { ...SM, n: 'PegBoard' }); M.at(0, 0, 0.1, 0, () => tools(n, w, h)); });
  /** Мелочь на верстаке: ключ, ящик с ручкой, тиски. */
  const wrench = (x, yy, z, yaw) => M.at(x, yy, z, yaw, () => { M.bx(0, 0, 0, 1.4, 0.14, 0.24, steel, { ...SM, n: 'Wrench' }); M.cyl('y', 0.8, 0.07, 0, 0.32, 0.14, steel, { ...SM, n: 'Wrench' }); });
  const toolbox = (x, yy, z, yaw, c = C.main) => M.at(x, yy, z, yaw, () => { M.bx(0, 0, 0, 2.2, 0.95, 1.1, c, { ...SM, n: 'Toolbox' }); M.bx(0, 0.6, 0, 2.3, 0.14, 1.2, C.dark, { ...SM, n: 'ToolboxSeam' }); M.bx(0, 0.95, 0, 1.1, 0.34, 0.22, C.dark, { ...SM, n: 'ToolboxHandle' }); });
  const vise = (x, yy, z, yaw) => M.at(x, yy, z, yaw, () => { M.bx(0, 0, 0, 0.9, 0.5, 0.9, C.dark, { ...SM, n: 'Vise' }); for (const k of [-1, 1]) M.bx(k * 0.42, 0.5, 0, 0.36, 0.6, 1.1, C.main, { ...SM, n: 'ViseJaw' }); M.cyl('x', 0.9, 0.72, 0, 0.12, 0.9, steel, { ...SM, n: 'ViseScrew' }); });
  /** Тележка с инструментом: ящики спереди, ключ и банка сверху. */
  const toolcart = (x, yy, z, yaw, c = C.main) => M.at(x, yy, z, yaw, () => {
    for (const s of [-1, 1]) M.cyl('z', s * 1.3, 0.35, 0, 0.35, 2, C.dark, { ...SM, n: 'CartWheel' }); M.bx(0, 0.6, 0, 3.8, 2.7, 2.2, c, { n: 'ToolCart' }); M.bx(0, 3.26, 0, 4, 0.24, 2.4, C.dark, { ...SM, n: 'ToolCartTop' });
    for (let i = 0; i < 3; i++) M.bx(0, 1.1 + i * 0.8, 1.12, 3.2, 0.18, 0.2, C.dark, { ...SM, n: 'Handle' }); M.bx(-2.05, 2.5, 0, 0.36, 0.3, 1.8, C.mid, { ...SM, n: 'CartHandle' }); wrench(-0.6, 3.5, 0.3, 24); M.cyl('y', 1.2, 3.85, -0.4, 0.34, 0.7, Wh, { ...SM, n: 'Can' });
  });
  /** Терминал диагностики: стойка и наклонный экран. */
  const kiosk = (x, yy, z, yaw, glow = '#a5bc12') => M.at(x, yy, z, yaw, () => { M.bx(0, 0, 0, 1.8, 0.3, 1.7, C.dark, { ...SM, n: 'KioskBase' }); M.bx(0, 0.3, -0.3, 0.8, 3, 0.7, Wh, { n: 'Kiosk' }); M.part('b', [0, 3.9, 0], [3, 1.9, 0.5], C.dark, { ...SM, r: [-20, 0, 0], n: 'KioskHead' }); M.part('b', [0, 3.99, 0.25], [2.6, 1.5, 0.1], glow, { ...SM, m: 'Neon', r: [-20, 0, 0], n: 'KioskGlow' }); for (const [q, v, w] of [[-0.55, 0.42, 1.1], [-0.3, 0.05, 1.6], [-0.45, -0.32, 1.3], [0.85, 0.24, 0.5]]) M.part('b', [q, 4.02 + v * 0.94, 0.31 - v * 0.342], [w, 0.17, 0.08], C.dark, { ...SM, r: [-20, 0, 0], n: 'KioskLine' }); });
  /** Кабель по точкам [x, y, z], сегменты вдоль осей. */
  const cable = (pts, c = C.dark, r = 0.15) => M.pipe(pts, r, c, { ...SM, n: 'Cable' });
  /** Настольный монитор со строками на экране: пустой светящийся лист читается лампой. */
  const display = (x, yy, z, yaw, o) => { M.monitor(x, yy, z, yaw, o); M.at(x, yy, z, yaw, () => { for (const [q, h, w] of [[-0.45, 1.68, 1], [-0.25, 1.36, 1.4], [-0.5, 1.04, 0.9]]) M.bx(q, h, 0.13, w, 0.14, 0.06, C.dark, { ...SM, n: 'MonitorLine' }); }); };
  /** Дверца технички в глухом объёме. */
  const closet = (face, at, a, yy, { w = 3.6, h = 6.6, c = Wh, s = '' } = {}) => M.on(face, at, a, yy, () => { M.bx(0, 0, 0.05, w, h, 0.18, C.dark, { ...SM, n: 'ClosetFrame' }); M.bx(0, 0.25, 0.13, w - 0.5, h - 0.5, 0.18, c, { ...SM, n: 'ClosetDoor' }); for (const q of [0.9, 1.4]) M.bx(0, q, 0.22, w - 1.4, 0.2, 0.1, C.dark, { ...SM, n: 'ClosetVent' }); M.bx(w * 0.3, h * 0.46, 0.28, 0.2, 0.9, 0.22, C.dark, { ...SM, n: 'Handle' }); if (s) M.mark('s', -0.1, h * 0.76, 0.24, { w: w - 1.2, h: 1.1, s, v: 1 }); });
  /** Вешалка: куртки, с long — комбинезоны. yy — высота перекладины. */
  const coats = (face, at, a, yy, { n = 3, c = [C.main, C.dark, Wh], long = false } = {}) => M.on(face, at, a, yy, () => { M.bx(0, 0, 0.35, n * 2 + 0.4, 0.2, 0.7, C.dark, { ...SM, n: 'CoatRail' }); for (let i = 0; i < n; i++) { const q = (i - (n - 1) / 2) * 2, k = c[i % c.length]; M.bx(q, -2.4, 0.42, 1.15, 2.45, 0.56, k, { ...SM, n: 'Coat' }); M.bx(q, -2, 0.42, 1.75, 1.8, 0.38, k, { ...SM, n: 'CoatSleeve' }); if (long) M.bx(q, -4.5, 0.42, 1.05, 2.15, 0.46, k, { ...SM, n: 'CoatLegs' }); } });
  /** Подвесной указатель с кодом с двух сторон, без стрелки. */
  const sign = (x, yy, z, yaw, s, { w = 6, h = 1.7, drop = 1.3 } = {}) => M.at(x, yy - drop - h, z, yaw, () => { M.bx(0, 0, 0, w, h, 0.3, C.main, { ...SM, n: 'HangSign' }); for (const k of [-1, 1]) M.bx(k * w * 0.36, h, 0, 0.14, drop, 0.14, C.dark, { ...SM, n: 'Hanger' }); for (const [f, k] of [['s', 1], ['n', -1]]) M.mark(f, 0, h / 2, k * 0.17, { w: w - 1, h: h - 0.4, s, c: Wh, v: 1 }); });
  /** Стопка колёс с диском сверху. */
  const tyres = (x, yy, z, n) => { for (let i = 0; i < n; i++) M.cyl('y', x, yy + 0.72 + i * 1.48, z, i % 2 ? 1.8 : 1.9, 1.44, i % 2 ? '#1c1d20' : '#33363a', { n: 'Tyre' }); M.cyl('y', x, yy + n * 1.48, z, 1.05, 0.12, C.mid, { ...SM, n: 'TyreRim' }); M.cyl('y', x, yy + n * 1.48 + 0.06, z, 0.4, 0.12, C.main, { ...SM, n: 'TyreHub' }); };
  /** Вентилятор в стене с подсветкой за лопастями. */
  const wallfan = (face, at, a, yy, r = 2.6, glow = '#ff5a44') => M.on(face, at, a, yy + r, () => { M.bx(0, -r - 0.4, 0.2, r * 2 + 0.8, r * 2 + 0.8, 0.42, C.dark, { ...SM, n: 'FanFrame' }); M.cyl('z', 0, 0, 0.42, r, 0.1, glow, { ...SM, m: 'Neon', n: 'FanGlow' }); for (const q of [15, 75, 135]) M.part('b', [0, 0, 0.55], [r * 1.94, r * 0.34, 0.2], C.dark, { ...SM, r: [0, 0, q], n: 'FanBlade' }); M.cyl('z', 0, 0, 0.64, r * 0.3, 0.36, C.main, { ...SM, n: 'FanHub' }); });
  /** Ровер из общего набора плюс крепление бампера (без него бампер висит). */
  const rover = (x, yy, z, yaw, o) => { M.rover(x, yy, z, yaw, o); M.at(x, yy, z, yaw, () => M.box(5.9, 2, -1.2, 6.3, 2.9, 1.2, C.dark, { ...SM, n: 'BumperMount' })); };
  /** Продольный короб под потолком со световой щелью вдоль стороны s ('n' | 's'). top — потолок. */
  const cove = (x0, z0, x1, z1, top, s, { h = 1, c = '#2c2a2d', glow = '#ff4a36' } = {}) => { M.box(x0, top - h, z0, x1, top, z1, c, { n: 'Cove', col: false }); const z = s === 's' ? z1 : z0, k = s === 's' ? 1 : -1; M.box(x0 + 0.5, top - h + 0.2, z - k * 0.05, x1 - 0.5, top - h + 0.42, z + k * 0.1, glow, { ...SM, m: 'Neon', n: 'CoveGlow' }); };
  /** Лужа: три плоских пятна. */
  const puddle = (x, yy, z, r = 1.6, c = '#17161a') => { for (const [a, k, q] of [[0, 0, 1], [0.8, 0.35, 0.62], [-0.7, -0.5, 0.5]]) M.cyl('y', x + a * r, yy + 0.02, z + k * r, r * q, 0.1, c, { ...SM, n: 'Puddle' }); };

  /** Световой короб с надписью: в красных комнатах краска на стене сливается, а светлый экран виден. arrow — стрелка вправо. */
  const lightbox = (face, at, a, yy, w, h, s, { arrow = false } = {}) => M.on(face, at, a, yy, () => {
    M.bx(0, 0, 0.16, w, h, 0.34, '#1d1c1e', { ...SM, n: 'LightBox' }); M.box(-w / 2 + 0.18, 0.18, 0.3, w / 2 - 0.18, h - 0.18, 0.4, '#ffe6df', { ...SM, m: 'Neon', n: 'ScreenGlow' });
    if (arrow) M.mark('s', 0, h / 2, 0.42, { w: w - 1, h: h - 0.8, s, c: '#1d1c1e', v: 2 }); else M.text('s', 0, h / 2, 0.42, w - 0.8, h - 0.7, s, '#1d1c1e', { f: 'wide' });
  });

  // ── подвал: всё утоплено в тёмно-красном ──
  const deepW = { c: '#b5473d', lo: '#4f4648', loH: 3.4, hi: '#3a3335', hiH: 1.6 };
  M.room({ id: 'TunnelW', trim: { ceil: false }, name: 'Западный тоннель', r: [-62, -16, -12, 0], y: b, wall: deepW, floor: '#ad9d9b', ceil: '#4a3c3e', gridC: '#3d2a2b', light: RED({ n: 2, len: 16, i: 2.1, amb: 0.42, kind: 'cage' }) });
  M.room({ id: 'Generator', trim: { ceil: false }, name: 'Генераторная', r: [-12, -24, 28, -8], y: b, wall: { c: '#4f4648', lo: C.main, loH: 2 }, floor: '#ad9d9b', ceil: '#4a3c3e', gridC: '#3d2a2b', light: RED({ n: 2, len: 26, i: 2, c: '#ff6a55', amb: 0.4, kind: 'cage' }) });
  M.room({ id: 'Pit', trim: { ceil: false }, name: 'Смотровая яма', r: [-12, -8, 28, 14], y: b, wall: { c: C.main, lo: '#1d1c1e', loH: 3 }, floor: '#a39190', ceil: '#5a1a15', gridC: '#3d2a2b', light: RED({ n: 3, len: 30, i: 2, c: '#ff5f4b', amb: 0.44, haze: '#7a1710', hd: 0.01, kind: 'cage' }) });
  M.room({ id: 'TunnelE', trim: { ceil: false }, name: 'Восточный тоннель', r: [28, 4, 84, 20], y: b, wall: deepW, floor: '#ad9d9b', ceil: '#4a3c3e', gridC: '#3d2a2b', light: RED({ n: 2, len: 42, i: 2.1, amb: 0.42, kind: 'cage' }) });
  // ── 1 этаж ──
  M.room({ id: 'Hangar', name: 'Ангар', r: [-36, -24, 36, 24], h: 26, roof: false, volY: 0, wall: { c: '#dcdedb', lo: '#b9bdbd', loH: 3.4 }, walls: { n: { c: '#dcdedb', lo: C.main, loH: 13.2 }, e: { c: C.main, lo: C.dark, loH: 3.4, hi: '#dcdedb', hiH: 12.8 } }, floor: '#e6e7e4', ceil: '#cfd2d0', gridC: '#b9bdbd', ext: { c: shell, lo: C.dark, loH: 2.4 }, exts: { s: { c: C.main }, n: { c: C.main, lo: C.dark, loH: 2.4, hi: shell, top: 13 } }, light: L({ i: 2.3, n: 3, dir: 'z', len: 30, amb: 0.62, haze: '#e6e4e2', hd: 0.0035 }), lab: [-18, 12] });
  M.room({ id: 'Weld', name: 'Сварочная', r: [-84, -60, -62, -30], wall: { c: '#3a3d41', lo: C.main, loH: 1.2 }, floor: '#7f8484', ceil: '#3a3d41', light: L({ n: 2, c: '#dfeaff', i: 1.2, amb: 0.3, haze: '#6d7780', hd: 0.007, kind: 'pendant' }) });
  M.room({ id: 'BodyShop', name: 'Кузовной цех', r: [-62, -60, -36, -30], wall: { c: Wh, lo: C.main, loH: 5 }, floor: '#d8dad7', ext: pale, light: L({ i: 1.8 }) });
  M.room({ id: 'CorridorW', name: 'Западный коридор', r: [-84, -30, -36, -16], wall: { c: C.main, lo: C.dark, loH: 2.6 }, floor: '#d9dad7', ceil: '#e4e5e2', light: L({ n: 1, len: 40, i: 1.7, haze: '#e0b9b4', hd: 0.005, kind: 'twin' }) });
  M.room({ id: 'StairW', name: 'Западная лестница', r: [-66, -16, -36, 6], wall: { c: '#d9dbd8', lo: C.dark, loH: 3 }, walls: { s: { c: C.main, lo: C.dark, loH: 3 } }, floor: '#c9cbc8', light: L({ n: 2, len: 20, kind: 'twin' }) });
  M.room({ id: 'Parts', name: 'Склад запчастей', r: [-84, -16, -66, 24], wall: { c: '#a9aeb0', lo: C.dark, loH: 3 }, floor: '#bfc2c0', light: L({ n: 1, len: 30, i: 1.6, kind: 'cage' }) });
  M.room({ id: 'Tools', name: 'Инструментальная', r: [-66, 6, -36, 24], wall: { c: '#d3d6d4', hi: C.accent, hiH: 1.4 }, floor: '#c3c7c6', light: L({ n: 2, i: 1.45, kind: 'pendant' }) });
  M.room({ id: 'Engine', name: 'Моторный цех', r: [36, -60, 64, -32], wall: { c: '#d9dbd8', lo: C.dark, loH: 4 }, walls: { e: { c: C.main, lo: C.dark, loH: 4 } }, floor: '#cfd1ce', ext: pale, light: L({ n: 2, i: 1.8, kind: 'twin' }) });
  M.room({ id: 'Compressor', name: 'Компрессорная', r: [64, -60, 84, -32], wall: { c: '#777d81', lo: C.main, loH: 3 }, floor: '#989d9d', light: L({ n: 2, i: 1.3, haze: '#aeb6ba', hd: 0.006, kind: 'cage' }) });
  M.room({ id: 'Paint', name: 'Покрасочная', r: [36, -32, 62, -2], wall: { c: C.main, lo: '#8f1410', loH: 3.4 }, floor: '#c9261d', ceil: '#d2281f', skirt: '#5e0f0b', gridC: '#8f1410', light: L({ c: '#fff3ef', n: 3, i: 1.2, amb: 0.44, haze: '#c9574d', hd: 0.007 }) });
  M.room({ id: 'Lockers', name: 'Раздевалка', r: [62, -32, 84, -2], wall: { c: '#d3d6d4', lo: '#b9bdbd', loH: 4 }, floor: '#cf342a', gridC: '#8f1410', light: L({ n: 2, i: 1.4, amb: 0.4, haze: '#e3c9c5', kind: 'round' }) });
  M.room({ id: 'StairE', name: 'Восточная лестница', r: [36, -2, 66, 24], wall: { c: '#d9dbd8', lo: C.main, loH: 5 }, floor: '#d2d4d1', light: L({ n: 2, len: 20, kind: 'round' }) });
  M.room({ id: 'Reception', name: 'Приёмка', r: [66, -2, 84, 24], wall: { c: Wh, lo: C.dark, loH: 1 }, walls: { n: { c: C.main, lo: C.dark, loH: 1 } }, floor: '#dcdedb', light: L({ n: 2, dir: 'z', len: 18, i: 1.25, amb: 0.38 }) });
  // ── 2 этаж ──
  M.room({ id: 'LandW', name: 'Верхний холл', r: [-72, -24, -36, 6], y, ext: pale, wall: { c: '#dcdedb', lo: C.main, loH: 3 }, floor: '#cfd1ce', light: L({ n: 2, i: 1.6, kind: 'ring' }) });
  M.room({ id: 'Drafting', name: 'Чертёжная', r: [-66, -54, -36, -24], y, ext: pale, wall: { c: '#d9dbd8', hi: C.main, hiH: 1.6 }, floor: '#e2e3e0', grid: 5, gridC: '#e79a93', light: L({ n: 3, i: 1.35, amb: 0.4, kind: 'twin' }) });
  M.room({ id: 'Crew', name: 'Комната смены', r: [-72, 6, -36, 24], y, ext: pale, exts: { s: { c: C.main } }, wall: { c: '#c9574d', lo: '#6d2320', loH: 3.4 }, floor: '#b7b1ae', light: L({ c: '#ffe3d6', n: 2, i: 1.3, haze: '#c98f86', hd: 0.007, kind: 'round' }) });
  M.room({ id: 'Control', trim: { ceil: false }, name: 'Диспетчерская', r: [8, 24, 36, 48], y, ext: { c: shell, lo: C.dark, loH: 1.8, base: 13 }, wall: { c: '#34373b', hi: C.main, hiH: 1.4 }, floor: '#5c6164', ceil: '#34373b', light: L({ c: '#ffd9cf', n: 2, i: 1.2, amb: 0.34, haze: '#8a625c', hd: 0.006, kind: 'twin' }) });
  M.room({ id: 'Canteen', name: 'Столовая', r: [36, -2, 72, 24], y, ext: pale, exts: { s: { c: C.main } }, wall: { c: Wh, lo: '#c3c7c6', loH: 3 }, walls: { n: { c: C.main } }, floor: '#d9dad7', light: L({ n: 2, i: 1.7, kind: 'round' }) });
  M.room({ id: 'Power', trim: { ceil: false }, name: 'Щитовая', r: [36, -32, 66, -2], y, ext: pale, wall: { c: '#b5473d', lo: '#4f4648', loH: 3 }, floor: '#ad9d9b', ceil: '#4a3c3e', gridC: '#5a4a4c', light: RED({ n: 2, len: 22, i: 1.9, amb: 0.36, haze: '#6a120d', hd: 0.013, kind: 'cage' }) });
  M.room({ id: 'TestLab', name: 'Испытательная', r: [66, -32, 84, -2], y, ext: pale, wall: { c: '#d9dbd8', lo: C.dark, loH: 3 }, floor: '#aeb2b1', light: L({ n: 2, i: 1.4, kind: 'twin' }) });

  // ── проёмы ──
  const D = (ax, at, a, o) => M.door(ax, at, a, o), W = (...a) => M.window(...a);
  // подвал
  D('x', -12, -12, { y: b }); D('x', -12, -4, { y: b }); D('z', -8, 16, { y: b, w: 9, h: 9 }); D('x', 28, 9, { y: b, w: 7 }); M.gate('x', 84, 11, { y: b, w: 12, h: 10 });
  // ангар
  M.gate('z', 24, -16, { w: 30, h: 18, drop: 2.4 }); M.gate('z', -24, 20, { w: 20, h: 11.2, drop: 1.6 }); D('z', 24, 24, {});
  D('x', -36, -20, { label: 'W-01' }); D('x', -36, -5, { w: 8, h: 9 }); D('x', -36, 15, { label: 'W-03' }); D('x', 36, -18, { w: 8, h: 9 }); D('x', 36, 9, { w: 7 });
  W('x', 36, -12.4, -3.6, 3.4, 9.6, { mull: 5 });
  // запад
  M.gate('x', -36, -44, { w: 16, h: 10.5 }); D('z', -30, -50, { label: 'BODY' }); D('x', -62, -40, {}); D('z', -30, -74, { label: 'WELD', labelC: Wh }); M.gate('x', -84, -46, { w: 12, h: 10 });
  D('x', -84, -23, { w: 8 }); D('z', -16, -41, {}); D('z', -16, -75, {}); D('x', -66, -4, {}); D('x', -66, 15, {}); M.gate('x', -84, 4, { w: 14, h: 10.5 }); D('z', 24, -50, {});
  W('z', -60, -58, -40, 4.4, 9.6, { mull: 6 }); W('z', 24, -46, -38, 4, 9.6, { mull: 4 }); W('z', 24, -64, -54, 4, 9.6, { mull: 5 });
  // восток
  M.gate('x', 36, -46, { w: 16, h: 10.5 }); D('z', -32, 50, {}); D('x', 64, -46, {}); D('z', -32, 74, {}); D('x', 84, -52, {}); D('x', 62, -18, {}); D('z', -2, 76, {}); D('x', 66, 9, {}); D('z', 24, 40.5, {}); M.gate('z', 24, 75, { w: 12, h: 10 });
  W('z', -60, 40, 60, 4.4, 9.6, { mull: 7 }); W('x', 84, -44, -35, 5, 9.6, { mull: 5 }); W('x', 84, -28, -6, 7, 10, { mull: 7 }); W('x', 84, 0, 21, 1.6, 9.8, { mull: 7 }); W('z', 24, 47, 63, 4, 9.8, { mull: 8 });
  // 2 этаж
  D('x', -36, -20, { y }); D('x', 36, -12.5, { y }); D('x', 36, 13, { y, w: 7 }); D('z', 24, 32, { y }); D('x', 8, 42, { y });
  D('z', -24, -46, { y }); D('z', 6, -67.5, { y }); D('x', -72, -12, { y }); D('x', -66, -42, { y }); D('x', -72, 16, { y });
  D('z', -2, 42.5, { y }); D('x', 66, -16, { y }); D('z', -32, 50, { y }); D('z', -32, 75, { y }); D('x', 72, 13, { y });
  W('z', 24, 10, 28, 16.2, 24, { mull: 6 }); W('z', 48, 9, 35, 15, 24, { mull: 6.5 }); W('x', 36, 27, 46, 15, 24, { mull: 6.4 }); W('x', 8, 26, 37, 15, 24, { mull: 5.5 });
  W('x', -36, 9, 21, 17, 23.4, { mull: 6 }); W('x', -36, -12, 3, 17, 23.4, { mull: 7.5 }); W('x', 36, -0.6, 7.4, 17, 23.4, { mull: 4 }); W('z', -24, -30, -6, 17.4, 23.4, { mull: 8 }); W('z', -24, 8, 32, 17.4, 23.4, { mull: 8 });
  W('x', -36, -50, -29, 17, 23.4, { mull: 7 }); W('z', -54, -62, -40, 17, 23.4, { mull: 7.4 }); W('x', -72, -7, 3, 17, 23, { mull: 5 }); W('x', 72, 0, 8, 17, 23, { mull: 4 }); W('x', 84, -28, -6, 16.4, 23.4, { mull: 7.4 }); W('x', -66, -38, -27, 17, 23, { mull: 5.5 });
  // мост над северным двором
  M.cut('x', -36, -59.4, -55.2, 14, 17).cut('x', 36, -59.4, -55.2, 14, 17);

  // ── лестницы и дыры ──
  M.hole([-60, -15.4, -46, -7.6], -2.5, 0.5); M.in('TunnelW', () => M.stairs(-40, b, -11.5, '-x', { w: 7.2, c: '#5d6165' }));
  M.hole([-62, -1.8, -47.9, 5.4], 11, 14.5); M.in('StairW', () => M.stairs(-42, 0, 1.8, '-x', { w: 6.6 }).rail([[-60, -7.3], [-45.7, -7.3], [-45.7, -15.4]], 0));
  M.hole([44, 12.2, 58, 19.8], -2.5, 0.5); M.in('TunnelE', () => M.stairs(64, b, 16, '-x', { w: 6.8, c: '#5d6165' }));
  M.hole([49, -1.4, 63, 5.8], 11, 14.5); M.in('StairE', () => M.stairs(43, 0, 2.2, '+x', { w: 6.6 }).rail([[44, 11.9], [58.3, 11.9], [58.3, 20.1], [44, 20.1]], 0));
  M.hole([-8.1, 0.1, 26, 11], -2.5, 0.5); M.in('Pit', () => M.stairs(8, b, 8, '-x', { w: 5.4, run: 16, c: '#8d9296', side: Wh }));
  M.in('LandW', () => M.rail([[-62, -2.1], [-47.7, -2.1], [-47.7, 5.2]], y)); M.in('Canteen', () => M.rail([[63, 6.1], [48.7, 6.1], [48.7, -1.2]], y));

  // ── ангар ──
  M.hole([-23, -20, -13, 20], 25.5, 28); M.hole([13, -20, 23, 20], 25.5, 28);
  M.in('Hangar', () => {
    // галереи
    const deck = { n: 'Gallery', m: 'DiamondPlate' };
    M.box(-35.5, 13.2, -23.5, 35.5, 14, -16, '#7f8588', deck); M.box(28, 13.2, -16, 35.5, 14, 23.5, '#7f8588', deck);
    M.box(-35.5, 12.2, -16, -7, 14.1, -15.4, Wh, { n: 'GalleryEdge' }).box(10, 12.2, -16, 28.6, 14.1, -15.4, Wh, { n: 'GalleryEdge' }).box(27.4, 12.2, -15.4, 28, 14.1, 23.5, Wh, { n: 'GalleryEdge' });
    M.hatch('s', -21, 13.15, -15.38, 26, 1.7, { c: C.dark, step: 2.2 }).hatch('w', 27.38, 13.15, 4, 34, 1.7, { c: C.dark, step: 2.2 });
    M.rail([[-35.4, -15.7], [-7.2, -15.7]], y).rail([[10.2, -15.7], [27.7, -15.7], [27.7, 23.4]], y);
    for (const x of [-34.4, -16]) M.bx(x, 0, -16.4, 1.2, 13.2, 1.2, C.dark, { n: 'Post' }); for (const [x, z] of [[33, -16.4], [28.6, -15.3], [28.6, 1.6], [28.6, 15.4]]) M.bx(x, 0, z, 1.2, 13.2, 1.2, C.dark, { n: 'Post' });
    // красная лестничная башня
    M.stairs(-27, 0, -11.8, '+x', { w: 6.6, c: '#cf241b', side: C.main }); M.box(-7, 13, -16, 1, 14, -7.6, C.main, { n: 'Landing' }); M.rail([[-7, -7.8], [1, -7.8]], y);
    M.box(1, 0, -15.6, 10.4, 26, -6.4, C.main, { n: 'Tower' }); M.box(0.8, 0, -15.8, 10.6, 1.4, -6.2, C.dark, { n: 'TowerFoot' }); M.box(0.86, 12.9, -15.74, 10.54, 13.3, -6.26, C.deep, { n: 'TowerSeam', col: false });
    M.box(-7, 0, -8.8, -5.6, 13, -7.6, C.main, { n: 'Post' }).box(-7, 0, -15.4, -5.6, 13, -14.2, C.main, { n: 'Post' });
    for (const [f, at, a] of [['s', -6.4, 5.7], ['e', 10.4, -11], ['w', 1, -11]]) { if (f !== 'w') plate(f, at, a, 3.4, 6.4, 8, '1'); plate(f, at, a, 16.4, 6.4, 8, '2'); }
    plate('w', 1, -11, 3.4, 6.4, 8, '1');
    // смотровая яма и тягач над ней
    M.rail([[-8, -0.3], [2, -0.3]], 0).rail([[-8, 11.3], [2, 11.3]], 0).rail([[-8.3, -0.3], [-8.3, 5]], 0);
    for (const [x0, z0, x1, z1] of [[-9.4, -1.4, 27.4, -0.02], [-9.4, 11.02, 27.4, 12.4], [26.02, -0.02, 27.4, 11.02]]) M.paint(x0, z0, x1, z1, 0, C.main);
    M.at(14, 0, 5.5, 0, () => {
      M.box(-12, 2.6, -5.4, 12, 4.7, 5.4, C.dark, { n: 'Chassis' });
      for (const x of [-8.4, -1.6, 7]) for (const k of [-1, 1]) { M.cyl('z', x, 2.6, k * 6.6, 2.6, 2.4, '#1c1d20', { n: 'Wheel' }); M.cyl('z', x, 2.6, k * 7.82, 1.3, 0.16, C.main, { n: 'Hub', col: false }); }
      M.rbox(-12, 4.7, -6.2, 2.6, 13.6, 6.2, 1.8, Wh, 'x', { n: 'Body' }); M.box(-10.4, 4.6, -6.3, -8.8, 13.7, 6.3, C.main, { n: 'BodyBand', col: false }); M.box(1, 4.6, -6.26, 1.8, 13.66, 6.26, C.dark, { n: 'BodyBand', col: false });
      M.box(2.6, 4.7, -5, 4.2, 11.6, 5, C.dark, { n: 'Bellows' }); M.rbox(4.2, 4.7, -6, 12, 12.4, 6, 1.7, Wh, 'x', { n: 'Cab' }); M.box(6.4, 7.6, -6.1, 12.1, 10.8, 6.1, '#1c1d20', { n: 'CabWindow', col: false }); M.box(12, 5.4, -4.6, 12.3, 6.6, 4.6, C.main, { n: 'Bumper', col: false });
      for (const [f, k] of [['s', 1], ['n', -1]]) { M.text(f, -3.6, 9.4, k * 6.24, 7.4, 5, '14', C.dark); M.hatch(f, 7.6, 6.1, k * 6.04, 6, 1.4, { c: C.main, step: 1.2 }); }
      M.bx(-5, 13.6, 0, 6, 1.2, 5, C.dark, { n: 'RoofUnit' }).bx(-5, 14.8, 0, 4, 0.5, 3, C.accent, { n: 'RoofUnit', col: false });
      for (const x of [-5, 9]) for (const z of [-4.4, 4.4]) { M.cyl('y', x, -5.7, z, 0.7, 16.6, '#c9cbc8', { n: 'Jack' }); M.cyl('y', x, -12.4, z, 1.3, 3.2, C.dark, { n: 'JackFoot' }); }
      // корма, баки, свет, выхлоп
      M.box(-12.08, 5.6, -0.1, -11.9, 12.8, 0.1, C.dark, { ...SM, n: 'TailSeam' }); for (const k of [-1, 1]) { M.box(-12.2, 6, k * 1.2 - 0.14, -11.9, 12.4, k * 1.2 + 0.14, C.mid, { ...SM, n: 'TailLock' }); M.box(-12.1, 5.4, k * 4.5 - 0.7, -11.9, 6, k * 4.5 + 0.7, '#ff3b30', { ...SM, m: 'Neon', n: 'TailLight' }); M.box(12.2, 5.7, k * 3.4 - 0.8, 12.42, 6.3, k * 3.4 + 0.8, '#fff4d6', { ...SM, m: 'Neon', n: 'HeadLight' }); M.bx(11.4, 8.2, k * 6.7, 0.4, 2, 1.2, C.dark, { ...SM, n: 'Mirror' });
        M.cyl('x', 2.7, 3.1, k * 6, 1.15, 2.8, C.mid, { ...SM, n: 'FuelTank' }); M.cyl('x', 2.7, 3.1, k * 6, 1.24, 0.5, C.main, { ...SM, n: 'FuelBand' }); for (const x of [-8.4, -1.6, 7]) M.cyl('z', x, 2.6, k * 7.94, 0.5, 0.16, C.dark, { ...SM, n: 'HubCap' }); M.box(-8.6, 6.3, k * 6.2 - 0.04, 0.9, 6.44, k * 6.2 + 0.04, C.mid, { ...SM, n: 'BodySeam' }); }
      M.mark('w', -12.04, 9.6, -3.4, { w: 3.4, h: 1.7, s: 'T-14' }); M.cyl('y', 3.4, 13, -3.8, 0.4, 3.4, C.mid, { ...SM, n: 'Exhaust' }); M.cyl('y', 3.4, 14.6, -3.8, 0.56, 0.5, C.dark, { ...SM, n: 'Exhaust' });
      // днище, его видно из смотровой ямы
      for (const x of [-8.4, -1.6, 7]) { M.cyl('z', x, 2.3, 0, 0.5, 11, C.mid, { ...SM, n: 'Axle' }); M.cyl('z', x, 2.3, 0, 1.15, 1.8, C.main, { ...SM, n: 'AxleGear' }); } M.cyl('x', -0.7, 2.3, 0, 0.34, 15.4, steel, { ...SM, n: 'DriveShaft' }); M.bx(3, 1.3, 0, 3.6, 1.4, 3.2, '#3a3d41', { ...SM, n: 'Gearbox' }); M.cyl('x', -5, 2.2, -3.6, 0.4, 13, C.mid, { ...SM, n: 'ExhaustPipe' }); M.cyl('x', -5, 2.1, -3.6, 0.9, 3.4, '#3a3d41', { ...SM, n: 'Muffler' }); for (const x of [-5, 2.6]) M.bx(x, 2.4, 3.6, 3.4, 0.24, 0.4, '#fff3d8', { ...SM, m: 'Neon', n: 'WorkLamp' });
    });
    arm(19, 0, -5.4, 215);
    // фермы под потолком и кран-балка
    for (const z of [-20, -10, 0, 10, 20]) { M.box(-35.5, 23.8, z - 0.5, 35.5, 25, z + 0.5, '#aeb3b4', { n: 'Truss' }); } // фермы серые: красным под крышей остаётся только кран
    for (const x of [-34, -3]) M.box(x - 0.7, 20.4, x > -10 ? -6 : -15, x + 0.7, 22.6, 23.4, C.main, { n: 'CraneRail' });
    M.box(-34, 22.6, 5, -3, 23.7, 7, C.dark, { n: 'CraneBeam' });
    for (const z of [-20, -10, 0, 10, 20]) M.box(-35.5, 23.6, z - 1, 35.5, 23.84, z + 1, '#7f8588', { ...SM, n: 'TrussFlange' }); for (const [x, z] of [[-34, -10], [-34, 0], [-34, 10], [-34, 20], [-3, 0], [-3, 10], [-3, 20]]) M.bx(x, 22.5, z, 0.8, 1.4, 0.8, C.dark, { ...SM, n: 'CraneHanger' });
    // таль держит двигатель, снятый с машины
    M.bx(-10.6, 21.3, 6, 3.6, 1.4, 3, C.main, { ...SM, n: 'Hoist' }); for (const x of [-11.1, -10.1]) M.bx(x, 14, 6, 0.16, 7.4, 0.16, C.dark, { ...SM, n: 'HoistCable' }); M.bx(-10.6, 12.8, 6, 1.7, 1.4, 1.2, C.main, { ...SM, n: 'HookBlock' }); for (const k of [-1, 1]) bar([-10.6 + k * 0.4, 13, 6], [-10.6 + k * 2, 10.6, 6], 0.18, 0.18, C.dark, { ...SM, n: 'Sling' });
    M.at(-10.6, 8, 6, 0, () => { M.bx(0, 0, 0, 5.4, 0.5, 2.6, C.dark, { n: 'EnginePallet' }); M.bx(0, 0.5, 0, 5, 2.1, 1.9, C.mid, { n: 'EngineBlock' }); for (const k of [-1, 1]) { M.part('b', [0, 2.6, k * 1.05], [4.6, 0.8, 1.2], C.main, { ...SM, r: [k * 38, 0, 0], n: 'EngineHead' }); M.cyl('x', 0, 1.3, k * 1.15, 0.3, 4.4, steel, { ...SM, n: 'EngineManifold' }); } M.cyl('x', 2.65, 1.4, 0, 1, 0.3, C.dark, { ...SM, n: 'EnginePulley' }); M.cyl('x', 2.85, 1.4, 0, 0.42, 0.2, C.accent, { ...SM, n: 'EngineHub' }); M.cyl('x', -3, 1.5, 0, 0.8, 1.2, C.dark, { ...SM, n: 'EngineBell' }); });
    // укрытия
    M.container(-22, 0, 3, 0, { l: 13, h: 7.6, d: 6.4, n: '418', c: C.main, tc: Wh, end: C.dark }); cask(-13.4, 0, 14, 20, { n: 'K2' }); M.barrier(-26, 0, 16, 0, { l: 8, hc: C.main }); cask(3, 0, 17.6, 0, { n: 'K7', l: 8 }); M.crate(10.4, 0, 18.4, 8, { n: '36', w: 5, h: 5.2, d: 4 });
    M.lockers(-8, 0, -22.2, 0, { n: 5, h: 7.6 }).lockers(-28.6, 0, -20.9, 90, { n: 2, h: 8, door: C.dark }).crate(34, 0, -8, 270, { n: '12', w: 4 }).lockers(34.3, 0, 19, 270, { n: 3, h: 8 }).crate(15, 0, -18.4, 0, { n: '27', w: 5, h: 5.2 }); M.text('n', 15, 2.9, -19.96, 3, 2.2, '27', C.dark); cask(26, 0, -9.4, 90, { n: 'K4' });
    // укрытия на галерее
    M.crate(-14, y, -17.9, 0, { w: 5, h: 8, n: '2-1' }).crate(20, y, -18, 0, { w: 5, h: 8, n: '2-2' }).bx(6, y, -22, 5, 9, 2.8, C.dark, { n: 'Duct' }).crate(30, y, 7.4, 90, { w: 6, h: 8, d: 3, n: '2-3' });
    // графика пола
    M.text('u', -16.4, 0.05, 18.9, 13, 5.4, '14', C.main); M.hatch('u', -16, 0.05, 22.6, 29, 2, { c: C.dark, step: 2.4 });
    M.paint(-31, -7.2, -5, -6.6, 0, C.main).paint(-31, -6.6, -30.4, 21, 0, C.main).paint(11, -14.8, 29, -14.2, 0, C.main); M.hatch('u', 20, 0.05, -21.6, 19, 2.6, { c: C.main, step: 2.4 }); M.chevron('u', 20, 0.05, -12.4, 3, C.main, 0, 1);
    for (const [x, z] of [[-33, -11], [25, 16.6]]) M.cross('u', x, 0.05, z, 2.6, C.dark);
    // стены
    M.text('s', -1.4, 16.4, -23.46, 8.6, 2, 'DEPOT', C.dark, { f: 'wide' }); M.text('n', -14, 21.95, 23.46, 20, 3.4, 'BAY 14', C.main, { f: 'wide' }); M.hatch('n', -29, 21.95, 23.46, 7, 3.4, { c: C.dark, step: 2 });
    M.text('w', 35.46, 19.4, -19.8, 6.6, 6.6, 'E2', C.dark);
    // пост обслуживания у машины: терминал с кабелем, тележка, верстак под экраном
    kiosk(16.7, 0, 15.6, 0); cable([[16.7, 0.14, 15.2], [16.7, 0.14, 11.3], [16.7, 3.2, 11.3], [16.7, 3.2, 10.7]], C.accent); toolcart(21.4, 0, 16.6, -14); M.cabinet(18, 0, 22.1, 180, { w: 4.4, k: 2 }).trinkets(17.6, 3.4, 22.2, 180, { w: 3, n: 3 }); M.screen('n', 23.5, 14.6, 5.4, { w: 8.4, h: 4.6, v: 2 }); M.mark('n', 7.6, 10.4, 23.46, { w: 4.6, h: 2, s: 'SERVICE', v: 2 }); M.hose('n', 23.5, 7.6, 3); M.extinguisher('n', 23.5, 4);
    M.risers('e', -35.5, 6.4, 0, { h: 26, n: 3, r: 0.34, c: [C.main, C.mid, C.dark] }); M.ebox('e', -35.5, 2.7, 3.6, { w: 2.8, h: 4.4 }); M.ebox('s', -23.5, -18.6, 3.6, { c: Wh, up: 5.9, s: '14' }); M.vent('s', -23.5, -23.6, 8.6, { w: 4.6, h: 2.6 }); M.vent('w', 35.5, 1, 9, { w: 5, h: 2.6 });
    M.vent('s', -20.6, 6, y + 5.4, { w: 3.6, h: 2.2 }).mark('s', 6, y + 3.4, -20.58, { w: 3.4, h: 1.5, s: 'V-2', c: Wh, v: 1 }); M.bx(6, y + 9, -22, 3.6, 3, 2, C.mid, { ...SM, n: 'DuctNeck' }); M.neon(-34, 13.02, -17.6, -8, 13.22, -17.2, '#fff6ea').neon(29.4, 13.02, -12, 29.8, 13.22, 20, '#fff6ea'); M.manhole(-20.4, 0, -3.6);
    // порталы в крылья, пилястры по краям стен
    M.portal('e', -35.5, -5, 0, { w: 8, h: 9, s: 'W-02', tc: Wh }); M.portal('w', 35.5, 9, 0, { w: 7, c: C.dark, s: 'E-02', tc: Wh });
    M.bx(31.8, 22, 20, 6.4, 1.64, 0.3, C.dark, { ...SM, n: 'HangSign' }); for (const [f, k, t] of [['n', -1, 'CTRL-2'], ['s', 1, 'HANGAR']]) M.text(f, 31.8, 22.8, 20 + k * 0.17, 5.6, 1.1, t, Wh, { f: 'wide' }); // указатель под фермой: над самой дверью вывеску режет ферма
    for (const z of [-14, 22.3]) M.pilaster('e', -35.5, z, 0, { h: 23.6, c: '#b9bdbd' }); for (const x of [-34, 1.6]) M.pilaster('n', 23.5, x, 0, { h: 20.4, c: '#b9bdbd' }); M.wear(-30.4, 0, 9.6, 90, { w: 7, d: 5 });
    // вытяжной зонт над машиной: закрывает прострел между вторыми этажами крыльев
    M.at(8, 0, 5.6, 0, () => { M.box(-5, 16.2, -7.6, 5, 19.5, 7.6, Wh, { n: 'Hood' }); M.box(-5.12, 16.2, -7.72, 5.12, 16.9, 7.72, C.dark, { ...SM, n: 'HoodLip' }); M.box(-5.08, 18.3, -7.68, 5.08, 19, 7.68, C.main, { ...SM, n: 'HoodBand' }); for (const x of [-2.6, 2.6]) M.box(x - 0.4, 16.02, -6, x + 0.4, 16.25, 6, '#fff6ea', { ...SM, m: 'Neon', n: 'HoodGlow' });
      M.box(-3.4, 19.5, -4.8, 3.4, 21.2, 4.8, C.dark, { n: 'HoodNeck' }); M.cyl('y', 0, 23.6, 0, 2, 4.9, C.mid, { n: 'HoodDuct' }); for (const h of [21.5, 23.7]) M.cyl('y', 0, h, 0, 2.3, 0.6, C.main, { ...SM, n: 'Flange' }); for (const x of [-4.2, 4.2]) for (const z of [-5.6, 4.4]) M.bx(x, 19.4, z, 0.3, 4.4, 0.3, C.dark, { ...SM, n: 'Hanger' });
      M.mark('w', -5.14, 17.6, -2.6, { w: 5, h: 1.1, s: 'HOOD-14', v: 1 }); M.hatch('s', 0, 17.6, 7.62, 7.6, 1.1, { step: 1.4 }); });
    // короб от зонта к башне закрывает щель между ними
    M.box(9.15, 17, -6.5, 10.25, 19.4, -1.9, C.mid, { n: 'HoodLink' }); for (const z of [-5.9, -2.6]) M.box(9.02, 16.85, z - 0.25, 10.38, 19.55, z + 0.25, C.dark, { ...SM, n: 'HoodLinkRing' });
    // полотнище под крановой балкой
    M.box(-3.2, 15.8, 9.4, -2.8, 20.5, 21.2, C.main, { n: 'Banner' }); for (const h of [15.6, 20.1]) M.box(-3.35, h, 9.2, -2.65, h + 0.4, 21.4, C.dark, { ...SM, n: 'BannerRail' }); for (const [f, k] of [['e', 1], ['w', -1]]) M.hatch(f, -3 + k * 0.22, 18.1, 15.3, 10.4, 2.6, { c: Wh, step: 2.2 });
  });

  // ── подвал: наполнение ──
  M.in('TunnelW', () => {
    M.lamp(-20, -2.02, -8, 'x', 12, '#ff3a28', 2, null, 'cage');
    M.box(-35, b, -15.4, -25, b + 8.6, -9.4, '#6a5f61', { n: 'Block' }); M.box(-35.2, b + 7.6, -15.3, -24.8, b + 8.2, -9.2, Wh, { n: 'BlockBand', col: false }); for (let i = 0; i < 4; i++) { M.cyl('y', -33.6 + i * 2.5, b + 4, -9, 1.05, 7, C.main, { n: 'Rib' }); M.ball(-33.6 + i * 2.5, b + 7.5, -9, 1.05, C.main, { n: 'Rib' }); }
    M.pipe([[-61, b + 9.6, -1.8], [-18, b + 9.6, -1.8], [-18, b + 11.9, -1.8]], 0.9, C.main, { flange: 8, fc: '#1d1c1e' }).pipe([[-61, b + 7.4, -1.4], [-19.8, b + 7.4, -1.4], [-19.8, b + 11.9, -1.4]], 0.5, '#1d1c1e'); for (const x of [-59.4, -39, -23]) M.box(x - 0.2, b + 6.8, -0.92, x + 0.2, b + 10.6, -0.5, '#1d1c1e', { ...SM, n: 'PipeBracket' }).box(x - 0.2, b + 8.45, -2.6, x + 0.2, b + 8.75, -0.5, '#1d1c1e', { ...SM, n: 'PipeBracket' });
    M.crate(-20, b, -2.9, 180, { c: '#d3d6d4', w: 5, h: 4, n: 'T1' }); M.crate(-49, b, -1.8, 180, { c: '#d3d6d4', w: 4, h: 3.6, d: 2.2 }); M.stack(-21, b, -13, 0, { n: 4 });
    M.paint(-39, -7.2, -13, -6.8, b, C.main); M.chevron('u', -50, b + 0.05, -4, 3, Wh, 270, 2).chevron('u', -16, b + 0.05, -8, 3, Wh, 90, 1);
    M.panel('n', -0.5, -55.6, -41.2, b + 3.7, b + 6.6, '#2a2527'); M.text('n', -48.4, b + 5.15, -0.62, 13, 2.5, 'T-WEST', '#ffffff', { f: 'wide' });
    lightbox('w', -12.5, -12, b + 9.2, 5, 1.7, 'G-400'); lightbox('w', -12.5, -4, b + 9.2, 5, 1.7, 'PIT'); M.neon(-61.5, b + 0.9, -7, -61.2, b + 1.1, -1, '#ff4a36', 0.8, 14);
    // напорный узел: вводы из потолка, щит на торце, щит напротив, сток вдоль прохода
    for (const x of [-32.6, -27.4]) { M.cyl('y', x, b + 10.2, -14, 1, 3.6, C.main, { ...SM, n: 'Riser' }); M.cyl('y', x, b + 9, -14, 1.35, 0.8, '#1d1c1e', { ...SM, n: 'Flange' }); }
    board('e', -25, -12.4, b + 2, { w: 4.8, h: 4.8, n: 3, led: [C.accent, C.accent, '#ff5a44'] }); board('n', -0.5, -30, b + 1.7, { w: 7.6, h: 4.4, n: 4, led: [C.accent, '#ff5a44'] }); trench(-31, b, -4.2, 0, 15); M.risers('e', -61.5, -5.6, b, { h: 12, n: 3, r: 0.5, c: [C.main, '#1d1c1e', C.main] });
    // короба вдоль стен, контрфорсы под кронштейнами труб, течь у лестницы
    cove(-45.9, -15.5, -12.5, -13.1, -2, 's'); cove(-61.5, -2.9, -12.5, -0.5, -2, 'n'); for (const x of [-59.4, -39, -23]) M.pilaster('n', -0.5, x, b, { h: 6.7, c: '#2c2a2d', cap: '#1d1c1e', glow: '#ff4a36' });
    puddle(-55.4, b, -4.4, 1.5); M.cone(-52.4, b, -5.6, { c: C.accent }); M.wear(-44, b, -4.6, 0, { w: 8, d: 4 });
  });
  M.in('Generator', () => {
    M.at(2, b, -18.6, 0, () => { M.box(-7, 0, -3.6, 7, 1.2, 3.6, '#1f1e21', { n: 'GenBase' }); M.cyl('x', 0, 5, 0, 3.8, 9, '#c3c7c6', { n: 'Generator' }); for (const x of [-4.2, -1.4, 1.4, 4.2]) M.cyl('x', x, 5, 0, 4.05, 0.7, C.main, { n: 'GenRing' }); M.cyl('x', 5.4, 5, 0, 2.2, 2.4, '#1f1e21', { n: 'GenShaft' }); M.pipe([[0, 8.4, 0.5], [0, 11.8, 0.5]], 1, C.main); M.cyl('x', -4.66, 5, 0, 2.7, 0.3, '#1f1e21', { ...SM, n: 'GenGrille' }); for (const q of [0, 60, 120]) M.part('b', [-4.84, 5, 0], [0.14, 5.2, 0.3], C.main, { ...SM, r: [q, 0, 0], n: 'GenGrilleBar' }); M.cyl('x', -4.9, 5, 0, 0.8, 0.3, C.accent, { ...SM, n: 'GenHub' }); });
    M.rack(18, b, -21.6, 0, { led: C.accent, c: C.mid }).rack(22, b, -21.6, 0, { led: '#ff5a44', c: C.mid }); M.crate(-9, b, -20.6, 0, { n: 'G2', c: '#d3d6d4' }); M.barrier(8, b, -11, 0, { l: 7, hc: C.main }); barrel(25.8, b, -11); barrel(23.4, b, -10.9, '#a9aeb0');
    M.hatch('u', 2, b + 0.05, -13.6, 16, 1.6, { c: C.main, step: 2 }); M.text('s', 12.3, b + 8, -23.46, 6, 4.6, '400', C.main);
    lightbox('e', -11.5, -12, b + 9.2, 5, 1.7, 'T-WEST');
    kiosk(11.8, b, -20.4, 0, '#ff8a78'); cable([[11.8, b + 0.12, -20.6], [9.9, b + 0.12, -20.6]], C.accent); for (const x of [17.3, 18.7, 21.3, 22.7]) M.cyl('y', x, b + 10.5, -21.6, 0.26, 3, '#1f1e21', { ...SM, n: 'Conduit' });
    wallfan('w', 27.5, -15.6, b + 3.6); board('n', -8.5, 1.4, b + 2.8, { w: 8.4, h: 4.8, n: 4, led: [C.accent, C.accent, '#ff5a44', C.accent], up: 4.2 }); M.mark('n', -6.4, b + 6.6, -8.54, { w: 4.4, h: 2, s: 'G-400', c: '#f0b3ac', v: 4 });
    // фундамент генератора, балка между лампами, короб у северной стены, полупилястры по бокам прохода
    M.podium(-6.4, -23.3, 10, -14.5, b, { c: '#4a4043', edge: C.main, glow: '#ff4a36' }); M.ribsceil(-11.5, -17, 27.5, -15, -2, { n: 1, h: 1, c: '#2c2a2d' }); cove(-11.5, -23.5, 27.5, -21.6, -2, 's'); for (const x of [8.2, 22.6]) M.pilaster('n', -8.5, x, b, { c: '#1f1e21', cap: C.main, glow: '#ff4a36' });
  });
  M.in('Pit', () => {
    M.light([-4, b + 11, 4], [0, b + 11, 4], '#ffffff', 1.5, 17);
    M.neon(-11, b + 3, 13.2, 27, b + 3.3, 13.45, '#ff4a36', 0).neon(-3, b + 3, -7.45, 10.4, b + 3.3, -7.2, '#ff4a36', 0);
    M.table(3, b, -5.4, 0, { w: 9, d: 3, c: '#a9aeb0' }); toolbox(0.4, b + 3, -5.6, 8); vise(6.4, b + 3, -5, 0); wrench(2.8, b + 3, -4.9, 14); display(3.6, b + 3, -6.2, 0, { c: '#ff8a78' }); pegs('s', -7.5, -3.6, b + 4.2, { w: 6.4, h: 3.8, n: 5 }); M.crate(24.4, b, -4.4, 0, { n: 'P3', c: '#d3d6d4', w: 5, h: 4 }); barrel(-10, b, 12); barrel(-10, b, 9.4, '#a9aeb0'); M.stack(14, b, 11.8, 0, { w: 5, d: 3, n: 4 });
    M.text('n', 20, b + 7.4, 13.46, 9, 4, 'P-14', '#1d1c1e');
    // слив масла: шланг из картера вниз в открытый поддон на колёсах, рядом канистры; стояки, труба вдоль южной стены
    M.at(16.8, b, 5.5, 0, () => { M.box(-3, 0.3, -1.7, 3, 0.5, 1.7, '#1d1c1e', { n: 'OilPan' }); for (const k of [-1, 1]) { M.box(-3, 0.3, k * 1.7 - 0.13, 3, 1.25, k * 1.7 + 0.13, Wh, { n: 'OilPanSide' }); M.box(k * 3 - 0.13, 0.3, -1.57, k * 3 + 0.13, 1.25, 1.57, Wh, { n: 'OilPanSide' }); for (const q of [-1, 1]) M.cyl('z', q * 2.2, 0.28, k * 1.4, 0.28, 0.4, C.mid, { ...SM, n: 'OilPanWheel' }); } M.box(-2.87, 0.5, -1.57, 2.87, 0.86, 1.57, '#0d0c0e', { ...SM, n: 'Oil' }); M.mark('n', 0, 0.78, -1.85, { w: 2.6, h: 0.8, s: 'OIL', c: '#1d1c1e', v: 1 });
      M.cyl('y', 0.2, 8.4, 0, 0.32, 14, '#1d1c1e', { ...SM, n: 'OilHose' }); M.cyl('y', 0.2, 1.1, 0, 0.12, 0.9, '#0d0c0e', { ...SM, n: 'OilDrip' }); M.cyl('y', 0.2, 1.7, 0, 0.46, 0.5, steel, { ...SM, n: 'OilNozzle' }); M.cyl('y', 0.2, 7, 0, 0.55, 0.9, C.accent, { ...SM, n: 'OilValve' }); M.cyl('z', 0.2, 7, 0.62, 0.42, 0.24, C.main, { ...SM, n: 'OilValveWheel' }); for (const x of [4.2, 5.3]) { M.bx(x, 0, 0.6, 0.8, 1.5, 1.3, x < 5 ? C.main : Wh, { ...SM, n: 'OilCan' }); M.bx(x, 1.5, 0.3, 0.3, 0.3, 0.4, '#1d1c1e', { ...SM, n: 'OilCanCap' }); } });
    M.risers('e', -11.5, 3.6, b, { h: 12, n: 3, r: 0.42, c: [Wh, '#1d1c1e', C.main] }); M.cyl('x', 8, b + 10.6, 12.7, 0.5, 38, '#1d1c1e', { ...SM, n: 'Pipe' }); for (const x of [-8, 6, 24]) M.box(x - 0.3, b + 9.9, 12, x + 0.3, b + 11.3, 13.5, C.mid, { ...SM, n: 'PipeBracket' }); M.hose('n', 13.5, 9.4, b + 3.7, { c: C.main });
    board('w', 27.5, -1.8, b + 2.6, { w: 5.6, h: 4.6, n: 3, led: [C.accent, '#ff5a44'], up: 4.8 }); trench(16, b, 2, 0, 10);
    lightbox('e', -11.5, -4, b + 9.2, 5, 1.7, 'T-WEST'); lightbox('w', 27.5, 9, b + 9.2, 5, 1.7, 'T-EAST');
    // рама проёма, зона под машиной, портал в генераторную
    M.soffit(-9, -0.9, 26.9, 11.9, -2, { b: 0.9, h: 0.9, c: '#1d1c1e', glow: '#ff4a36' }); M.zone(10.6, 3.2, 24.6, 8.6, b, { c: '#6f5f60', rim: '#1d1c1e', marks: C.main }); M.portal('s', -7.5, 16, b, { w: 9, h: 9, c: '#1d1c1e', s: 'G-400', tc: Wh, glow: '#ff8a78', stripe: false });
  });
  M.in('TunnelE', () => {
    M.pipe([[29, b + 9.8, 5.8], [83.4, b + 9.8, 5.8]], 0.9, C.main, { flange: 9, fc: '#1d1c1e' }).pipe([[29, b + 7.6, 5.4], [63.4, b + 7.6, 5.4], [63.4, b + 11.9, 5.4]], 0.5, '#1d1c1e'); for (const x of [38, 47, 56]) M.box(x - 0.2, b + 7, 4.5, x + 0.2, b + 10.8, 4.92, '#1d1c1e', { ...SM, n: 'PipeBracket' }).box(x - 0.2, b + 8.65, 4.5, x + 0.2, b + 8.95, 6.6, '#1d1c1e', { ...SM, n: 'PipeBracket' }); for (const x of [37, 57, 77]) M.bx(x, b + 9.2, 11, 0.4, 2.8, 2.8, '#1d1c1e', { ...SM, n: 'DuctHanger' }); M.duct(56, b + 9.4, 11, 0, { l: 50, w: 2.4, h: 1.8, c: '#3a393d' });
    M.crate(41.2, b, 17.4, 180, { n: 'T3', c: '#d3d6d4', w: 5, h: 4 }).crate(41.2, b + 4, 17.4, 8, { w: 3.6, h: 2.8, c: C.main }); M.barrier(48, b, 6.6, 90, { l: 4, hc: C.main }); M.box(71, b, 14.4, 74.4, b + 8.4, 19.4, '#6a5f61', { n: 'Block' }); M.box(33.6, b, 4.6, 36.4, b + 7, 12, '#6a5f61', { n: 'Block' }).box(33.5, b + 5.8, 4.55, 36.5, b + 6.3, 12.1, Wh, { n: 'BlockBand', col: false }); lightbox('w', 33.6, 8.3, b + 3.7, 5, 1.7, 'T-14', { arrow: true }); M.hatch('w', 33.57, b + 1.5, 8.3, 6.6, 1.4, { c: '#ffffff', step: 1.6 }); M.barrier(75, b, 8, 90, { l: 5.4, hc: C.main }); barrel(80.6, b, 18.4); barrel(78, b, 18.2, '#a9aeb0');
    M.panel('s', 4.5, 64.6, 79.4, b + 4, b + 7, '#2a2527'); M.text('s', 72, b + 5.5, 4.62, 13, 2.6, 'T-EAST', '#ffffff', { f: 'wide' }); lightbox('e', 28.5, 8.25, b + 9.2, 2.9, 1.5, 'PIT'); for (const x of [40, 56]) M.chevron('u', x, b + 0.05, 9.4, 3, Wh, 90, 2); M.tyres(68, b, 11.4, 90, { l: 13, w: 5 }); M.hatch('u', 80.6, b + 0.05, 11, 11, 4, { c: C.main, step: 2, yaw: 90 });
    board('e', 36.4, 8.6, b + 1.2, { w: 6, h: 4.4, n: 3, led: [C.accent, '#ff5a44', C.accent] }); board('e', 74.4, 17, b + 1.8, { w: 4.4, h: 5.4, n: 2, led: C.accent }); for (const z of [15.8, 18]) M.cyl('y', 72.7, b + 10.2, z, 0.6, 3.6, C.main, { ...SM, n: 'Riser' });
    M.risers('n', 19.5, 31.6, b, { h: 12, n: 3, r: 0.5, c: [C.main, '#1d1c1e', C.main] }); M.neon(45, b + 0.9, 19.2, 66.2, b + 1.1, 19.5, '#ff4a36', 0); trench(77.2, b, 11, 90, 9);
    // белая лампа над воротами изнутри: у выезда видны настоящие цвета
    M.bx(83.2, b + 11.1, 11, 0.7, 0.8, 9, C.dark, { ...SM, n: 'GateLamp' }); M.box(82.8, b + 10.98, 7, 83.4, b + 11.14, 15, '#fff6ea', { ...SM, m: 'Neon', n: 'GateLampGlow' }); M.light([80, b + 10.4, 8], [80, b + 10.4, 14], '#fff1e6', 1.3, 26);
    // короба вдоль стен, контрфорсы, снятая крышка щита с проводами
    cove(28.5, 4.5, 83.5, 7, -2, 's'); cove(28.5, 17.4, 43.9, 19.5, -2, 'n'); cove(58.1, 17.4, 83.5, 19.5, -2, 'n'); M.pilaster('s', 4.5, 56, b, { h: 6.8, c: '#2c2a2d', cap: '#1d1c1e', glow: '#ff4a36' }); M.pilaster('n', 19.5, 67.6, b, { h: 11, c: '#2c2a2d', cap: '#1d1c1e', glow: '#ff4a36' });
  });

  // ── крылья, 1 этаж ──
  M.in('Weld', () => {
    for (const x of [-83.1, -73.4, -63]) { M.bx(x, 0, -55.9, 0.8, 8.6, 7.2, '#54585c', { n: 'Divider' }); M.bx(x, 8.5, -55.9, 1.1, 0.3, 7.3, C.dark, { ...SM, n: 'DividerCap' }); M.bx(x, 0, -52.2, 1.2, 8.6, 0.4, C.main, { ...SM, n: 'DividerPost' }); } for (const x of [-78.4, -68.4]) { M.table(x, 0, -56.4, 0, { w: 6.4, d: 3.4, c: '#9aa0a3' }); M.box(x - 4.2, 2.2, -52.5, x - 0.4, 8.5, -52.3, C.main, { n: 'Curtain', m: 'Glass', t: 0.35 }); M.box(x - 4.5, 8.5, -52.7, x + 5, 8.8, -52.1, C.dark, { n: 'CurtainRail', col: false }); M.neon(x - 1, 3.05, -56.2, x - 0.5, 3.4, -55.7, '#cfe6ff', 1.3, 14);
      // деталь в зажиме, горелка со шлангом, вытяжка, источник тока на стене
      M.cyl('x', x - 1.9, 3.7, -56, 0.7, 1.9, steel, { ...SM, n: 'Workpiece' }); M.bx(x - 1.9, 3, -56, 0.7, 0.5, 1.7, C.dark, { ...SM, n: 'WorkClamp' }); bar([x - 0.6, 3.4, -56], [x + 0.9, 4.2, -55.4], 0.3, 0.3, C.dark, { ...SM, n: 'Torch' }); cable([[x + 0.9, 4.1, -55.4], [x + 2.6, 4.1, -55.4], [x + 2.6, 4.1, -58.8]], C.accent, 0.13);
      M.cyl('y', x - 0.8, 8.5, -56.6, 0.5, 2.4, C.mid, { ...SM, n: 'Hood' }); M.cyl('y', x - 0.8, 7.1, -56.6, 1.5, 0.5, C.mid, { ...SM, n: 'Hood' }); M.ebox('s', -59.5, x + 2.6, 3.2, { w: 2.8, h: 3.4, c: C.main }); }
    M.hatch('u', -73, 0.05, -48.4, 19, 1.6, { c: C.accent, step: 2 }); M.duct(-73, 9.6, -57, 0, { l: 20 }); for (const x of [-79, -67]) M.bx(x, 11.5, -57, 0.4, 0.55, 2, C.dark, { ...SM, n: 'DuctHanger' }); M.bottles(-63.8, 0, -47.6, 270, { n: 3 }); M.crate(-66, 0, -32.6, 180, { n: 'S3', w: 5, h: 4 }); M.htank(-80.8, 0, -35.2, 90, { l: 6, r: 1.7 }); M.text('n', -66.6, 7.6, -30.54, 7, 4, '03', C.main);
    M.ebox('n', -30.5, -80.8, 5.4, { w: 2.8, h: 3.4, up: 3.1 }); M.screen('w', -62.5, -33, 5, { w: 4.4, h: 3, v: 1 }); M.extinguisher('w', -62.5, -51); trench(-73, 0, -50.8, 0, 17); 
    // панель потолка между лампами, стальной пол постов, пилястры у ворот, маска на краю стола
    M.raft(-73, 12, -42, { w: 7, d: 15, c: C.mid, glow: '#dfeaff' }); M.zone(-82.4, -59.3, -63.7, -52.9, 0, { c: '#5a5e62', rim: C.dark, marks: C.accent }); M.pilaster('e', -83.5, -36.4, 0, { c: '#54585c', cap: C.main });
    M.at(-65.9, 3, -55.6, 24, () => { M.bx(0, 0, 0, 1.2, 1, 0.9, C.dark, { ...SM, n: 'WeldMask' }); M.bx(0, 0.5, 0.42, 0.8, 0.3, 0.12, C.accent, { ...SM, n: 'WeldVisor' }); });
  });
  M.in('BodyShop', () => {
    rover(-50, 1.1, -52, 0, { n: '22' }); for (const [x, k] of [[-57.4, 1], [-42.6, -1]]) { M.bx(x, 0, -52, 1.6, 9.4, 3, C.main, { n: 'Lift' }); M.bx(x, 9.3, -52, 2, 0.5, 3.4, C.dark, { ...SM, n: 'LiftCap' }); M.bx(x + k * 0.3, 1.9, -52, 1.6, 1.3, 3.4, C.dark, { ...SM, n: 'LiftCarriage' }); M.cyl('y', x + k * 0.95, 6.2, -52, 0.22, 6.2, steel, { ...SM, n: 'LiftRod' }); }
    M.box(-56.6, 0, -53.4, -43.4, 1.1, -50.6, C.dark, { n: 'LiftBed' }); for (const z of [-53, -51]) M.bx(-50, 1, z, 11.6, 1.76, 1.1, C.mid, { n: 'LiftBeam' });
    M.hatch('u', -50, 0.05, -46.4, 18, 1.6, { c: C.main, step: 2.4 }); tyres(-59.4, 0, -33.2, 4); tyres(-39, 0, -33, 3);
    M.shelf(-59.9, 0, -57, 90, { w: 4.6, h: 8 }); M.crate(-55.4, 0, -36.6, 90, { w: 6, h: 5.4, d: 4.2, n: 'B1' }); M.text('n', -42.4, 7.8, -30.54, 8, 4.4, '04', C.main); 
    // снятые двери на стене, тележка у подъёмника, воздух и вытяжка
    M.on('e', -61.5, -48.6, 5.6, () => { M.bx(0, 3.7, 0.2, 7.4, 0.3, 0.4, C.dark, { ...SM, n: 'DoorRack' }); for (const [q, c] of [[-1.8, Wh], [1.8, C.main]]) { M.bx(q, 0, 0.2, 3, 3.8, 0.3, c, { ...SM, n: 'SparePanel' }); M.bx(q, 1.9, 0.36, 2.2, 1.4, 0.1, C.dark, { ...SM, n: 'SpareWindow' }); } }); M.mark('e', -61.46, 3.4, -48.6, { w: 3.6, h: 1.6, s: 'B-22', c: Wh });
    toolcart(-48, 0, -46.6, 6); M.hose('w', -36.5, -56.6, 3.4, { c: C.main }); M.extinguisher('n', -30.5, -45);  M.ebox('w', -36.5, -33.4, 4, { up: 4.4 });
    // панель света над пролётом, плита подъёмника, следы шин из ворот
    M.raft(-49, 12, -42, { w: 9, d: 18, c: C.main }); M.zone(-59, -57.4, -41, -47.6, 0, { c: '#a9aeb0', marks: null }); M.tyres(-45.4, 0, -41.8, 90, { l: 15, w: 5.4 });
  });
  M.in('CorridorW', () => {
    M.paint(-83.4, -24.2, -36.6, -22.6, 0, C.dark); M.barrier(-61, 0, -18.4, 0, { l: 8, hc: C.main }); cask(-63, 0, -27.6, 0, { n: 'C5' }); M.lockers(-52.6, 0, -17.8, 180, { n: 3, h: 7.4 }); M.text('w', -36.54, 10.75, -5, 6, 1.5, 'W-02'); M.crate(-39.6, 0, -28, 0, { n: '7', w: 4 }).crate(-69, 0, -18.2, 180, { n: '9', w: 4 });
    M.text('s', -62, 7, -29.46, 15, 5, 'WEST', Wh, { f: 'wide' }); M.chevron('u', -46, 0.08, -20, 3, C.main, 270, 2).chevron('u', -71.4, 0.08, -21.4, 3, C.main, 90, 2);
    M.wiring('n', -16.5, -58, 9.6, { l: 26, c: [Wh, C.dark, C.accent] }); M.ebox('n', -16.5, -66.4, 4.4, { up: 1.6 }); M.extinguisher('n', -16.5, -46.6); M.mark('n', -61, 7, -16.54, { w: 4.6, h: 2, s: 'W-LINE', c: Wh, v: 2 });
    M.soffit(-83.5, -29.5, -36.5, -16.5, 12, { b: 2.7, h: 1.2, c: '#e4e5e2', glow: '#ffffff' }); for (const x of [-79.4, -43.4]) M.pilaster('s', -29.5, x, 0, { h: 10.8, w: 1.4, c: Wh });
  });
  M.in('StairW', () => { M.box(-61.6, 0, -1.2, -56.4, 8.9, 5.4, C.main, { n: 'StairCore' }); M.text('n', -40, 8, 5.46, 6, 6, '1', Wh); M.crate(-63.3, 0, 3.6, 180, { n: '17', w: 3 }); M.text('u', -55.4, 0.05, -4.6, 9, 3.2, 'T-14', C.main); M.chevron('u', -63, 0.05, -11.5, 3, C.main, 270, 2); M.barrier(-49, 0, -4.6, 90, { l: 3.4 });
    closet('n', -1.2, -59, 0, { s: 'EL-1' }); M.bx(-59.9, 8.9, 2.1, 2.6, 2.4, 3, C.mid, { ...SM, n: 'CoreDuct' }); M.risers('s', -15.5, -63.4, 0, { h: 12, n: 3, r: 0.34, c: [C.main, C.mid, C.dark] }); M.slats('s', -15.5, -53.4, 3.3, { w: 13, h: 7.4, step: 1.3, c: '#c3c7c6', back: C.mid });
    M.extinguisher('w', -36.5, 2.6); sign(-62.4, 12, -11.5, 90, 'T-14 / -1'); });
  M.in('Parts', () => {
    M.shelf(-81.8, 0, 17.4, 90, { w: 11, h: 9.4 }).shelf(-81.8, 0, -9.6, 90, { w: 10, h: 9.4 }).shelf(-73.5, 0, 22, 0, { w: 8, h: 9.4 }).shelf(-73.6, 0, 9, 90, { w: 8, h: 9.4, n: 3 }); M.stack(-69, 0, 4, 90, { w: 5, d: 4 }); M.crate(-67.95, 0, 21.7, 180, { n: '51', w: 2.8 }); M.crate(-68.2, 0, -13.2, 270, { n: '52', w: 4 });
    M.hatch('u', -80, 0.05, 4, 6, 13, { c: C.main, step: 2.4 }); M.text('w', -66.54, 8, 5.4, 9, 4.4, 'P-05', C.dark);
    sign(-75, 12, 15, 0, 'P-1'); sign(-75, 12, -7.6, 0, 'P-2'); M.screen('w', -66.5, -11.6, 4.6, { w: 4.4, h: 3, v: 1 }); M.ebox('w', -66.5, 20.8, 4.4, { up: 4 }); M.vent('s', -15.5, -69.3, 8.2, { w: 4 });
    M.at(-70, 0, -8.9, 180, () => { M.cart(0, 0, 0, 0, { l: 5.4, load: false }); toolbox(1.3, 1.1, 0, 90, Wh); M.softcase(-0.7, 1.1, 0, 90, { w: 2.6, h: 2, d: 2, c: Wh }); });
    // короб по периметру; у стеллажа опрокинут ящик, кассеты рассыпаны
    M.soffit(-83.5, -15.5, -66.5, 23.5, 12, { b: 3, h: 1.1, c: '#c3c7c6', glow: '#ffffff' });
    M.part('b', [-77.8, 1, 11.4], [2.2, 1.7, 2.6], Wh, { ...SM, r: [0, 24, 90], n: 'TippedBox' }); [[-79.6, 9.6, 12, C.main], [-78.6, 8.8, 50, C.dark], [-77.2, 9.2, -30, Wh], [-79.9, 11.2, 74, Wh], [-78.2, 7.6, 8, C.main]].forEach(([x, z, r, c]) => M.part('b', [x, 0.16, z], [1.1, 0.3, 0.7], c, { ...SM, r: [0, r, 0], n: 'Cassette' }));
  });
  M.in('Tools', () => {
    M.bx(-51, 0, 13.6, 12, 3.4, 4, C.dark, { n: 'Island' }).bx(-51, 3.4, 13.6, 12.6, 0.4, 4.6, C.main, { n: 'IslandTop' }).bx(-51, 3.8, 13.6, 12, 4.6, 0.5, C.dark, { n: 'PegBoard' }); M.bx(-51, 8.4, 13.6, 12.3, 0.3, 0.8, C.main, { ...SM, n: 'PegBoardTop' });
    // остров: ящики с обеих сторон, инструмент на щите, тиски, светильник на подвесах
    for (const [f, z, zz] of [['s', 15.6, 13.85], ['n', 11.6, 13.35]]) { M.on(f, z, -51, 0, () => { for (const q of [-3.95, 0, 3.95]) M.bx(q, 0.5, 0.02, 3.7, 2.6, 0.12, '#43474b', { ...SM, n: 'IslandDrawer' }); M.bx(0, 2.4, 0.12, 11.2, 0.2, 0.16, C.accent, { ...SM, n: 'IslandHandle' }); }); M.on(f, zz, -51, 4.2, () => tools(5, 11.4, 4)); }
    vise(-55.6, 3.8, 15.1, 0); M.bx(-52.9, 3.8, 14.78, 2.3, 1.5, 1.7, Wh, { n: 'PartsCase' }).bx(-52.9, 4.9, 14.78, 2.4, 0.16, 1.8, C.dark, { ...SM, n: 'PartsCaseSeam' }); toolbox(-46.8, 3.8, 15.1, 0, Wh); wrench(-51.4, 3.8, 15.2, 20); wrench(-49, 3.8, 12, 200); 
    // монорельс над островом с талью; таль отведена к западной двери, чтобы не закрывать щит с инструментом
    M.girder(-51, 12, 15.1, 0, { l: 29, h: 1.1, c: C.dark }); M.bx(-60, 10.4, 15.1, 1.4, 0.5, 0.9, C.dark, { ...SM, n: 'HoistTrolley' }); M.bx(-60, 9.4, 15.1, 2, 1.05, 1, C.mid, { ...SM, n: 'Hoist' }); M.bx(-60, 8.95, 15.1, 0.16, 0.5, 0.16, C.dark, { ...SM, n: 'HoistChain' }); M.bx(-60, 8.6, 15.1, 0.7, 0.4, 0.34, C.accent, { ...SM, n: 'HoistHook' });
    M.lockers(-57, 0, 7.8, 0, { n: 4, h: 7.6 }).lockers(-42, 0, 7.8, 0, { n: 3, h: 7.6, door: C.dark }); M.table(-60, 0, 21.6, 0, { w: 8 }); M.crate(-39, 0, 21, 180, { n: '61', w: 4 }); M.dots('s', -49.4, 8.4, 6.54, 6, 3, { c: C.dark, step: 1 }); M.hatch('u', -50, 0.05, 19.6, 9, 1.6, { c: C.accent, step: 1.8 });
    // сверлильный станок, точило на столе, огнетушитель у двери
    M.at(-48.9, 0, 8.4, 0, () => { M.bx(0, 0, 0, 3, 0.8, 2.6, C.dark, { n: 'DrillBase' }); M.bx(0, 0.8, -0.8, 0.8, 5.4, 0.8, steel, { n: 'DrillPost' }); M.bx(0, 2.9, 0.2, 2.6, 0.3, 2, C.mid, { ...SM, n: 'DrillTable' }); M.bx(0, 5, 0, 1.7, 1.9, 2.7, C.main, { n: 'DrillHead', col: false }); M.cyl('y', 0, 4.4, 0.7, 0.22, 1.6, steel, { ...SM, n: 'DrillSpindle' }); M.cyl('x', 1, 5.6, 0.4, 0.7, 0.2, C.dark, { ...SM, n: 'DrillWheel' }); });
    M.at(-61.6, 3, 21.7, 180, () => { M.bx(0, 0, 0, 0.9, 0.4, 0.9, C.dark, { ...SM, n: 'Grinder' }); M.cyl('x', 0, 0.8, 0, 0.5, 1.4, C.main, { ...SM, n: 'Grinder' }); for (const k of [-1, 1]) M.cyl('x', k * 0.86, 0.8, 0, 0.66, 0.34, steel, { ...SM, n: 'GrinderWheel' }); }); M.trinkets(-58.4, 3, 21.6, 180, { w: 3.6 });
    M.wallshelf('w', -36.5, 21, 5.6, { w: 4.4, c: C.dark }); M.manhole(-41.6, 0, 17.2, { r: 1.5 });
    M.zone(-58.6, 10.2, -43.4, 17, 0, { c: '#9fa4a6', marks: C.accent }); M.at(-47.05, 1.9, 16.3, 0, () => { M.bx(0, 0, 0, 3.3, 0.8, 1.7, '#43474b', { ...SM, n: 'OpenDrawer' }); M.bx(0, 0.78, 0, 2.9, 0.08, 1.3, C.dark, { ...SM, n: 'DrawerBottom' }); wrench(-0.7, 0.86, 0, 30); M.bx(0.8, 0.82, 0, 0.7, 0.3, 0.9, C.main, { ...SM, n: 'DrawerBox' }); }); wrench(-43.9, 0.1, 18.4, 64);
  });
  M.in('Engine', () => {
    M.at(52, 0, -53, 0, () => { for (const x of [-5, 5]) M.bx(x, 0, 0, 1.6, 3.4, 6, C.dark, { n: 'Stand' }); M.cyl('x', 0, 5.6, 0, 3.4, 13, Wh, { n: 'Turbine' }); for (const x of [-6.4, -2.4, 2.4]) M.cyl('x', x, 5.6, 0, 3.7, 0.9, C.main, { n: 'TurbineRing' }); M.cyl('x', 6.8, 5.6, 0, 2.8, 1.4, C.dark, { n: 'Nozzle' }); M.cyl('x', -7, 5.6, 0, 3, 0.6, C.dark, { n: 'Intake' }); M.cyl('x', -7.4, 5.6, 0, 1, 1, C.accent, { n: 'Spinner', col: false }); for (const q of [0, 45, 90, 135]) M.part('b', [-7.34, 5.6, 0], [0.12, 5.6, 0.5], C.mid, { ...SM, r: [q, 0, 0], n: 'IntakeBlade' });
      M.cyl('x', 8, 5.6, 0, 1.9, 1.2, C.mid, { n: 'TestDuct' }); M.cyl('x', 9.2, 5.6, 0, 1.36, 1.4, C.mid, { n: 'TestDuct' }); M.ball(9.92, 5.6, 0, 1.36, C.mid, { n: 'TestDuct' }); M.cyl('y', 9.92, 8.4, 0, 1.36, 5.6, C.mid, { n: 'TestDuct' }); M.cyl('y', 9.92, 10.5, 0, 1.46, 0.7, C.main, { ...SM, n: 'Flange' }); M.box(-0.6, 5.2, 3.3, 1.6, 6.9, 3.5, C.dark, { ...SM, n: 'ServiceHatch' }); for (const x of [-4.6, 4.6]) cable([[x, 2.4, 1.6], [x, 2.4, 3.6], [x, 0.14, 3.6]], C.accent, 0.13); });
    arm(41, 0, -56, 20, { h: 3.4 }); M.table(59, 0, -36, 90, { w: 6, d: 3.4 }).crate(40.6, 0, -34.6, 180, { n: '71', w: 5, h: 4 }); M.stack(61, 0, -57.4, 0, {}); cask(49, 0, -42, 0, { n: 'E2' }); M.hatch('u', 52, 0.05, -47.8, 18, 1.6, { c: C.main, step: 2 }); M.text('w', 63.46, 8, -38.6, 8, 4.4, 'E-14', Wh); M.cross('u', 58, 0.05, -41, 3, C.dark);
    kiosk(56, 0, -48.7, 0); toolcart(54.9, 0, -34.2, 180); M.screen('n', -32.5, 58.6, 5, { w: 6.4, h: 3.4 }); M.cyl('z', 58.4, 3.9, -37.4, 0.9, 1.6, steel, { ...SM, n: 'Rotor' }); M.cyl('z', 58.4, 3.9, -37.4, 0.4, 2.4, C.main, { ...SM, n: 'RotorShaft' }); wrench(59.6, 3, -35.4, 70); toolbox(59, 3, -34.2, 0, C.dark);
    board('n', -32.5, 40.8, 5.2, { w: 5.4, h: 3.6, c: Wh }); M.extinguisher('w', 63.5, -41.4); M.mark('w', 63.46, 9.4, -57.6, { w: 3.6, h: 1.8, s: 'HOT-14', c: Wh, v: 4 });
    // световая рама, фундамент под стендом, потёртости перед стендом
    M.soffit(36.5, -59.5, 63.5, -32.5, 12, { b: 3, h: 1.2, glow: '#ffffff' }); M.podium(44, -57.4, 58.4, -49.8, 0, { c: '#a9aeb0', edge: C.main }); M.wear(43.4, 0, -40.8, 0, { w: 8, d: 5 });
  });
  M.in('Compressor', () => {
    M.tank(69, 0, -56, { r: 3, h: 9.4, leg: 1, n: '1' }).tank(76.4, 0, -56, { r: 3, h: 9.4, leg: 1, n: '2', c: Wh, nc: Wh }); M.pipe([[69, 10.8, -56], [82, 10.8, -56], [82, 10.8, -34]], 0.7, C.main, { flange: 6 }); M.hanger(75, 10.8, -56, 12, { r: 0.7 }).hanger(82, 10.8, -49, 12, { r: 0.7, ax: 'z' }); M.cyl('x', 72.7, 3.4, -56, 0.6, 2, C.mid, { ...SM, n: 'TankLink' }); M.cyl('z', 72.7, 3.4, -55.2, 0.9, 0.2, C.accent, { ...SM, n: 'Valve' }); M.cyl('z', 72.7, 3.4, -55.5, 0.18, 0.8, C.dark, { ...SM, n: 'Valve' }); M.pump(78, 0, -40.6, 0, { n: 'K1', h: 10.8 }); M.crate(67, 0, -35, 0, { n: '', w: 4 }); M.hatch('u', 74, 0.05, -49.6, 14, 2, { c: C.main, step: 2 }); M.barrier(71, 0, -39, 90, { l: 5 });
    board('e', 64.5, -37.4, 4.4, { w: 5.6, h: 4, c: Wh, led: [C.accent, C.main, C.accent], up: 3.2 }); M.hose('n', -32.5, 79.4, 3.4, { c: C.main }); M.extinguisher('n', -32.5, 82.2); trench(77.4, 0, -45, 0, 9); M.raft(74, 12, -44.6, { w: 7, d: 14, c: '#9aa0a3' }); M.podium(65.3, -59.4, 79.9, -52.5, 0, { c: '#5a5e62', edge: C.main }); M.mark('n', 67.6, 7, -32.54, { w: 4.4, h: 2, s: '10 BAR', c: Wh, v: 4 });
  });
  M.in('Paint', () => {
    M.at(49.6, 0, -11, 0, () => { M.box(-5, 0, -1, -4, 2.4, 1, C.dark, { n: 'Stand' }).box(4, 0, -1, 5, 2.4, 1, C.dark, { n: 'Stand' }); M.rbox(-7, 2.4, -3, 7, 7.2, 3, 1.5, '#f2f3f0', 'x', { n: 'Hull' }); M.box(-1.4, 2.3, -3.08, 7.1, 7.3, 3.08, C.main, { n: 'HullPaint', col: false }); for (const x of [-1.4, 3.4]) M.box(x - 0.12, 2.22, -3.16, x + 0.12, 7.38, 3.16, '#5e0f0b', { ...SM, n: 'HullSeam' }); for (const k of [-1, 1]) { M.box(4.2, 4.4, k * 3.1 - 0.08, 6.4, 6.4, k * 3.1 + 0.08, '#5e0f0b', { ...SM, n: 'HullWindow' }); M.box(-6.4, 3.6, k * 3 - 0.06, -1.5, 3.8, k * 3 + 0.06, '#c9b5b2', { ...SM, n: 'HullSeam' }); } });
    // камера: белая рама и подиум внутри красной коробки, графитовые решётки в полу
    for (const z of [-28, -23, -5]) { const c = z < -25 ? '#5e0f0b' : Wh; for (const x of [37.6, 60.4]) { M.bx(x, 0, z, 1, 10.4, 1, c, { n: 'Frame' }); M.bx(x, 0, z, 1.4, 1, 1.4, C.dark, { ...SM, n: 'FrameFoot' }); } M.box(37.1, 10.4, z - 0.5, 60.9, 11.2, z + 0.5, c, { n: 'Frame' }); }
    M.podium(41.4, -15.6, 57.8, -6.4, 0, { c: '#eceeeb', edge: C.dark, glow: '#ffffff' }); M.neon(39, 10.2, -5.2, 59, 10.4, -4.8, '#ffffff', 0.8, 18); for (const z of [-26, -23.4]) M.box(40, -0.2, z - 0.8, 59, 0.05, z + 0.8, C.dark, { n: 'Grate', col: false, sh: false });
    barrel(38.4, 0, -25.5, Wh); barrel(40.7, 0, -26.2, C.dark); barrel(58.6, 0, -29.6, Wh); M.softcase(56.2, 0, -25.6, 0, { w: 5.4, h: 4, d: 3.2, c: Wh });
    // портал с распылителем над корпусом, фильтры на стене, пульт
    for (const x of [44, 55.4]) { M.box(x - 0.3, 9.8, -22.5, x + 0.3, 10.45, -5.5, Wh, { ...SM, n: 'SprayRail' }); } M.box(43.4, 9.2, -11.6, 56, 9.85, -10.4, C.dark, { ...SM, n: 'SprayBridge' }); M.bx(47, 8.5, -11, 1.6, 1.9, 1.7, C.dark, { ...SM, n: 'SprayHead' }); M.cyl('y', 47, 8.1, -11, 0.3, 0.9, '#f2f3f0', { ...SM, n: 'SprayNozzle' }); M.cyl('y', 47, 7.6, -11, 0.55, 0.14, '#ffd9cf', { ...SM, m: 'Neon', n: 'SprayGlow' }); M.text('s', 45.3, 4.8, -7.97, 4, 2.4, 'C-2', '#5e0f0b');
    for (const x of [42.6, 53.4]) M.on('n', -2.5, x, 1.2, () => { M.bx(0, 0, 0.1, 9.4, 7.6, 0.26, C.dark, { ...SM, n: 'FilterFrame' }); for (let i = 0; i < 4; i++) M.bx((i - 1.5) * 2.2, 0.5, 0.26, 1.7, 6.6, 0.24, '#d3d6d4', { ...SM, n: 'FilterPanel' }); });
    M.hose('s', -31.5, 42.2, 3.4, { c: Wh }); board('s', -31.5, 57.4, 5, { w: 5, h: 3.6, n: 2, c: '#43474b', led: '#ffd9cf', up: 3.2 }); M.barrier(43.4, 0, -20.4, 90, { l: 5.4, c: '#f2f3f0', hc: C.main }); M.text('w', 61.46, 7.4, -9.4, 7, 5, 'C-2', Wh);
    // выкраски от белой до тёмной на рейке; пролитая краска, конус и напыление вокруг подиума
    M.on('e', 36.5, -27.4, 4.4, () => { M.bx(0, 3.4, 0.1, 7, 0.24, 0.3, C.dark, { ...SM, n: 'SwatchRail' }); ['#eceeeb', '#f3a29c', '#e5281e', '#5e0f0b'].forEach((c, i) => M.bx((i - 1.5) * 1.7, 0, 0.14, 1.4, 3.5, 0.16, c, { ...SM, n: 'Swatch' })); });
    puddle(55.4, 0, -29, 1.2, Wh); M.cone(54, 0, -27.6, { c: C.accent }); M.wear(49.8, 0, -17.8, 0, { w: 15, d: 3.6, c: '#ffffff', v: 1 });
  });
  M.in('Lockers', () => {
    M.lockers(74.6, 0, -16.4, 0, { n: 4, h: 7.6 }).lockers(74.6, 0, -18.9, 180, { n: 4, h: 7.6, door: C.dark }); M.lockers(82.4, 0, -25.4, 270, { n: 4 }).lockers(63.8, 0, -26.8, 90, { n: 3 }); M.bench(74.6, 0, -10.6, 0, { w: 9 }).bench(76, 0, -24.4, 0, { w: 7 }); M.lockers(63.6, 0, -7.4, 90, { n: 3, door: C.dark }); M.crate(81, 0, -5, 0, { n: '', w: 4 }); 
    // вытяжка над островом шкафов: короб между лампами и два патрубка вниз; торец острова к двери покрасочной — красный щит с номером
    M.duct(73, 9.9, -17, 90, { l: 29.2, w: 2.4, h: 1.5, c: '#aeb3b4' }); for (const z of [-28.5, -17.6, -5.5]) M.bx(73, 11.3, z, 2.9, 0.7, 0.3, C.dark, { ...SM, n: 'DuctHanger' }); for (const z of [-16.4, -18.9]) M.cyl('y', 73, 8.85, z, 0.7, 2.3, C.mid, { ...SM, n: 'DuctNeck' });
    M.box(69.02, 0.6, -20.15, 69.45, 7.7, -15.15, C.main, { ...SM, n: 'IslandEnd' }); M.box(68.94, 6.9, -20.2, 69.5, 7.3, -15.1, C.dark, { ...SM, n: 'IslandEndBand' }); M.text('w', 69, 4.4, -17.65, 4, 3.6, '08', Wh);
    // умывальник с зеркалом, комбинезоны под окном, вещи на лавках
    M.on('n', -2.5, 68.4, 0, () => { M.bx(0, 2.3, 0.6, 5.2, 0.7, 1.2, Wh, { ...SM, n: 'SinkTop' }); M.bx(0, 0, 0.45, 4.4, 2.3, 0.9, C.dark, { ...SM, n: 'SinkBase' }); for (const q of [-1.3, 1.3]) { M.bx(q, 2.98, 0.62, 1.7, 0.08, 0.8, C.dark, { ...SM, n: 'Sink' }); M.cyl('y', q, 3.4, 0.25, 0.12, 0.9, C.mid, { ...SM, n: 'Tap' }); } M.bx(0, 4.6, 0.05, 5, 3, 0.16, C.glass, { ...SM, n: 'Mirror' }); M.bx(0, 7.7, 0.15, 5, 0.3, 0.3, '#ffffff', { ...SM, m: 'Neon', n: 'MirrorLamp' }); });
    coats('w', 83.5, -14, 6.4, { n: 4, c: [C.main, Wh, C.main, C.dark], long: true }); for (const [x, z, c] of [[72, -10.6, Wh], [77.6, -24.4, C.dark]]) { M.bx(x, 1.8, z, 1.5, 0.5, 1.1, c, { ...SM, n: 'Towel' }); M.bx(x + 0.1, 2.3, z, 1.3, 0.35, 1, C.main, { ...SM, n: 'Towel' }); }
    M.ebox('s', -31.5, 80.6, 4.6, { up: 3.8 }); M.zone(64.9, -7.4, 72.4, -2.7, 0, { c: '#d3d6d4', marks: null }); trench(69, 0.03, -5, 0, 4.6);
  });
  M.in('StairE', () => { M.box(57.4, 0, -1.2, 62.6, 8.9, 5.3, C.main, { n: 'StairCore' }); M.text('u', 61.6, 0.05, 16, 5, 5, '-1', C.main); M.chevron('u', 40, 0.05, 16, 3, C.main, 270, 2); M.crate(62.8, 0, 21, 180, { n: '14', w: 4 });  M.bench(51, 0, 22.4, 0, { w: 7 });
    // красная балка на краю лестничного проёма, поперечные рёбра между круглыми лампами
    M.box(36.5, 10.7, 6.2, 65.5, 12, 7, C.main, { ...SM, n: 'StairHeader' }); M.ribsceil(37.67, 7, 64.33, 23.5, 12, { ax: 'z', n: 4, h: 0.8, w: 0.7, c: '#aeb3b4' });
    closet('s', 5.3, 60, 0, { s: 'EL-2' }); sign(42.4, 12, 15.4, 90, 'T-14 / -1', { w: 7.2 }); M.screen('w', 65.5, 17.6, 5.4, { w: 6.4, h: 3.4, v: 1 }); M.vent('e', 36.5, 17.4, 7.8, { w: 4.6 }); M.bx(49, 1.8, 22.4, 2.2, 1.3, 1.1, C.dark, { ...SM, n: 'Bag' }).bx(49, 3.1, 22.4, 1.1, 0.3, 0.2, C.main, { ...SM, n: 'BagHandle' }); });
  M.in('Reception', () => {
    M.rbox(76.6, 0, 3, 81, 3.6, 16, 1.4, C.dark, 'y', { n: 'Desk' }); M.rbox(76.3, 3.6, 2.7, 81.3, 4, 16.3, 1.5, C.main, 'y', { n: 'DeskTop' }); M.on('w', 76.6, 9.5, 0, () => { for (const q of [-3.6, 0, 3.6]) M.bx(q, 0.8, 0.02, 3.3, 2.4, 0.14, '#43474b', { ...SM, n: 'DeskPanel' }); M.bx(0, 0.3, 0.06, 10.4, 0.2, 0.16, C.accent, { ...SM, m: 'Neon', n: 'DeskGlow' }); }); display(79.4, 4, 5.6, 285, {}); display(79.4, 4, 8.8, 255, { c: '#a5bc12' }); M.trinkets(78.4, 4, 12.6, 90, { w: 3.6 }); M.bench(68, 0, 1, 90, { w: 5 }); M.column(72.8, 0, 17.2, { s: 2.4, n: 'R' }); M.text('s', 69.5, 7.4, -1.46, 5, 5, 'IN', Wh); M.hatch('u', 75, 0.05, 21.4, 11, 2, { c: C.main, step: 2 });
    M.paint(68.4, 4, 69.4, 20, 0, C.main); M.screen('e', 66.5, 18.6, 4.8, { w: 7.4, h: 4, v: 1 }); M.hang(78, 12, 21.5, 0, { w: 7, s: 'CARGO', tc: Wh }); M.sconce('e', 66.5, 3.4, 9.6);
    // красная панель света над стойкой, подиум, стул отодвинут, чемодан ждёт у лавки
    M.raft(75, 12, 8.8, { w: 6.4, d: 13, c: C.main }); M.podium(75.4, 2.6, 83.2, 17, 0, { h: 0.36, c: '#b9bdbd', edge: C.dark }); M.chair(82.2, 0.36, 9.6, 296); M.at(69.8, 0, 5.2, 14, () => { M.bx(0, 0.15, 0, 1.1, 2.3, 2, C.dark, { ...SM, n: 'Suitcase' }); M.bx(0, 2.45, 0, 0.2, 0.7, 0.9, C.mid, { ...SM, n: 'SuitcaseHandle' }); for (const k of [-0.6, 0.6]) M.bx(0, 0.1, k, 1.16, 2.4, 0.16, C.main, { ...SM, n: 'SuitcaseBand' }); });
  });

  // ── крылья, 2 этаж ──
  M.in('LandW', () => { M.barrier(-55, y, -13, 0, { l: 9, hc: C.main }); cask(-42, y, -9.4, 90, { n: 'L2' }); M.column(-41.6, y, -21.8, { s: 3 }).text('w', -43.13, y + 7.2, -21.8, 2.7, 2.4, '2'); M.bench(-60, y, -22.4, 0, { w: 7 }); M.crate(-69.6, y, -4, 90, { n: '', w: 4 }); M.text('s', -58.6, y + 7.4, -23.46, 9, 5, 'W-2', C.main); M.paint(-71.4, -17.4, -36.6, -16.6, y, C.main); M.lockers(-41, y, 4.2, 180, { n: 3, h: 7.4 });
    M.dispenser(-67.4, y, -21.9, 0, { i: 0, s: 'H2O', glow: '#8fb0b4' }); M.bay('n', 5.5, -56, y + 4, { w: 10, h: 5 });
    { // схема этажа: контуры крыльев и ангара, точка «вы здесь»
      const it = [{ t: 'rect', x: 2.7, y: 1, w: 2.8, h: 1.9, c: C.main }], q = (x, z, w, h) => it.push({ t: 'rect', x, y: z, w, h: 0.12, c: C.dark }, { t: 'rect', x, y: z + h - 0.12, w, h: 0.12, c: C.dark }, { t: 'rect', x, y: z, w: 0.12, h, c: C.dark }, { t: 'rect', x: x + w - 0.12, y: z, w: 0.12, h, c: C.dark });
      q(0, 0.3, 2.6, 1.5); q(0, 1.7, 1.4, 1.2); q(1.3, 1.7, 1.3, 1.2); q(4.2, 2.8, 1.4, 0.9); q(5.6, 0.3, 2.6, 1.5); q(5.6, 1.7, 1.5, 1.2); it.push({ t: 'disc', x: 1.95, y: 2.3, r: 0.26, c: C.main }); M.decal('n', -56, y + 6.3, 5.23, 8.2, 3.7, it); } M.mark('n', -56, y + 10.2, 5.46, { w: 4.4, h: 1.5, s: 'LEVEL 2', c: C.main, v: 1 }); M.extinguisher('n', 5.5, -46.6, y + 1.6); sign(-46, y + 12, -21.6, 0, 'D-2');
    M.text('w', -36.54, y + 9.95, -20, 6, 1.2, 'HANGAR', C.dark, { f: 'wide' }); });
  M.in('Drafting', () => {
    for (const [x, z] of [[-58, -45.4], [-48.6, -45.4], [-58, -35], [-48.6, -35]]) { for (const k of [-2.4, 2.4]) M.bx(x + k, y, z, 0.7, 2.8, 2.4, C.dark, { n: 'DeskLeg' }); M.part('b', [x, y + 3.7, z], [7, 0.4, 5], Wh, { r: [24, 0, 0], n: 'DraftBoard' }); M.part('b', [x, y + 3.95, z + 0.1], [6, 0.06, 3.8], z < -40 ? C.main : '#aebdc4', { r: [24, 0, 0], n: 'Sheet', col: false });
      const k = z < -40 ? Wh : C.dark, on = (dx, dz, w, d) => M.part('b', [x + dx, y + 3.99 - dz * 0.407, z + 0.12 + dz * 0.914], [w, 0.06, d], k, { ...SM, r: [24, 0, 0], n: 'DrawingLine' }); on(-0.6, -1, 3.8, 0.12); on(-1.4, 0.4, 1.7, 1.3); on(1.5, 1.2, 2, 0.12);
      M.bx(x + 3.2, y + 3, z - 1.9, 0.2, 3.8, 0.2, C.dark, { ...SM, n: 'DeskLamp' }).bx(x + 1.9, y + 6.7, z - 1.6, 2.8, 0.24, 0.7, C.dark, { ...SM, n: 'DeskLamp' }).bx(x + 1.9, y + 6.6, z - 1.6, 2.5, 0.12, 0.45, '#ffffff', { ...SM, m: 'Neon', n: 'DeskLampGlow' }); }
    M.chair(-57.4, y, -41.4, 168).chair(-48.9, y, -31, 192).chair(-58.2, y, -30.8, 150);
    M.bx(-38.2, y, -40.6, 3.4, 4.4, 10, C.light, { n: 'Plotter' }).bx(-38.3, y + 4.4, -40.6, 3.6, 0.4, 10.4, C.main, { n: 'PlotterTop' }); M.cyl('z', -38.7, y + 5.2, -40.6, 0.5, 8.6, Wh, { ...SM, n: 'PaperRoll' }); M.box(-40.04, y + 1, -44, -39.9, y + 3.9, -37.4, '#aebdc4', { ...SM, n: 'PrintSheet' }).box(-40.1, y + 3.8, -45, -39.88, y + 4.1, -36.2, C.dark, { ...SM, n: 'PrintSlot' }); M.shelf(-52, y, -51.8, 0, { w: 9, h: 3, n: 1 });
    M.bx(-63.6, y, -51.6, 2.4, 2.2, 2.4, C.dark, { ...SM, n: 'TubeBin' }); for (const [a, c, h, k] of [[-0.5, -0.4, 4.4, Wh], [0.5, -0.5, 3.6, C.main], [0.1, 0.5, 4, '#aebdc4']]) M.cyl('y', -63.6 + a, y + h / 2 + 0.6, -51.6 + c, 0.4, h, k, { ...SM, n: 'Tube' }); M.wallshelf('e', -65.5, -48.6, y + 5.4, { w: 5, c: C.dark }); M.bay('n', -24.5, -39.6, y + 5.8, { w: 5, h: 4.3, s: 'D-14' }); M.column(-53.3, y, -44, { s: 2 }); M.lockers(-39.6, y, -25.8, 180, { n: 2, h: 5 });
    const plan = [{ t: 'rect', x: 0, y: 0, w: 14, h: 7, c: C.main }]; for (let i = 1; i < 14; i++) plan.push({ t: 'rect', x: i, y: 0, w: 0.04, h: 7, c: '#f3a29c' }); for (let i = 1; i < 7; i++) plan.push({ t: 'rect', x: 0, y: i, w: 14, h: 0.04, c: '#f3a29c' }); plan.push({ t: 'rect', x: 4.4, y: 2.2, w: 5.2, h: 3, c: '#ffffff' }, { t: 'rect', x: 1, y: 1.4, w: 3.2, h: 0.24, c: '#ffffff', rot: -24 }, { t: 'rect', x: 9.8, y: 1.4, w: 3.2, h: 0.24, c: '#ffffff', rot: 24 }, { t: 'ring', x: 7, y: 3.7, r: 1, w: 0.2, c: C.main });
    M.decal('n', -57.6, y + 6.2, -24.54, 14, 7, plan);
    // балки между лампами опираются на колонну; листы упали с плоттера, рулон откатился
    M.ribsceil(-65.5, -49, -36.5, -29, y + 12, { n: 2, h: 1, c: C.main });
    [[-42.6, -38.6, 14, '#aebdc4'], [-44.2, -41.2, -28, Wh], [-43.2, -43.6, 52, C.main]].forEach(([x, z, r, c]) => M.at(x, y, z, r, () => { M.bx(0, 0.02, 0, 2.7, 0.06, 1.9, c, { ...SM, n: 'FloorSheet' }); for (const [q, w, d] of [[-0.5, 1.8, 0.1], [0.1, 1.1, 0.5]]) M.bx(-0.3, 0.06, q, w, 0.05, d, c === C.main ? Wh : C.dark, { ...SM, n: 'SheetLine' }); })); M.part('c', [-61.4, y + 0.3, -48.4], [3.6, 0.56, 0.56], C.main, { ...SM, r: [0, 34, 0], n: 'Tube' });
  });
  M.in('Crew', () => { for (const x of [-60, -53, -46]) M.pod(x, y, 19, 0, { l: 8, glow: '#ffb59f', c: Wh }); for (const x of [-56.5, -49.5]) { M.bx(x, y, 20, 0.6, 7.4, 7, '#6d2320', { n: 'Divider' }); M.bx(x, y + 7.3, 20, 0.9, 0.3, 7.2, C.dark, { ...SM, n: 'DividerCap' }); M.bx(x, y, 16.4, 0.9, 7.4, 0.3, C.dark, { ...SM, n: 'DividerPost' }); }
    // у каждой койки: свет для чтения, номер, ввод в пол; у одной брошены ботинки и сумка
    [-60, -53, -46].forEach((x, i) => { M.sconce('n', 23.5, x, y + 5.6, { w: 3, c: '#ffe3d6' }); M.mark('n', x, y + 7.8, 23.46, { w: 3.4, h: 1.5, s: 'B-' + (i + 1), c: Wh, v: 1 }); M.cyl('y', x - 1.1, y + 0.3, 14.2, 0.3, 0.6, C.dark, { ...SM, n: 'PodInlet' }); });
    for (const k of [0, 0.8]) { M.bx(-53.6 + k, y, 13.8, 0.5, 0.4, 1.3, C.dark, { ...SM, n: 'Boot' }); M.bx(-53.6 + k, y + 0.4, 14.15, 0.5, 1, 0.6, C.main, { ...SM, n: 'Boot' }); } M.bx(-57.2, y, 14.6, 1.6, 1.4, 1.1, C.main, { ...SM, n: 'Bag' }).bx(-57.2, y + 1.4, 14.6, 1, 0.3, 0.2, C.dark, { ...SM, n: 'BagHandle' });
    display(-37.8, y + 2.6, 13, 270, { c: '#ffb59f' }); M.trinkets(-38.3, y + 2.6, 16.6, 90, { w: 3.6, n: 3 }).chair(-41.2, y, 13, 80, { c: C.dark }); M.screen('s', 6.5, -42, y + 4.4, { w: 7, h: 3.8, v: 2, c: '#ff8a78' }); coats('n', 23.5, -67.6, y + 7.4, { n: 2, c: [Wh, C.dark] }); M.soffit(-71.5, 6.5, -36.5, 23.5, y + 12, { b: 2.2, h: 1.2, c: '#6d2320', glow: '#ffc9b8' }); M.lockers(-54, y, 7.8, 0, { n: 5, h: 7.4, door: C.dark }); M.table(-38.3, y, 15, 90, { w: 8, h: 2.6 }); M.crate(-69, y, 21.6, 0, { n: '', w: 4 }); M.text('s', -42, y + 9.6, 6.54, 7, 1.4, 'CREW', Wh, { f: 'wide' }); });
  M.in('Control', () => {
    M.console(30.6, y, 45.6, 180, { w: 8, screen: '#ff6a55' }); M.table(14.4, y, 45.6, 0, { w: 7.4, h: 2.8 }); M.at(33.6, y, 38, 270, () => M.console(0, 0, 0, 0, { w: 8, screen: C.accent }));
    M.podium(13, 29.2, 28, 39.8, y, { h: 0.3, c: '#4b5054', edge: C.main }); M.rbox(15, y, 31, 26, y + 3, 38, 2, '#3c4044', 'y', { n: 'HoloTable' }); M.rbox(14.94, y + 2.66, 30.94, 26.06, y + 2.76, 38.06, 2.05, C.accent, 'y', { ...SM, m: 'Neon', n: 'ScreenGlow' }); M.rbox(15.8, y + 3, 31.8, 25.2, y + 3.2, 37.2, 1.7, C.cut, 'y', { n: 'HoloTop', col: false }); M.light([20.5, y + 5, 34.5], [20.5, y + 5, 34.5], '#e4f58a', 0.5, 14);
    // голограмма депо над столом: лаймовая на чёрном стекле, сверху проектор
    // имя ScreenGlow даёт мягкое свечение экрана, а не лампы
    { const H = { ...SM, m: 'Neon', n: 'ScreenGlow' }, q = y + 3.24, lo = '#5a6a0c', body = '#0e1008', ln = (p, t) => bar(p, t, 0.09, 0.09, C.accent, H);
      for (let i = 0; i < 4; i++) M.box(17 + i * 2.35, y + 3.16, 32, 17.08 + i * 2.35, y + 3.23, 37, lo, H); for (const z of [32.9, 34.5, 36.1]) M.box(16, y + 3.16, z, 25, y + 3.25, z + 0.08, lo, H);
      for (const [x, z, w, h, d] of [[20.5, 34.6, 3.2, 1.3, 2.3], [17.55, 34.95, 2.3, 0.6, 1.6], [17.55, 33.25, 2.3, 0.6, 1.5], [17.9, 34.6, 1.5, 1.25, 2.1], [23.45, 34.95, 2.3, 0.6, 1.6], [23.45, 33.25, 2.3, 0.6, 1.5], [23.1, 34.6, 1.5, 1.25, 2.1], [21.6, 36.3, 1.2, 1.1, 1]]) { M.bx(x, q, z, w, h, d, body, H); M.bx(x, q + h, z, w + 0.06, 0.07, d + 0.06, C.accent, H); M.bx(x, q + h, z, w - 0.18, 0.12, d - 0.18, '#1c2109', H); }
      M.bx(18.95, q, 36.05, 0.3, 2.3, 0.18, '#ffffff', H); M.wedge(18.9, q + 1.42, 33.45, 22.1, q + 1.9, 35.75, '+z', body, H); ln([18.9, q + 1.92, 35.75], [22.1, q + 1.92, 35.75]); for (const x of [18.9, 22.1]) ln([x, q + 1.44, 33.45], [x, q + 1.92, 35.75]);
      for (const k of [-1, 1]) { const a = 20.5 + k * 4.2, c = 20.5 + k * 1.75; M.wedge(Math.min(a, c), q, 35.9, Math.max(a, c), q + 1.6, 36.8, k < 0 ? '+x' : '-x', body, H); for (const z of [35.9, 36.8]) ln([a, q + 0.02, z], [c, q + 1.62, z]); } }
    M.soffit(8.5, 24.5, 35.5, 47.5, y + 12, { b: 3, h: 1.6, c: '#2b2e31', glow: '#ff4a36' }); M.cyl('y', 20.5, y + 11.2, 34.5, 0.5, 1.7, C.mid, { ...SM, n: 'ProjectorPost' }); M.rbox(18.6, y + 9.9, 33.2, 22.4, y + 10.45, 35.8, 1.2, C.mid, 'y', { ...SM, n: 'Projector' }); M.box(19.6, y + 9.8, 34, 21.4, y + 9.95, 35, C.accent, { ...SM, m: 'Neon', n: 'ScreenGlow' });
    M.chair(30.6, y, 42.2, 10, { c: C.main }).chair(30, y, 37.4, 80, { c: C.main }).chair(14.6, y, 42, 350, { c: C.main }); display(13, y + 2.8, 45.9, 180, { c: '#ff6a55' }); M.trinkets(16, y + 2.8, 45.4, 180, { w: 3, n: 3 });
    M.at(21, y + 11.05, 45.6, 0, () => { M.bx(0, -3.4, 0, 9, 2.8, 0.5, C.dark, { ...SM, n: 'HangScreen' }); M.bx(0, -3.2, -0.24, 8.5, 2.4, 0.08, '#ff6a55', { ...SM, m: 'Neon', n: 'HangGlow' }); M.mark('n', 0, -2, -0.3, { w: 7.4, h: 1.8, s: 'BAY 14', v: 3 }); });
    M.rack(11, y, 26.4, 0, { led: C.main }); cable([[13.1, y + 0.14, 32.6], [11, y + 0.14, 32.6], [11, y + 0.14, 28]], C.main); M.hatch('u', 22, y + 0.05, 41.6, 20, 1.6, { c: C.main, step: 2 });
  });
  M.in('Canteen', () => { for (const [x, z] of [[45, 19], [56, 19]]) { M.table(x, y, z, 0, { w: 7 }); M.bench(x, y, z + 3, 0, { w: 7 }).bench(x, y, z - 3, 0, { w: 7 }); } M.bx(68, y, 20.6, 7, 3.8, 3, C.dark, { n: 'Bar' }).bx(68, y + 3.8, 20.6, 7.4, 0.4, 3.4, C.main, { n: 'BarTop' }); M.lockers(37.8, y, 20.9, 90, { n: 2, w: 2.4, h: 7.6, door: C.accent }); M.crate(38.6, y, 3.4, 0, { n: '', w: 4 }); M.text('s', 56, y + 7.4, -1.46, 13, 4.6, 'E-2', Wh, { f: 'wide' }); M.barrier(54, y, 10.6, 0, { l: 7, hc: C.main });
    // раздача: направляющая, лотки, стекло, меню; автомат рядом; подносы на столах
    M.on('n', 19.1, 68, y, () => { for (const q of [-2.2, 0, 2.2]) M.bx(q, 0.6, 0.02, 2, 2, 0.14, '#43474b', { ...SM, n: 'BarPanel' }); M.bx(0, 2.95, 0.5, 6.8, 0.16, 1, steel, { ...SM, n: 'TrayRail' }); }); [[66, C.main], [68, Wh], [70, C.accent]].forEach(([x, c]) => { M.bx(x, y + 4.15, 20.9, 1.7, 0.14, 1.6, C.dark, { ...SM, n: 'FoodPan' }); M.bx(x, y + 4.2, 20.9, 1.3, 0.16, 1.2, c, { ...SM, n: 'Food' }); });
    M.box(64.6, y + 5, 19.5, 71.4, y + 6.3, 19.6, C.glass, { ...SM, m: 'Glass', t: 0.5, n: 'BarGlass' }); for (const x of [64.7, 71.2]) M.bx(x, y + 4.2, 19.55, 0.2, 2.2, 0.24, C.dark, { ...SM, n: 'BarGlassPost' }); M.screen('n', 23.5, 68, y + 6.8, { w: 6.4, h: 3, v: 1 }); M.dispenser(61.8, y, 22, 180, { i: 0, c: C.mid, s: 'SNACK', glow: '#b9a49f' });
    for (const [x, z, c] of [[43.4, 18.2, C.main], [46.8, 19.8, C.dark], [54.6, 19.8, C.main], [57.6, 18.2, C.dark]]) { M.bx(x, y + 3, z, 1.8, 0.12, 1.2, c, { ...SM, n: 'Tray' }); M.cyl('y', x - 0.4, y + 3.24, z, 0.42, 0.26, Wh, { ...SM, n: 'Bowl' }); M.cyl('y', x + 0.5, y + 3.4, z + 0.2, 0.2, 0.6, steel, { ...SM, n: 'Cup' }); }
    M.bay('n', 23.5, 45, y + 4.6, { w: 11, h: 4.8, c: C.main, trim: C.deep }); M.text('n', 45, y + 7, 23.22, 8, 2.6, 'MESS', Wh, { f: 'wide' }); M.sconce('n', 23.5, 55.6, y + 8, { w: 4 }); M.ebox('s', -1.5, 68.2, y + 4.2, { up: 4.2 }); M.raft(54, y + 12, 11, { w: 24, d: 8, c: C.main }); M.zone(40.2, 14.4, 60.6, 23.3, y, { c: '#b9bdbd', marks: null }); M.slats('n', 23.5, 68, y + 0.8, { w: 7, h: 5.6 });
    M.at(50.7, y, 15, 24, () => { M.bx(0, 0.06, 0, 1.8, 0.12, 1.2, C.main, { ...SM, n: 'Tray' }); M.cyl('x', 1.5, 0.26, 0.5, 0.2, 0.6, steel, { ...SM, n: 'Cup' }); M.cyl('y', -1.5, 0.1, 0.6, 0.42, 0.2, Wh, { ...SM, n: 'Bowl' }); }); });
  M.in('Power', () => {
    for (let i = 0; i < 2; i++) { const o = { led: i % 2 ? '#ff5a44' : C.accent, c: C.mid, h: 9.4 }; M.rack(55.6 + i * 3.8, y, -27, 0, o).rack(63.7, y, -10 + i * 3.8, 270, o); } M.rack(40, y, -27.6, 0, { led: '#ff5a44', c: C.mid }).rack(43.8, y, -27.6, 0, { led: C.accent, c: C.mid });
    M.bx(47, y, -13, 5, 7.6, 5, '#4f4648', { n: 'Transformer' }); for (let i = 0; i < 4; i++) M.bx(47, y + 1 + i * 1.6, -13, 5.5, 0.7, 5.5, '#d3d6d4', { n: 'TransformerFin', col: false });
    for (const [f, k] of [['w', -1], ['e', 1]]) { M.bx(47 + k * 2.84, y + 2.9, -13, 0.24, 2.4, 3.8, '#ffffff', { ...SM, n: 'TransformerPlate' }); M.mark(f, 47 + k * 2.98, y + 4.1, -13, { w: 3.2, h: 1.5, s: 'HV-6', c: '#1d1c1e', v: 4 }); } M.pipe([[47, y + 7.6, -13], [47, y + 11.6, -13]], 0.8, C.main); M.neon(36.5, y + 0.8, -30, 36.8, y + 1, -17, '#ff4a36', 0.7, 14);
    // изоляторы на трансформаторе, лоток над стойками, щит у двери, стояки
    for (const a of [-1, 1]) for (const c of [-1, 1]) { M.cyl('y', 47 + a * 1.7, y + 8.6, -13 + c * 1.7, 0.34, 2.1, Wh, { ...SM, n: 'Insulator' }); M.cyl('y', 47 + a * 1.7, y + 8.7, -13 + c * 1.7, 0.62, 0.3, '#1f1e21', { ...SM, n: 'InsulatorRing' }); } M.bx(47, y + 9.6, -14.7, 3.8, 0.24, 0.3, C.accent, { ...SM, n: 'BusBar' }).bx(47, y + 9.6, -11.3, 3.8, 0.24, 0.3, C.accent, { ...SM, n: 'BusBar' });
    M.bx(49.8, y + 10.6, -27.4, 23, 0.4, 2, '#1f1e21', { ...SM, n: 'Tray' }); for (const x of [39, 50, 60.6]) M.bx(x, y + 10.4, -27.4, 0.4, 1.6, 2.4, C.main, { ...SM, n: 'TrayHanger' }); for (const [x, h] of [[40, 9], [43.8, 9], [55.6, 9.4], [59.4, 9.4]]) M.bx(x, y + h, -27.4, 1, 10.6 - h, 0.6, '#1f1e21', { ...SM, n: 'Conduit' }); M.neon(39.6, y + 10.5, -26.4, 60, y + 10.7, -26.2, '#ff4a36');
    board('e', 36.5, -23, y + 2.8, { w: 9, h: 5, n: 4, led: [C.accent, '#ff5a44', C.accent, C.accent] }); M.risers('n', -2.5, 64, y, { h: 12, n: 2, r: 0.44, c: [C.main, '#1f1e21'] }); M.text('w', 35.46, y + 9.32, -13.3, 3.6, 0.95, 'PWR', C.main); M.portal('e', 36.5, -12.5, y, { s: 'HANGAR', c: '#d3d6d4', tc: '#1d1c1e', glow: '#ffffff', stripe: false }); // дверь закрыта трансформатором, поэтому указатель на неё висит под балкой сбоку
    M.at(42.6, y + 8.85, -20.8, 90, () => { M.decal('s', -2.15, 0.85, 0.24, 1.3, 1, [{ t: 'rect', x: 0.12, y: 0.44, w: 1.1, h: 0.12, c: '#1d1c1e' }, { t: 'rect', x: 0.03, y: 0.27, w: 0.5, h: 0.12, c: '#1d1c1e', rot: -45 }, { t: 'rect', x: 0.03, y: 0.61, w: 0.5, h: 0.12, c: '#1d1c1e', rot: 45 }]); M.bx(0, 0, 0, 6, 1.7, 0.3, '#1d1c1e', { ...SM, n: 'HangSign' }); for (const k of [-1, 1]) { M.bx(k * 2.2, 1.65, 0, 0.14, 1.7, 0.14, '#1d1c1e', { ...SM, n: 'Hanger' }); M.bx(0, 0.18, k * 0.17, 5.64, 1.34, 0.1, '#ffe6df', { ...SM, m: 'Neon', n: 'ScreenGlow' }); M.text(k > 0 ? 's' : 'n', k > 0 ? 0.65 : 0, 0.85, k * 0.24, 3.9, 0.9, 'HANGAR', '#1d1c1e', { f: 'wide' }); } });
    // переносная лампа ремонтника светит в открытый канал: белое пятно посреди красной комнаты
    M.at(61.4, y, -22.5, 316, () => { M.cyl('y', 0, 0.1, 0, 0.9, 0.2, C.dark, { ...SM, n: 'WorkLampFoot' }); M.bx(0, 0.1, 0, 0.24, 5.6, 0.24, C.mid, { ...SM, n: 'WorkLampPost' }); M.bx(0, 5.2, 0.3, 2.4, 1.3, 0.5, C.main, { ...SM, n: 'WorkLampHead' }); M.bx(0, 5.38, 0.56, 2, 0.94, 0.1, '#fff6ea', { ...SM, m: 'Neon', n: 'WorkLampGlow' }); }); M.light([58.4, y + 6.4, -18.8], [58.4, y + 6.4, -18.8], '#fff1e6', 1.5, 26);
    // балки между лампами, фундамент трансформатора; вскрытый кабельный канал: крышка снята, жилы наружу
    M.ribsceil(36.5, -18, 65.5, -16, y + 12, { n: 1, h: 1.1, c: '#1f1e21' }); M.ribsceil(36.5, -5.2, 65.5, -3.2, y + 12, { n: 1, h: 1.1, c: '#1f1e21' }); M.podium(43.6, -16.4, 50.4, -9.6, y, { c: '#3a2a2c', edge: C.main });
    M.box(55, y - 0.1, -20, 60.2, y + 0.05, -16.8, '#0d0c0e', { ...SM, n: 'CableDuct' }); for (const [z, c] of [[-19.3, C.accent], [-18.4, C.main], [-17.5, '#c9b5b2']]) M.cyl('x', 57.6, y + 0.12, z, 0.16, 4.8, c, { ...SM, n: 'Wire' }); for (const z of [-20.1, -16.7]) M.box(54.9, y - 0.1, z - 0.12, 60.3, y + 0.14, z + 0.12, '#5a4a4c', { ...SM, n: 'DuctLip' }); M.at(60.6, y + 0.12, -13.6, 24, () => M.plate(0, 0, 0, 0, { w: 5.4, d: 3.2, c: '#5a4a4c' })); M.cone(53.4, y, -17.2, { c: C.accent }); M.cone(61.6, y, -19.4, { c: C.accent }); M.hatch('u', 47, y + 0.05, -20.4, 16, 2, { c: C.main, step: 2 }); M.text('n', 56, y + 7.4, -2.54, 12, 5, '6000', '#ffffff');
  });
  M.in('TestLab', () => {
    M.box(71, y, -11, 83, y + 0.6, -3, C.dark, { n: 'CellBase' }); for (const [x, z] of [[71.3, -10.7], [82.7, -10.7], [71.3, -3.3]]) M.bx(x, y + 0.6, z, 0.6, 8.8, 0.6, C.dark, { n: 'CellPost' }); M.box(71.6, y + 0.6, -10.8, 82.4, y + 9.2, -10.6, C.glass, { n: 'CellGlass', m: 'Glass', t: 0.7 }); M.box(71, y + 9.2, -11, 83, y + 9.8, -3, C.dark, { n: 'CellTop' }); M.neon(73, y + 9, -7.4, 81, y + 9.2, -6.6, C.accent, 1.5, 13); M.cyl('y', 77, y + 2.6, -7, 1.6, 4, Wh, { n: 'Sample' }).cyl('y', 77, y + 4.86, -7, 1.7, 0.6, C.main, { n: 'Sample' });
    for (const h of [1, 3]) M.cyl('y', 77, y + h, -7, 1.72, 0.3, C.dark, { ...SM, n: 'SampleRing' }); M.cyl('y', 77, y + 7.8, -7, 0.5, 2.8, C.dark, { ...SM, n: 'Probe' }); M.cyl('y', 77, y + 6.2, -7, 0.24, 0.6, '#ffffff', { ...SM, m: 'Neon', n: 'ProbeTip' }); M.bay('n', -2.5, 77, y + 2.2, { w: 9, h: 5.6, v: 2, trim: C.dark }); M.bx(75.9, y + 9.7, -7, 4.4, 2.3, 4, C.mid, { ...SM, n: 'CellDuct' }).bx(75.9, y + 10.5, -7, 4.8, 0.5, 4.4, C.dark, { ...SM, n: 'CellDuctRing' });
    M.console(77, y, -13.8, 180, { w: 8, screen: C.accent }); M.chair(77.6, y, -17.8, 12); M.lockers(82.4, y, -26, 270, { n: 3 }); M.table(69, y, -25, 90, { w: 7 }); M.text('e', 66.54, y + 7.6, -7, 7, 5, 'T1', C.main); M.crate(68.6, y, -4.4, 0, { n: '', w: 3.6 });
    M.at(68.9, y + 3, -26.6, 90, () => { M.bx(0, 0, 0, 1.5, 0.3, 1.5, C.dark, { ...SM, n: 'Scope' }); M.bx(0, 0.3, -0.5, 0.5, 1.8, 0.5, Wh, { ...SM, n: 'Scope' }); M.bx(0, 1.5, 0, 0.6, 0.5, 1.4, Wh, { ...SM, n: 'Scope' }); M.cyl('y', 0, 1.6, 0.4, 0.24, 1.5, C.main, { ...SM, n: 'ScopeTube' }); }); display(68.6, y + 3, -23.4, 80, { c: '#a5bc12' }); M.wallshelf('e', 66.5, -25.4, y + 6, { w: 6, c: C.dark }); M.ebox('s', -31.5, 69, y + 4.4, { up: 3.8 });
    M.raft(75, y + 12, -20, { w: 6.4, d: 15, c: '#b9bdbd', glow: C.accent }); M.zone(71.6, -20.4, 82.6, -11.6, y, { c: '#8d9296', marks: C.accent }); M.floorcable([[80.6, -14], [82.7, -14], [82.7, -11.2]], y, { c: C.accent });
  });

  // ── силуэт: крыша-клин, крылья-плоскости, пилон, кран ──
  M.in('Facade', () => {
    const roofY = (z) => 27 + 10 * (z + 25) / 50, pit = -Math.atan2(10, 50) * DEG;
    for (const [a, c] of [[-37, -23], [-13, 13], [23, 37]]) M.wedge(a, 27, -25, c, 37, 25, '+z', shell, { n: 'RoofWing' });
    for (const [a, c] of [[-23, -13], [13, 23]]) {
      M.wedge(a, 27, -25, c, 28, -20, '+z', shell, { n: 'RoofWing' }); M.box(a, 27, 20, c, 36, 25, shell, { n: 'RoofWing' }).wedge(a, 36, 20, c, 37, 25, '+z', shell, { n: 'RoofWing' });
      M.part('b', [(a + c) / 2, 31.4, 0], [c - a, 0.3, 40.8], C.glass, { r: [pit, 0, 0], n: 'Skylight', m: 'Glass', t: 0.72, sh: false }); for (const z of [-10, 0, 10]) M.box(a, roofY(z) - 1.4, z - 0.4, c, roofY(z) - 0.2, z + 0.4, '#7f8588', { n: 'SkylightBeam' });
      for (const x of [a, c]) M.part('b', [x, 32.15, 0], [0.7, 0.7, 40.8], C.dark, { r: [pit, 0, 0], n: 'SkylightFrame', col: false });
    }
    const paintRoof = (x0, z0, x1, z1, c, up = 0.08) => { const z = (z0 + z1) / 2; M.part('b', [(x0 + x1) / 2, roofY(z) + up - 0.1, z], [x1 - x0, 0.2, (z1 - z0) / Math.cos(pit / DEG)], c, { r: [pit, 0, 0], n: 'RoofPaint', col: false, sh: false }); };
    for (const z of [-10, 7]) for (const [a, c] of [[-37, -23.4], [-12.6, 12.6], [23.4, 37]]) paintRoof(a, z - 0.09, c, z + 0.09, '#a9aeb0', 0.04);
    paintRoof(-7.6, -9, -3.8, 11, C.main); paintRoof(-10.4, -9, -7.6, -5.4, C.main); paintRoof(0, -9, 3.4, 4, C.main); paintRoof(0, 4, 10.6, 7.2, C.main); paintRoof(6, -2, 9.4, 11, C.main);
    for (let i = 0; i < 4; i++) paintRoof(-35 + i * 3, -22 + i * 3, -33.6 + i * 3, 20, C.main);
    // лобовая балка
    M.box(-36.8, 28.2, 25, 36.8, 37.4, 27.4, Wh, { n: 'Visor' }); M.box(-36.9, 27.2, 25, 36.9, 28.2, 27.8, C.dark, { n: 'VisorEdge' }); M.text('s', -8, 32.8, 27.42, 32, 6.4, 'DEPOT', C.dark, { f: 'wide' }); M.hatch('s', 24, 34.2, 27.42, 22, 4, { c: C.dark, step: 3 });
    // крылья-плоскости
    const wing = (S, k) => {
      const z0 = 25.1, z1 = 45, [x0, y0, x1, y1] = S, at = (x) => y0 + (y1 - y0) * (x - x0) / (x1 - x0), T = (t) => k > 0 ? t : 1 - t, seg = (a, c) => [Math.min(T(a), T(c)), Math.max(T(a), T(c))];
      slab(S, z0, z1, 1.8, 0, shell, { n: 'Wing' }); const a = Math.atan2(y1 - y0, x1 - x0), len = Math.hypot(x1 - x0, y1 - y0);
      M.part('c', [(x0 + x1) / 2 + Math.sin(a) * 0.9, (y0 + y1) / 2 - Math.cos(a) * 0.9, z1], [len, 1.8, 1.8], shell, { r: [0, 0, a * DEG], n: 'WingEdge' });
      slab(S, z0, z1 - 1, 0.5, -1.75, C.main, { n: 'WingBelly' }); for (const z of [27, 35, 43]) slab(S, z - 0.6, z + 0.6, 1.5, -2.2, C.deep, { n: 'WingRib' });
      for (const t of [0.2, 0.4, 0.6, 0.8]) slab(S, z0, z1, 0.12, 0.04, '#9aa0a2', { n: 'Seam', col: false, sh: false }, T(t) - 0.0016, T(t) + 0.0016); slab(S, 35, 35.2, 0.12, 0.04, '#9aa0a2', { n: 'Seam', col: false, sh: false });
      [[27, 28.6, 0.24, 0.94], [29.4, 31, 0.3, 0.86], [31.8, 33.4, 0.36, 0.78], [36.6, 37.4, 0.06, 0.36], [38.2, 39, 0.06, 0.32], [39.8, 40.6, 0.06, 0.28], [41.4, 42.2, 0.06, 0.24]].forEach(([p, q, t0, t1]) => slab(S, p, q, 0.12, 0.07, C.main, { n: 'WingStripe', col: false, sh: false }, ...seg(1 - t1, 1 - t0)));
      for (const [t0, t1] of [[0.25, 0.37], [0.42, 0.54]]) { slab(S, 37.2, 42.6, 0.2, 0.12, C.dark, { ...SM, n: 'WingHatchRim' }, ...seg(t0, t1)); slab(S, 37.5, 42.3, 0.2, 0.2, '#c9cbc8', { ...SM, n: 'WingHatch' }, ...seg(t0 + 0.006, t1 - 0.006)); slab(S, 39.4, 40.4, 0.2, 0.3, C.dark, { ...SM, n: 'WingHatchGrip' }, ...seg(t0 + 0.04, t0 + 0.05)); }
      slab(S, 44, 44.24, 0.14, 0.08, '#ffffff', { ...SM, m: 'Neon', n: 'WingEdgeLight' }, ...seg(0.08, 0.96)); slab(S, 34.74, 35.26, 0.16, -3.64, '#fff6ea', { ...SM, m: 'Neon', n: 'WingBellyLight' }, ...seg(0.3, 0.97));
      for (const d of [9, 25, 46]) { const x = k > 0 ? x0 + 61.5 - d : x1 - 61.5 + d, h = at(x) - 3.4; for (const z of [27.4, 43]) { M.bx(x, 0, z, 1.5, h, 1.5, C.main, { n: 'WingPost' }); M.bx(x, 0, z, 2.4, 1, 2.4, C.dark, { n: 'WingFoot' }); } bar([x, h - 1, 27], [x, Math.max(2, h - 9), 43], 0.7, 0.7, C.main, { n: 'WingBrace', col: false }); if (h > 8) M.box(x - 0.5, h - 2.2, 28, x + 0.5, h - 0.9, 42.4, C.deep, { n: 'WingTie', col: false }); for (const z of [27.4, 43]) M.bx(x, 2.6, z, 1.66, 1.5, 1.66, Wh, { ...SM, n: 'WingPostBand' }); }
      // выше отметки 18 на крыло не пройти: перила и невидимый упор, иначе это пандус на крышу
      const sx = -66 * k; M.rail([[sx, 25.3], [sx, 45]], at(sx)); M.box(sx - 0.4, 14, 25.05, sx + 0.4, 36, 50, C.main, { n: 'WingStop', t: 1 });
      const tip = k > 0 ? x0 : x1; M.wedge(tip + k * 6.4, 0, z0 + 0.4, tip + k * 14, 4.2, z1 - 1.4, k > 0 ? '+x' : '-x', C.dark, { n: 'WingAnchor' });
    };
    wing([-98.5, -0.6, -37, 36], 1); wing([37, 36, 98.5, -0.6], -1);
    // киль: белый монолит у западного края ворот, срез продолжает наклон крыла
    M.box(-36.7, 0, 28.1, -31.8, 24, 32.3, Wh, { n: 'Fin' }).box(-36.9, 0, 27.9, -31.6, 1.6, 32.5, C.dark, { n: 'FinFoot' }).box(-36.9, 24, 28, -27.9, 56, 32.4, Wh, { n: 'Fin' }).wedge(-36.9, 56, 28, -27.9, 61.4, 32.4, '+x', Wh, { n: 'Fin' });
    M.box(-36.9, 37.6, 27.2, -27.9, 56, 28, C.main, { n: 'FinBack' }).wedge(-36.9, 56, 27.2, -27.9, 61.4, 28, '+x', C.main, { n: 'FinBack' }); M.text('s', -32.4, 48, 32.44, 8, 7, '14', C.dark).text('n', -32.4, 50, 27.16, 8, 7, '14', Wh);
    // балкон диспетчерской и лестница
    M.box(-0.4, 13, 36, 7, 14, 46, C.main, { n: 'Balcony' }); M.rail([[-0.2, 36.2], [-0.2, 46]], 14); M.rail([[-0.2, 46], [0.2, 46]], 14).rail([[-0.2, 36.2], [6.8, 36.2]], 14); for (const z of [37, 45]) M.bx(0.3, 0, z, 1.1, 13, 1.1, C.main, { n: 'BalconyPost' }); M.stairs(3.5, 0, 66, '-z', { w: 6, c: C.mid });
    // диспетчерская: подбрюшье и крыша
    M.box(9.4, 11.4, 25.4, 34.6, 13, 46.6, C.dark, { n: 'ControlBelly' }); for (const x of [13, 22, 31]) M.box(x - 0.8, 10.2, 25.4, x + 0.8, 11.4, 46, C.main, { n: 'BellyBeam' }); for (const x of [13, 31]) bar([x, 2, 25.8], [x, 10.6, 38], 1.4, 1.6, C.main, { n: 'Strut' });
    M.neon(12, 11.2, 30, 32, 11.4, 30.6, '#fff6ea', 0.9, 24); M.text('s', 22, 26.8, 49.05, 26, 4.4, 'CTRL-2', C.dark); M.hatch('w', 6.98, 13.85, 31, 9, 1.3, { c: Wh, step: 1.6 });
    M.hvac(28, 28, 38, 0, { w: 9, d: 6 }).mast(-62, 28, -28, { h: 28 });
    // крановый путь наружу
    for (const x of [-34, -3]) { M.box(x - 0.7, 20.4, 25, x + 0.7, 22.6, 63, C.main, { n: 'CraneRail' }); M.bx(x, 0, 61.4, 2, 20.4, 2, C.main, { n: 'CraneLeg' }); M.bx(x, 0, 61.4, 3.6, 1.6, 3.6, C.dark, { n: 'CraneFoot' }); bar([x, 13, 60.6], [x, 20.6, 53], 0.9, 0.9, C.main, { n: 'CraneBrace', col: false }); }
    M.box(-35.6, 22.6, 60.2, -1.4, 25.2, 62.6, C.main, { n: 'CranePortal' }); M.text('s', -18.5, 23.9, 62.62, 20, 1.8, 'BAY 14', Wh, { f: 'wide' }); M.box(-35.4, 22.6, 46.4, -1.6, 24.4, 49.6, Wh, { n: 'CraneBeam' }); M.hatch('s', -18.5, 23.5, 49.62, 30, 1.5, { c: C.dark, step: 2 });
    M.box(-27.4, 20.4, 45.8, -21.6, 22.6, 50.2, C.dark, { n: 'Trolley' }); for (const x of [-29, -20]) for (const z of [46.6, 49.4]) bar([x > -24 ? -23 : -26, 20.4, 48], [x, 16.6, z], 0.18, 0.18, C.dark, { n: 'Cable', col: false, sh: false }); M.container(-24.5, 9.8, 48, 0, { l: 12, h: 7, d: 6, n: '527', c: Wh, end: C.main });
    // северный мост-портал
    M.box(-35, 13.2, -60, 35, 14, -55, C.mid, { n: 'Bridge', m: 'DiamondPlate' }); for (const z of [-60.4, -55]) M.box(-35, 11.6, z, 35, 14.2, z + 0.4, C.main, { n: 'BridgeBeam' }); M.rail([[-35, -60], [35, -60]], 14).rail([[-35, -55], [35, -55]], 14); for (const x of [-12, 12]) { for (const z of [-59, -56]) M.bx(x, 0, z, 1.4, 11.6, 1.4, C.main, { n: 'BridgeLeg' }); M.bx(x, 0, -57.5, 3, 1, 6, C.dark, { n: 'BridgeFoot' }); } M.hatch('n', 0, 12.9, -60.42, 40, 1.6, { c: Wh, step: 2.4 }); M.crate(-4, 14, -58.4, 0, { w: 4, h: 3.6, d: 2.6 }); M.crate(8, 14, -56.6, 0, { w: 4, h: 3.6, d: 2.6, c: C.main });
    // накладки на стыках разноцветных фасадов: иначе две кожи в одной плоскости мерцают
    for (const q of [[84.9, -2.05, 85.1, -0.95], [84.9, -33.05, 85.1, -31.95], [-63.1, -61.1, -62, -59.9], [-62.1, -61.05, -60.9, -59.95, shell], [62.9, -61.05, 64.1, -59.95, shell], [64, -61.1, 65.1, -59.9]]) M.box(q[0], 12.95, q[1], q[2], q[4] ? 15.44 : 15.47, q[3], q[4] || C.main, { n: 'Trim', col: false });
    // графика стен
    M.text('w', -85.05, 7, -8.4, 9, 6, '14', Wh); M.hatch('w', -85.05, 7.4, 17.4, 9, 4.4, { c: Wh, step: 2.2 }); M.text('w', -73.05, 20, 9.4, 6, 4.4, 'W-2', C.main); M.text('n', -73, 7, -61.05, 15, 6, 'WELD', Wh); M.text('e', 85.05, 6.4, -57.6, 3.4, 3.4, 'K1', Wh); M.text('n', 74, 7, -61.05, 14, 6.4, 'E-14', Wh);
    M.ribs(-86.6, 1.4, -34.4, 90, { n: 4, r: 1.1, h: 8.6, c: Wh }); M.pipe([[86.6, 9, -30], [86.6, 9, -6]], 1.3, Wh, { flange: 8, fc: C.main }).pipe([[86.6, 9, -30], [86.6, 0, -30]], 1.3, Wh).pipe([[86.6, 9, -6], [86.6, 0, -6]], 1.3, Wh);
    for (const h of [3.12, 7.95]) M.box(-86.4, h, -38.3, -85, h + 0.34, -30.5, C.dark, { ...SM, n: 'RibBracket' });
    // свет над входами
    for (const [f, at, a, h] of [['n', -25, 7.4, -1.6], ['n', -25, 32.8, -1.6], ['w', -73, 16, 14], ['w', -67, -42, 14]]) M.sconce(f, at, a, h + 9.7, { w: 3, c: '#fff6ea' });
    M.canopy('w', -85, -23, 9.9, { w: 12, d: 5, c: Wh }).canopy('e', 85, -52, 9.9, { w: 9, c: Wh }).canopy('n', -25, 20, 12.9, { w: 29, d: 5.5, c: C.main }); for (const [f, at, a] of [['w', -73, -12], ['n', -33, 75], ['e', 73, 13]]) M.canopy(f, at, a, 23.9, { w: 7.6, d: 3.4 });
    M.text('w', -90.03, 9.92, -23, 4, 1.1, 'W-1', C.dark, { f: 'wide' }).text('e', 89.53, 9.92, -52, 4, 1.1, 'E-1', C.dark, { f: 'wide' }); // своя подпись: общую у козырька срезает его крышка
    for (const [x, s] of [[-50, 'S-1'], [40.5, 'S-2']]) { M.sconce('s', 25, x, 9.2, { w: 4, c: '#fff6ea' }); M.text('s', x, 11.5, 25.05, 5, 2, s, Wh); } // под крыльями козырёк не нужен
    // наличники больших окон, рёбра на глухих стенах
    M.oriel('n', -61, -49, 4.4, { w: 18, h: 5.2, c: C.main }).oriel('n', -61, 50, 4.4, { w: 20, h: 5.2, c: C.main }).oriel('e', 85, 10.5, 1.6, { w: 21, h: 8.2 }).oriel('n', -55, -51, 17, { w: 22, h: 6.4 }).oriel('w', -73, -2, 17, { w: 10, h: 6 }).oriel('e', 85, -17, 16.4, { w: 22, h: 7, c: C.main }).oriel('s', 25, 55, 4, { w: 16, h: 5.8 });
    M.fins('s', 25, -18.5, 19.9, { w: 22, h: 6.2, n: 12, d: 1, c: C.deep });
    // вытяжные трубы компрессорной на террасе
    for (const x of [80.2, 82.8]) { M.cyl('y', x, 25, -35, 1, 22, Wh, { n: 'Stack' }); M.bx(x, 14, -35, 2.4, 1, 2.4, C.dark, { n: 'StackFoot' }); for (const h of [20, 33.4]) M.cyl('y', x, h, -35, 1.14, 0.7, C.main, { ...SM, n: 'Flange' }); M.cyl('y', x, 36.1, -35, 1.2, 0.5, C.dark, { ...SM, n: 'StackCap' }); } M.bx(81.5, 26.6, -34, 4.4, 0.5, 2.2, C.dark, { ...SM, n: 'StackClamp' });
    // узлы у входов: щиты, решётки, стояки, лестница на крышу
    M.ebox('s', 25, -69.6, 3.4, { w: 3, h: 4, up: 3.6 }); M.vent('s', 25, -76, 5.4, { w: 5.4, h: 2.8, k: Wh }); M.ebox('w', -85, -57, 3.4, { w: 3, h: 4, up: 7.6 }); M.risers('n', -25, -32, 0, { h: 13, n: 3, r: 0.44, c: [Wh, C.dark, Wh] }); M.vent('n', -25, -4, 7, { w: 6, h: 3, k: Wh }); M.extinguisher('n', -25, 5.4); M.text('n', -18, 7.6, -25.05, 14, 5.6, 'N-14', Wh); M.rungs('n', -61, 82.6, 0.4, { h: 15, c: Wh });
    // кран: кабина под порталом, крюковая обойма, маячки
    M.box(-7.6, 17.4, 59.8, -4.2, 22.6, 63.2, Wh, { n: 'CraneCab' }); M.box(-7.7, 18.9, 59.7, -4.1, 21.4, 63.3, C.dark, { ...SM, n: 'CraneCabWindow' }); M.box(-7.8, 17.2, 59.6, -4, 17.7, 63.4, C.main, { ...SM, n: 'CraneCabFloor' }); for (const x of [-34, -3]) M.cyl('y', x, 25.5, 61.4, 0.4, 0.7, '#ffb52e', { ...SM, m: 'Neon', n: 'Beacon' });
    // верх крыльев
    M.skylight(-54, 28, 15, 0, { w: 13, d: 6 }).skylight(44, 28, 13, 90, { w: 12, d: 5 }).dish(-42, 28, -49, 200); M.pipes(-46.6, 28, -22, 90, { l: 22, n: 2, c: [C.main, Wh] }).pipes(56, 28, -4.8, 90, { l: 15, n: 2, c: [C.main, Wh] }).pipes(-82.2, 14, -12, 90, { l: 22, n: 2, c: [Wh, C.mid] });
    // крыши крыльев
    M.hvac(-54, 28, -40, 0, { w: 12, d: 8, h: 5 }).hvac(-58, 28, -6, 90, {}).hvac(50, 28, -18, 0, { w: 12, d: 8, h: 5, c: C.main }).hvac(74, 28, -14, 90, {}); M.htank(56, 28, 10, 90, { l: 14, r: 3, c: Wh, band: C.main });
    M.barrier(-78.6, 14, -4, 0, { l: 7.3, hc: C.main }).crate(-79, 14, -38, 0, { n: '88', w: 5, h: 4 }).hvac(-76, 14, -52, 0, { w: 9 }).crate(-70, 14, -30, 0, { n: '89', w: 5, h: 4 }); M.barrier(50, 14, -42, 0, { hc: C.main }).hvac(74, 14, -48, 0, { w: 10 }).crate(62, 14, -54, 0, { n: '90', w: 5, h: 4 }); cask(78, 14, 8, 90, { n: 'R1' }); 
    for (const [x, z] of [[-78, 14], [42, -52], [-54, -20]]) M.cross('u', x, x === -54 ? 28.05 : 14.05, z, 5, C.dark, 0.3);
  });

  // ── двор: архитектура ──
  const soil = '#5a564a', leaf = '#7c8850', stone = '#83888a';
  /** Глухие въездные ворота в ограде. */
  const gateway = (face, at, a, s, w = 24) => M.on(face, at, a, 0, () => {
    for (const k of [-1, 1]) { M.bx(k * (w / 2 + 1.1), 0, 0.7, 2.2, 12.6, 2.6, C.main, { n: 'GatewayPost' }); M.bx(k * (w / 2 + 1.1), 0, 0.7, 2.7, 1.2, 3.1, C.dark, { ...SM, n: 'GatewayFoot' }); M.bx(k * (w / 2 + 1.1), 7, 2.02, 0.5, 3.4, 0.14, '#fff6ea', { ...SM, m: 'Neon', n: 'GatewayLight' }); M.bx(k * (w / 4), 0.3, 0.2, w / 2 - 0.3, 8.8, 0.6, '#c9cbc8', { n: 'GatewayLeaf' }); for (let i = 0; i < 4; i++) M.bx(k * (w / 4) + (i - 1.5) * w / 8.4, 0.7, 0.52, 0.5, 8, 0.24, C.mid, { ...SM, n: 'GatewayRib' }); }
    M.bx(0, 9.8, 0.7, w + 0.2, 2.2, 2, C.dark, { n: 'GatewayBeam' }); M.bx(0, 12, 0.7, w + 4.4, 0.6, 2.8, C.main, { n: 'GatewayCap' }); M.bx(0, 0, 0.3, w, 0.4, 0.9, C.dark, { ...SM, n: 'GatewayRail' }); for (const [f, z] of [['s', 1.72], ['n', -0.32]]) M.text(f, 0, 10.9, z, 15, 1.7, s, Wh, { f: 'wide' }); M.hatch('s', 0, 4.9, 0.66, w - 1.4, 1.5, { c: C.main, step: 2 });
  });
  const yard = () => {
    gateway('n', 96, -16, 'DEPOT 14'); gateway('s', -90, 0, 'NORTH');
    // полосы земли вдоль ограды с бордюром, трава и камни группами
    for (const [x0, z0, x1, z1] of [[-122, 90, -34, 96], [2, 90, 122, 96], [-122, -90, -40, -84.6], [40, -90, 122, -84.6]]) M.paint(x0, z0, x1, z1, 0.04, soil, { m: 'Ground' });
    for (const [x0, z0, x1, z1] of [[-122, 34, -116.4, 74], [116.4, 24, 122, 76], [116.4, -84.6, 122, -12]]) M.paint(x0, z0, x1, z1, 0.04, soil, { m: 'Ground' });
    M.curb(-122, 89.8, -98.2, 89.8).curb(-89.8, 89.8, -34, 89.8).curb(2, 89.8, 87.8, 89.8).curb(96.2, 89.8, 122, 89.8).curb(-122, -84.4, -60.2, -84.4).curb(-51.8, -84.4, -40, -84.4).curb(40, -84.4, 122, -84.4).curb(-116.2, 34, -116.2, 74).curb(116.2, 24, 116.2, 76).curb(116.2, -84, 116.2, -12);
    for (const [x, z, s, n] of [[-119.4, 93.4, 1.7, 7], [-106, 93, 1.2, 5], [-88.6, 93.2, 1.6, 7], [-85.6, 92.4, 1, 5], [-66, 93.4, 1.3, 6], [-41, 92.8, 1.6, 7], [6, 93, 1.4, 6], [30, 93.2, 1.7, 7], [33, 92.4, 1, 5], [54, 93.4, 1.3, 6], [70, 93, 1.6, 7], [97, 92.8, 1.3, 6], [118.6, 91.8, 1.7, 7], [-118.6, 44, 1.5, 7], [-119.6, 47.6, 1, 5], [-119, 66, 1.6, 7], [119.2, 32, 1.5, 7], [118.6, 52, 1.2, 5], [119.4, 70, 1.7, 7], [-119, -87.4, 1.7, 7], [-96, -87.6, 1.2, 5], [-76, -87.2, 1.6, 7], [-46, -87.6, 1.4, 6], [47, -87.4, 1.6, 7], [79, -87.6, 1.2, 5], [100, -87.2, 1.5, 7], [119, -80, 1.7, 7], [119.4, -58, 1.3, 6], [118.8, -36, 1.6, 7], [119.4, -18, 1.2, 5],
      [-121, 91.4, 1.1, 5], [-91.6, 93.6, 1.2, 5], [-64, 92, 0.9, 5], [-43.8, 93.6, 1.1, 5], [27.6, 93.8, 1.2, 5], [73.6, 92, 1, 5], [121, 93.8, 1.2, 5], [-120.4, 69.4, 1.1, 5], [120.6, 54.6, 1.4, 6], [118, 72.6, 1, 5], [-78.6, -88.4, 1.1, 5], [44, -88.6, 1.2, 5], [103, -88.6, 1.1, 5], [120.6, -83, 1.2, 5], [120.4, -38.8, 1.1, 5]]) M.tuft(x, 0, z, { s, n, c: leaf });
    for (const [x, z, s, yaw] of [[-115.6, 93.2, 3, 20], [-83, 93.6, 2, 70], [-38, 94, 2.4, 10], [36.6, 93.6, 2.6, 40], [72.6, 93.8, 1.8, 0], [115, 93.6, 3, 60], [-119.4, 40, 2.4, 30], [119.4, 36, 2, 80], [119.6, 66, 2.8, 15], [-114, -87.6, 2.8, 35], [-73, -88, 2, 0], [50.4, -87.8, 2.4, 25], [119.4, -76, 2.4, 50], [119.6, -32, 3, 5]]) M.rock(x, 0, z, { s, yaw, c: stone });
    // бордюры дорог
    M.curb(-38.4, 50, -38.4, 88, 0, { mark: C.main }).curb(6.4, 72, 6.4, 88, 0, { mark: C.main }).curb(-114, -4.6, -92, -4.6, 0, { mark: C.main }).curb(-114, 12.6, -98, 12.6, 0, { mark: C.main }).curb(-116, -52.6, -101, -52.6).curb(-116, -39.4, -92, -39.4).curb(-34.4, -83, -34.4, -64).curb(34.4, -83, 34.4, -64).curb(84.4, 52, 84.4, 88).curb(65.6, 79, 65.6, 88);
    // кадки: низкие укрытия под окнами и под диспетчерской
    for (const [x, z, a, l] of [[-49, -64.8, 0, 12], [50, -64.8, 0, 12], [-88.8, -13, 90, 7.4], [88.8, -40.6, 90, 9], [15.6, 36, 0, 9], [28.6, 41, 90, 7.4]]) M.planter(x, 0, z, a, { l, c: Wh, leaf });
    // зарядная площадка ровера, щит у западной дороги, следы шин
    M.zone(9.4, 48.6, 31.6, 67, 0.06, { c: '#8a9092', marks: C.accent });
    M.billboard(-117.6, 0, -27, 90, { w: 13, h: 6, up: 5.4, s: '14', t: 'DEPOT' }); M.tyres(-11, 0.05, 50, 0, { l: 23, w: 6 }); M.tyres(-105, 0.05, 4, 90, { l: 22, w: 6 }); M.tyres(-106, 0.05, -46, 90, { l: 20, w: 6 }); M.tyres(75, 0.05, 80, 0, { l: 22, w: 6 });
    // трубная эстакада от баков к компрессорной, поддон баков, течь
    for (const [z, c] of [[-40, Wh], [-42.4, C.main]]) M.pipe([[104, 6, z], [104, 12.2, z], [85, 12.2, z]], 0.8, c, { flange: 9, col: false }).cyl('x', 85.2, 12.2, z, 1.25, 0.5, C.dark, { ...SM, n: 'WallFlange' }); M.cyl('z', 104, 6, -41, 1.3, 10, C.mid, { n: 'TankLink' }); M.bx(104, 0, -41.2, 2.6, 4.9, 4.4, C.dark, { n: 'TankLinkFoot' }); for (const z of [-38.4, -44]) M.bx(94.6, 0, z, 1, 12.6, 1, C.main, { n: 'PipeRackPost' }); M.box(94, 10.6, -44.6, 95.2, 11.4, -37.8, C.main, { n: 'PipeRackBeam' }); M.bx(94.6, 0, -41.2, 2, 0.6, 7.6, C.dark, { n: 'PipeRackFoot' });
    M.curb(97.2, -67.4, 97.2, -46.4, 0, { mark: C.main }).curb(97.2, -36, 97.2, -11, 0, { mark: C.main }); puddle(99.6, 0.03, -33, 1.7, '#4c5254'); M.cone(98.4, 0, -29.6);
    // стороны света на ограде: по ним игрок понимает, в каком углу двора стоит; за баками — коллектор с вентилями
    M.text('e', -121.95, 3.3, 4, 20, 4.4, 'WEST', C.main, { f: 'wide' }).text('w', 121.95, 3.3, 4, 20, 4.4, 'EAST', C.main, { f: 'wide' }); M.hatch('w', 121.95, 4.6, -41, 34, 1.8, { c: C.dark, step: 3 });
    for (const [f, z, x, t] of [['s', -89.95, -96, 'NW'], ['s', -89.95, 96, 'NE'], ['n', 95.95, -96, 'SW'], ['n', 95.95, 64, 'SE']]) M.text(f, x, 3.3, z, 9, 4.6, t, C.dark, { f: 'wide' });
    M.cyl('z', 119.4, 1.7, -46, 0.75, 17, Wh, { n: 'Manifold' }); for (const z of [-53, -46, -39]) { M.bx(119.4, 0, z, 2, 1.2, 1.2, C.dark, { n: 'ManifoldFoot' }); M.cyl('z', 119.4, 1.7, z, 0.95, 0.6, C.main, { ...SM, n: 'Flange' }); } for (const z of [-49.5, -42.5]) { M.cyl('y', 119.4, 2.9, z, 0.2, 1.3, C.dark, { ...SM, n: 'ValveStem' }); M.cyl('y', 119.4, 3.6, z, 0.9, 0.2, C.accent, { ...SM, n: 'ValveWheel' }); }
    for (const z of [-54.2, -37.8]) { M.ball(119.4, 1.7, z, 0.75, Wh, { ...SM, n: 'ManifoldElbow' }); M.cyl('y', 119.4, 0.8, z, 0.75, 1.8, Wh, { ...SM, n: 'ManifoldElbow' }); }
    // горизонт: столовые горы перед дальними пиками и силуэты промзоны
    M.mesa(-176, -214, { w: 120, d: 46, h: 44, c: '#a9b4ba', n: 6 }).mesa(176, -222, { w: 110, d: 46, h: 38, c: '#a9b4ba', n: 5 });
    M.farplant(-46, -206, { c: '#a0abb1', w: 96, h: 42, n: 7 }).farmast(62, -186, { c: '#98a4aa', h: 112 }).farbridge(200, -120, { c: '#a3aeb4', l: 200, h: 24, yaw: -62 }).farplant(66, 214, { c: '#a0abb1', w: 90, h: 36, yaw: 180 }).farmast(-206, 96, { c: '#98a4aa', h: 96 }).farbridge(-206, -40, { c: '#a3aeb4', l: 190, h: 26, yaw: 84 });
  };

  // ── двор ──
  M.in('Yard', () => {
    const pits = [[-63, -17, -11, 1], [-13, -25, 29, 15], [27, 3, 85, 21], [85, 4, 112, 20]];
    M.ground(-124, -92, 124, 98, -2, -0.02, '#7b8082', pits).ground(-420, -420, 420, 420, -3.6, -2.2, '#a9afad', pits, { n: 'Terrain', m: 'Ground', sh: false }); M.box(-420, -17, -420, 420, -14.94, 420, '#2a2b2f', { n: 'Bedrock', m: 'Concrete', sh: false });
    // пандус в тоннель
    M.box(85, -15, 4, 112, -14, 20, '#6d7275', { n: 'RampBase' }); M.ramp(90, b, 12, '+x', { w: 14, rise: 14, run: 22, c: '#8d9296' });
    for (const [z0, z1] of [[4, 5], [19, 20]]) M.box(85, -14, z0, 112, 0.6, z1, C.main, { n: 'RampWall' }); M.box(85, -1, 5, 90, 0.02, 19, '#8d9296', { n: 'RampCover' }); M.box(90, -1.4, 5, 90.6, 0.8, 19, C.dark, { n: 'RampLip' }); M.rail([[90.3, 4.5], [112, 4.5]], 0.6).rail([[90.3, 19.5], [112, 19.5]], 0.6).rail([[90.3, 4.5], [90.3, 19.5]], 0.6); M.text('s', 100, -6, 5.02, 12, 4, 'T-14', Wh); M.hatch('u', 115, 0.05, 12, 14, 4, { c: C.main, step: 2.4, yaw: 90 });
    // разметка
    M.paint(-38, 26, 6, 96, 0, '#b4b9b9').paint(-34, -90, 34, -26, 0, '#b4b9b9').paint(-122, -4, -86, 12, 0, '#a5aaab').paint(-122, -52, -86, -40, 0, '#a5aaab').paint(66, 46, 84, 96, 0, '#a5aaab');
    for (let x = -120; x <= 120; x += 20) for (const [z0, z1] of [[47, 97], [-91, -62]]) M.paint(x - 0.08, z0, x + 0.08, z1, 0.02, '#5c6164'); for (const z of [62, 80, -76]) M.paint(-123, z - 0.08, 123, z + 0.08, 0.02, '#5c6164');
    M.text('u', -18, 0.09, 82, 26, 13, '14', C.main); M.chevron('u', -18, 0.09, 69, 9, C.main, 0, 2); for (const x of [-31.6, -5.4]) M.paint(x - 0.5, 27, x + 0.5, 60, 0.03, C.main); M.hatch('u', -18.5, 0.09, 30, 25, 5, { c: C.dark, step: 3.2 }); M.text('u', 0, 0.09, -76, 20, 10, 'N', C.main); M.hatch('u', 0, 0.09, -64, 60, 3, { c: C.main, step: 4 }); M.text('u', 75, 0.09, 60, 13, 6, 'IN', C.main);
    // северный двор
    M.container(-14, 0, -39, 90, { hatch: false, l: 14, h: 8, n: '636', c: Wh, end: C.main }).container(-14, 8, -38, 90, { hatch: false, l: 14, h: 8, n: '205', c: C.main, tc: Wh, end: C.dark }).container(6, 0, -36, 0, { hatch: false, l: 13, h: 8, n: '731' }); rover(2, 0, -48, 180, { n: '31' }); cask(26, 0, -50, 0, { n: 'N1' }); M.barrier(-28, 0, -34, 0, { hc: C.main });
    // южный двор
    M.container(-60, 0, 66, 90, { hatch: false, n: '149', c: Wh, end: C.main }).container(-70, 0, 66, 90, { hatch: false, n: '162', c: C.main, tc: Wh }).container(-65, 8, 66, 90, { hatch: false, n: '177', c: Wh, end: C.dark }); M.container(-94, 0, 86, 90, { hatch: false, n: '240', c: C.dark, tc: Wh, end: C.main }).container(34, 0, 78, 0, { hatch: false, n: '583', c: Wh, end: C.main }).container(50, 0, 60, 90, { hatch: false, n: '590', c: C.main, tc: Wh }).container(106, 0, 50, 0, { hatch: false, n: '612' });
    rover(20, 0, 58, 30, { n: '05' }); cask(-44, 0, 56, 180, { n: 'S1' }); cask(-44, 0, 62, 10, { n: 'S2' }); cask(12, 0, 74, 80, { n: 'S3' }); M.stack(64, 0, 74, 30, {}); M.barrier(-26, 0, 72, 0, { hc: C.main }).barrier(74, 0, 54, 0, { hc: C.main }); cask(-6, 0, 86, 0, { n: 'S4' }); M.container(92, 0, 84, 90, { hatch: false, n: '615', c: Wh, end: C.main });
    // днища верхних контейнеров серые: на плане срез оставляет от них только днище, и чёрное ложилось пятном на крышу нижнего
    for (const p of M.parts) if (p.n === 'ContainerBase' && p.p[1] > 8 && p.p[1] < 9) p.c = '#c3c7c6';
    // под крыльями
    M.crate(-62, 0, 36, 0, { n: '91', w: 5, h: 4 }).crate(-62, 4, 36, 10, { n: '92', w: 4 }).crate(-70, 0, 40, 0, { n: '93', w: 5, h: 4 }); cask(-54, 0, 40, 90, { n: 'U3' }); cask(54, 0, 38, 0, { n: 'U1' }); cask(54, 0, 32.6, 180, { n: 'U2' }); M.crate(66, 0, 38, 0, { w: 5, h: 4, n: '94' });
    // запад и восток
    M.container(-108, 0, -14, 90, { hatch: false, n: '320', c: Wh, end: C.main }).container(-114.8, 0, 30, 0, { hatch: false, n: '333', c: C.main, tc: Wh }).container(-110, 0, -64, 0, { hatch: false, n: '308' }); rover(-96.4, 0, -62, 90, { n: '09' }); M.barrier(-94, 0, 14, 90, { hc: C.main }).crate(-96, 0, -28, 0, { w: 10, h: 7.6, d: 4, n: '96' }); M.text('n', -96, 4, -30.06, 5, 3.6, '96', C.dark); M.htank(104, 0, -24, 90, { l: 26, r: 5, c: Wh, band: C.main }).htank(104, 0, -58, 90, { l: 26, r: 5, c: C.main }); M.container(91, 0, -72, 0, { hatch: false, n: '744', c: C.main, tc: Wh }).container(66, 0, -78, 0, { hatch: false, n: '707', c: Wh, end: C.main }).container(-56, 0, -81, 90, { l: 16.4, hatch: false, n: '718', c: C.main, tc: Wh }); cask(-20, 0, -80, 0, { n: 'N2' }); cask(94, 0, -8, 90, { n: 'E1' });
    // узлы двора: столбики у ворот, трапы, конусы под грузом, мачты света, катушки, зарядка ровера
    for (const [x, z] of [[-88, -53.8], [-88, -4.8], [-88, 12.8], [8.4, -28], [31.8, -28]]) M.bollard(x, 0, z); for (const [x, z] of [[-31, 43.4], [-18, 43.4], [-31, 52.8], [-18, 52.8]]) M.cone(x, 0, z); M.cross('u', -24.5, 0.09, 48, 6, C.dark, 0.3);
    trench(-16, 0.06, 35, 0, 26, 1.8); trench(-90.4, 0.06, 4, 90, 15, 1.8); trench(75, 0.06, 47.6, 0, 16, 1.8); M.manhole(-76, 0, 52).manhole(94, 0, 40).manhole(-70, 0, -72); M.floodlight(58, 0, 86.4, 205).floodlight(-41, 0, -72, 40); M.spool(-101, 0, 27, 20).spool(33, 0, 49, 60, { c: C.dark });
    kiosk(29.6, 0, 60.6, 330); cable([[28.8, 0.14, 60.6], [25.4, 0.14, 60.6], [25.4, 0.14, 58.6]], C.accent, 0.18); barrel(-88, 0, -57.4); barrel(-88.2, 0, -60, Wh);
    // ограда
    const F = (x0, z0, x1, z1) => { M.box(x0, 0, z0, x1, 6.4, z1, '#d3d6d4', { n: 'Perimeter', m: 'Concrete' }); M.box(x0 - 0.1, 6.4, z0 - 0.1, x1 + 0.1, 7.1, z1 + 0.1, C.main, { n: 'PerimeterCap' }); }; F(-124, -92, 124, -90); F(-124, 96, 124, 98); F(-124, -90, -122, 96); F(122, -90, 124, 96);
    for (let x = -112; x <= 112; x += 32) for (const [z, u] of [[95, '+z'], [-90, '-z']]) if (x !== -16 || z < 0) M.wedge(x - 0.8, 0, z, x + 0.8, 5.6, z + 1 + (u === '+z' ? 0 : 1.4), u, C.dark, { n: 'Buttress' });
    for (const x of [-116, 116]) M.bx(x, 0, 92.6, 1, 26, 1, C.main, { n: 'LampPole' }).box(x - 3, 25.6, 86, x + 3, 26.4, 93.4, C.dark, { n: 'LampHead' }).neon(x - 2.4, 25.4, 86.6, x + 2.4, 25.6, 91, '#ffffff');
    // фон
    /** Хребет: изломанный силуэт из блоков с клиньями. F — точки [доля ширины, доля высоты]. */
    const ridge = (x, z, yaw, w, d, h, F, c) => M.at(x, -6, z, yaw, () => { const o = { n: 'Cliff', m: 'Rock', col: false, sh: false }; for (let i = 1; i < F.length; i++) { const [p, u] = F[i - 1], [q, v] = F[i], x0 = (p - 0.5) * w, x1 = (q - 0.5) * w, lo = Math.min(u, v) * h, hi = Math.max(u, v) * h; if (lo > 0) M.box(x0, 0, -d / 2, x1, lo, d / 2, c, o); if (hi - lo > 0.5) M.wedge(x0, lo, -d / 2, x1, hi, d / 2, v > u ? '+x' : '-x', c, o); } });
    const peak = [[0, 0], [0.1, 0.26], [0.2, 0.34], [0.34, 0.82], [0.4, 0.86], [0.47, 1], [0.53, 0.9], [0.62, 0.52], [0.75, 0.44], [0.87, 0.16], [1, 0]], saddle = [[0, 0], [0.09, 0.4], [0.2, 0.5], [0.3, 0.8], [0.4, 0.66], [0.52, 1], [0.6, 0.95], [0.7, 0.5], [0.84, 0.36], [1, 0]], low = [[0, 0], [0.07, 0.52], [0.24, 0.64], [0.33, 1], [0.45, 0.94], [0.56, 0.66], [0.7, 0.74], [0.82, 0.42], [1, 0]];
    // дальний ряд бледнее, перед двумя главными вершинами — отроги темнее
    ridge(-190, -262, 14, 270, 40, 88, peak, '#b6c2c8'); ridge(-52, -306, 4, 320, 40, 66, saddle, '#bcc7cc'); ridge(116, -282, -10, 290, 40, 104, peak, '#b2bdc4'); ridge(272, -192, -42, 230, 40, 68, low, '#b8c3c9'); ridge(-292, -110, 62, 250, 40, 68, saddle, '#b8c3c9'); ridge(-302, 110, 96, 230, 40, 44, low, '#bcc6ca'); ridge(302, 60, -84, 250, 40, 52, saddle, '#bcc6ca');
    ridge(-150, -232, 14, 190, 30, 44, low, '#a9b5bc'); ridge(74, -246, -10, 210, 30, 52, saddle, '#a7b3ba');
    yard();
  });

  M.spawn(-110, 0, 88, 0, 'A').spawn(110, 0, 84, 0, 'B').spawn(-114, 0, -80, 180, 'C').spawn(88, 0, -82, 180, 'D');
  M.loot(20.5, 14, 28.6, 3).loot(77, 14, -20, 3).loot(-9, -14, -15, 2).loot(18, -14, 2, 2).loot(-52, 14, -28, 2).loot(-41.6, 14, 20.6, 1).loot(-80, 0, 22, 1).loot(60, 0, -5, 2);
  M.exit(-114, 0, 4).exit(115, 0, -4);

  M.shot('Главный фасад', [4, 7, 94], [-13, 21, 24], { fov: 74 });
  M.shot('Ангар', [-32, 8, 21], [12, 9, -8], { fov: 82 });
  M.shot('С галереи', [-34, 21, -20], [18, 9, 8], { fov: 80 });
  M.shot('Смотровая яма', [-9.5, -7.4, -6], [18, -7, 10], { fov: 82 });
  M.shot('Западный тоннель', [-13.4, -6.4, -6.2], [-46, -9.2, -7.6], { fov: 76 });
  M.shot('Диспетчерская', [10, 21, 43.4], [28, 16.6, 27], { fov: 80 });
  M.shot('Покрасочная', [59.4, 7.6, -30.4], [45.6, 3.6, -9.6], { fov: 78 });
  M.shot('Северный двор', [33, 8, -85], [-9, 10.5, -34], { fov: 72 });
  return M.finish();
}
