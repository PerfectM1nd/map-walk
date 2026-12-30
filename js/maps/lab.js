// LAB 73 — закрытая лаборатория. Схема «вертикальная шахта»: три этажа вокруг сквозной шахты с подвешенным ядром,
// консоль пункта управления над освещённой лоджией, обрушенный потолок второго этажа — лишний путь на крышу.
import { MapBuilder } from '../kit.js';
export const id = 'lab-73', name = 'Lab 73', color = '#14b8a2';

export function make() {
  const C = { main: '#14b8a2', deep: '#0b6f68', dark: '#23282d', graph: '#46525b', light: '#dbe3e4', mid: '#8795a0', accent: '#ff2f7e', cobalt: '#2438d8', floor: '#a3adb0', ceil: '#c3cdcf', roof: '#71808a', line: '#5d6a71', glass: '#a6dcdc', cut: '#12161a' };
  const M = new MapBuilder({
    id, name, colors: C, onMain: '#0f1416', players: '8–12', size: [124, 106, 42],
    desc: 'Закрытая лаборатория. Три этажа вокруг сквозной шахты с подвешенным ядром; пролом в потолке второго этажа ведёт прямо на крышу.',
    bounds: [-102, -86, 98, 100], planH: 164, planTilt: [0, 70], planCenter: [-2, 6],
    ext: { c: C.graph, lo: C.dark, loH: 2.4 }, parapet: 1.4, roofGrid: 14, seam: 16,
    walk: { p: [-6, 0, 88], yaw: 0 }, // откуда начинается прогулка в просмотрщике
    levels: [{ name: '1 этаж', y: 0, cut: 9.5 }, { name: '2 этаж', y: 14, cut: 23.2 }, { name: '3 этаж', y: 28, cut: 37.2 }],
    view: { eye: [-113, 74, 148], look: [-11, 11, 8] },
    env: { sky: ['#16364a', '#6f9aa6', '#3a5862'], fog: { c: '#557f8c', d: 0.0028 }, hemi: ['#c4e0ee', '#64777f', 1.95], sun: { c: '#e6f2ff', i: 2.7, dir: [-0.42, 0.62, 0.7] }, planet: { dir: [0.86, 0.27, -0.5], size: 0.19, c: '#8c5a78', c2: '#f0b9bd' }, exposure: 1.2, bloom: 0.34, gain: 0.62 },
  });
  const y = 14, Y = 28, WH = '#e9efef', SKIN = '#c9d4d7';
  // стыки плит реже и без плинтусов: экономим детали
  M.room = function (o) { return MapBuilder.prototype.room.call(this, { grid: 12, skirt: false, ...o }); };
  const L = (o) => ({ c: '#ffffff', i: 1.25, n: 2, amb: 0.38, haze: '#b4c6cb', hd: 0.005, ...o });
  const EL = { c: SKIN }, ET = { c: C.main, lo: C.dark, loH: 1.2 };

  // ── сквозные объёмы ──
  M.room({ id: 'Shaft', name: 'Шахта', r: [-16, -16, 16, 16], h: 40, wall: { c: WH, lo: C.main, loH: 5 }, floor: '#c6cfd1', ceil: '#dfe6e7', ext: EL, grid: 8, skirt: C.dark, light: L({ n: 0, amb: 0.36, haze: '#b9d2d6', hd: 0.007 }) });
  M.room({ id: 'StairA', name: 'Лестница А', r: [-60, -50, -40, -26], h: 40, wall: { c: C.deep, lo: C.dark, loH: 3 }, floor: '#7f8b8f', ext: EL, light: L({ n: 0, amb: 0.4, haze: '#5f9d98' }) });
  M.room({ id: 'StairB', name: 'Лестница Б', r: [40, 26, 60, 50], h: 40, wall: { c: WH, lo: C.main, loH: 3 }, floor: '#9aa5a8', ext: { c: C.main, lo: C.dark, loH: 2.4 }, light: L({ n: 0, amb: 0.4 }) });
  // ── 1 этаж ──
  M.room({ id: 'Lobby', name: 'Вестибюль', r: [-16, 16, 16, 50], wall: { c: C.main, lo: C.dark, loH: 3 }, floor: '#c3cccd', light: L({ n: 2, dir: 'z', len: 24, i: 1.4, haze: '#a9cfca' }) });
  M.room({ id: 'Receiving', name: 'Приём образцов', r: [-60, 16, -16, 50], wall: { c: C.light, lo: C.graph, loH: 4 }, floor: '#8f9a9e', light: L({ n: 3, i: 1.25, len: 28 }) });
  M.room({ id: 'Climate', name: 'Климат-блок', r: [-60, -26, -40, 16], wall: { c: '#3d474f', lo: C.main, loH: 1.6 }, floor: '#616c72', ceil: '#3a434a', light: L({ c: '#c8fff5', n: 1, dir: 'z', len: 30, i: 1.7, amb: 0.36, haze: '#4f8d8b', hd: 0.011 }) });
  M.room({ id: 'Quarantine', name: 'Карантин', r: [-40, -26, -16, 16], wall: { c: '#e6edee', hi: C.main, hiH: 2.4 }, floor: '#cdd6d7', light: L({ n: 2, dir: 'z', len: 30, i: 1.15, amb: 0.36, haze: '#c5d8da', hd: 0.008 }) });
  M.room({ id: 'Samples', name: 'Холодный склад', r: [-40, -50, -16, -26], wall: { c: '#c9dcea', lo: '#7d94a8', loH: 3 }, floor: '#a9bac6', light: L({ c: '#cfe8ff', i: 1.1, haze: '#a7c8e0', hd: 0.014 }) });
  M.room({ id: 'Cryo', name: 'Криозал', r: [-16, -50, 16, -16], wall: { c: '#f2338f', lo: '#5a0f42', loH: 3 }, floor: '#8f5a74', ceil: '#5c1540', light: L({ c: '#ff8fd0', n: 2, i: 1.4, amb: 0.34, haze: '#d23a86', hd: 0.011 }) });
  M.room({ id: 'Power', name: 'Энергоблок', r: [16, -50, 60, -16], wall: { c: '#525e67', lo: C.main, loH: 4 }, floor: '#7e898e', light: L({ n: 3, i: 1.15, len: 26, haze: '#8ba3a6', hd: 0.007 }) });
  M.room({ id: 'WetLab', name: 'Мокрая лаборатория', r: [16, -16, 40, 16], wall: { c: WH, lo: '#aebcc0', loH: 3, hi: C.main, hiH: 1.6 }, floor: '#d5dddd', light: L({ n: 2, dir: 'z', len: 22, i: 1.2 }) });
  M.room({ id: 'Airlock', name: 'Восточный шлюз', r: [40, -16, 60, 26], wall: { c: C.deep, lo: C.dark, loH: 3 }, floor: '#87949a', ext: { c: C.graph, lo: C.dark, loH: 2.4, hi: C.main, top: 11.4 }, light: L({ c: '#dcfff8', n: 1, len: 28, i: 1.6, haze: '#6fb0a9', hd: 0.009 }) });
  M.room({ id: 'Decon', name: 'Дезактивация', r: [16, 16, 40, 50], wall: { c: '#dfeceb', lo: C.main, loH: 5 }, floor: '#b7c7c7', light: L({ n: 3, dir: 'x', len: 18, i: 1, haze: '#c4dedb', hd: 0.012 }) });
  // ── 2 этаж ──
  M.room({ id: 'Servers', name: 'Серверная', r: [-60, -26, -16, 0], y, wall: { c: '#2f373d', hi: C.deep, hiH: 1.6 }, floor: '#515c63', ceil: '#323a40', ext: EL, light: L({ c: '#8ff7e6', n: 2, i: 1, amb: 0.3, haze: '#256864', hd: 0.015 }) });
  M.room({ id: 'GlassWay', name: 'Стеклянный коридор', r: [-60, 0, -16, 16], y, wall: { c: '#dce5e6', lo: '#59666f', loH: 3 }, floor: '#4aa79b', ext: EL, light: L({ n: 1, len: 38, i: 1.6, haze: '#b9d2d2' }) });
  M.room({ id: 'Archive', name: 'Архив проб', r: [-40, -50, -16, -26], y, wall: { c: '#46525b', lo: C.main, loH: 1.4 }, floor: '#69757b', ext: EL, light: L({ n: 2, i: 1.3, amb: 0.34, haze: '#76898f' }) });
  M.room({ id: 'Observe', name: 'Наблюдение', r: [-16, -50, 16, -16], y, wall: { c: '#343d44', lo: C.deep, loH: 3 }, floor: '#5d686e', ceil: '#39424a', ext: EL, light: L({ c: '#bdfcef', n: 2, i: 1.2, amb: 0.34, haze: '#4a8f8b', hd: 0.009 }) });
  M.room({ id: 'Collapse', name: 'Обрушенная лаборатория', r: [16, -50, 60, -16], y, wall: { c: C.main, lo: '#0a4a47', loH: 3 }, floor: '#a4b2b1', ceil: '#0f9584', ext: { c: C.main }, light: L({ c: '#c9fff4', n: 0, amb: 0.15, ambC: '#5fd0c0', haze: '#8fd0c8', hd: 0.012 }) });
  M.room({ id: 'Culture', name: 'Инкубатор', r: [16, -16, 40, 26], y, wall: { c: '#cfe6e3', lo: C.deep, loH: 3 }, floor: '#9fb2b1', ext: EL, light: L({ c: '#d6fff6', n: 1, len: 30, i: 1.4, amb: 0.36, haze: '#8fd3c9', hd: 0.012 }) });
  M.room({ id: 'Med', name: 'Медблок', r: [16, 26, 40, 50], y, wall: { c: '#f0f2f2', lo: '#e7a6bd', loH: 3 }, floor: '#cfd5d6', light: L({ n: 2, i: 1.1, haze: '#d9cdd3' }) });
  M.room({ id: 'Canteen', name: 'Столовая', r: [-16, 16, 16, 50], y, wall: { c: '#dfe5e5', lo: C.main, loH: 4 }, floor: '#b2bbbd', ext: EL, light: L({ n: 2, dir: 'z', len: 22, i: 1.25 }) });
  M.room({ id: 'Loggia', name: 'Лоджия', r: [-60, 16, -16, 50], y, wall: { c: C.deep, lo: C.dark, loH: 3.2 }, walls: { s: C.graph, w: C.graph }, floor: '#a7b3b6', ceil: '#e4ebec', ext: { c: C.graph }, light: L({ n: 3, len: 34, i: 1.15, amb: 0.36, haze: '#9fc3c6', hd: 0.003 }) });
  // ── 3 этаж ──
  M.room({ id: 'Command', name: 'Пункт управления', r: [-64, 16, -16, 56], y: Y, wall: { c: '#39434b', hi: C.main, hiH: 1.6 }, floor: '#626e75', ceil: '#2f373d', ext: ET, light: L({ c: '#e4fffa', n: 3, len: 30, i: 2, amb: 0.42, haze: '#6d9ea0', hd: 0.006 }) });
  M.room({ id: 'Surgery', name: 'Операционная', r: [-40, -26, -16, 16], y: Y, wall: { c: '#eef3f3', lo: C.main, loH: 3 }, floor: '#cfd9da', ext: EL, light: L({ n: 2, dir: 'z', len: 26, i: 1.15 }) });
  M.room({ id: 'Vault', name: 'Хранилище', r: [-40, -50, -16, -26], y: Y, wall: { c: C.cobalt, lo: '#131f7d', loH: 3 }, floor: '#5a65a0', ceil: '#1a2796', ext: EL, light: L({ c: '#aeb9ff', n: 2, i: 1.5, haze: '#3f52d8', hd: 0.014 }) });
  M.room({ id: 'Sterile', name: 'Стерильная зона', r: [-16, -50, 16, -16], y: Y, wall: { c: '#f4f7f7', lo: '#d3dcdd', loH: 3 }, floor: '#e2e8e8', ceil: '#eef2f2', ext: EL, light: L({ n: 3, len: 24, i: 1.35, amb: 0.42, haze: '#dcebeb', hd: 0.01 }) });
  M.room({ id: 'Meeting', name: 'Переговорная', r: [-16, 16, 16, 50], y: Y, wall: { c: C.main, lo: C.deep, loH: 3, hi: '#e4eaea', hiH: 2 }, floor: '#8d999d', ext: EL, light: L({ n: 2, dir: 'z', len: 20, i: 1.3, haze: '#a0cfc9' }) });

  // ── проёмы ──
  const D = (ax, at, a, o = {}) => M.door(ax, at, a, { leaf: o.label ? undefined : false, ...o }), W = (...a) => M.window(...a), PK = { lamp: '#ff9cc4', sill: C.accent };
  // 1 этаж
  M.gate('z', 50, 0, { w: 14, h: 10, drop: 0.8 }); D('z', 16, 0, { w: 12, h: 9 }); D('x', -16, 40, { label: 'R-01' }); D('x', 16, 22, { label: 'D-04' });
  M.gate('x', -60, 34, { w: 18, h: 10.5 }); D('z', 16, -20, { label: 'Q-02' }); D('z', 16, -45);
  D('z', -26, -50); D('x', -40, -21); D('x', -16, 8, { label: 'Q-02' }); D('z', -26, -28); D('x', -40, -29.5); D('x', -16, -40, PK);
  D('z', -16, -10, { label: 'CRYO', ...PK }); D('x', 16, -34, { w: 8, ...PK }); M.gate('z', -50, 42, { w: 16, h: 10.5 }); D('z', -16, 28); D('z', -16, 50);
  D('x', 16, -6, { label: 'W-03' }); D('x', 40, 8); D('z', 16, 35); M.gate('x', 60, 0, { w: 12, h: 10, sill: C.accent }); D('z', 26, 50); D('x', 40, 29.5);
  D('x', -60, -29.5); D('x', 60, 29.5);
  W('z', 50, -15, -8.5, 1.5, 10); W('z', 50, 8.5, 15, 1.5, 10); W('z', -16, -4, 14, 2.5, 9.6, { mull: 6, glass: '#ffb3d0' }); W('x', -16, -12, 2, 3, 9.8, { mull: 7 }); W('x', 16, 0, 13, 3.5, 9.6, { mull: 6.5 });
  W('z', 50, 19, 37, 6, 9.8, { mull: 6 }); W('x', 60, -45, -21, 5.4, 9.8, { mull: 8 }); W('x', 60, 10, 23, 5.4, 9.8, { mull: 6.5 });
  // 2 этаж
  D('z', -26, -50, { y }); D('x', -40, -29.5, { y }); D('z', 0, -24, { y, label: 'SRV' }); D('x', -16, -8, { y }); D('z', -26, -33, { y }); D('x', -16, -42, { y });
  D('z', -16, -13, { y, w: 5 }); D('x', 16, -24, { y }); D('z', -16, 28, { y }); D('z', -16, 50, { y }); D('x', 16, 10, { y, label: 'C-06' }); D('x', 40, 6, { y }); D('z', 26, 34, { y });
  D('x', 40, 29.5, { y }); D('x', 16, 40, { y, label: 'MED' }); D('z', 16, 0, { y }); D('x', -16, 22, { y }); D('x', -16, 8, { y }); D('z', 16, -55, { y }); D('z', 16, -28, { y }); D('z', 26, 50, { y });
  W('x', -60, 3, 13, 16.5, 24, { mull: 5 }); W('z', 16, -46, -33, 16.5, 24, { mull: 6.5 }); W('x', -16, 28, 46, 16.5, 24, { mull: 6 }); W('z', 50, -14, 14, 17, 24, { mull: 7 });
  W('z', 16, -14, -5, 16.5, 23, { mull: 9 }); W('z', 16, 5, 14, 16.5, 23, { mull: 9 }); W('z', -16, -8, 14, 16.5, 23.5, { mull: 7.3 }); W('x', 16, -12, 4, 16.5, 23.5, { mull: 8, glass: '#8ff0df' });
  W('z', -50, -12, 12, 17, 23, { mull: 8 }); W('x', 40, -13, 0, 17, 23.5, { mull: 6.5 }); W('x', 40, 12, 23, 17, 23.5, { mull: 5.5 }); W('z', -50, 20, 30, 16.5, 23.5, { mull: 5, open: true }); W('z', -50, -37, -20, 17, 23, { mull: 8.5 });
  // лоджия: широкие проёмы над парапетом и вход с наружной лестницы
  M.cut('z', 50, -58, -52, 17.4, 26); M.cut('z', 50, -52, -44, 14, 26); M.cut('z', 50, -44, -16, 17.4, 26); M.cut('x', -60, 17, 48, 17.4, 26);
  // 3 этаж
  D('x', -40, -29.5, { y: Y }); D('z', -26, -50, { y: Y }); D('z', -26, -28, { y: Y }); D('x', -16, -40, { y: Y }); D('z', -16, 0, { y: Y, label: 'S-09' }); D('x', 16, -30, { y: Y });
  D('x', -16, -13, { y: Y, w: 5 }); D('z', 16, -28, { y: Y, label: 'CTRL' }); D('x', -40, -6, { y: Y }); D('x', -16, 42, { y: Y }); D('z', 16, -57, { y: Y }); D('x', 16, 22, { y: Y }); D('x', 16, -4, { y: Y }); D('x', 40, 29.5, { y: Y });
  W('z', 56, -60, -20, 31, 38.4, { mull: 8 }); W('x', -64, 20, 52, 31, 38.4, { mull: 8 }); W('z', 50, -14, 14, 31, 38, { mull: 7 }); W('z', 16, -13, 13, 30.5, 37.5, { mull: 6.5 });
  W('x', -16, -7, 13, 30.5, 37.5, { mull: 6.6 }); W('x', -40, 1, 13, 31, 37, { mull: 6 }); W('x', 16, 3, 13, 30.5, 37.5, { mull: 5 }); W('x', 16, -47, -36, 31, 37.5, { mull: 5.5 }); W('z', -16, 5, 14, 30.5, 37.5, { mull: 9 });
  // вертикальные щели лестничных клеток
  W('z', 50, 55, 58.4, 4, 39, { mull: 9 }); W('x', -60, -48.6, -45.2, 4, 39, { mull: 9 }); W('x', 60, 44, 48, 4, 39, { mull: 9 });

  // ── общие формы ──
  const G = '#bfe9e6';
  /** Стеклянный бокс, в который можно войти. gaps: { n|s|w|e: [a0, a1] } — проходы в стенках. */
  const cell = (x0, z0, x1, z1, b, { h = 11, sill = 2.8, c = WH, gaps = {}, glow = '#ffffff', sides = 'nswe', roof = true, i = 0.9 } = {}) => {
    const P = { n: ['z', z0, x0, x1], s: ['z', z1 - 0.5, x0, x1], w: ['x', x0, z0, z1], e: ['x', x1 - 0.5, z0, z1] };
    for (const s of sides) {
      const [ax, t, a0, a1] = P[s], g = gaps[s], inn = ax === 'x' ? 0.5 : 0;
      for (const [p, q] of g ? [[a0 + inn, g[0]], [g[1], a1 - inn]] : [[a0 + inn, a1 - inn]]) {
        if (q - p < 0.3) continue;
        M._slab(ax, p, q, b, b + sill, t, t + 0.5, c, { n: 'CellBase' }); M._slab(ax, p, q, b + sill, b + sill + 0.35, t - 0.06, t + 0.56, C.dark, { n: 'CellTrim', col: false });
        M._slab(ax, p, q, b + sill + 0.35, b + h - 1.3, t + 0.17, t + 0.33, G, { n: 'CellGlass', m: 'Glass', t: 0.7, sh: false });
      }
      if (g) for (const e of g) M._slab(ax, e - 0.3, e + 0.3, b, b + h - 1.3, t - 0.1, t + 0.6, C.dark, { n: 'CellPost' });
    }
    for (const x of [x0 + 0.3, x1 - 0.3]) for (const z of [z0 + 0.3, z1 - 0.3]) M.bx(x, b, z, 0.8, h - 1.3, 0.8, C.dark, { n: 'CellPost' });
    if (roof) { M.box(x0 - 0.2, b + h - 1.3, z0 - 0.2, x1 + 0.2, b + h, z1 + 0.2, c, { n: 'CellRoof' }); M.neon(x0 + 1.4, b + h - 1.5, (z0 + z1) / 2 - 0.4, x1 - 1.4, b + h - 1.3, (z0 + z1) / 2 + 0.4, glow, i, 13); }
  };
  /** Закрытая капсула со скруглёнными углами: белый низ, стекло, белый верх. Полное укрытие, сквозь которое видно. */
  const capsule = (x0, z0, x1, z1, b, { h = 11, c = WH, glow = C.main, i = 0.8, n = '' } = {}) => {
    M.rbox(x0, b, z0, x1, b + 3, z1, 1.4, c, 'y', { n: 'Capsule' }); M.rbox(x0 + 0.1, b + 3, z0 + 0.1, x1 - 0.1, b + 3.5, z1 - 0.1, 1.4, C.dark, 'y', { n: 'CapsuleBand' });
    M.box(x0 + 0.5, b + 3.5, z0 + 0.5, x1 - 0.5, b + h - 1.4, z1 - 0.5, G, { n: 'CapsuleGlass', m: 'Glass', t: 0.7, sh: false });
    M.rbox(x0, b + h - 1.4, z0, x1, b + h, z1, 1.4, c, 'y', { n: 'Capsule' });
    const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2; M.cyl('y', cx, b + (h + 2.1) / 2, cz, 0.9, h - 4.9, glow, { n: 'CapsuleCore', m: 'Neon', col: false, sh: false }); M.light([cx, b + h - 1, z1 + 1], [cx, b + 5, z1 + 1], glow, i, 12);
    if (n) M.text('s', cx, b + 1.7, z1 + 0.02, 3.4, 1.7, n, C.dark);
  };
  /** Инкубатор: белая рама, светящиеся лотки. */
  const incub = (x, b, z, yaw, { w = 10, h = 8.4, glow = C.main } = {}) => M.at(x, b, z, yaw, () => {
    for (const s of [-1, 1]) M.bx(s * (w / 2 - 0.3), 0, 0, 0.6, h, 3.2, WH, { n: 'IncubatorFrame' });
    for (let i = 0; i < 3; i++) { const q = 0.5 + i * 2.6; M.bx(0, q, 0, w - 1.2, 0.5, 3, C.dark, { n: 'IncubatorDeck' }); M.bx(0, q + 0.5, 0, w - 2, 0.35, 2.2, glow, { n: 'IncubatorTray', m: 'Neon', col: false, sh: false }); for (let k = 0; k < 3; k++) M.bx(-w / 2 + 1.9 + k * (w - 3.8) / 2, q + 0.6, 0, 1, 1.1, 1.4, k % 2 ? WH : C.deep, { n: 'Culture', col: false }); }
    M.bx(0, h - 0.4, 0, w, 0.7, 3.4, WH, { n: 'IncubatorTop' }).bx(0, 0.5, 0, w - 1.2, h - 0.9, 0.3, C.deep, { n: 'IncubatorBack' }); M.light([-w / 2 + 1, 4, 0], [w / 2 - 1, 4, 0], glow, 0.7, 12);
  });
  /** Ряд серверных стоек одним корпусом: щели, панели, огоньки. */
  const racks = (x, b, z, yaw, { n = 4, w = 3.4, h = 9, d = 3.4, led = C.main, c = C.dark, both = false } = {}) => M.at(x, b, z, yaw, () => {
    const len = n * w; M.bx(0, 0, 0, len, h, d, c, { n: 'Racks' });
    for (const s of both ? [1, -1] : [1]) for (let i = 0; i < n; i++) {
      const q = -len / 2 + (i + 0.5) * w, f = s * d / 2; M.bx(q, 0.7, f, w - 0.5, h - 1.4, 0.24, '#3b444b', { n: 'RackDoor', col: false }); M.bx(q + 0.5, 1.6 + ((i * 5) % 3) * 1.6, f + s * 0.1, w - 1.6, 1.3, 0.12, C.mid, { n: 'RackUnit', col: false, sh: false });
      M.bx(q - w * 0.29, 1.4, f + s * 0.12, 0.3, 4.6, 0.12, i % 4 === 2 ? C.accent : led, { n: 'Led', m: 'Neon', col: false, sh: false });
    }
  });
  const num = (face, x, yy, z, s, c, w = 6, h = 7) => M.text(face, x, yy, z, w, h, s, c);

  // ── лестничные клетки: по два полумарша на этаж, вертикальная полоса света ──
  const flight = (x, b, z, dir, inner, side) => M.at(x, b, z, dir > 0 ? 0 : 180, () => {
    const w = 7.5, n = 7, Lh = Math.hypot(7, 10), pitch = -Math.atan2(7, 10) * 180 / Math.PI, q = inner * (w / 2 + 0.2);
    for (let i = 0; i < n; i++) M.box(-w / 2, i + 0.55, i * 10 / n, w / 2, i + 1 - (i === n - 1 ? 0.03 : 0), (i + 1) * 10 / n + 0.12, C.mid, { n: 'Step', col: false });
    for (const k of [-1, 1]) M.part('b', [k * (w / 2 + 0.2), 3.15, 5], [0.4, 1.7, Lh], side, { r: [pitch, 0, 0], n: 'Stringer' });
    M.part('b', [q, 7, 5], [0.3, 0.3, Lh], side, { r: [pitch, 0, 0], n: 'Rail' }); for (const k of [0, 0.5, 1]) M.bx(q, 7 * k - 0.2, 10 * k, 0.3, 3.7, 0.3, side, { n: 'RailPost', col: false });
    M.part('b', [q, 5.2, 5], [0.3, 3.2, Lh], side, { r: [pitch, 0, 0], n: 'RailCollider', t: 1 }); M.wedge(-w / 2, 0, 0, w / 2, 7, 10, '+z', side, { t: 1, n: 'StairCollider' });
  });
  const well = (g, cx, cz, yaw, side, tc) => M.in(g, () => M.at(cx, 0, cz, yaw, () => {
    for (const b of [0, 14]) {
      flight(-5, b, 5, -1, -1, side); flight(5, b + 7, -5, 1, -1, side);
      M.box(-9.5, b + 6.2, -11.5, 9.5, b + 7, -5, C.mid, { n: 'Landing' }); M.box(-9.5, b + 13.2, 5, 9.5, b + 14, 11.5, C.mid, { n: 'Landing' });
    }
    M.rail([[-9.4, 5.2], [-0.8, 5.2]], 28, side);
    M.neon(-0.35, 1, -11.45, 0.35, 38, -11.1, '#ffffff'); M.light([0, 3, -9.5], [0, 37, -9.5], '#ffffff', 1.4, 26); M.light([0, 11, 9], [0, 38, 9], '#ffffff', 0.9, 22);
    for (const [k, b] of [['1', 0], ['2', 14], ['3', 28]]) M.text('n', 7, b + 6.4, 11.46, 4.2, 5.4, k, tc);
  }));
  well('StairA', -50, -38, 0, C.main, C.main); well('StairB', 50, 38, 180, C.accent, C.dark);

  // ── шахта ──
  M.in('Shaft', () => {
    for (const x of [-15.3, 15.3]) for (const z of [-15.3, 15.3]) { M.neon(x - 0.22, 0.8, z - 0.22, x + 0.22, 39, z + 0.22, '#c2d4d8'); M.light([x * 0.7, 3, z * 0.7], [x * 0.7, 37, z * 0.7], '#ffffff', 1, 30); }
    M.light([0, 4.6, 0], [0, 4.6, 0], '#ffffff', 1.5, 18); M.light([-8, 39, -8], [8, 39, 8], '#eaf6ff', 1.6, 26); M.light([-13, 10.6, -10], [-13, 10.6, 10], '#ffffff', 0.55, 14); M.light([-10, 24.6, -13], [12, 24.6, -13], '#ffffff', 0.45, 14); M.light([-6, 10.6, 10], [12, 10.6, 10], '#ffffff', 0.7, 13);
    // пояса перекрытий
    for (const [b, c] of [[11.6, C.graph], [25.6, C.graph]]) { M.panel('s', -15.5, -15.5, 15.5, b, b + 1.6, c, { d: 0.16 }); M.panel('n', 15.5, -15.5, 15.5, b, b + 1.6, c, { d: 0.16 }); M.panel('e', -15.5, -15.3, 15.3, b, b + 1.6, c, { d: 0.16 }); M.panel('w', 15.5, -15.3, 15.3, b, b + 1.6, c, { d: 0.16 }); }
    const S = (x0, z0, x1, z1, t, c = '#a9b5ba') => M.box(x0, t - 0.8, z0, x1, t, z1, c, { n: 'Gallery', m: 'DiamondPlate' });
    // 2 этаж: западный балкон и подвесная платформа
    S(-15.5, -15.5, -10, 15.5, 14); M.box(-10, 12.9, -15.4, -9.7, 14.1, 5.8, C.main, { n: 'GalleryEdge' });
    M.box(-10, 12.7, 6, 15.5, 14, 14, WH, { n: 'Platform' }); M.box(-9.6, 12.2, 6.6, 15, 12.7, 13.4, C.dark, { n: 'PlatformBase' }); S(-3.5, 14, 3.5, 15.5, 14);
    for (const x of [-9, 3, 14.4]) for (const z of [6.2, 13.8]) { if (x === 3 && z > 10) continue; M.cyl('y', x, 27, z, 0.2, 26, C.dark, { n: 'Cable' }); M.bx(x, 12.5, z, 1.5, 3.3, 1.5, WH, { n: 'CableBlock' }); M.bx(x, 12.4, z, 1.62, 0.6, 1.62, C.dark, { n: 'CableBlock', col: false }); }
    M.rail([[-9.9, -15.4], [-9.9, 6.2], [15.4, 6.2]], 14, C.main).rail([[-9.9, 13.8], [-3.6, 13.8]], 14, C.main).rail([[3.6, 13.8], [15.4, 13.8]], 14, C.main);
    M.paint(-9.6, 9.4, 15.2, 10.6, 14, C.accent, { up: 0.05 }); M.hatch('u', 0, 14.05, 14.7, 6.6, 1.3, { c: C.dark, step: 1.4 });
    // 3 этаж: северный балкон, поворот к выходу на крышу
    S(-15.5, -15.5, 15.5, -10, 28); S(10, -10, 15.5, 3, 28); M.box(-15.4, 26.9, -10, 9.7, 28.1, -9.7, C.main, { n: 'GalleryEdge' }); M.box(9.7, 26.9, -10, 10, 28.1, 2.9, C.main, { n: 'GalleryEdge' });
    M.rail([[-15.4, -9.9], [9.9, -9.9], [9.9, 2.8], [15.4, 2.8]], 28, C.main);
    for (const [a, b, c, d, e] of [[-12.9, 12.95, -12, -12.5, 5], [-9, 26.95, -13, 9, -12.6], [-6, 11.95, 9.8, 12, 10.2]]) M.neon(a, b, c, d, b + 0.25, e, '#ffffff');
    M.bx(4, 14, 7.8, 5, 7.4, 2.6, WH, { n: 'PlatformCabinet' }).bx(4, 15, 7.8, 5.12, 0.5, 2.72, C.main, { n: 'PlatformCabinet', col: false }); M.text('s', 4, 18.6, 9.12, 4, 3, '02', C.dark);
    // ядро
    M.box(-5, 6.4, -5, 5, 46, 5, WH, { n: 'Core' }); M.box(-5.3, 5.8, -5.3, 5.3, 6.8, 5.3, C.dark, { n: 'CoreRim' }); M.box(-4, 5.5, -4, 4, 5.8, 4, '#ffffff', { m: 'Neon', n: 'CoreGlow', col: false, sh: false });
    for (let k = 0; k < 4; k++) M.at(0, 0, 0, k * 90, () => {
      M.box(-0.35, 7, 5, 0.35, 39.6, 5.12, C.dark, { n: 'CoreSeam', col: false });
      for (let r = 0; r < 8; r++) for (const s of [-1, 1]) {
        const b = 7.8 + r * 4, v = M.rand(), cx = s * 2.7; if (v < 0.12) continue;
        if (v < 0.2) { M.bx(cx, b, 5.1, 2.4, 2, 0.3, k % 2 ? C.main : C.cobalt, { n: 'CorePanel', col: false }); continue; }
        M.bx(cx, b, 5.25, 3.2, 1.05, 0.7, '#f4f7f7', { n: 'CoreModule', col: false }); if (v > 0.4) M.bx(cx, b + 1.25, 5.25, 3.2, 1.05, 0.7, '#dfe6e7', { n: 'CoreModule', col: false });
        if (v > 0.7) M.bx(cx + s * 0.9, b + 0.3, 5.62, 0.7, 0.4, 0.06, C.dark, { n: 'CorePort', col: false, sh: false });
      }
      for (const b of [16.6, 27.2, 37.8]) M.box(-5.12, b, 4.6, 5.12, b + 0.35, 5.14, C.dark, { n: 'CoreRing', col: false });
    });
    // основание и кабели
    M.rbox(-6, 0, -6, 6, 2.6, 6, 2, C.graph, 'y', { n: 'CoreBase' }); M.rbox(-5.4, 2.6, -5.4, 5.4, 3.4, 5.4, 1.8, C.main, 'y', { n: 'CoreBase' });
    for (const [a, b] of [[-3, -3], [3, -3], [-3, 3], [3, 3]]) M.cyl('y', a, 4.6, b, 0.55, 2.6, C.main, { n: 'Cable' });
    const trail = (pts, c = C.main, w = 1) => { for (let i = 0; i < pts.length - 1; i++) { const [a, b] = pts[i], [p, q] = pts[i + 1]; M.paint(Math.min(a, p) - w / 2, Math.min(b, q) - w / 2, Math.max(a, p) + w / 2, Math.max(b, q) + w / 2, 0, c, { up: 0.05 + i * 0.012 }); } };
    trail([[-2, 6], [-2, 9], [-9, 9], [-9, 12.5], [-15.4, 12.5]]); trail([[0.5, 6], [0.5, 11.5], [-7, 11.5], [-7, 15.4]]); trail([[6, 2], [9, 2], [9, 9.5], [15.4, 9.5]]); trail([[6, -2], [11, -2], [11, -11], [4, -11], [4, -15.4]]); trail([[-6, -3], [-9, -3], [-9, -10], [-15.4, -10]]);
    num('e', -15.46, 20, 0, '2', C.main, 7, 8); num('s', -11.2, 34, -15.46, '3', C.main, 5, 7);
    M.text('n', 9.8, 5.2, 15.46, 9, 6, '73', C.dark); M.hatch('e', -15.46, 7.4, 13.4, 3, 5.4, { c: C.dark, step: 1.6 });
    M.crate(-11.4, 0, 13.7, 180, { w: 5, h: 4, n: '' }); M.barrier(-10.6, 0, -4.6, 90, { l: 7, hc: C.main });
  });

  // ── 1 этаж ──
  M.in('Lobby', () => {
    M.rbox(-8, 0, 29, 8, 3.4, 33.6, 1.8, WH, 'y', { n: 'Reception' }); M.rbox(-8.3, 3.4, 28.7, 8.3, 3.8, 33.9, 1.9, C.dark, 'y', { n: 'ReceptionTop' });
    M.box(-7, 0, 25.4, 7, 9.6, 26.6, C.dark, { n: 'Screen' }); M.text('s', 0, 6.2, 26.64, 12, 5.6, '73', C.main); M.text('s', 0, 2.2, 26.64, 11, 1.4, 'CLOSED LABORATORY', C.light, { f: 'wide' }); M.neon(-7, 9.6, 25.8, 7, 9.9, 26.2, '#ffffff', 0.6, 14);
    M.column(-12, 0, 27, { band: C.dark, n: '1' }).column(12, 0, 27, { band: C.dark, n: '1' });
    M.bench(-12.4, 0, 47.2, 0, { w: 6, c: C.dark }); M.crate(12.6, 0, 46.8, 180, { w: 4, n: '04' });
    M.paint(-6.6, 36.4, 6.6, 49.4, 0, C.dark); M.hatch('u', 0, 0.09, 38.4, 13, 3, { c: C.main, step: 2 }); M.chevron('u', 0, 0.09, 44.6, 5, C.main, 0, 2); M.paint(-15.4, 34.6, 15.4, 35.4, 0, C.main);
    M.glyph('w', 15.46, 7.4, 40, 6, '1010111111011101111110101', C.dark); M.dots('e', -15.46, 7.2, 24, 10, 6, { c: C.dark, step: 1.4, r: 0.22 });
  });
  M.in('Receiving', () => {
    M.rover(-40, 0, 31, 0, { n: '73' }); M.container(-29, 0, 45.4, 0, { l: 12, h: 8, d: 5.4, n: '209', hatch: false }); M.shelf(-35, 0, 18.2, 0, { w: 10 });
    M.crate(-55, 0, 46.6, 180, { w: 5, h: 4, n: '' }).crate(-49.4, 0, 46.4, 180, { w: 4, n: '12' }).stack(-27, 0, 21, 0, {}).crate(-19, 0, 31, 270, { w: 5, h: 4, n: '14' }).barrier(-50, 0, 24, 0, { l: 7, hc: C.main, bg: C.dark });
    M.paint(-59.4, 25, -48, 43, 0, C.dark); M.hatch('u', -54, 0.09, 34, 10, 17, { c: C.main, step: 3 }); M.paint(-47, 38.8, -16.6, 40.8, 0, C.main); M.box(-59.4, 10.2, 27.4, -16.6, 11.4, 28.6, C.main, { n: 'CraneBeam', col: false }); M.box(-36, 9.2, 26.4, -32, 10.2, 29.6, C.dark, { n: 'CraneCart', col: false });
    M.text('n', -44, 7.8, 49.46, 13, 5, 'R-01', C.dark); M.hatch('n', -53, 7.8, 49.46, 8, 5, { c: C.dark, step: 2 });
  });
  M.in('Climate', () => {
    for (const z of [-13, -2, 9]) M.cyl('x', -58.6, 6, z, 4, 1.8, C.dark, { n: 'FanHousing' }).cyl('x', -57.6, 6, z, 3.4, 0.3, C.main, { n: 'Fan' }).cyl('x', -57.4, 6, z, 0.9, 0.8, C.dark, { n: 'FanHub' }).box(-57.5, 5.7, z - 3.3, -57.3, 6.3, z + 3.3, C.dark, { n: 'FanBlade', col: false }).box(-57.52, 2.7, z - 0.3, -57.32, 9.3, z + 0.3, C.dark, { n: 'FanBlade', col: false });
    M.htank(-49, 0, -4, 90, { l: 15, r: 2.9, c: C.main, band: '#59666f' }); M.duct(-52, 9, -5, 90, { l: 38, w: 3.6, h: 2.6 }); M.pipe([[-43, 10.4, -24], [-43, 10.4, 14]], 0.7, C.main, { flange: 10 });
    M.crate(-54, 0, 13.4, 180, { w: 4.6, h: 4, n: '' }); M.neon(-59.4, 0.8, -25, -59.1, 1, 15, C.main, 0); M.light([-57, 1.4, -20], [-57, 1.4, 12], C.main, 0.9, 12); M.hatch('u', -50, 0.05, -20.6, 9, 4, { c: C.main, step: 2 });
    M.text('w', -40.54, 6.4, 5, 9, 4.6, 'AIR', C.main, { f: 'wide' });
  });
  M.in('Quarantine', () => {
    cell(-39.4, -14, -31.4, -4, 0, { gaps: { e: [-11.5, -6.5] }, glow: '#9dffee' }); cell(-39.4, 2, -31.4, 12, 0, { gaps: { e: [4.5, 9.5] }, glow: '#9dffee' }); cell(-24.6, -9.5, -16.6, 2.5, 0, { gaps: { w: [-6, -1] }, glow: C.accent, i: 1.6 });
    M.pod(-36, 0, -9, 0, { l: 7, glow: C.main }); M.pod(-36, 0, 7, 0, { l: 7, glow: C.main }); M.pod(-20, 0, -3.5, 0, { l: 7, glow: C.accent });
    M.part('b', [-18.1, 3.2, -3.5], [0.4, 4.4, 6], '#dfe1df', { r: [0, 0, -14], n: 'PodLid' });
    M.paint(-30.4, -25.4, -29.6, 15.4, 0, C.main); M.paint(-26.4, -25.4, -25.6, 15.4, 0, C.main); M.hatch('u', -28, 0.05, -12, 3, 18, { c: C.main, step: 3 });
    M.text('w', -16.54, 6, -18, 9, 5.4, 'Q-02', C.dark); M.crate(-19, 0, -23, 0, { w: 4, n: '!', tc: C.accent }).barrier(-36, 0, -17.4, 0, { l: 5, hc: C.accent }); M.hatch('e', -39.46, 6, 14, 3, 6, { c: C.dark, step: 1.5 });
  });
  M.in('Samples', () => {
    M.lockers(-28, 0, -48.2, 0, { n: 8, h: 9, door: '#7fb8ff', k: 2 }); M.shelf(-31, 0, -40.6, 0, { w: 11, c: C.cobalt, h: 8.4 }); M.crate(-21, 0, -31, 0, { w: 5, h: 4, n: '−80' });
    for (const x of [-34, -28, -22]) M.neon(x - 1.8, 9.4, -47.1, x + 1.8, 9.7, -46.8, '#a9d2ff', 0.5, 12); M.text('w', -16.54, 8, -31, 7, 4, 'K-05', C.cobalt); M.hatch('u', -28, 0.05, -29.5, 9, 3, { c: C.cobalt, step: 2 });
  });
  M.in('Cryo', () => {
    for (const x of [-12, -7, 7, 12]) M.pod(x, 0, -45, 0, { l: 8, glow: '#ff9cc8', c: '#e6c3d2' }); for (const x of [2, 8]) M.pod(x, 0, -23.5, 0, { l: 7, glow: '#ff9cc8', c: '#e6c3d2' });
    M.cyl('y', 0, 1.2, -38.4, 4.4, 2.4, C.dark, { n: 'CryoBase' }).cyl('y', 0, 6, -38.4, 3.3, 7.4, '#ffb7d2', { n: 'CryoGlass', m: 'Glass', t: 0.55, sh: false }).cyl('y', 0, 6, -38.4, 1.5, 7.2, '#ff6fa5', { n: 'CryoCore', m: 'Neon' }).cyl('y', 0, 10.8, -38.4, 4.4, 2.4, C.dark, { n: 'CryoCap' }); M.light([0, 3, -37], [0, 9, -37], '#ff5f9d', 2.2, 24);
    M.pipe([[-15, 10.6, -48], [15, 10.6, -48]], 0.7, C.dark, { flange: 10, fc: C.accent }); M.bx(0, 0, -47.8, 6, 9, 3, '#3a1a2a', { n: 'CryoCabinet' }); M.text('e', -15.46, 7.2, -28, 13, 6.4, 'CRYO', '#5a0c2f'); M.hatch('u', -10, 0.05, -21, 8, 5, { c: '#5a0c2f', step: 2 }); M.crate(-13, 0, -33, 90, { w: 4, n: '0K', c: '#e6c3d2' });
  });
  M.in('Power', () => {
    M.htank(39, 0, -28, 0, { l: 13, r: 3.6, c: C.main }); M.tank(25.5, 0, -44, { r: 4.4, h: 10.5, c: WH, n: '01', leg: 1 }); M.tank(55, 0, -26, { r: 3.4, h: 10.5, c: C.main, leg: 1 });
    racks(57.6, 0, -41.4, 270, { n: 4, led: C.accent }); M.pipe([[25.5, 11, -40], [25.5, 11, -20], [57, 11, -20]], 0.8, C.main, { flange: 8 }); M.pipe([[33, 4.6, -28], [22, 4.6, -28], [22, 0, -28]], 0.8, C.light);
    M.barrier(40, 0, -37.4, 0, { l: 10, hc: C.main, bg: C.dark }); M.crate(51.6, 0, -37, 90, { w: 4, n: '16' }); M.hatch('u', 42, 0.05, -45, 15, 8, { c: C.main, step: 3 });
    M.text('n', 39, 8, -16.54, 13, 5, 'E-07', C.main); M.text('e', 16.54, 8.2, -45, 6, 5, '7', C.main); M.neon(33, 7.9, -28.3, 45, 8.2, -27.7, '#c9fff6', 0.9, 16);
  });
  M.in('WetLab', () => {
    M.table(24, 0, 6, 90, { w: 13, d: 4 }); M.table(32.6, 0, -5, 90, { w: 12, d: 4 }); M.lockers(38.4, 0, -9, 270, { n: 4, h: 8 });
    for (const [x, z, c, h] of [[24, 2, C.main, 1.6], [23.6, 5, C.dark, 1], [24.4, 8, WH, 2.2], [24, 10.4, C.main, 1.2], [32.4, -9, C.main, 1.8], [32.8, -6, WH, 1.4], [32.4, -2, C.cobalt, 1.2]]) M.bx(x, 3, z, 1.5, h, 1.6, c, { n: 'Instrument' });
    M.console(19.6, 0, -13.6, 0, { w: 5, screen: C.main }); M.dots('u', 34, 0.05, 8, 7, 7, { c: C.main, step: 1.7, r: 0.26 }); M.text('n', 25, 7, 15.46, 9, 5, 'W-03', C.dark); M.paint(27.4, -15.4, 28.6, 15.4, 0, C.main);
  });
  M.in('Airlock', () => {
    for (const z of [-9, 15]) { M.bx(42.2, 0, z, 2.2, 10, 1.6, WH, { n: 'Arch' }).bx(57.8, 0, z, 2.2, 10, 1.6, WH, { n: 'Arch' }).box(41.1, 8.8, z - 0.8, 58.9, 10.4, z + 0.8, WH, { n: 'Arch' }); M.neon(43.6, 8.5, z - 0.3, 56.4, 8.8, z + 0.3, z < 0 ? C.accent : '#ffffff', 1.3, 15); M.hatch('u', 50, 0.05, z, 12, 3, { c: C.main, step: 2 }); }
    M.crate(44, 0, -1, 90, { w: 5, h: 4, n: '31' }).crate(56.6, 0, 11, 0, { w: 4.4, h: 4, n: '32' }).container(50, 0, 5.4, 0, { l: 8, h: 7, d: 4, n: 'X7', tc: C.accent, hatch: false }); M.lockers(58.4, 0, 20.4, 270, { n: 3, door: C.main }); M.text('e', 40.54, 7.6, 18.6, 9, 4.6, 'EAST', C.main, { f: 'wide' }); M.paint(53, -5.6, 59.4, 5.6, 0, C.dark); M.chevron('u', 56, 0.09, 0, 5, C.accent, 90, 1);
  });
  M.in('Decon', () => {
    for (const x of [22, 28, 34]) M.box(x - 0.3, 0, 45, x + 0.3, 8, 49.5, WH, { n: 'Stall' }); for (const x of [19, 25, 31, 37]) { M.cyl('y', x, 9, 47.4, 1.1, 0.5, C.dark, { n: 'Shower', col: false }); M.neon(x - 1.6, 8.6, 49, x + 1.6, 8.9, 49.3, '#ffffff', x === 25 || x === 31 ? 0.9 : 0, 12); }
    for (const z of [23, 35]) { M.bx(22, 0, z, 1.8, 9.6, 1.4, C.main, { n: 'Arch' }).bx(34, 0, z, 1.8, 9.6, 1.4, C.main, { n: 'Arch' }).box(21.1, 8.6, z - 0.7, 34.9, 10, z + 0.7, C.main, { n: 'Arch' }); M.neon(23.4, 8.3, z - 0.25, 32.6, 8.6, z + 0.25, '#ffffff', 0.7, 13); }
    M.lockers(38.1, 0, 23.2, 270, { n: 2, h: 7.6, d: 2.8 }); M.bench(28, 0, 41.6, 0, { w: 9, c: C.main }); M.barrier(31, 0, 26.6, 90, { l: 5.4, h: 7, hc: C.main, bg: C.dark }); M.hatch('u', 28, 0.05, 27.4, 14, 2, { c: C.main, step: 2 }); M.text('e', 16.54, 8, 38, 12, 5.4, 'D-04', C.dark);
  });

  // ── 2 этаж ──
  M.in('Servers', () => {
    for (const z of [-19, -9.6]) racks(-36, y, z, 0, { n: 5, w: 3.8, both: true }); racks(-57.8, y, -13.6, 90, { n: 3 });
    M.neon(-59.4, y + 0.8, -25, -59.1, y + 1, -1, C.main, 0); M.light([-58, y + 1.5, -22], [-58, y + 1.5, -4], C.main, 1, 14); M.neon(-45, y + 0.2, -14.6, -27, y + 0.32, -14.2, C.main, 0); M.light([-43, y + 1, -14.4], [-28, y + 1, -14.4], C.main, 1.1, 13);
    M.text('w', -16.54, y + 7, -18, 9, 5, 'SRV', C.main); M.duct(-38, y + 9.4, -23.6, 0, { l: 40 }); M.crate(-20, y, -14.6, 0, { w: 4, n: '' });
  });
  M.in('GlassWay', () => {
    // два бокса поперёк коридора; проходы смещены, полосы на полу ведут точно в проёмы
    cell(-51.5, 0.5, -43.5, 15.5, y, { sides: 'we', gaps: { w: [2, 8], e: [8, 14] }, glow: '#a8fff0', i: 1.2 }); cell(-39.5, 0.5, -31.5, 15.5, y, { sides: 'we', gaps: { w: [8, 14], e: [5, 11] }, glow: '#a8fff0', i: 1.2 });
    M.pod(-49, y, 11.7, 0, { l: 6.2, glow: C.main }); M.lockers(-36.4, y, 1.9, 0, { n: 2, h: 6 });
    M.paint(-59.4, 3.6, -51.7, 6.4, y, C.accent); M.paint(-43.3, 9.6, -39.7, 12.4, y, C.accent); M.paint(-31.3, 6.6, -16.6, 9.4, y, C.accent); M.crate(-56.6, y, 2.2, 0, { w: 4.4, h: 4, n: '21' }).barrier(-21.5, y, 12.6, 0, { l: 6, hc: C.main });
    M.text('s', -47.5, y + 8, 0.54, 6.6, 2.2, 'BOX-1', C.dark); M.text('s', -35.5, y + 8, 0.54, 6.6, 2.2, 'BOX-2', C.dark); M.hatch('s', -29.2, y + 7, 0.54, 3.2, 4.6, { c: C.dark, step: 1.6 });
  });
  M.in('Archive', () => { for (const z of [-47, -41.4, -35.8]) M.shelf(-31, y, z, 0, { w: 11, h: 9 }); M.crate(-20, y, -47, 0, { w: 4.6, h: 4, n: 'A' }); M.text('w', -16.54, y + 7, -33, 7, 4.4, 'A-08', C.main); M.paint(-23.4, -49.4, -22.6, -26.6, y, C.main); });
  M.in('Observe', () => {
    M.console(-2, y, -19.8, 180, { w: 8, screen: C.main }).console(8, y, -19.8, 180, { w: 8, screen: C.main }); M.rbox(-7, y, -37, 7, y + 3, -30, 2.4, '#4a555d', 'y', { n: 'HoloTable' }); M.rbox(-6, y + 3, -36, 6, y + 3.2, -31, 2, C.main, 'y', { m: 'Neon', n: 'HoloTop', col: false }); M.light([-3, y + 5, -33.5], [3, y + 5, -33.5], C.main, 1.5, 18);
    racks(13.6, y, -43.4, 270, { n: 3 }); M.crate(-12.6, y, -30, 90, { w: 4.4, h: 4, n: '' }).barrier(8, y, -26, 90, { l: 6, c: C.main });
    for (const x of [-9, 0, 9]) { M.box(x - 3.6, y + 0.8, -49.4, x + 3.6, y + 2.2, -47.6, WH, { n: 'Cabinet' }); } M.text('e', -15.46, y + 7.4, -26, 9, 4, 'O-05', C.main); M.hatch('u', 0, y + 0.05, -26, 12, 2, { c: C.main, step: 2 });
  });
  // пролом: рваный вырез, плита-пандус, обломки, свет сверху
  for (const h of [[31, -43.4, 50, -27.6], [35, -46.4, 45, -43.4], [27.4, -39, 31, -30.6], [39, -27.6, 47, -24.6]]) M.hole(h, 25, 28.5);
  M.in('Collapse', () => {
    const x0 = 28, x1 = 50, th = Math.atan2(14, x1 - x0), deg = th * 180 / Math.PI, cs = Math.cos(th), sn = Math.sin(th), Lr = 14 / sn;
    M.wedge(x0, 14, -41, x1, 28, -30, '+x', C.main, { t: 1, n: 'SlabCollider' });
    const plate = (u0, u1, z0, z1, top, thk, c, m) => { const u = (u0 + u1) / 2, d = top - thk / 2; M.part('b', [x0 + u * cs - d * sn, 14 + u * sn + d * cs, (z0 + z1) / 2], [u1 - u0, thk, z1 - z0], c, { r: [0, 0, deg], n: 'BrokenSlab', col: false, m }); };
    plate(0.4, 8.2, -41, -30, -0.06, 1.5, '#a4b0af', 'Concrete'); plate(8.6, 17.6, -40.6, -30.4, -0.1, 1.5, '#93a09f', 'Concrete'); plate(18, Lr, -41, -30, -0.06, 1.5, '#9eaaa9', 'Concrete');
    plate(0, Lr - 0.2, -41.3, -40.7, 0.1, 2, C.deep); plate(0, Lr - 0.2, -30.3, -29.7, 0.1, 2, C.deep); for (let i = 0; i < 7; i++) plate(1.6 + i * 3.4, 2.8 + i * 3.4, -40.5, -38.9, 0.02, 0.2, C.dark); plate(9, 17, -35.6, -34.8, 0.02, 0.2, C.accent);
    for (const [x, yy, z, s, r, c] of [[29.5, 14.6, -27.4, [7, 1, 4.6], [6, 24, 9], '#c3cecd'], [26, 14.5, -43.6, [5, 0.9, 5], [-8, -20, 6], '#b3c1c0'], [45.5, 15.2, -26.6, [5.5, 2.6, 4], [4, 34, 12], '#8fa09f'], [34, 15, -46.6, [6, 1.6, 3], [10, 12, -7], '#a9b7b6'], [22.6, 14.4, -34, [2.6, 1, 2.2], [0, 33, 8], '#8fa09f'], [46, 14.5, -44, [2.4, 1.2, 2], [12, 50, 0], '#7e8f8e']]) M.part('b', [x, yy, z], s, c, { r, n: 'Rubble', m: 'Concrete' });
    for (let i = 0; i < 9; i++) { const q = M.rand(), x = 32 + i * 1.95; M.part('c', [x, 25.4 - q, -43.2 + (i % 2) * 15.4], [2.6 + q * 2, 0.16, 0.16], '#1c2225', { r: [0, 20 * q, 78 + q * 24], n: 'Rebar', col: false }); }
    M.part('b', [41, 24.4, -26], [9, 0.5, 4], '#0e8274', { r: [28, 0, 0], n: 'CeilingPanel', col: false }); M.part('b', [30, 23.6, -43.4], [6, 0.5, 5], '#0e8274', { r: [-20, 14, 16], n: 'CeilingPanel', col: false });
    M.light([34, 25, -36], [48, 25, -36], '#ffffff', 3.6, 30); M.light([32, 18, -44], [48, 18, -44], '#eafffb', 1.6, 18); M.light([22, 23, -22], [54, 23, -22], '#9dffee', 0.7, 22);
    capsule(52, -48.4, 59, -39.6, y, { n: '73', glow: '#9dffee', i: 1.2 }); M.table(22, y, -47.4, 0, { w: 8 }); M.lockers(58.2, y, -31, 270, { n: 4, h: 8, c: WH, door: C.deep }); M.htank(22.4, y, -19.2, 0, { l: 5, r: 1.6, c: WH, lift: 0.4 }); M.barrier(39, y, -21.6, 0, { l: 9, hc: C.dark });
    M.pipe([[17.4, 24.2, -46], [17.4, 24.2, -28]], 0.8, C.deep, { flange: 5 }); M.pipe([[20, 24.6, -18], [58, 24.6, -18]], 0.8, C.deep, { flange: 6 }); M.text('n', 39.5, y + 6.4, -16.54, 12, 5.4, 'L-06', C.dark); M.hatch('u', 28, y + 0.05, -21.4, 8, 4, { c: C.main, step: 2 }); M.crate(57.4, y, -19.4, 0, { w: 4, n: '' });
  });
  M.in('Culture', () => {
    incub(21, y, -6, 90); incub(35, y, -6, 90); incub(28, y, 9.6, 90, { w: 9, glow: '#ff86b4' }); incub(20.6, y, 20, 90, { w: 8 }); M.lockers(32, y, 17.4, 0, { n: 3, door: C.main }); M.table(28, y, -5, 90, { w: 8, d: 3.6 }); M.bx(28, y + 3, -6, 1.6, 1.6, 1.6, C.main, { n: 'Instrument' }); M.pipe([[37.4, 25, -15.5], [37.4, 25, 25.5]], 0.6, C.deep, { flange: 14 }); M.text('s', 34, y + 7, -15.46, 6, 4, 'C-06', C.dark); 
  });
  M.in('Med', () => {
    M.pod(35.6, y, 45, 0, { l: 7, glow: '#ffd0e2' }).pod(28, y, 45, 0, { l: 7, glow: '#ffd0e2' }); for (const x of [24.2, 31.8]) M.bx(x, y, 45, 0.5, 7, 8, C.accent, { n: 'Curtain' }); M.lockers(38.4, y, 37.6, 270, { n: 2 }); M.console(20, y, 47.8, 180, { w: 5, screen: '#ff9cc4' }); M.table(28, y, 34.6, 0, { w: 7 }); M.cross('n', 28, y + 7.6, 49.46, 5, C.accent, 1.4); M.crate(19, y, 30, 0, { w: 4, n: '+', tc: C.accent }); M.paint(16.6, 39.4, 24, 40.6, y, C.accent);
  });
  M.in('Canteen', () => {
    for (const [x, z] of [[-5, 29], [7, 29], [-4, 42]]) { M.table(x, y, z, 0, { w: 9, d: 3.6 }); M.bench(x, y, z - 3.4, 0, { w: 8 }).bench(x, y, z + 3.4, 0, { w: 8 }); } M.bx(9, y, 47.6, 12, 4, 3, WH, { n: 'Counter' }).bx(9, y + 4, 47.4, 12.4, 0.4, 3.6, C.dark, { n: 'CounterTop' }); M.lockers(13.8, y, 22.6, 270, { n: 2, h: 8, door: C.accent }); M.column(9, y, 36.6, { n: '2' });
    M.glyph('w', 15.46, y + 7.8, 31, 4.6, '0111011011101011101101110', C.dark); M.paint(-15.4, 35.2, 15.4, 36, y, C.main);
  });
  M.in('Loggia', () => {
    M.container(-38, y, 32, 0, { l: 12, h: 7, d: 6, n: '118', c: WH }); M.barrier(-26, y, 40, 90, { l: 8, hc: C.main }).barrier(-52, y, 29, 90, { l: 8 }); M.crate(-21, y, 46, 180, { w: 5, h: 4, n: '26' }); M.hatch('u', -48, y + 0.05, 45.6, 8, 6, { c: C.accent, step: 2 }); M.paint(-54, 21.2, -16.6, 22.8, y, C.main); M.text('s', -39.5, y + 1.6, 16.54, 9, 1.6, 'SECTOR 2', C.light, { f: 'wide' });
    M.cyl('y', -56, y + 6, 47, 1.5, 12, C.graph, { n: 'Column' }); M.cyl('y', -36, y + 6, 47.6, 1.5, 12, C.graph, { n: 'Column' });
  });

  // ── 3 этаж ──
  M.in('Command', () => {
    M.rbox(-49, Y, 29, -31, Y + 1, 45, 3, '#8a979d', 'y', { n: 'Dais' }); M.rbox(-46, Y + 1, 33, -34, Y + 4, 41, 2.6, '#434e56', 'y', { n: 'HoloTable' }); M.rbox(-45, Y + 4, 34, -35, Y + 4.2, 40, 2.2, C.main, 'y', { m: 'Neon', n: 'HoloTop', col: false }); M.light([-43, Y + 6, 37], [-37, Y + 6, 37], C.main, 1.8, 20);
    M.cyl('y', -40, Y + 10.6, 37, 4.6, 2.6, C.dark, { n: 'HoloLamp', col: false }).cyl('y', -40, Y + 9.2, 37, 3.4, 0.3, '#d9fff8', { n: 'HoloLamp', m: 'Neon', col: false });
    for (const x of [-52, -40, -28]) M.console(x, Y, 52.6, 180, { w: 9, screen: C.main }); for (const z of [26, 38]) M.console(-60.6, Y, z, 90, { w: 9, screen: C.main });
    M.box(-26, Y, 37, -25, Y + 8, 47.4, C.main, { n: 'Divider' }); M.text('w', -26.04, Y + 5, 42.2, 9, 5.4, '73', C.dark); M.text('e', -24.96, Y + 5, 42.2, 9, 4.6, 'CTRL', C.dark); racks(-18.4, Y, 26.6, 270, { n: 3 });
    M.barrier(-42, Y, 23, 0, { l: 9, c: C.main }); M.crate(-20, Y, 34.6, 0, { w: 5, h: 4, n: '' }); M.hatch('u', -28, Y + 0.05, 19, 8, 3, { c: C.main, step: 2 }); M.text('s', -40, Y + 7.4, 16.54, 12, 4.4, 'CTRL', C.main, { f: 'wide' });
  });
  M.in('Surgery', () => {
    cell(-36, -2, -21, 11, Y, { sides: 'nswe', gaps: { n: [-26.6, -21.6], s: [-35.2, -30.2] }, glow: '#ffffff', i: 1.4 }); M.rbox(-30, Y, 1.6, -26.6, Y + 3, 8.4, 0.8, C.main, 'y', { n: 'OpTable' }); M.cyl('y', -28.3, Y + 8.4, 5, 1.7, 0.5, WH, { n: 'OpLamp', col: false });
    M.bx(-22.8, Y, 8, 2.2, 5.4, 2.6, C.main, { n: 'RobotBase' }); M.box(-28.4, Y + 5.4, 7.4, -22.4, Y + 6.5, 8.6, WH, { n: 'RobotArm', col: false }); M.lockers(-38.4, Y, -17, 90, { n: 4, door: C.main }); M.crate(-20, Y, -21, 0, { w: 4.6, h: 4, n: '3' }).console(-20.4, Y, 13.4, 180, { w: 5, screen: C.accent }); M.barrier(-28, Y, -13, 0, { l: 8, hc: C.main });
    M.paint(-24.6, -25.4, -23.6, -2.2, Y, C.main);
  });
  M.in('Vault', () => {
    M.lockers(-28, Y, -48.4, 0, { n: 8, h: 9.4, c: '#dfe4ff', door: C.cobalt, k: 2 }); M.rbox(-32, Y, -42, -24, Y + 3.2, -36, 1.6, '#e8ebff', 'y', { n: 'Safe' }); M.rbox(-31, Y + 3.2, -41, -25, Y + 3.4, -37, 1.2, '#8f9dff', 'y', { m: 'Neon', n: 'SafeGlow', col: false }); M.light([-28, Y + 5, -39], [-28, Y + 5, -39], '#93a1ff', 1.6, 16);
    M.lockers(-38.4, Y, -39, 90, { n: 3, h: 8, c: '#dfe4ff', door: '#131f7d' }); M.crate(-19.6, Y, -30, 0, { w: 4.6, h: 4, n: 'X' }); M.text('n', -20.6, Y + 7, -26.54, 6, 4, 'V-1', '#dfe4ff'); M.hatch('u', -28, Y + 0.05, -31, 9, 3, { c: '#dfe4ff', step: 2 });
  });
  M.in('Sterile', () => {
    capsule(-13, -31, -5, -22, Y, { glow: C.main, n: '09' }); capsule(3, -45, 11, -36, Y, { glow: C.accent, n: '10' }); cell(-6, -47, -5.5, -36, Y, { sides: 'w', roof: false, h: 9 }); M.rbox(3, Y, -27, 9, Y + 3.4, -22, 1.2, WH, 'y', { n: 'Bench' }); M.table(-11, Y, -46.6, 0, { w: 7 }); M.barrier(-1, Y, -32.6, 0, { l: 6, hc: C.mid });
    M.paint(-0.6, -29, 0.6, -16.6, Y, C.main); M.cross('n', -10, Y + 7.4, -16.54, 4, C.main, 0.6); M.text('s', 0, Y + 7.6, -49.46, 14, 5, 'S-09', '#b9c6c8');
  });
  M.in('Meeting', () => {
    M.rbox(-9, Y, 29.6, 9, Y + 3, 35.4, 2.6, WH, 'y', { n: 'MeetingTable' }); M.rbox(-9.3, Y + 3, 29.3, 9.3, Y + 3.3, 35.7, 2.8, C.dark, 'y', { n: 'MeetingTop' }); for (const x of [-6, 0, 6]) for (const z of [26.6, 38.4]) M.bx(x, Y, z, 2.4, 1.8, 2.2, C.dark, { n: 'Seat' }).bx(x, Y + 1.8, z + (z > 30 ? 0.9 : -0.9), 2.4, 2.4, 0.4, C.accent, { n: 'SeatBack' });
    M.box(-8, Y, 44.6, 8, Y + 8, 45.4, C.dark, { n: 'ScreenWall' }); M.box(-7, Y + 2.4, 44.5, 7, Y + 7.4, 44.58, C.main, { n: 'ScreenGlow', m: 'Neon', col: false, sh: false }); M.light([-5, Y + 5, 42.6], [5, Y + 5, 42.6], C.main, 1, 14); M.crate(12.6, Y, 47, 0, { w: 4, n: '' }); M.lockers(13.8, Y, 38, 270, { n: 3, h: 7.6 }); M.glyph('e', -15.46, Y + 6.6, 26, 5, '1111110001101011000111111', C.dark);
  });

  // ── фасад ──
  M.in('Facade', () => {
    // консоль пункта управления: чёрная рама, козырёк, светящийся низ
    M.box(-61, 38.4, 57, -19, 39.6, 59, C.dark, { n: 'Visor' }); M.box(-67, 38.4, 19, -65, 39.6, 53, C.dark, { n: 'Visor' }); M.box(-61, 29.8, 57, -19, 31, 57.6, C.dark, { n: 'Sill' }); M.box(-65.6, 29.8, 19, -65, 31, 53, C.dark, { n: 'Sill' });
    M.box(-64.9, 26.4, 51.2, -16.1, 26.98, 56.9, C.dark, { n: 'Soffit' }); M.box(-64.9, 26.4, 16.1, -61.2, 26.98, 51.2, C.dark, { n: 'Soffit' }); M.neon(-62, 26.2, 53.4, -19, 26.42, 54.2, '#ffffff'); M.neon(-63.4, 26.2, 19, -62.6, 26.42, 53, '#ffffff');
    // центр: портал
    M.box(-12, 0, 51, -10, 13, 57, C.main, { n: 'Portal' }).box(10, 0, 51, 12, 13, 57, C.main, { n: 'Portal' }).box(-12, 11.4, 51, 12, 13.4, 58, C.main, { n: 'Portal' }); for (const z of [52.6, 55.4]) M.neon(-9.6, 11.1, z, 9.6, 11.4, z + 0.6, '#ffffff'); M.text('s', 0, 12.4, 58.02, 18, 1.6, 'LAB 73', C.dark, { f: 'wide' });
    M.panel('s', 51, -15.9, 15.9, 25.4, 29.6, C.dark, { d: 0.25 }); M.hatch('s', 9, 27.5, 51.28, 12, 2.4, { c: SKIN, step: 1.6 }); M.barcode('s', -10, 27.5, 51.28, 9, 2.2, SKIN);
    // тёмный блок: буквы LAB читаются вместе с номером 73 на башне
    M.decal('s', 28, 19.6, 51.05, 21, 14, [{ t: 'text', x: 0, y: 0, w: 21, h: 10.4, s: 'LAB', c: C.light, f: 'mono', al: 'center', rot: 0 }, { t: 'rect', x: 0.6, y: 11.2, w: 19.8, h: 0.7, c: C.main }, { t: 'text', x: 0.6, y: 12.5, w: 19.8, h: 1.4, s: 'CLOSED LABORATORY', c: C.main, f: 'wide', al: 'center', rot: 0 }]);
    // башня с номером
    M.text('s', 47.6, 33.6, 51.05, 13, 17, '7', C.dark); M.text('s', 47.6, 19.4, 51.05, 13, 17, '3', C.dark); M.hatch('s', 47.6, 8, 51.05, 12, 5, { c: C.dark, step: 2.4 }); M.text('e', 61.05, 27, 36.5, 12, 14, 'B', C.dark); M.hatch('e', 61.05, 14.6, 36.5, 12, 4, { c: C.dark, step: 2.4 });
    // приём образцов
    M.text('s', -18.4, 7.4, 51.05, 4.6, 6, '1', C.light); M.hatch('s', -56, 7, 51.05, 6, 8, { c: C.main, step: 2.4 }); M.hatch('w', -61.05, 7, 20.6, 7, 7, { c: C.main, step: 2.4 }); M.text('w', -61.05, 7, 46.8, 5.4, 6, '1', C.light);
    // запад
    M.text('w', -61.05, 20.6, -13, 17, 8.4, 'S-73', C.graph); M.dots('w', -61.05, 15.6, -13, 20, 2.4, { c: C.main, step: 1.2, r: 0.24 }); M.text('w', -61.05, 32, -36, 11, 13, 'A', C.graph); M.hatch('w', -61.05, 20, -36, 11, 5, { c: C.main, step: 2.4 });
    M.pipe([[-63.4, 0, -22], [-63.4, 12.4, -22], [-63.4, 12.4, 12]], 1.5, C.main, { flange: 8 }); M.pipe([[-63.4, 12.4, 12], [-63.4, 0, 12]], 1.5, C.main, { flange: 8 }); M.ribs(-62.4, 1.6, -4, 90, { n: 4, r: 1.2, h: 7, c: SKIN });
    // восток и север
    M.box(61, 0, -8.6, 66, 12.4, -6.9, C.accent, { n: 'Portal' }).box(61, 0, 6.9, 66, 12.4, 8.6, C.accent, { n: 'Portal' }).box(61, 11, -8.6, 67, 13, 8.6, C.accent, { n: 'Portal' }); for (const x of [61.9, 64.5]) M.neon(x, 10.7, -6, x + 0.6, 11, 6, '#ffffff'); M.text('e', 67.02, 12, 0, 12, 1.6, 'EAST LOCK', C.dark, { f: 'wide' });
    M.text('e', 61.05, 20.4, -33, 22, 9, 'L-06', C.dark); M.hatch('e', 61.05, 15.6, -33, 28, 1.6, { c: C.dark, step: 1.8 }); M.text('n', 50, 20.4, -51.05, 14, 8, '06', C.dark); M.text('n', 0, 7, -51.05, 18, 6, 'CRYO', C.accent); M.hatch('n', -28, 7, -51.05, 16, 6, { c: C.light, step: 2.4 }); M.text('n', 26, 7, -51.05, 9, 6, 'E-7', C.main);
    M.panel('n', -51, -60.95, 15.9, 25.4, 29.6, C.main, { d: 0.25 }); M.text('n', -50.5, 14, -51.05, 18, 17, '73', C.graph);
    // голова ядра над крышей
    M.hole([-10, -10, 10, 10], 39, 42.5);
    for (const [x, b, z, c] of [[16.5, 28.2, -50.5, SKIN], [16.5, 28.2, 50.5, SKIN], [-40.5, 42.2, 15.5, C.main], [-15.5, 42.2, 50.5, C.main], [40.5, 28.2, -15.5, C.main]]) M.box(x - 0.56, b - 1.3, z - 0.56, x + 0.56, b + 1.3, z + 0.56, c, { n: 'CornerCap' });
    for (const [a, b, c, d] of [[-10, -10, 10, -9], [-10, 9, 10, 10], [-10, -9, -9, 9], [9, -9, 10, 9]]) { M.box(a, 40, b, c, 43.4, d, C.dark, { n: 'LanternBase' }); M.box(a + (c - a > 5 ? 0.6 : 0.35), 43.4, b + (d - b > 5 ? 0.6 : 0.35), c - (c - a > 5 ? 0.6 : 0.35), 47.4, d - (d - b > 5 ? 0.6 : 0.35), '#d5fbf6', { n: 'Lantern', m: 'Glass', t: 0.5, sh: false }); }
    for (const x of [-9.5, 9.5]) for (const z of [-9.5, 9.5]) M.bx(x, 43.4, z, 1.1, 4.4, 1.1, C.dark, { n: 'LanternPost' }); for (const [a, b, c, d] of [[-10.3, -10.3, 10.3, -8.6], [-10.3, 8.6, 10.3, 10.3], [-10.3, -8.6, -8.6, 8.6], [8.6, -8.6, 10.3, 8.6]]) M.box(a, 47.4, b, c, 48.6, d, C.main, { n: 'LanternRim' });
    M.neon(-8.8, 43.2, -8.8, -8.4, 47.2, -8.4, '#ffffff').neon(8.4, 43.2, 8.4, 8.8, 47.2, 8.8, '#ffffff').neon(-8.8, 43.2, 8.4, -8.4, 47.2, 8.8, '#ffffff').neon(8.4, 43.2, -8.8, 8.8, 47.2, -8.4, '#ffffff');
    M.rbox(-5, 46, -5, 5, 57, 5, 1.6, WH, 'y', { n: 'CoreHead' }); M.rbox(-5.2, 54, -5.2, 5.2, 55.4, 5.2, 1.7, C.dark, 'y', { n: 'CoreHeadBand' }); M.box(-3, 57, -3, 3, 58.6, 3, C.main, { n: 'CoreCap' }); M.text('s', 0, 50.6, 5.02, 7, 4.6, '73', C.dark); M.text('w', -5.02, 50.6, 0, 7, 4.6, '73', C.dark); M.mast(0, 57.6, 0, { h: 20 });
    // крыша 42
    M.hvac(-50, 42, 44, 0, { w: 12, d: 8, h: 4 }).hvac(-30, 42, 24, 90, { w: 9, d: 7 }).hvac(-28, 42, -36, 0, { w: 10, d: 8, c: C.main }); M.pipe([[-24, 44.4, -30], [-24, 44.4, 10], [-10, 44.4, 10]], 1.1, C.main, { flange: 9 }); M.htank(0, 42, -36, 0, { l: 15, r: 2.8, c: WH });
    M.text('u', -44, 42.05, 30, 18, 9, '73', C.light); for (const [x, z] of [[4, 36], [-58, 22]]) M.cross('u', x, 42.05, z, 5, C.light, 0.35);
    // западная крыша 28
    M.hvac(-55, 28, 5, 90, { w: 10, d: 7, h: 5.4 }); M.crate(-56, 28, -14, 0, { w: 5, h: 4, n: '41' }).barrier(-50, 28, -10, 0, { l: 7 }); 
    // крыша с проломом
    M.rail([[50.4, -44], [38, -47.4]], 28, C.accent).rail([[27, -40], [27, -30], [34, -26.8]], 28, C.accent); M.hvac(25, 28, -12, 0, { w: 16, d: 6, h: 6 }).hvac(32.4, 28, 6, 0, { w: 14, d: 8, h: 6, c: C.main }); M.barrier(55, 28, -32, 90, { l: 9, hc: C.accent }); M.container(28, 28, 46.2, 0, { l: 20, h: 7, d: 6.4, n: '426', c: C.graph, tc: C.mid, hatch: false }); M.crate(36, 28, -20, 270, { w: 5, h: 4, n: '51' }).crate(36, 28, 37, 0, { w: 4, n: '53' }); M.container(49.6, 28, -21.9, 0, { l: 11, h: 6.6, d: 5, n: '6', c: WH, hatch: false });
    for (const [x, z] of [[33, 32]]) M.cross('u', x, 28.05, z, 4, C.light, 0.3); M.hatch('u', 53.6, 28.05, -36, 5, 10, { c: C.accent, step: 2 }); M.text('u', 30, 28.05, 20, 12, 6.6, 'ROOF', C.light);
    // прожекторная стойка у пролома
    M.bx(41, 28, -48.6, 0.8, 9, 0.8, C.dark, { n: 'FloodPole' }); M.box(36.5, 34, -48.6, 45.5, 38.4, -47.8, C.dark, { n: 'FloodFrame' }); for (const x of [38.2, 41, 43.8]) for (const b of [34.5, 36.5]) M.neon(x - 1.1, b, -47.8, x + 1.1, b + 1.5, -47.6, '#ffffff');
    // восточная терраса 14
    M.crate(44, 14, 20, 0, { w: 5, h: 4, n: '28' }); M.htank(57, 14, -4, 90, { l: 11, r: 2, c: C.main }); M.container(49.4, 14, 1.6, 90, { l: 9, h: 7, d: 4, n: '29', hatch: false }); M.bench(56, 14, 20, 90, { w: 8 });  M.hatch('u', 50, 14.05, 22, 8, 4, { c: C.main, step: 2 });
    // наружная лестница
    M.box(-52, 13.2, 51, -44, 14, 59, C.mid, { n: 'Landing', m: 'DiamondPlate' }); M.stairs(-24, 0, 55, '-x', { w: 7, side: C.accent }); M.rail([[-44, 58.8], [-51.8, 58.8], [-51.8, 51]], 14, C.accent); for (const x of [-51.2, -44.8]) M.bx(x, 0, 58.2, 1, 13.2, 1, C.dark, { n: 'Post' });
  });

  // ── двор ──
  M.in('Yard', () => {
    M.ground(-102, -86, 98, 100, -2, -0.02, '#55646d').ground(-420, -420, 420, 420, -8, -2.2, '#4a5f69', [], { n: 'Terrain', m: 'Ground', sh: false });
    M.paint(-14, 59, 14, 98, 0, '#7f9099').paint(-100, 22, -62, 46, 0, '#7f9099').paint(30, -84, 54, -52, 0, '#7f9099').paint(62, -10, 96, 10, 0, '#7f9099');
    for (let x = -100; x <= 96; x += 16) M.paint(x - 0.08, 52, x + 0.08, 99, 0.02, '#3c4950'); for (const z of [60, 76, 92]) M.paint(-101, z - 0.08, 97, z + 0.08, 0.02, '#3c4950');
    M.chevron('u', 0, 0.08, 68, 9, C.main, 0, 2); M.text('u', 0, 0.08, 84, 20, 9, '73', C.main); M.hatch('u', -80, 0.08, 34, 12, 20, { c: C.main, step: 4 }); M.hatch('u', 42, 0.08, -68, 20, 10, { c: C.main, step: 4 }); M.chevron('u', 78, 0.08, 0, 7, C.accent, 90, 2);
    // посадочная площадка
    M.cyl('y', 54, 0, 76, 17, 0.12, '#39454d', { n: 'Pad', col: false, sh: false }); M.decal('u', 54, 0.08, 76, 32, 32, [{ t: 'ring', x: 16, y: 16, r: 15.6, w: 0.9, c: C.light }, { t: 'ring', x: 16, y: 16, r: 9, w: 0.4, c: C.main }, { t: 'rect', x: 11, y: 11, w: 2, h: 10, c: C.light }, { t: 'rect', x: 19, y: 11, w: 2, h: 10, c: C.light }, { t: 'rect', x: 13, y: 15, w: 6, h: 2, c: C.light }]); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; M.neon(54 + Math.cos(a) * 16.8 - 0.4, 0, 76 + Math.sin(a) * 16.8 - 0.4, 54 + Math.cos(a) * 16.8 + 0.4, 0.5, 76 + Math.sin(a) * 16.8 + 0.4, i % 2 ? '#ffffff' : C.accent); }
    M.container(-84, 0, -44, 90, { n: '738', c: WH }).container(-84, 8, -44, 90, { n: '247', c: C.main, hatch: false }).container(28, 0, 60, 90, { n: '031', c: WH }).container(86, 0, 38, 0, { n: '522', c: WH, hatch: false }).container(84, 0, -40, 90, { n: '640', c: C.main, hatch: false }).container(10, 0, -72, 0, { n: '718', c: WH }).container(-78, 0, -12, 90, { n: '266', c: C.main, hatch: false });
    M.rover(15, 0, 83.5, 28, { n: '73' }); M.htank(-20, 0, -68, 0, { l: 22, r: 4.6, c: C.main }); M.stack(-40, 0, 70, 20, {}); M.crate(-22, 0, 66, 12, { w: 5, h: 4, n: '' }).crate(18, 0, 74, 0, { w: 5, h: 4, n: '' }).crate(-84, 0, 54, 0, { w: 5, h: 4, n: '35' }).crate(72, 0, -24, 0, { w: 5, h: 4, n: '36' });
    M.barrier(-20, 0, 84, 0, {}).barrier(-58, 0, 76, 60, { hc: C.main }).barrier(-84, 0, 18, 0, {}).barrier(77.5, 0, 51, 90, { l: 10, h: 7, hc: C.accent }).barrier(80, 0, 14, 0, { hc: C.accent }).barrier(28, 0, -62, 90, {});
    // ограда со световой линией
    const F = (x0, z0, x1, z1) => { M.box(x0, 0, z0, x1, 7, z1, '#7b8a93', { n: 'Perimeter', m: 'Concrete' }); M.box(x0 - 0.1, 7, z0 - 0.1, x1 + 0.1, 7.9, z1 + 0.1, C.dark, { n: 'PerimeterCap' }); };
    F(-102, -86, 98, -84); F(-102, 98, 98, 100); F(-102, -84, -100, 98); F(96, -84, 98, 98);
    for (const x of [-80, -40, 40, 80]) { M.neon(x - 9, 5.6, 97.8, x + 9, 5.9, 98.02, '#ffffff'); M.neon(x - 9, 5.6, -84.02, x + 9, 5.9, -83.8, '#ffffff'); M.hatch('n', x, 2.8, 97.95, 16, 3, { c: C.dark, step: 3 }); }
    for (const z of [-50, 0, 60]) { M.neon(-100.02, 5.6, z - 9, -99.8, 5.9, z + 9, '#ffffff'); M.neon(95.8, 5.6, z - 9, 96.02, 5.9, z + 9, '#ffffff'); }
    for (const [x, z] of [[-94, 92], [90, 92], [90, -78], [-94, -78]]) { M.bx(x, 0, z, 2.2, 22, 2.2, C.dark, { n: 'LampPole' }); M.bx(x, 22, z, 7, 1, 7, C.dark, { n: 'LampHead' }); M.neon(x - 3, 21.7, z - 3, x + 3, 22, z + 3, '#ffffff'); }
    // фон
    M.mesa(-150, -200, { n: 5, w: 130, d: 80, h: 84, c: '#4a6572', yaw: 12 }).mesa(0, -250, { n: 5, w: 170, d: 80, h: 60, c: '#52707c', yaw: -8 }).mesa(150, -210, { n: 5, w: 110, d: 90, h: 70, c: '#4a6572', yaw: 18 }).mesa(240, -40, { n: 4, w: 90, d: 130, h: 80, c: '#46606c' }).mesa(-240, -30, { n: 4, w: 90, d: 130, h: 56, c: '#4a6572', yaw: -14 }).mesa(-250, 150, { n: 3, w: 90, d: 90, h: 38, c: '#52707c' }).mesa(240, 150, { n: 3, w: 90, d: 100, h: 46, c: '#52707c', yaw: 25 });
  });

  M.spawn(20, 0, 93, 25, 'A').spawn(91, 0, -42, 180, 'B').spawn(-92, 0, -45, 200, 'C').spawn(86, 0, 46.5, 180, 'D');
  M.loot(-40, Y + 1, 31, 3).loot(-28, Y, -33.6, 3).loot(-22.4, 0, 1, 2).loot(56, 14, -36, 2).loot(12, Y, -33, 2).loot(-55, 14, -4, 2).loot(5, 0, -28.6, 1).loot(36, 14, 40.6, 1).loot(-42, 0, 23, 1);
  M.exit(-92, 0, 60).exit(76, 0, -76);

  M.shot('Главный фасад', [-70, 7, 92], [-32, 20, 40], { fov: 74 });
  M.shot('Шахта', [12.4, 5.4, -12.2], [-3.4, 15.4, 5], { fov: 84 });
  M.shot('Подвесная платформа', [-13.2, 18.8, 13], [1.2, 25.4, 0.9], { fov: 78 });
  M.shot('Пролом', [27.4, 18.8, -18.6], [35, 20.6, -38], { fov: 82 });
  M.shot('Криозал', [13.6, 7.4, -18.6], [-7, 4, -42], { fov: 78 });
  M.shot('Карантин', [-27, 7, 14.4], [-28.8, 4.6, -14], { fov: 78 });
  M.shot('Крыша над проломом', [22, 33, -23.6], [40, 30.6, -34.4], { fov: 74 });
  M.shot('Пункт управления', [-27, 36.4, 19], [-46, 31.4, 44], { fov: 78 });
  return M.finish();
}
