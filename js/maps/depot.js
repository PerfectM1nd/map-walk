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
    for (const s of [-1, 1]) { M.box(s * l * 0.3 - 0.45, 0, -2.18, s * l * 0.3 + 0.45, 4.38, 2.18, C.dark, { n: 'CaskBelt', col: false }); M.bx(s * l * 0.3, 1.7, 0, 0.6, 1, 4.56, a, { n: 'CaskLock', col: false, sh: false }); }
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
  const barrel = (x, yy, z, c = C.main) => { M.cyl('y', x, yy + 1.7, z, 1.15, 3.4, c, { n: 'Barrel' }); M.cyl('y', x, yy + 1.7, z, 1.22, 0.4, C.dark, { n: 'BarrelRing', col: false }); };

  // ── подвал: всё утоплено в тёмно-красном ──
  const deepW = { c: '#a32019', lo: '#2a2527', loH: 3.4, hi: '#2a2527', hiH: 1.6 };
  M.room({ id: 'TunnelW', name: 'Западный тоннель', r: [-62, -16, -12, 0], y: b, wall: deepW, floor: '#8d7472', ceil: '#3a2a2c', gridC: '#3d2a2b', light: RED({ n: 2, len: 16, i: 2.1, amb: 0.42 }) });
  M.room({ id: 'Generator', name: 'Генераторная', r: [-12, -24, 28, -8], y: b, wall: { c: '#2d2c30', lo: C.main, loH: 2 }, floor: '#9a8886', ceil: '#3a2a2c', gridC: '#3d2a2b', light: RED({ n: 2, len: 26, i: 2, c: '#ff6a55', amb: 0.4 }) });
  M.room({ id: 'Pit', name: 'Смотровая яма', r: [-12, -8, 28, 14], y: b, wall: { c: C.main, lo: '#1d1c1e', loH: 3 }, floor: '#a39190', ceil: '#5a1a15', gridC: '#3d2a2b', light: RED({ n: 3, len: 30, i: 2, c: '#ff5f4b', amb: 0.44, haze: '#7a1710', hd: 0.01 }) });
  M.room({ id: 'TunnelE', name: 'Восточный тоннель', r: [28, 4, 84, 20], y: b, wall: deepW, floor: '#9a8280', ceil: '#3a2a2c', gridC: '#3d2a2b', light: RED({ n: 2, len: 42, i: 2.1, amb: 0.42 }) });
  // ── 1 этаж ──
  M.room({ id: 'Hangar', name: 'Ангар', r: [-36, -24, 36, 24], h: 26, roof: false, volY: 0, wall: { c: '#dcdedb', lo: '#b9bdbd', loH: 3.4 }, walls: { n: { c: '#dcdedb', lo: C.main, loH: 13.2 }, e: { c: C.main, lo: C.dark, loH: 3.4, hi: '#dcdedb', hiH: 12.8 } }, floor: '#e6e7e4', ceil: '#cfd2d0', gridC: '#b9bdbd', ext: { c: shell, lo: C.dark, loH: 2.4 }, exts: { s: { c: C.main }, n: { c: C.main, lo: C.dark, loH: 2.4, hi: shell, top: 13 } }, light: L({ i: 2.3, n: 3, dir: 'z', len: 30, amb: 0.62, haze: '#e6e4e2', hd: 0.0035 }), lab: [-18, 12] });
  M.room({ id: 'Weld', name: 'Сварочная', r: [-84, -60, -62, -30], wall: { c: '#3a3d41', lo: C.main, loH: 1.2 }, floor: '#7f8484', ceil: '#3a3d41', light: L({ n: 2, c: '#dfeaff', i: 1.2, amb: 0.3, haze: '#6d7780', hd: 0.007 }) });
  M.room({ id: 'BodyShop', name: 'Кузовной цех', r: [-62, -60, -36, -30], wall: { c: Wh, lo: C.main, loH: 5 }, floor: '#d8dad7', ext: pale, light: L({ i: 1.8 }) });
  M.room({ id: 'CorridorW', name: 'Западный коридор', r: [-84, -30, -36, -16], wall: { c: C.main, lo: C.dark, loH: 2.6 }, floor: '#d9dad7', ceil: '#e4e5e2', light: L({ n: 1, len: 40, i: 1.7, haze: '#e0b9b4', hd: 0.005 }) });
  M.room({ id: 'StairW', name: 'Западная лестница', r: [-66, -16, -36, 6], wall: { c: '#d9dbd8', lo: C.dark, loH: 3 }, walls: { s: { c: C.main, lo: C.dark, loH: 3 } }, floor: '#c9cbc8', light: L({ n: 2, len: 20 }) });
  M.room({ id: 'Parts', name: 'Склад запчастей', r: [-84, -16, -66, 24], wall: { c: '#a9aeb0', lo: C.dark, loH: 3 }, floor: '#bfc2c0', light: L({ n: 1, len: 30, i: 1.6 }) });
  M.room({ id: 'Tools', name: 'Инструментальная', r: [-66, 6, -36, 24], wall: { c: '#d3d6d4', hi: C.accent, hiH: 1.4 }, floor: '#c3c7c6', light: L({ n: 2, i: 1.45 }) });
  M.room({ id: 'Engine', name: 'Моторный цех', r: [36, -60, 64, -32], wall: { c: '#d9dbd8', lo: C.dark, loH: 4 }, walls: { e: { c: C.main, lo: C.dark, loH: 4 } }, floor: '#cfd1ce', ext: pale, light: L({ n: 2, i: 1.8 }) });
  M.room({ id: 'Compressor', name: 'Компрессорная', r: [64, -60, 84, -32], wall: { c: '#777d81', lo: C.main, loH: 3 }, floor: '#989d9d', light: L({ n: 2, i: 1.3, haze: '#aeb6ba', hd: 0.006 }) });
  M.room({ id: 'Paint', name: 'Покрасочная', r: [36, -32, 62, -2], wall: C.main, floor: '#d2281f', ceil: '#d2281f', skirt: '#8f1410', gridC: '#8f1410', light: L({ c: '#ff8a78', n: 3, i: 1.5, amb: 0.5, haze: '#d8281c', hd: 0.014 }) });
  M.room({ id: 'Lockers', name: 'Раздевалка', r: [62, -32, 84, -2], wall: { c: '#d3d6d4', lo: '#b9bdbd', loH: 4 }, floor: '#cf342a', gridC: '#8f1410', light: L({ n: 2, i: 1.4, amb: 0.4, haze: '#e3c9c5' }) });
  M.room({ id: 'StairE', name: 'Восточная лестница', r: [36, -2, 66, 24], wall: { c: '#d9dbd8', lo: C.main, loH: 5 }, floor: '#d2d4d1', light: L({ n: 2, len: 20 }) });
  M.room({ id: 'Reception', name: 'Приёмка', r: [66, -2, 84, 24], wall: { c: Wh, lo: C.dark, loH: 1 }, walls: { n: { c: C.main, lo: C.dark, loH: 1 } }, floor: '#dcdedb', light: L({ n: 2, dir: 'z', len: 18, i: 1.25, amb: 0.38 }) });
  // ── 2 этаж ──
  M.room({ id: 'LandW', name: 'Верхний холл', r: [-72, -24, -36, 6], y, ext: pale, wall: { c: '#dcdedb', lo: C.main, loH: 3 }, floor: '#cfd1ce', light: L({ n: 2, i: 1.6 }) });
  M.room({ id: 'Drafting', name: 'Чертёжная', r: [-66, -54, -36, -24], y, ext: pale, wall: { c: '#d9dbd8', hi: C.main, hiH: 1.6 }, floor: '#e2e3e0', grid: 5, gridC: '#e79a93', light: L({ n: 3, i: 1.35, amb: 0.4 }) });
  M.room({ id: 'Crew', name: 'Комната смены', r: [-72, 6, -36, 24], y, ext: pale, exts: { s: { c: C.main } }, wall: { c: '#c9574d', lo: '#6d2320', loH: 3.4 }, floor: '#b7b1ae', light: L({ c: '#ffe3d6', n: 2, i: 1.3, haze: '#c98f86', hd: 0.007 }) });
  M.room({ id: 'Control', name: 'Диспетчерская', r: [8, 24, 36, 48], y, ext: { c: shell, lo: C.dark, loH: 1.8, base: 13 }, wall: { c: '#34373b', hi: C.main, hiH: 1.4 }, floor: '#5c6164', ceil: '#34373b', light: L({ c: '#ffd9cf', n: 2, i: 1.2, amb: 0.34, haze: '#8a625c', hd: 0.006 }) });
  M.room({ id: 'Canteen', name: 'Столовая', r: [36, -2, 72, 24], y, ext: pale, exts: { s: { c: C.main } }, wall: { c: Wh, lo: '#c3c7c6', loH: 3 }, walls: { n: { c: C.main } }, floor: '#d9dad7', light: L({ n: 2, i: 1.7 }) });
  M.room({ id: 'Power', name: 'Щитовая', r: [36, -32, 66, -2], y, ext: pale, wall: { c: '#6d1612', lo: '#1d1c1e', loH: 3 }, floor: '#7d6a69', ceil: '#2f2325', gridC: '#3d2a2b', light: RED({ n: 2, len: 22, i: 1.9, amb: 0.36, haze: '#6a120d', hd: 0.013 }) });
  M.room({ id: 'TestLab', name: 'Испытательная', r: [66, -32, 84, -2], y, ext: pale, wall: { c: '#d9dbd8', lo: C.dark, loH: 3 }, floor: '#aeb2b1', light: L({ n: 2, i: 1.4 }) });

  // ── проёмы ──
  const D = (ax, at, a, o) => M.door(ax, at, a, o), W = (...a) => M.window(...a);
  // подвал
  D('x', -12, -12, { y: b, label: 'G', labelC: '#f0b3ac' }); D('x', -12, -4, { y: b, label: 'PIT', labelC: '#f0b3ac' }); D('z', -8, 16, { y: b, w: 9, h: 9 }); D('x', 28, 9, { y: b, w: 7 }); M.gate('x', 84, 11, { y: b, w: 12, h: 10 });
  // ангар
  M.gate('z', 24, -16, { w: 30, h: 18, drop: 2.4 }); M.gate('z', -24, 20, { w: 20, h: 11.2, drop: 1.6 }); D('z', 24, 24, {});
  D('x', -36, -20, { label: 'W-01' }); D('x', -36, -5, { w: 8, h: 9, label: 'W-02' }); D('x', -36, 15, { label: 'W-03' }); D('x', 36, -18, { w: 8, h: 9 }); D('x', 36, 9, { w: 7 });
  W('x', 36, -12.4, -3.6, 3.4, 9.6, { mull: 5 });
  // запад
  M.gate('x', -36, -44, { w: 16, h: 10.5 }); D('z', -30, -50, { label: 'BODY' }); D('x', -62, -40, {}); D('z', -30, -74, { label: 'WELD', labelC: Wh }); M.gate('x', -84, -46, { w: 12, h: 10 });
  D('x', -84, -23, { w: 8 }); D('z', -16, -41, {}); D('z', -16, -75, {}); D('x', -66, -4, {}); D('x', -66, 15, {}); M.gate('x', -84, 4, { w: 14, h: 10.5 }); D('z', 24, -50, {});
  W('z', -60, -58, -40, 4.4, 9.6, { mull: 6 }); W('z', 24, -46, -38, 4, 9.6, { mull: 4 }); W('z', 24, -64, -54, 4, 9.6, { mull: 5 });
  // восток
  M.gate('x', 36, -46, { w: 16, h: 10.5 }); D('z', -32, 50, {}); D('x', 64, -46, {}); D('z', -32, 74, {}); D('x', 84, -52, {}); D('x', 62, -18, {}); D('z', -2, 76, {}); D('x', 66, 9, {}); D('z', 24, 40.5, {}); M.gate('z', 24, 75, { w: 12, h: 10 });
  W('z', -60, 40, 60, 4.4, 9.6, { mull: 7 }); W('x', 84, -44, -35, 5, 9.6, { mull: 5 }); W('x', 84, -28, -6, 7, 10, { mull: 7 }); W('x', 84, 0, 21, 1.6, 9.8, { mull: 7 }); W('z', 24, 47, 63, 4, 9.8, { mull: 8 });
  // 2 этаж
  D('x', -36, -20, { y, label: 'W-2' }); D('x', 36, -12.5, { y, label: 'PWR', labelC: C.main }); D('x', 36, 13, { y, w: 7 }); D('z', 24, 32, { y }); D('x', 8, 42, { y });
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
    });
    arm(19, 0, -5.4, 215);
    // фермы под потолком и кран-балка
    for (const z of [-20, -10, 0, 10, 20]) { M.box(-35.5, 23.8, z - 0.5, 35.5, 25, z + 0.5, C.main, { n: 'Truss' }); }
    for (const x of [-34, -3]) M.box(x - 0.7, 20.4, x > -10 ? -6 : -15, x + 0.7, 22.6, 23.4, C.main, { n: 'CraneRail' });
    M.box(-34, 22.6, 5, -3, 23.7, 7, C.dark, { n: 'CraneBeam' });
    // укрытия
    M.container(-22, 0, 3, 0, { l: 13, h: 7.6, d: 6.4, n: '418', c: C.main, tc: Wh, end: C.dark }); cask(-13.4, 0, 14, 20, { n: 'K2' }); M.barrier(-26, 0, 16, 0, { l: 8, hc: C.main }); cask(3, 0, 17.6, 0, { n: 'K7', l: 8 }); M.crate(10.4, 0, 18.4, 8, { n: '36', w: 5, h: 4, d: 4 });
    M.lockers(-8, 0, -22.2, 0, { n: 5, h: 7.6 }).lockers(-28.6, 0, -20.9, 90, { n: 2, h: 8, door: C.dark }).crate(34, 0, -8, 270, { n: '12', w: 4 }).lockers(34.3, 0, 19, 270, { n: 3, h: 8 }).crate(15, 0, -20.4, 0, { n: '27', w: 5, h: 4 }); cask(26, 0, -9.4, 90, { n: 'K4' });
    // укрытия на галерее
    M.crate(-14, y, -17.9, 0, { w: 5, h: 8, n: '2-1' }).crate(20, y, -18, 0, { w: 5, h: 8, n: '2-2' }).bx(6, y, -22, 5, 9, 2.8, C.dark, { n: 'Duct' }).crate(30, y, 7.4, 90, { w: 6, h: 8, d: 3, n: '2-3' });
    // графика пола
    M.text('u', -18, 0.05, 18.2, 17, 7.6, '14', C.main); M.hatch('u', -16, 0.05, 22.6, 29, 2, { c: C.dark, step: 2.4 });
    M.paint(-31, -7.2, -5, -6.6, 0, C.main).paint(-31, -6.6, -30.4, 21, 0, C.main).paint(11, -14.8, 29, -14.2, 0, C.main); M.hatch('u', 20, 0.05, -21.6, 19, 2.6, { c: C.main, step: 2.4 }); M.chevron('u', 20, 0.05, -12.4, 3, C.main, 0, 1);
    for (const [x, z] of [[-33, -11], [25, 16.6]]) M.cross('u', x, 0.05, z, 2.6, C.dark);
    // стены
    M.text('s', -1.4, 16.4, -23.46, 8.6, 2, 'DEPOT', C.dark, { f: 'wide' }); M.text('n', -14, 21.6, 23.46, 20, 4, 'BAY 14', C.main, { f: 'wide' }); M.hatch('n', -30, 21.6, 23.46, 8, 4, { c: C.dark, step: 2 });
    M.text('w', 35.46, 19.4, -19.8, 6.6, 6.6, 'E2', C.dark); M.text('w', 35.46, 9.75, 9, 6, 1.5, 'E-02', Wh);
  });

  // ── подвал: наполнение ──
  M.in('TunnelW', () => {
    M.lamp(-20, -2.02, -8, 'x', 12, '#ff3a28', 2);
    M.box(-35, b, -15.4, -25, b + 8.6, -9.4, '#2c2a2d', { n: 'Block' }); M.box(-35.2, b + 7.6, -15.3, -24.8, b + 8.2, -9.2, Wh, { n: 'BlockBand', col: false }); for (let i = 0; i < 4; i++) { M.cyl('y', -33.6 + i * 2.5, b + 4, -9, 1.05, 7, C.main, { n: 'Rib' }); M.ball(-33.6 + i * 2.5, b + 7.5, -9, 1.05, C.main, { n: 'Rib' }); }
    M.pipe([[-61, b + 9.6, -1.8], [-13, b + 9.6, -1.8]], 0.9, C.main, { flange: 8, fc: '#1d1c1e' }).pipe([[-61, b + 7.4, -1.4], [-13, b + 7.4, -1.4]], 0.5, '#1d1c1e');
    M.crate(-20, b, -2.6, 180, { c: '#d3d6d4', w: 5, h: 4, n: 'T1' }); M.crate(-49, b, -1.8, 180, { c: '#d3d6d4', w: 4, h: 3.6, d: 2.2 }); M.stack(-21, b, -13, 0, { n: 4 });
    M.paint(-39, -7.2, -13, -6.8, b, C.main); M.chevron('u', -50, b + 0.05, -4, 3, Wh, 270, 2).chevron('u', -16, b + 0.05, -8, 3, Wh, 90, 1);
    M.text('n', -48, b + 5.6, -0.54, 14, 3.4, 'T-WEST', '#f0b3ac', { f: 'wide' }); M.neon(-61.4, b + 0.9, -7, -61.2, b + 1.1, -1, '#ff4a36', 0.8, 14);
  });
  M.in('Generator', () => {
    M.at(2, b, -18.6, 0, () => { M.box(-7, 0, -3.6, 7, 1.2, 3.6, '#1f1e21', { n: 'GenBase' }); M.cyl('x', 0, 5, 0, 3.8, 9, '#3a393d', { n: 'Generator' }); for (const x of [-4.2, -1.4, 1.4, 4.2]) M.cyl('x', x, 5, 0, 4.05, 0.7, C.main, { n: 'GenRing' }); M.cyl('x', 5.4, 5, 0, 2.2, 2.4, '#1f1e21', { n: 'GenShaft' }); M.pipe([[0, 8.6, 0], [0, 11.8, 0]], 1, C.main); });
    M.rack(18, b, -21.6, 0, { led: C.accent }).rack(22, b, -21.6, 0, { led: C.main }); M.crate(-9, b, -20.6, 0, { n: 'G2', c: '#d3d6d4' }); M.barrier(8, b, -11, 0, { l: 7, hc: C.main }); barrel(25.6, b, -10.6); barrel(23.2, b, -10.2, '#a9aeb0');
    M.hatch('u', 2, b + 0.05, -13.6, 16, 1.6, { c: C.main, step: 2 }); M.text('s', 13.5, b + 8, -23.46, 7, 5, '400', C.main); 
  });
  M.in('Pit', () => {
    M.light([-4, b + 11, 4], [0, b + 11, 4], '#ffffff', 1.5, 17);
    M.neon(-11, b + 3, 13.2, 27, b + 3.3, 13.45, '#ff4a36', 0).neon(-3, b + 3, -7.45, 11, b + 3.3, -7.2, '#ff4a36', 0);
    M.table(3, b, -5.4, 0, { w: 9, d: 3, c: '#a9aeb0' }).bx(1, b + 3, -5.4, 2.4, 1.2, 1.6, C.main, { n: 'Toolbox' }).bx(5.6, b + 3, -5.6, 1.6, 1.8, 1.2, Wh, { n: 'Toolbox' }); M.crate(23.6, b, -4.4, 0, { n: 'P3', c: '#d3d6d4', w: 5, h: 4 }); barrel(-10, b, 12); barrel(-10, b, 9.4, '#a9aeb0'); M.stack(14, b, 11.8, 0, { w: 5, d: 3, n: 4 });
    M.hatch('u', 14, b + 0.05, 5.5, 20, 2, { c: Wh, step: 2.4 }); M.text('n', 20, b + 7.4, 13.46, 9, 4, 'P-14', '#1d1c1e');
  });
  M.in('TunnelE', () => {
    M.pipe([[29, b + 9.8, 5.8], [83, b + 9.8, 5.8]], 0.9, C.main, { flange: 9, fc: '#1d1c1e' }).pipe([[29, b + 7.6, 5.4], [83, b + 7.6, 5.4]], 0.5, '#1d1c1e'); M.duct(56, b + 9.4, 11, 0, { l: 50, w: 2.4, h: 1.8, c: '#3a393d' });
    M.crate(41.2, b, 17.4, 180, { n: 'T3', c: '#d3d6d4', w: 5, h: 4 }).crate(41.2, b + 4, 17.4, 8, { w: 3.6, h: 2.8, c: C.main }); M.barrier(48, b, 6.6, 90, { l: 4, hc: C.main }); M.box(71, b, 14.4, 74.4, b + 8.4, 19.4, '#1f1e21', { n: 'Block' }); M.box(33.6, b, 4.6, 36.4, b + 7, 12, '#1f1e21', { n: 'Block' }).box(33.5, b + 5.8, 4.55, 36.5, b + 6.3, 12.1, Wh, { n: 'BlockBand', col: false }); M.hatch('w', 33.57, b + 3, 8.3, 6.6, 3, { c: C.main, step: 2.2 }); M.barrier(75, b, 8, 90, { l: 5.4, hc: C.main }); barrel(80.6, b, 18.4); barrel(78, b, 18.2, '#a9aeb0');
    M.text('s', 72, b + 5.6, 4.54, 14, 3.4, 'T-EAST', '#f0b3ac', { f: 'wide' }); for (const x of [40, 56, 70]) M.chevron('u', x, b + 0.05, 9.4, 3, Wh, 90, 2); M.hatch('u', 80.6, b + 0.05, 11, 11, 4, { c: C.main, step: 2, yaw: 90 });
  });

  // ── крылья, 1 этаж ──
  M.in('Weld', () => {
    for (const x of [-83.4, -73.4, -63.4]) M.bx(x, 0, -55, 0.8, 8.6, 9, '#54585c', { n: 'Divider' }); for (const x of [-78.4, -68.4]) { M.table(x, 0, -56.4, 0, { w: 6.4, d: 3.4, c: '#9aa0a3' }); M.box(x - 4.4, 2.2, -50.7, x - 0.4, 8.4, -50.5, C.main, { n: 'Curtain', m: 'Glass', t: 0.35 }); M.box(x - 4.6, 8.4, -50.9, x + 4.6, 8.7, -50.3, C.dark, { n: 'CurtainRail', col: false }); M.bx(x + 1, 3, -56.6, 1.8, 1, 1.2, C.main, { n: 'Torch' }); M.neon(x - 1, 3.05, -56.2, x - 0.5, 3.4, -55.7, '#cfe6ff', 1.3, 14); }
    M.hatch('u', -73, 0.05, -48.4, 19, 1.6, { c: C.accent, step: 2 }); M.duct(-73, 9.6, -57, 0, { l: 20 }); barrel(-64, 0, -46.6); barrel(-64, 0, -49, '#c9cbc8'); M.crate(-66, 0, -33.4, 0, { n: 'S3', w: 5, h: 4 }); M.htank(-81.4, 0, -34, 90, { l: 6, r: 1.7 }); M.text('n', -66.6, 7.6, -30.54, 7, 4, '03', C.main);
  });
  M.in('BodyShop', () => {
    M.rover(-50, 1.1, -52, 0, { n: '22' }); for (const x of [-57.4, -42.6]) M.bx(x, 0, -52, 1.6, 9.4, 3, C.main, { n: 'Lift' }); M.box(-56.6, 0, -53.4, -43.4, 1.1, -50.6, C.dark, { n: 'LiftBed' });
    M.hatch('u', -50, 0.05, -46.2, 18, 2, { c: C.main, step: 2.4 }); for (let i = 0; i < 4; i++) M.cyl('y', -59.4, 0.8 + i * 1.6, -34, 1.9, 1.5, i % 2 ? '#1c1d20' : '#33363a', { n: 'Tyre' }); for (let i = 0; i < 3; i++) M.cyl('y', -39, 0.8 + i * 1.6, -33, 1.9, 1.5, i % 2 ? '#1c1d20' : '#33363a', { n: 'Tyre' });
    M.shelf(-40.2, 0, -57.6, 0, { w: 6.6, h: 8 }); cask(-55.4, 0, -36.6, 90, { l: 6, n: 'B1' }); M.text('n', -42.4, 7.8, -30.54, 8, 4.4, '04', C.main); M.cross('u', -46, 0.05, -39, 3, C.dark);
  });
  M.in('CorridorW', () => {
    M.paint(-83.4, -24.2, -36.6, -22.6, 0, C.dark); M.pipe([[-83.4, 11.2, -28.6], [-36.6, 11.2, -28.6]], 0.6, Wh, { flange: 11 }); M.barrier(-60, 0, -18.4, 0, { l: 8, hc: C.main }); cask(-63, 0, -27.6, 0, { n: 'C5' }); M.lockers(-52.6, 0, -17.8, 180, { n: 3, h: 7.4 }); M.crate(-39.6, 0, -28, 0, { n: '7', w: 4 }).crate(-80.6, 0, -27.8, 0, { n: '9', w: 4 });
    M.text('s', -62, 7, -29.46, 15, 5, 'WEST', Wh, { f: 'wide' }); M.chevron('u', -46, 0.08, -20, 3, C.main, 270, 2).chevron('u', -70, 0.08, -20, 3, C.main, 90, 2);
  });
  M.in('StairW', () => { M.box(-61.6, 0, -1.2, -56.4, 8.9, 5.4, C.main, { n: 'StairCore' }); M.text('n', -40, 8, 5.46, 6, 6, '1', Wh); M.crate(-63.7, 0, 3.6, 0, { n: '', w: 4 }); M.text('u', -53, 0.05, -4.6, 10, 3.6, 'T-14', C.main); M.chevron('u', -63, 0.05, -11.5, 3, C.main, 270, 2); M.barrier(-49, 0, -4.6, 90, { l: 3.4 }); });
  M.in('Parts', () => {
    M.shelf(-81.8, 0, 17.4, 90, { w: 11, h: 9.4 }).shelf(-81.8, 0, -9.6, 90, { w: 10, h: 9.4 }).shelf(-74, 0, 22, 0, { w: 8, h: 9.4 }).shelf(-73.6, 0, 9, 90, { w: 8, h: 9.4, n: 3 }); M.stack(-69, 0, 4, 90, { w: 5, d: 4 }); M.crate(-68.8, 0, 20.8, 0, { n: '51', w: 4 }); M.crate(-69, 0, -12.6, 0, { n: '52', w: 4 });
    M.hatch('u', -80, 0.05, 4, 6, 13, { c: C.main, step: 2.4 }); M.text('w', -66.54, 8, 5.4, 9, 4.4, 'P-05', C.dark); 
  });
  M.in('Tools', () => {
    M.bx(-51, 0, 13.6, 12, 3.4, 4, C.dark, { n: 'Island' }).bx(-51, 3.4, 13.6, 12.6, 0.4, 4.6, C.main, { n: 'IslandTop' }).bx(-51, 3.8, 13.6, 12, 4.6, 0.5, C.dark, { n: 'PegBoard' }); for (const k of [-1, 1]) for (let i = 0; i < 5; i++) M.bx(-55.4 + i * 2.2, 5 + (i % 2), 13.6 + k * 0.4, 0.5, 2.2 - (i % 3) * 0.4, 0.3, i % 3 ? '#c9cbc8' : C.accent, { n: 'Tool', col: false });
    M.lockers(-57, 0, 7.8, 0, { n: 4, h: 7.6 }).lockers(-42, 0, 7.8, 0, { n: 3, h: 7.6, door: C.dark }); M.table(-60, 0, 21.6, 0, { w: 8 }); M.crate(-39, 0, 21, 180, { n: '61', w: 4 }); M.dots('s', -49.4, 8.4, 6.54, 6, 3, { c: C.dark, step: 1 }); M.hatch('u', -50, 0.05, 19.6, 9, 1.6, { c: C.accent, step: 1.8 });
  });
  M.in('Engine', () => {
    M.at(52, 0, -53, 0, () => { for (const x of [-5, 5]) M.bx(x, 0, 0, 1.6, 3.4, 6, C.dark, { n: 'Stand' }); M.cyl('x', 0, 5.6, 0, 3.4, 13, Wh, { n: 'Turbine' }); for (const x of [-6.4, -2.4, 2.4]) M.cyl('x', x, 5.6, 0, 3.7, 0.9, C.main, { n: 'TurbineRing' }); M.cyl('x', 6.8, 5.6, 0, 2.8, 1.4, C.dark, { n: 'Nozzle' }); M.cyl('x', -7, 5.6, 0, 3, 0.6, C.dark, { n: 'Intake' }); M.cyl('x', -7.4, 5.6, 0, 1, 1, C.accent, { n: 'Spinner', col: false }); });
    arm(41, 0, -56, 20, { h: 3.4 }); M.table(59, 0, -36, 90, { w: 6, d: 3.4 }).crate(40.6, 0, -34.6, 180, { n: '71', w: 5, h: 4 }); M.stack(60.6, 0, -57, 0, {}); cask(49, 0, -42, 0, { n: 'E2' }); M.hatch('u', 52, 0.05, -47.8, 18, 1.6, { c: C.main, step: 2 }); M.text('w', 63.46, 8, -38.6, 8, 4.4, 'E-14', Wh); M.cross('u', 58, 0.05, -41, 3, C.dark);
  });
  M.in('Compressor', () => {
    M.tank(69, 0, -56, { r: 3, h: 9.4, leg: 1, n: '1' }).tank(76.4, 0, -56, { r: 3, h: 9.4, leg: 1, n: '2', c: Wh, nc: Wh }); M.pipe([[69, 10.8, -56], [82, 10.8, -56], [82, 10.8, -34]], 0.7, C.main, { flange: 6 }); M.pump(78, 0, -40.6, 0, { n: 'K1', h: 10.8 }); M.crate(67, 0, -35, 0, { n: '', w: 4 }); M.hatch('u', 74, 0.05, -49.6, 14, 2, { c: C.main, step: 2 }); M.barrier(71, 0, -39, 90, { l: 5 });
  });
  M.in('Paint', () => {
    M.at(49.6, 0, -11, 0, () => { M.box(-5, 0, -1, -4, 2.4, 1, C.dark, { n: 'Stand' }).box(4, 0, -1, 5, 2.4, 1, C.dark, { n: 'Stand' }); M.rbox(-7, 2.4, -3, 7, 7.2, 3, 1.5, '#f2f3f0', 'x', { n: 'Hull' }); M.box(-1.4, 2.3, -3.08, 7.1, 7.3, 3.08, C.main, { n: 'HullPaint', col: false }); });
    for (const z of [-28, -21, -5]) { for (const x of [37.6, 60.4]) M.bx(x, 0, z, 1, 10.4, 1, '#5e0f0b', { n: 'Frame' }); M.box(37.1, 10.4, z - 0.5, 60.9, 11.2, z + 0.5, '#5e0f0b', { n: 'Frame' }); }
    M.neon(39, 10.2, -5.2, 59, 10.4, -4.8, '#ffb4a6', 0.8, 18); for (const z of [-26, -23.4, -7.4]) M.box(40, -0.2, z - 0.8, 59, 0.05, z + 0.8, '#5e0f0b', { n: 'Grate', col: false, sh: false });
    barrel(38.4, 0, -25.4, Wh); barrel(38.4, 0, -23, '#5e0f0b'); barrel(58.6, 0, -29.6, Wh); M.bx(56.6, 0, -24.6, 5, 4, 3, '#a81b14', { n: 'Cover' }); M.barrier(43.4, 0, -20.4, 90, { l: 5.4, c: '#f2f3f0', hc: C.main }); M.text('w', 61.46, 7.4, -8.4, 7, 5, 'C-2', '#5e0f0b');
  });
  M.in('Lockers', () => {
    M.lockers(74.6, 0, -16.4, 0, { n: 4, h: 7.6 }).lockers(74.6, 0, -18.9, 180, { n: 4, h: 7.6, door: C.dark }); M.lockers(82.4, 0, -25.4, 270, { n: 4 }).lockers(63.8, 0, -26.8, 90, { n: 3 }); M.bench(74.6, 0, -10.6, 0, { w: 9 }).bench(76, 0, -24.4, 0, { w: 7 }); M.lockers(63.6, 0, -7.4, 90, { n: 3, door: C.dark }); M.crate(81, 0, -5, 0, { n: '', w: 4 }); M.hatch('u', 74.6, 0.05, -13, 11, 1.4, { c: C.main, step: 1.8 }); M.text('s', 67, 8.4, -31.46, 5, 4, '08', C.main);
  });
  M.in('StairE', () => { M.box(57.4, 0, -1.2, 62.6, 8.9, 5.3, C.main, { n: 'StairCore' }); M.text('u', 61.6, 0.05, 16, 5, 5, '-1', C.main); M.chevron('u', 40, 0.05, 16, 3, C.main, 270, 2); M.crate(62.8, 0, 21, 180, { n: '14', w: 4 }); M.text('n', 41.4, 10.4, 23.46, 5, 1.6, 'EXIT', C.main); M.bench(51, 0, 22.4, 0, { w: 7 }); });
  M.in('Reception', () => {
    M.rbox(76.6, 0, 3, 81, 3.6, 16, 1.4, C.dark, 'y', { n: 'Desk' }); M.rbox(76.3, 3.6, 2.7, 81.3, 4, 16.3, 1.5, C.main, 'y', { n: 'DeskTop' }); M.bx(79.6, 4, 7, 0.4, 2, 3, C.dark, { n: 'Screen', col: false }); M.bench(68, 0, 1, 90, { w: 5 }); M.column(71, 0, 16.6, { s: 2.4, n: 'R' }); M.text('s', 69.5, 7.4, -1.46, 5, 5, '14', Wh); M.hatch('u', 75, 0.05, 21.4, 11, 2, { c: C.main, step: 2 });
    M.paint(68.4, 4, 69.4, 20, 0, C.main);
  });

  // ── крылья, 2 этаж ──
  M.in('LandW', () => { M.barrier(-55, y, -13, 0, { l: 9, hc: C.main }); cask(-42, y, -9.4, 90, { n: 'L2' }); M.column(-41.6, y, -21.8, { s: 3 }).text('s', -41.6, y + 7.2, -20.27, 2.7, 2.4, '2').text('w', -43.13, y + 7.2, -21.8, 2.7, 2.4, '2'); M.bench(-60, y, -22.4, 0, { w: 7 }); M.crate(-69.6, y, -4, 90, { n: '', w: 4 }); M.text('s', -58.6, y + 7.4, -23.46, 9, 5, 'W-2', C.main); M.paint(-71.4, -17.4, -36.6, -16.6, y, C.main); M.lockers(-41, y, 4.2, 180, { n: 3, h: 7.4 }); });
  M.in('Drafting', () => {
    for (const [x, z] of [[-58, -45.4], [-48.6, -45.4], [-58, -35], [-48.6, -35]]) { for (const k of [-2.4, 2.4]) M.bx(x + k, y, z, 0.7, 2.8, 2.4, C.dark, { n: 'DeskLeg' }); M.part('b', [x, y + 3.7, z], [7, 0.4, 5], Wh, { r: [24, 0, 0], n: 'DraftBoard' }); M.part('b', [x, y + 3.95, z + 0.1], [6, 0.06, 3.8], z < -40 ? C.main : '#aebdc4', { r: [24, 0, 0], n: 'Sheet', col: false }); }
    M.bx(-38.2, y, -40.6, 3.4, 4.4, 10, C.light, { n: 'Plotter' }).bx(-38.3, y + 4.4, -40.6, 3.6, 0.4, 10.4, C.main, { n: 'PlotterTop' }); M.shelf(-52, y, -52.2, 0, { w: 9, h: 3, n: 1 }); M.column(-53.3, y, -44, { s: 2 }); M.lockers(-56, y, -26, 180, { n: 2, h: 5 });
    const plan = [{ t: 'rect', x: 0, y: 0, w: 14, h: 7, c: C.main }]; for (let i = 1; i < 14; i++) plan.push({ t: 'rect', x: i, y: 0, w: 0.04, h: 7, c: '#f3a29c' }); for (let i = 1; i < 7; i++) plan.push({ t: 'rect', x: 0, y: i, w: 14, h: 0.04, c: '#f3a29c' }); plan.push({ t: 'rect', x: 4.4, y: 2.2, w: 5.2, h: 3, c: '#ffffff' }, { t: 'rect', x: 1, y: 1.4, w: 3.2, h: 0.24, c: '#ffffff', rot: -24 }, { t: 'rect', x: 9.8, y: 1.4, w: 3.2, h: 0.24, c: '#ffffff', rot: 24 }, { t: 'ring', x: 7, y: 3.7, r: 1, w: 0.2, c: C.main });
    M.decal('n', -57.6, y + 6.2, -24.54, 14, 7, plan);
  });
  M.in('Crew', () => { for (const x of [-60, -53, -46]) M.pod(x, y, 19, 0, { l: 8, glow: '#ffb59f', c: Wh }); for (const x of [-56.5, -49.5]) M.bx(x, y, 20, 0.6, 7.4, 7, '#6d2320', { n: 'Divider' }); M.lockers(-54, y, 7.8, 0, { n: 5, h: 7.4, door: C.dark }); M.table(-38.3, y, 15, 90, { w: 8, h: 2.6 }); M.crate(-69, y, 21.6, 0, { n: '', w: 4 }); M.text('w', -36.54, y + 10.4, 14, 7, 1.4, 'CREW', Wh, { f: 'wide' }); });
  M.in('Control', () => {
    M.console(30.6, y, 45.6, 180, { w: 8, screen: '#ff6a55' }); M.table(14.4, y, 45.6, 0, { w: 7.4, h: 2.8 }); M.at(33.6, y, 38, 270, () => M.console(0, 0, 0, 0, { w: 8, screen: C.accent }));
    M.rbox(15, y, 31, 26, y + 3, 38, 2, '#3c4044', 'y', { n: 'HoloTable' }); M.rbox(15.8, y + 3, 31.8, 25.2, y + 3.2, 37.2, 1.7, '#ff5a44', 'y', { m: 'Neon', n: 'HoloTop', col: false }); M.light([20.5, y + 5, 34.5], [20.5, y + 5, 34.5], '#ff5a44', 1.2, 16);
    M.rack(11, y, 26.4, 0, { led: C.main }); M.text('s', 19, y + 10.9, 24.54, 9, 1.2, 'CONTROL', Wh, { f: 'wide' }); M.hatch('u', 22, y + 0.05, 41.4, 20, 1.6, { c: C.main, step: 2 });
  });
  M.in('Canteen', () => { for (const [x, z] of [[45, 19], [56, 19]]) { M.table(x, y, z, 0, { w: 7 }); M.bench(x, y, z + 3, 0, { w: 7 }).bench(x, y, z - 3, 0, { w: 7 }); } M.bx(68, y, 20.6, 7, 3.8, 3, C.dark, { n: 'Bar' }).bx(68, y + 3.8, 20.6, 7.4, 0.4, 3.4, C.main, { n: 'BarTop' }); M.lockers(37.8, y, 20.3, 90, { n: 2, h: 7.6, door: C.accent }); M.crate(38.6, y, 3.4, 0, { n: '', w: 4 }); M.text('s', 56, y + 7.4, -1.46, 13, 4.6, 'E-2', Wh, { f: 'wide' }); M.barrier(54, y, 10.6, 0, { l: 7, hc: C.main }); });
  M.in('Power', () => {
    for (let i = 0; i < 2; i++) { const o = { led: i % 2 ? '#ff5a44' : C.accent, c: '#1f1e21', h: 9.4 }; M.rack(55.6 + i * 3.8, y, -27, 0, o).rack(63.7, y, -10 + i * 3.8, 270, o); } M.rack(40, y, -27.6, 0, { led: '#ff5a44', c: '#1f1e21' }).rack(43.8, y, -27.6, 0, { led: C.accent, c: '#1f1e21' });
    M.bx(47, y, -13, 5, 7.6, 5, '#1f1e21', { n: 'Transformer' }); for (let i = 0; i < 4; i++) M.bx(47, y + 1 + i * 1.6, -13, 5.5, 0.7, 5.5, C.main, { n: 'TransformerFin', col: false }); M.pipe([[47, y + 7.6, -13], [47, y + 11.6, -13]], 0.8, C.main); M.neon(36.8, y + 0.8, -30, 37, y + 1, -16, '#ff4a36', 0.7, 14); M.hatch('u', 47, y + 0.05, -20.4, 16, 2, { c: C.main, step: 2 }); M.text('n', 56, y + 7.4, -2.54, 12, 5, '6000', C.main);
  });
  M.in('TestLab', () => {
    M.box(71, y, -11, 83, y + 0.6, -3, C.dark, { n: 'CellBase' }); for (const [x, z] of [[71.3, -10.7], [82.7, -10.7], [71.3, -3.3]]) M.bx(x, y + 0.6, z, 0.6, 8.8, 0.6, C.dark, { n: 'CellPost' }); M.box(71.6, y + 0.6, -10.8, 82.4, y + 9.2, -10.6, C.accent, { n: 'CellGlass', m: 'Glass', t: 0.7 }); M.box(71, y + 9.2, -11, 83, y + 9.8, -3, C.dark, { n: 'CellTop' }); M.neon(73, y + 9, -7.4, 81, y + 9.2, -6.6, C.accent, 1.5, 13); M.cyl('y', 77, y + 2.6, -7, 1.6, 4, Wh, { n: 'Sample' }).cyl('y', 77, y + 5, -7, 1.7, 0.6, C.main, { n: 'Sample' });
    M.console(77, y, -14, 0, { w: 8, screen: C.accent }); M.lockers(82.4, y, -26, 270, { n: 3 }); M.table(69, y, -25, 90, { w: 7 }); M.text('e', 66.54, y + 7.6, -7, 7, 5, 'T1', C.main); M.crate(68.6, y, -4.4, 0, { n: '', w: 3.6 });
  });

  // ── силуэт: крыша-клин, крылья-плоскости, пилон, кран ──
  M.in('Facade', () => {
    const roofY = (z) => 27 + 10 * (z + 25) / 50, pit = -Math.atan2(10, 50) * DEG;
    for (const [a, c] of [[-37, -23], [-13, 13], [23, 37]]) M.wedge(a, 27, -25, c, 37, 25, '+z', shell, { n: 'RoofWing' });
    for (const [a, c] of [[-23, -13], [13, 23]]) {
      M.wedge(a, 27, -25, c, 28, -20, '+z', shell, { n: 'RoofWing' }); M.box(a, 27, 20, c, 36, 25, shell, { n: 'RoofWing' }).wedge(a, 36, 20, c, 37, 25, '+z', shell, { n: 'RoofWing' });
      M.part('b', [(a + c) / 2, 31.4, 0], [c - a, 0.3, 40.8], C.glass, { r: [pit, 0, 0], n: 'Skylight', m: 'Glass', t: 0.72, sh: false }); for (const z of [-10, 0, 10]) M.box(a, roofY(z) - 1.4, z - 0.4, c, roofY(z) - 0.2, z + 0.4, C.main, { n: 'SkylightBeam' });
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
      for (const d of [9, 25, 46]) { const x = k > 0 ? x0 + 61.5 - d : x1 - 61.5 + d, h = at(x) - 3.4; for (const z of [27.4, 43]) { M.bx(x, 0, z, 1.5, h, 1.5, C.main, { n: 'WingPost' }); M.bx(x, 0, z, 2.4, 1, 2.4, C.dark, { n: 'WingFoot' }); } bar([x, h - 1, 27], [x, Math.max(2, h - 9), 43], 0.7, 0.7, C.main, { n: 'WingBrace', col: false }); }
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
    M.neon(12, 11.2, 30, 32, 11.4, 30.6, '#fff6ea', 0.9, 24); M.text('s', 22, 26.8, 49.05, 26, 4.4, 'CTRL-2', C.dark); M.hatch('w', 6.98, 14.6, 31, 9, 1.4, { c: Wh, step: 1.6 });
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
    // крыши крыльев
    M.hvac(-54, 28, -40, 0, { w: 12, d: 8, h: 5 }).hvac(-58, 28, -6, 90, {}).hvac(50, 28, -18, 0, { w: 12, d: 8, h: 5, c: C.main }).hvac(74, 28, -14, 90, {}); M.htank(56, 28, 10, 90, { l: 14, r: 3, c: Wh, band: C.main });
    M.barrier(-77, 14, -4, 0, { hc: C.main }).crate(-79, 14, -38, 0, { n: '88', w: 5, h: 4 }).hvac(-76, 14, -52, 0, { w: 9 }).crate(-70, 14, -30, 0, { n: '89', w: 5, h: 4 }); M.barrier(50, 14, -42, 0, { hc: C.main }).hvac(74, 14, -48, 0, { w: 10 }).crate(62, 14, -54, 0, { n: '90', w: 5, h: 4 }); cask(78, 14, 8, 90, { n: 'R1' }); 
    for (const [x, z] of [[-78, 14], [42, -52], [-54, -20]]) M.cross('u', x, x === -54 ? 28.05 : 14.05, z, 5, C.main, 0.4);
  });

  // ── двор ──
  M.in('Yard', () => {
    const pits = [[-63, -17, -11, 1], [-13, -25, 29, 15], [27, 3, 85, 21], [85, 4, 112, 20]];
    M.ground(-124, -92, 124, 98, -2, -0.02, '#7b8082', pits).ground(-420, -420, 420, 420, -3.6, -2.2, '#a9afad', pits, { n: 'Terrain', m: 'Ground', sh: false }); M.box(-420, -17, -420, 420, -15.4, 420, '#2a2b2f', { n: 'Bedrock', m: 'Concrete', sh: false });
    // пандус в тоннель
    M.box(85, -15, 4, 112, -14, 20, '#6d7275', { n: 'RampBase' }); M.ramp(90, b, 12, '+x', { w: 14, rise: 14, run: 22, c: '#8d9296' });
    for (const [z0, z1] of [[4, 5], [19, 20]]) M.box(85, -14, z0, 112, 0.6, z1, C.main, { n: 'RampWall' }); M.box(85, -1, 5, 90, 0.02, 19, '#8d9296', { n: 'RampCover' }); M.box(90, -1.4, 5, 90.6, 0.8, 19, C.dark, { n: 'RampLip' }); M.rail([[90.3, 4.5], [112, 4.5]], 0.6).rail([[90.3, 19.5], [112, 19.5]], 0.6).rail([[90.3, 4.5], [90.3, 19.5]], 0.6); M.text('s', 100, -6, 5.02, 12, 4, 'T-14', Wh); M.hatch('u', 115, 0.05, 12, 14, 4, { c: C.main, step: 2.4, yaw: 90 });
    // разметка
    M.paint(-38, 26, 6, 96, 0, '#b4b9b9').paint(-34, -90, 34, -26, 0, '#b4b9b9').paint(-122, -4, -86, 12, 0, '#a5aaab').paint(-122, -52, -86, -40, 0, '#a5aaab').paint(66, 46, 84, 96, 0, '#a5aaab');
    for (let x = -120; x <= 120; x += 20) for (const [z0, z1] of [[47, 97], [-91, -62]]) M.paint(x - 0.08, z0, x + 0.08, z1, 0.02, '#5c6164'); for (const z of [62, 80, -76]) M.paint(-123, z - 0.08, 123, z + 0.08, 0.02, '#5c6164');
    M.text('u', -18, 0.09, 82, 26, 13, '14', C.main); M.chevron('u', -18, 0.09, 69, 9, C.main, 0, 2); for (const x of [-31.6, -5.4]) M.paint(x - 0.5, 27, x + 0.5, 60, 0.03, C.main); M.hatch('u', -18.5, 0.09, 30, 25, 5, { c: C.dark, step: 3.2 }); M.text('u', 0, 0.09, -76, 20, 10, 'N', C.main); M.hatch('u', 0, 0.09, -64, 60, 3, { c: C.main, step: 4 }); M.text('u', 75, 0.09, 60, 13, 6, 'IN', C.main);
    // северный двор
    M.container(-14, 0, -42, 90, { hatch: false, l: 14, h: 8, n: '636', c: Wh, end: C.main }).container(-14, 8, -41, 90, { hatch: false, l: 14, h: 8, n: '205', c: C.main, tc: Wh, end: C.dark }).container(6, 0, -36, 0, { hatch: false, l: 13, h: 8, n: '731' }); M.rover(2, 0, -50, 180, { n: '31' }); cask(26, 0, -50, 0, { n: 'N1' }); M.barrier(-28, 0, -34, 0, { hc: C.main });
    // южный двор
    M.container(-60, 0, 66, 90, { hatch: false, n: '149', c: Wh, end: C.main }).container(-70, 0, 66, 90, { hatch: false, n: '162', c: C.main, tc: Wh }).container(-65, 8, 66, 90, { hatch: false, n: '177', c: Wh, end: C.dark }); M.container(-94, 0, 86, 90, { hatch: false, n: '240', c: C.dark, tc: Wh, end: C.main }).container(34, 0, 78, 0, { hatch: false, n: '583', c: Wh, end: C.main }).container(50, 0, 60, 90, { hatch: false, n: '590', c: C.main, tc: Wh }).container(106, 0, 50, 0, { hatch: false, n: '612' });
    M.rover(20, 0, 58, 30, { n: '14' }); cask(-44, 0, 56, 0, { n: 'S1' }); cask(-44, 0, 62, 10, { n: 'S2' }); cask(12, 0, 74, 80, { n: 'S3' }); M.stack(64, 0, 74, 30, {}); M.barrier(-26, 0, 72, 0, { hc: C.main }).barrier(74, 0, 54, 0, { hc: C.main }); cask(-6, 0, 86, 0, { n: 'S4' }); M.container(92, 0, 84, 90, { hatch: false, n: '615', c: Wh, end: C.main });
    // под крыльями
    M.crate(-62, 0, 36, 0, { n: '91', w: 5, h: 4 }).crate(-62, 4, 36, 10, { n: '92', w: 4 }).crate(-70, 0, 40, 0, { n: '93', w: 5, h: 4 }); cask(-54, 0, 40, 90, { n: 'U3' }); cask(54, 0, 38, 0, { n: 'U1' }); cask(54, 0, 32.6, 0, { n: 'U2' }); M.crate(66, 0, 38, 0, { w: 5, h: 4, n: '94' });
    // запад и восток
    M.container(-108, 0, -14, 90, { hatch: false, n: '320', c: Wh, end: C.main }).container(-114.8, 0, 30, 0, { hatch: false, n: '333', c: C.main, tc: Wh }).container(-108, 0, -64, 0, { hatch: false, n: '308' }); M.rover(-98, 0, -62, 90, { n: '09' }); M.barrier(-94, 0, 14, 90, { hc: C.main }).crate(-96, 0, -28, 0, { w: 10, h: 7.6, d: 4 }); M.htank(104, 0, -24, 90, { l: 26, r: 5, c: Wh, band: C.main }).htank(104, 0, -58, 90, { l: 26, r: 5, c: C.main }); M.container(91, 0, -72, 0, { hatch: false, n: '744', c: C.main, tc: Wh }).container(66, 0, -78, 0, { hatch: false, n: '707', c: Wh, end: C.main }).container(-56, 0, -81.7, 90, { l: 16.4, hatch: false, n: '718', c: C.main, tc: Wh }); cask(-20, 0, -80, 0, { n: 'N2' }); cask(94, 0, -8, 90, { n: 'E1' });
    // ограда
    const F = (x0, z0, x1, z1) => { M.box(x0, 0, z0, x1, 6.4, z1, '#d3d6d4', { n: 'Perimeter', m: 'Concrete' }); M.box(x0 - 0.1, 6.4, z0 - 0.1, x1 + 0.1, 7.1, z1 + 0.1, C.main, { n: 'PerimeterCap' }); }; F(-124, -92, 124, -90); F(-124, 96, 124, 98); F(-124, -90, -122, 96); F(122, -90, 124, 96);
    for (let x = -112; x <= 112; x += 32) for (const [z, u] of [[95, '+z'], [-90, '-z']]) M.wedge(x - 0.8, 0, z, x + 0.8, 5.6, z + 1 + (u === '+z' ? 0 : 1.4), u, C.dark, { n: 'Buttress' });
    for (const x of [-116, 116]) M.bx(x, 0, 92.6, 1, 26, 1, C.main, { n: 'LampPole' }).box(x - 3, 25.6, 86, x + 3, 26.4, 93.4, C.dark, { n: 'LampHead' }).neon(x - 2.4, 25.4, 86.6, x + 2.4, 25.6, 91, '#ffffff');
    // фон
    const far = (x, z, w, d, h, k, c) => { const o = { n: 'Ridge', m: 'Rock', col: false, sh: false }; M.at(x, -4, z, k[2] || 0, () => { M.wedge(-w * k[0], 0, -d / 2, 0, h, d / 2, '+x', c, o); M.wedge(0, 0, -d / 2, w * (1 - k[0]), h, d / 2, '-x', c, o); }); };
    far(-190, -250, 260, 60, 86, [0.6, 0, 14], '#b3bfc6'); far(-60, -300, 300, 60, 62, [0.4, 0, 4], '#bcc7cc'); far(110, -270, 280, 60, 104, [0.35, 0, -10], '#aebac2'); far(270, -190, 220, 60, 66, [0.5, 0, -42], '#b6c1c7'); far(-290, -110, 240, 60, 64, [0.5, 0, 62], '#b6c1c7'); far(-300, 110, 220, 50, 36, [0.45, 0, 96], '#bcc6ca'); far(300, 60, 240, 50, 46, [0.55, 0, -84], '#bcc6ca');
  });

  M.spawn(-110, 0, 88, 0, 'A').spawn(110, 0, 84, 0, 'B').spawn(-114, 0, -80, 180, 'C').spawn(88, 0, -82, 180, 'D');
  M.loot(20.5, 14, 28.6, 3).loot(77, 14, -20, 3).loot(-9, -14, -15, 2).loot(18, -14, 2, 2).loot(-52, 14, -28, 2).loot(-41.6, 14, 20.6, 1).loot(-80, 0, 22, 1).loot(60, 0, -5, 2);
  M.exit(-114, 0, 4).exit(115, 0, -4);

  M.shot('Главный фасад', [4, 7, 94], [-13, 21, 24], { fov: 74 });
  M.shot('Ангар', [-32, 8, 21], [12, 9, -8], { fov: 82 });
  M.shot('С галереи', [-34, 21, -20], [18, 9, 8], { fov: 80 });
  M.shot('Смотровая яма', [-9.5, -7.4, -6], [18, -7, 10], { fov: 82 });
  M.shot('Западный тоннель', [-13.4, -7, -3], [-46, -9.4, -9.4], { fov: 76 });
  M.shot('Диспетчерская', [10, 21, 43.4], [28, 16.6, 27], { fov: 80 });
  M.shot('Покрасочная', [38.4, 7, -30.4], [54, 3.6, -10], { fov: 80 });
  M.shot('Северный двор', [33, 8, -85], [-9, 10.5, -34], { fov: 72 });
  return M.finish();
}
