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
  // стыки плит реже и без плинтусов: экономим детали; на тёмных и высоких потолках стыки не видны — не строим
  M.room = function (o) { return MapBuilder.prototype.room.call(this, { grid: 12, skirt: false, trim: /^(Shaft|StairA|StairB|Climate|Servers|Observe|Cryo)$/.test(o.id) ? { ceil: false } : {}, ...o }); };
  // обход мелочей общего набора: шланг капсулы висел без розетки, бампер ровера — без кронштейна; мелочь на столах не должна сбивать rand карты
  M.pod = function (x, b, z, yaw, o = {}) { MapBuilder.prototype.pod.call(this, x, b, z, yaw, o); return this.at(x, b, z, yaw, () => this.bx(-1.1, 0, -(o.l || 8) / 2 - 0.9, 0.9, 0.8, 0.4, C.dark, { n: 'PodSocket', col: false, sh: false })); };
  M.rover = function (x, b, z, yaw, o) { MapBuilder.prototype.rover.call(this, x, b, z, yaw, o); return this.at(x, b, z, yaw, () => this.box(5.9, 2.1, -1.8, 6.3, 2.8, 1.8, C.dark, { n: 'BumperArm', col: false, sh: false })); };
  let tseed = 73; M.trinkets = function (...a) { const keep = this.seed; this.seed = tseed; MapBuilder.prototype.trinkets.apply(this, a); tseed = this.seed; this.seed = keep; return this; };
  /** Вывеска: тёмная доска со светлыми жирными буквами, в координатах стены. Тонкие тёмные буквы по краске в тени не читались. */
  const board = (w, yy, z, h, s) => M.bx(0, yy, z, w, h, 0.16, C.dark, { n: 'SignBoard', col: false, sh: false }).text('s', 0, yy + h / 2, z + 0.1, w - 0.6, h * 0.86, s, '#f2f7f7');
  M.portal = function (f, at, a, b, o = {}) { MapBuilder.prototype.portal.call(this, f, at, a, b, { ...o, s: '' }); return o.s ? this.on(f, at, a, b, () => board(Math.min((o.w || 6) + 1.6, o.s.length * 0.86 + 1.2), (o.h || 8) + 1, (o.d || 0.95) * 1.3 + 0.05, 1.42, o.s)) : this; };
  const L = (o) => ({ c: '#ffffff', i: 1.25, n: 2, amb: 0.38, haze: '#b4c6cb', hd: 0.005, ...o });
  const EL = { c: SKIN }, ET = { c: C.main, lo: C.dark, loH: 1.2 };

  // ── сквозные объёмы ──
  M.room({ id: 'Shaft', name: 'Шахта', r: [-16, -16, 16, 16], h: 40, wall: { c: WH, lo: C.main, loH: 5 }, floor: '#c6cfd1', ceil: '#dfe6e7', ext: EL, grid: 8, skirt: C.dark, light: L({ n: 0, amb: 0.36, haze: '#b9d2d6', hd: 0.007 }) });
  M.room({ id: 'StairA', name: 'Лестница А', r: [-60, -50, -40, -26], h: 40, wall: { c: C.deep, lo: C.dark, loH: 3 }, floor: '#7f8b8f', ext: EL, light: L({ n: 0, amb: 0.4, haze: '#5f9d98' }) });
  M.room({ id: 'StairB', name: 'Лестница Б', r: [40, 26, 60, 50], h: 40, wall: { c: WH, lo: C.main, loH: 3 }, floor: '#9aa5a8', ext: { c: C.main, lo: C.dark, loH: 2.4 }, light: L({ n: 0, amb: 0.4 }) });
  // ── 1 этаж ──
  M.room({ id: 'Lobby', name: 'Вестибюль', r: [-16, 16, 16, 50], wall: { c: C.main, lo: C.dark, loH: 3 }, floor: '#c3cccd', light: L({ kind: 'panels', n: 2, dir: 'z', len: 24, i: 1.4, haze: '#a9cfca' }) });
  M.room({ id: 'Receiving', name: 'Приём образцов', r: [-60, 16, -16, 50], wall: { c: C.light, lo: C.graph, loH: 4 }, floor: '#8f9a9e', light: L({ kind: 'cage', n: 3, i: 1.25, len: 28 }) });
  M.room({ id: 'Climate', name: 'Климат-блок', r: [-60, -26, -40, 16], wall: { c: '#3d474f', lo: C.main, loH: 1.6 }, floor: '#616c72', ceil: '#3a434a', light: L({ c: '#c8fff5', n: 1, dir: 'z', len: 30, i: 1.7, amb: 0.36, haze: '#4f8d8b', hd: 0.011 }) });
  M.room({ id: 'Quarantine', name: 'Карантин', r: [-40, -26, -16, 16], wall: { c: '#e6edee', hi: C.main, hiH: 2.4 }, floor: '#cdd6d7', light: L({ kind: 'twin', n: 2, dir: 'z', len: 30, i: 1.15, amb: 0.36, haze: '#c5d8da', hd: 0.008 }) });
  M.room({ id: 'Samples', name: 'Холодный склад', r: [-40, -50, -16, -26], wall: { c: '#c9dcea', lo: '#7d94a8', loH: 3 }, floor: '#a9bac6', light: L({ kind: 'cage', c: '#cfe8ff', i: 1.1, haze: '#a7c8e0', hd: 0.014 }) });
  M.room({ id: 'Cryo', name: 'Криозал', r: [-16, -50, 16, -16], wall: { c: '#f2338f', lo: '#5a0f42', loH: 3 }, floor: '#8f5a74', ceil: '#5c1540', light: L({ c: '#ff8fd0', n: 2, i: 1.4, amb: 0.34, haze: '#d23a86', hd: 0.011 }) });
  M.room({ id: 'Power', name: 'Энергоблок', r: [16, -50, 60, -16], wall: { c: '#525e67', lo: C.main, loH: 4 }, floor: '#7e898e', light: L({ kind: 'cage', n: 3, i: 1.15, len: 26, haze: '#8ba3a6', hd: 0.007 }) });
  M.room({ id: 'WetLab', name: 'Мокрая лаборатория', r: [16, -16, 40, 16], wall: { c: WH, lo: '#aebcc0', loH: 3, hi: C.main, hiH: 1.6 }, floor: '#d5dddd', light: L({ kind: 'twin', n: 2, dir: 'z', len: 22, i: 1.2 }) });
  M.room({ id: 'Airlock', name: 'Восточный шлюз', r: [40, -16, 60, 26], wall: { c: C.deep, lo: C.dark, loH: 3 }, floor: '#87949a', ext: { c: C.graph, lo: C.dark, loH: 2.4, hi: C.main, top: 11.4 }, light: L({ kind: 'cage', c: '#dcfff8', n: 1, len: 28, i: 1.6, haze: '#6fb0a9', hd: 0.009 }) });
  M.room({ id: 'Decon', name: 'Дезактивация', r: [16, 16, 40, 50], wall: { c: '#dfeceb', lo: C.main, loH: 5 }, floor: '#b7c7c7', light: L({ kind: 'twin', n: 3, dir: 'x', len: 18, i: 1, haze: '#c4dedb', hd: 0.012 }) });
  // ── 2 этаж ──
  M.room({ id: 'Servers', name: 'Серверная', r: [-60, -26, -16, 0], y, wall: { c: '#3d4850', hi: C.deep, hiH: 1.6 }, floor: '#56626a', ceil: '#3c464d', ext: EL, light: L({ c: '#a8f7ea', n: 2, i: 2.1, amb: 0.56, haze: '#3d8580', hd: 0.009 }) });
  M.room({ id: 'GlassWay', name: 'Стеклянный коридор', r: [-60, 0, -16, 16], y, wall: { c: '#dce5e6', lo: '#59666f', loH: 3 }, floor: '#4aa79b', ext: EL, light: L({ kind: 'twin', n: 1, len: 38, i: 1.6, haze: '#b9d2d2' }) });
  M.room({ id: 'Archive', name: 'Архив проб', r: [-40, -50, -16, -26], y, wall: { c: '#46525b', lo: C.main, loH: 1.4 }, floor: '#69757b', ext: EL, light: L({ kind: 'cage', n: 2, i: 1.3, amb: 0.34, haze: '#76898f' }) });
  M.room({ id: 'Observe', name: 'Наблюдение', r: [-16, -50, 16, -16], y, wall: { c: '#343d44', lo: C.deep, loH: 3 }, floor: '#5d686e', ceil: '#39424a', ext: EL, light: L({ c: '#bdfcef', n: 2, i: 1.2, amb: 0.34, haze: '#4a8f8b', hd: 0.009 }) });
  M.room({ id: 'Collapse', name: 'Обрушенная лаборатория', r: [16, -50, 60, -16], y, wall: { c: C.main, lo: '#0a4a47', loH: 3 }, floor: '#a4b2b1', ceil: '#0f9584', ext: { c: C.main }, light: L({ c: '#c9fff4', n: 0, amb: 0.15, ambC: '#5fd0c0', haze: '#8fd0c8', hd: 0.012 }) });
  M.room({ id: 'Culture', name: 'Инкубатор', r: [16, -16, 40, 26], y, wall: { c: '#cfe6e3', lo: C.deep, loH: 3 }, floor: '#9fb2b1', ext: EL, light: L({ kind: 'twin', c: '#d6fff6', n: 1, len: 30, i: 1.4, amb: 0.36, haze: '#8fd3c9', hd: 0.012 }) });
  M.room({ id: 'Med', name: 'Медблок', r: [16, 26, 40, 50], y, wall: { c: '#f0f2f2', lo: '#e7a6bd', loH: 3 }, floor: '#cfd5d6', light: L({ kind: 'panels', n: 2, i: 1.1, haze: '#d9cdd3' }) });
  M.room({ id: 'Canteen', name: 'Столовая', r: [-16, 16, 16, 50], y, wall: { c: '#dfe5e5', lo: C.main, loH: 4 }, floor: '#b2bbbd', ext: EL, light: L({ kind: 'pendant', n: 2, dir: 'z', len: 22, i: 1.25 }) });
  M.room({ id: 'Loggia', name: 'Лоджия', r: [-60, 16, -16, 50], y, wall: { c: C.deep, lo: C.dark, loH: 3.2 }, walls: { s: C.graph, w: C.graph }, floor: '#a7b3b6', ceil: '#e4ebec', ext: { c: C.graph }, light: L({ n: 3, len: 34, i: 1.15, amb: 0.36, haze: '#9fc3c6', hd: 0.003 }) });
  // ── 3 этаж ──
  M.room({ id: 'Command', name: 'Пункт управления', r: [-64, 16, -16, 56], y: Y, wall: { c: '#39434b', hi: C.main, hiH: 1.6 }, floor: '#626e75', ceil: '#2f373d', ext: ET, light: L({ kind: 'twin', c: '#e4fffa', n: 3, len: 30, i: 2, amb: 0.42, haze: '#6d9ea0', hd: 0.006 }) });
  M.room({ id: 'Surgery', name: 'Операционная', r: [-40, -26, -16, 16], y: Y, wall: { c: '#eef3f3', lo: C.main, loH: 3 }, floor: '#cfd9da', ext: EL, light: L({ kind: 'panels', n: 2, dir: 'z', len: 26, i: 1.15 }) });
  M.room({ id: 'Vault', name: 'Хранилище', r: [-40, -50, -16, -26], y: Y, wall: { c: C.cobalt, lo: '#131f7d', loH: 3 }, floor: '#5a65a0', ceil: '#1a2796', ext: EL, light: L({ c: '#aeb9ff', n: 2, i: 1.5, haze: '#3f52d8', hd: 0.014 }) });
  M.room({ id: 'Sterile', name: 'Стерильная зона', r: [-16, -50, 16, -16], y: Y, wall: { c: '#f4f7f7', lo: '#d3dcdd', loH: 3 }, floor: '#e2e8e8', ceil: '#eef2f2', ext: EL, light: L({ n: 3, len: 24, i: 1.35, amb: 0.42, haze: '#dcebeb', hd: 0.01 }) });
  M.room({ id: 'Meeting', name: 'Переговорная', r: [-16, 16, 16, 50], y: Y, wall: { c: C.main, lo: C.deep, loH: 3, hi: '#e4eaea', hiH: 2 }, floor: '#8d999d', ext: EL, light: L({ kind: 'panels', n: 2, dir: 'z', len: 20, i: 1.3, haze: '#a0cfc9' }) });

  // ── проёмы ──
  const D = (ax, at, a, o = {}) => M.door(ax, at, a, { leaf: o.label ? undefined : false, ...o }), W = (...a) => M.window(...a), PK = { lamp: '#ff9cc4', sill: C.accent };
  // 1 этаж
  M.gate('z', 50, 0, { w: 14, h: 10, drop: 0.8 }); D('z', 16, 0, { w: 12, h: 9 }); D('x', -16, 40, { label: 'R-01' }); D('x', 16, 22, { label: 'D-04' });
  M.gate('x', -60, 34, { w: 18, h: 10.5 }); D('z', 16, -20, { leaf: C.light }); D('z', 16, -45);
  D('z', -26, -50); D('x', -40, -21); D('x', -16, 8, { leaf: C.light }); D('z', -26, -28); D('x', -40, -29.5); D('x', -16, -40, PK);
  D('z', -16, -10, { leaf: C.light, ...PK }); D('x', 16, -34, { w: 8, ...PK }); M.gate('z', -50, 42, { w: 16, h: 10.5 }); D('z', -16, 28); D('z', -16, 50);
  D('x', 16, -6, { label: 'W-03' }); D('x', 40, 8); D('z', 16, 35); M.gate('x', 60, 0, { w: 12, h: 10, sill: C.accent }); D('z', 26, 50); D('x', 40, 29.5);
  D('x', -60, -29.5); D('x', 60, 29.5);
  W('z', 50, -15, -8.5, 1.5, 10); W('z', 50, 8.5, 15, 1.5, 10); W('z', -16, -4, 14, 2.5, 9.6, { mull: 6, glass: '#ffb3d0' }); W('x', -16, -12, 2, 3, 9.8, { mull: 7 }); W('x', 16, 0, 13, 3.5, 9.6, { mull: 6.5 });
  W('z', 50, 19, 37, 6, 9.8, { mull: 6 }); W('x', 60, -45, -21, 5.4, 9.8, { mull: 8 }); W('x', 60, 10, 23, 5.4, 9.8, { mull: 6.5 });
  // 2 этаж
  D('z', -26, -50, { y }); D('x', -40, -29.5, { y }); D('z', 0, -24, { y, leaf: C.light }); D('x', -16, -8, { y }); D('z', -26, -33, { y }); D('x', -16, -42, { y });
  D('z', -16, -13, { y, w: 5 }); D('x', 16, -24, { y }); D('z', -16, 28, { y }); D('z', -16, 50, { y }); D('x', 16, 10, { y, label: 'C-06' }); D('x', 40, 6, { y }); D('z', 26, 34, { y });
  D('x', 40, 29.5, { y }); D('x', 16, 40, { y, label: 'MED' }); D('z', 16, 0, { y }); D('x', -16, 22, { y }); D('x', -16, 8, { y }); D('z', 16, -55, { y }); D('z', 16, -28, { y }); D('z', 26, 50, { y });
  W('x', -60, 3, 13, 16.5, 24, { mull: 5 }); W('z', 16, -46, -33, 16.5, 24, { mull: 6.5 }); W('x', -16, 28, 46, 16.5, 24, { mull: 6 }); W('z', 50, -14, 14, 17, 24, { mull: 7 });
  W('z', 16, -14, -5, 16.5, 23, { mull: 9 }); W('z', 16, 5, 14, 16.5, 23, { mull: 9 }); W('z', -16, -8, 14, 16.5, 23.5, { mull: 7.3 }); W('x', 16, -12, 4, 16.5, 23.5, { mull: 8, glass: '#8ff0df' });
  W('z', -50, -12, 12, 17, 23, { mull: 8 }); W('x', 40, -13, 0, 17, 23.5, { mull: 6.5 }); W('x', 40, 12, 23, 17, 23.5, { mull: 5.5 }); W('z', -50, 20, 30, 16.5, 23.5, { mull: 5, open: true }); W('z', -50, -37, -20, 17, 23, { mull: 8.5 });
  // лоджия: широкие проёмы над парапетом и вход с наружной лестницы
  M.cut('z', 50, -58, -52, 17.4, 26); M.cut('z', 50, -52, -44, 14, 26); M.cut('z', 50, -44, -16, 17.4, 26); M.cut('x', -60, 17, 48, 17.4, 26);
  // 3 этаж
  D('x', -40, -29.5, { y: Y }); D('z', -26, -50, { y: Y }); D('z', -26, -28, { y: Y }); D('x', -16, -40, { y: Y }); D('z', -16, 0, { y: Y, label: 'S-09' }); D('x', 16, -30, { y: Y });
  D('x', -16, -13, { y: Y, w: 5 }); D('z', 16, -28, { y: Y, leaf: C.light }); D('x', -40, -6, { y: Y }); D('x', -16, 42, { y: Y }); D('z', 16, -57, { y: Y }); D('x', 16, 22, { y: Y }); D('x', 16, -4, { y: Y }); D('x', 40, 29.5, { y: Y });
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
        if (q - p < 0.7) continue;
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
    M.cyl('y', cx, b + h + 0.5, cz, 0.85, 1, C.dark, it('CapsuleFeed')); for (const s of [-1, 1]) M.bx(cx + s * (x1 - x0) * 0.33, b + 2.5, z1, 0.8, 0.9, 0.24, C.dark, it('CapsuleLatch'));
    if (n) M.text('s', cx, b + 1.7, z1 + 0.02, 3.4, 1.7, n, C.dark);
  };
  /** Инкубатор: белая рама, светящиеся лотки. */
  const incub = (x, b, z, yaw, { w = 10, h = 8.4, glow = C.main, s = '1' } = {}) => M.at(x, b, z, yaw, () => {
    for (const [f, k] of [['e', 1], ['w', -1]]) { M.text(f, k * (w / 2 + 0.03), 5.6, 0, 2.6, 2.8, s, C.dark); M.bx(k * w / 2, 0, 0, 0.12, 0.7, 3.3, C.dark, it('IncubatorKick')).bx(k * w / 2, 2.2, 0, 0.14, 1.3, 1.9, '#c4ced0', it('IncubatorPlate')); for (const q of [2.45, 2.8, 3.15]) M.bx(k * (w / 2 + 0.06), q, 0, 0.1, 0.14, 1.4, C.dark, it('IncubatorSlot')); }
    for (const s of [-1, 1]) M.bx(s * (w / 2 - 0.3), 0, 0, 0.6, h, 3.2, WH, { n: 'IncubatorFrame' });
    for (let i = 0; i < 3; i++) { const q = 0.5 + i * 2.6; M.bx(0, q, 0, w - 1.2, 0.5, 3, C.dark, { n: 'IncubatorDeck' }); M.bx(0, q + 0.5, 0, w - 2, 0.35, 2.2, glow, { n: 'IncubatorTray', m: 'Neon', col: false, sh: false }); for (let k = 0; k < 3; k++) { const X = -w / 2 + 1.9 + k * (w - 3.8) / 2; if ((i + k) % 2) M.cyl('y', X, q + 1.2, 0, 0.6, 1.2, C.deep, { n: 'Culture', col: false }); else M.bx(X, q + 0.6, 0, 1.6, 0.6, 1.4, WH, { n: 'Culture', col: false }); } }
    M.bx(0, h - 0.4, 0, w, 0.7, 3.4, WH, { n: 'IncubatorTop' }).bx(0, 0.5, 0, w - 1.2, h - 0.9, 0.3, C.deep, { n: 'IncubatorBack' }); M.bx(-w / 2 + 2.2, h - 0.25, 1.7, 2.6, 0.4, 0.1, glow, lit('IncubatorGlow')).bx(w / 2 - 1.5, h - 0.25, 1.7, 1.4, 0.4, 0.1, C.dark, it('IncubatorPanel')); M.light([-w / 2 + 1, 4, 0], [w / 2 - 1, 4, 0], glow, 0.7, 12);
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

  // ── приборы: мелочь без коллизии. Настольные и напольные — (x, низ, z, yaw), лицом к +z; настенные — (face, плоскость, центр, низ) ──
  const PL = '#f4f7f7', GR = '#8d9296', it = (n, o) => ({ col: false, sh: false, n, ...o }), lit = (n) => it(n, { m: 'Neon' });
  /** Микроскоп. */
  const scope = (x, b, z, yaw, c = PL) => M.at(x, b, z, yaw, () => {
    const o = it('Microscope'); M.bx(0, 0, 0, 1.1, 0.22, 1.6, C.dark, o).bx(0, 0.2, -0.5, 0.5, 1.7, 0.4, c, o).bx(0, 1.6, -0.05, 0.5, 0.36, 1.2, c, o).bx(0, 0.8, 0.2, 1, 0.14, 0.9, C.dark, o);
    M.part('c', [0, 2.2, 0.35], [1, 0.36, 0.36], C.dark, { ...o, r: [0, -90, 50] });
  });
  /** Центрифуга: круглый корпус, крышка, пульт спереди. */
  const fuge = (x, b, z, yaw, c = PL) => M.at(x, b, z, yaw, () => { const o = it('Centrifuge'); M.cyl('y', 0, 0.55, 0, 1.15, 1.1, c, o).cyl('y', 0, 1.2, 0, 0.9, 0.24, C.dark, o).cyl('y', 0, 1.36, 0, 0.3, 0.14, PL, o).bx(0, 0, 0.9, 1.5, 0.8, 0.7, C.dark, o).bx(0, 0.35, 1.25, 1.1, 0.3, 0.06, C.main, lit('CentrifugeGlow')); });
  /** Анализатор: цоколь, тёмный пояс, голова с экраном, карусель проб сверху, решётка сзади — читается с любой стороны. */
  const ana = (x, b, z, yaw, c = PL, g = C.main) => M.at(x, b, z, yaw, () => { const o = it('Analyzer'); M.bx(0, 0, 0, 2.8, 0.7, 2.1, c, o).bx(0, 0.7, 0, 2.5, 0.25, 1.8, C.dark, o).bx(0, 0.95, -0.1, 2.8, 0.95, 1.8, PL, o).bx(-0.35, 1.1, 0.8, 1.7, 0.65, 0.1, g, lit('AnalyzerGlow')).bx(0, 1.1, -1, 2, 0.6, 0.12, C.dark, o).cyl('y', -0.5, 2, -0.1, 0.65, 0.24, C.dark, o).cyl('y', -0.5, 2.25, -0.1, 0.4, 0.3, c === PL ? C.main : C.accent, it('SampleWheel')); });
  /** Штатив с пробирками. */
  const tubes = (x, b, z, yaw, c = [C.main, PL, C.accent, C.main]) => M.at(x, b, z, yaw, () => { M.bx(0, 0, 0, 2.2, 0.5, 0.8, C.dark, it('TubeRack')); c.forEach((q, i) => M.cyl('y', (i - (c.length - 1) / 2) * 0.5, 0.75, 0, 0.17, 0.9, q, it('TestTube'))); });
  /** Две колбы. */
  const flasks = (x, b, z, yaw, c = [C.main, C.accent]) => M.at(x, b, z, yaw, () => c.forEach((q, i) => { const X = (i - (c.length - 1) / 2) * 1.3; M.cyl('y', X, 0.4, i * 0.2, 0.5, 0.8, q, it('Flask')).cyl('y', X, 1.05, i * 0.2, 0.18, 0.6, PL, it('Flask')); }));
  /** Мостик над лабораторным столом: стойки, полка со склянками, лампа. */
  const gantry = (x, b, z, yaw, { w = 5 } = {}) => M.at(x, b, z, yaw, () => { const o = it('BenchRack'); for (const k of [-1, 1]) M.bx(k * w / 2, 0, 0, 0.22, 2.5, 0.5, C.dark, o); M.bx(0, 1.3, 0, w, 0.16, 1.1, PL, o).bx(0, 2.3, 0, w, 0.24, 0.7, C.dark, o).bx(0, 2.2, 0, w - 0.6, 0.12, 0.4, '#ffffff', lit('BenchLamp')); [C.main, C.dark, PL, C.accent].forEach((q, i) => M.cyl('y', (i - 1.5) * w * 0.2, 1.78, 0, 0.26, 0.66, q, it('Bottle'))); });
  /** Капельница. */
  const iv = (x, b, z, yaw = 0, c = C.main) => M.at(x, b, z, yaw, () => { const o = it('Drip'); M.cyl('y', 0, 0.1, 0, 0.8, 0.2, C.dark, o).cyl('y', 0, 3.2, 0, 0.1, 6.2, GR, o).bx(0, 6.2, 0, 1.6, 0.14, 0.14, GR, o).bx(0.55, 4.9, 0, 0.7, 1.3, 0.3, c, o).cyl('y', 0.55, 3.9, 0, 0.05, 2, PL, o); });
  /** Прикроватный монитор на стойке. */
  const vital = (x, b, z, yaw, g = C.main) => M.at(x, b, z, yaw, () => { const o = it('Vitals'); M.cyl('y', 0, 0.1, 0, 0.9, 0.2, C.dark, o).cyl('y', 0, 2.1, 0, 0.14, 4, GR, o).bx(0, 3.9, 0, 2.2, 1.7, 0.5, PL, o).bx(0, 4.15, 0.24, 1.8, 1.2, 0.08, g, lit('VitalsGlow')); });
  /** Сосуд Дьюара. */
  const dewar = (x, b, z, { r = 1.1, h = 4.6, c = PL, k = C.main } = {}) => { M.cyl('y', x, b + (h - 1) / 2, z, r, h - 1, c, { n: 'Dewar' }); M.cyl('y', x, b + h - 1.1, z, r * 1.05, 0.3, C.dark, it('DewarRing')).cyl('y', x, b + h - 0.7, z, r * 0.62, 0.7, C.dark, it('DewarNeck')).cyl('y', x, b + h - 0.2, z, r * 0.8, 0.4, k, it('DewarCap')); };
  /** Маховик затвора. */
  const wheel = (face, at, a, yy, { r = 1, c = C.accent, off = 0 } = {}) => M.on(face, at, a, yy, () => { const o = it('ValveWheel'); M.cyl('z', 0, 0, off + 0.25, 0.2, 0.5, C.dark, o).cyl('z', 0, 0, off + 0.4, r, 0.18, c, o).cyl('z', 0, 0, off + 0.42, r * 0.74, 0.18, C.dark, o).bx(0, -r * 0.8, off + 0.5, 0.2, r * 1.6, 0.1, c, o).bx(0, -0.1, off + 0.5, r * 1.6, 0.2, 0.1, c, o); });
  /** Костюмы химзащиты на рейке. */
  const suits = (face, at, a, yy, { n = 3, c = PL, k = C.main } = {}) => M.on(face, at, a, yy, () => { M.bx(0, 6.3, 0.4, n * 2.2 + 0.2, 0.2, 0.5, C.dark, it('SuitRail')); for (let i = 0; i < n; i++) { const X = (i - (n - 1) / 2) * 2.2, q = i % 2 ? k : c, o = it('Suit'); M.bx(X, 2.6, 0.5, 1.15, 2.3, 0.7, q, o).bx(X, 2.5, 0.5, 1.2, 0.24, 0.76, C.dark, it('SuitBelt')).ball(X, 5.4, 0.5, 0.52, q, it('SuitHood')).bx(X, 5.24, 0.95, 0.68, 0.34, 0.3, C.dark, it('SuitVisor')).bx(X, 5.9, 0.5, 0.12, 0.5, 0.12, C.dark, it('SuitHook')); for (const m of [-1, 1]) { M.part('b', [X + m * 0.72, 3.85, 0.5], [0.4, 2.1, 0.55], q, { ...o, r: [0, 0, m * 9] }); M.bx(X + m * 0.31, 0.5, 0.5, 0.5, 2.05, 0.6, q, o); } } });
  /** Бак для отходов. */
  const bin = (x, b, z, yaw, c = C.main) => M.at(x, b, z, yaw, () => { M.bx(0, 0, 0, 2, 2.96, 2, c, { n: 'Bin' }).bx(0, 2.95, 0, 2.2, 0.35, 2.2, C.dark, it('BinLid')).bx(0, 1.2, 1, 1.1, 0.9, 0.08, PL, it('BinTag')); });
  /** Щиток с кабелем вверх на up. */
  const ebox = (face, at, a, yy, { w = 2.6, h = 3.6, c = '#dfe1df', led = C.accent, up = 0 } = {}) => M.on(face, at, a, yy, () => { M.bx(0, 0, 0.3, w, h, 0.64, c, it('EBox')).bx(0.1, 0.25, 0.62, w - 0.6, h - 0.5, 0.1, c === '#dfe1df' || c === SKIN ? '#b9c4c7' : C.dark, it('EBoxDoor')).bx(-w * 0.2, h - 0.75, 0.68, 0.6, 0.2, 0.08, led, lit('Led')).bx(w * 0.24, h * 0.36, 0.72, 0.22, 0.9, 0.16, C.dark === c ? GR : C.dark, it('Handle')); if (up) M.bx(0, h, 0.24, 0.8, up, 0.36, C.dark, it('Conduit')); });
  /** Решётка: рама и три ламели; на стене и на потолке (top — плоскость потолка). */
  const vent = (face, at, a, yy, { w = 4, h = 2.2, c = C.dark, k = GR } = {}) => M.on(face, at, a, yy, () => { M.bx(0, 0, 0.1, w, h, 0.24, c, it('Vent')); for (let i = 0; i < 3; i++) M.bx(0, h * (0.14 + i * 0.27), 0.2, w - 0.6, h * 0.14, 0.18, k, it('VentSlat')); });
  const cvent = (x, top, z, { s = 4, c = C.dark, k = GR } = {}) => { M.bx(x, top - 0.24, z, s, 0.26, s, c, it('CeilVent')); for (let i = -1; i < 2; i++) M.bx(x, top - 0.32, z + i * s * 0.26, s - 0.8, 0.12, s * 0.13, k, it('VentSlat')); };
  /** Дешёвый трап: рама и три прута вдоль. */
  const grate = (x, b, z, yaw, { l = 8, w = 1.6 } = {}) => M.at(x, b, z, yaw, () => { M.box(-l / 2, -0.1, -w / 2, l / 2, 0.05, w / 2, C.dark, it('Drain')); for (const k of [-1, 0, 1]) M.box(-l / 2 + 0.25, -0.05, k * w * 0.27 - 0.12, l / 2 - 0.25, 0.1, k * w * 0.27 + 0.12, GR, it('DrainBar')); });
  /** Круглый слив. */
  const sump = (x, b, z) => { M.cyl('y', x, b, z, 0.8, 0.12, C.dark, it('Drain')).cyl('y', x, b + 0.02, z, 0.5, 0.14, GR, it('Drain')); };
  /** Лоток под потолком (top) вдоль x: кабели по бокам, видно снизу. */
  const lot = (x, top, z, yaw, { l = 20, drop = 1, c = [C.main, C.accent] } = {}) => M.at(x, top - drop, z, yaw, () => { M.bx(0, 0, 0, l, 0.22, 1.3, GR, it('Tray')); c.forEach((q, i) => M.cyl('x', 0, 0.12, (i ? -1 : 1) * 0.8, 0.17, l - 0.6, q, it('Wire'))); const n = Math.max(1, Math.round(l / 20)); for (let i = 0; i <= n; i++) M.bx(-l / 2 + 1 + (l - 2) * i / n, -0.08, 0, 0.3, drop + 0.08, 1.9, C.dark, it('Hanger')); });
  /** Вытяжной шкаф с коробом до потолка (top — высота комнаты). */
  const hood = (x, b, z, yaw, { w = 4, d = 2.8, top = 12 } = {}) => M.at(x, b, z, yaw, () => {
    M.bx(0, 0, 0, w, 3, d, WH, { n: 'FumeHood' }).bx(0, 3, 0, w + 0.1, 0.3, d + 0.1, C.dark, { n: 'FumeTop' }).bx(0, 6.7, 0, w, 1.9, d, WH, { n: 'FumeHood' }).bx(0, 3.3, -d / 2 + 0.22, w - 0.2, 3.4, 0.4, '#c4ced0', { n: 'FumeBack' }); for (const k of [-1, 1]) M.bx(k * (w / 2 - 0.15), 3.3, 0, 0.3, 3.4, d, WH, it('FumeSide'));
    M.bx(0, 4.8, d / 2 - 0.2, w - 0.6, 1.9, 0.1, G, it('FumeSash', { m: 'Glass', t: 0.6 })).bx(0, 6.56, 0, w - 1, 0.16, 0.7, '#ffffff', lit('FumeLamp')).bx(0, 0.4, d / 2, 0.12, 2.3, 0.06, C.dark, it('FumeSeam')).cyl('y', 0, (8.6 + top) / 2, -0.2, 0.7, top - 8.6, GR, it('FumeDuct')).bx(0, 7.2, d / 2, w - 1, 0.7, 0.08, C.main, it('FumeBand')); flasks(0, 3.3, 0, 0);
  });
  /** Медицинская тележка. */
  const trolley = (x, b, z, yaw, { w = 3.6, d = 2, c = C.main } = {}) => M.at(x, b, z, yaw, () => { M.bx(0, 2.7, 0, w, 0.22, d, PL, { n: 'Trolley' }).bx(0, 0.9, 0, w - 0.2, 0.2, d - 0.2, PL, it('Trolley')); for (const k of [-1, 1]) { M.bx(k * (w / 2 - 0.1), 0.6, 0, 0.18, 2.4, d - 0.5, c, it('TrolleyFrame')).cyl('z', k * (w / 2 - 0.3), 0.32, 0, 0.32, d - 0.5, C.dark, it('TrolleyWheel')); } });
  /** Мойка на тумбе (h — верх тумбы). */
  const tap = (x, h, z, yaw) => M.at(x, h, z, yaw, () => { M.bx(0, 0, 0.1, 2.4, 0.06, 1.5, GR, it('Basin')).cyl('y', 0, 0.6, -0.8, 0.12, 1.2, C.dark, it('Tap')).bx(0, 1.1, -0.4, 0.2, 0.2, 1, C.dark, it('Tap')); });
  /** Камера наблюдения. */
  const cam = (face, at, a, yy) => M.on(face, at, a, yy, () => { M.bx(0, 0.2, 0.4, 0.3, 0.3, 0.8, C.dark, it('CameraArm')).bx(0, 0, 1, 0.8, 0.7, 1.4, PL, it('Camera')).cyl('z', 0, 0.35, 1.75, 0.26, 0.2, C.accent, lit('CameraEye')); });
  /** Разъём силовой трассы у пола. */
  const socket = (face, at, a) => M.on(face, at, a, 0, () => { M.bx(0, 0, 0.25, 1.5, 1.5, 0.5, C.dark, it('Socket')).bx(0, 0.95, 0.5, 0.9, 0.22, 0.08, C.main, lit('Led')); });
  /** Голограмма над столом: разрез шахты с ядром. */
  const holo = (x, b, z, k = 1) => M.at(x, b, z, 0, () => { // ядро и перекрытия цветные, белым не засвечивать: иначе видно одно пятно
    M.bx(0, 0.3 * k, 0, 0.8 * k, 3.5 * k, 0.8 * k, C.main, lit('HoloCore')); for (const q of [0.05, 1.35, 2.65, 3.95]) M.bx(0, q * k, 0, 3.4 * k, 0.1, 3 * k, '#7fd8cc', it('HoloFloor', { m: 'Glass', t: 0.45 })); for (const a of [-1, 1]) for (const c of [-1, 1]) M.bx(a * 1.7 * k, 0, c * 1.5 * k, 0.1, 4 * k + 0.05, 0.1, C.main, lit('HoloEdge')); });
  /** Нутро арки: форсунки и тёмная вставка на стойках, x0/x1 — внутренние грани. */
  const nozzles = (x0, x1, z, c = C.dark, g = '#ffffff') => { for (const [x, k] of [[x0, 1], [x1, -1]]) { M.bx(x, 0.8, z, 0.16, 7.2, 0.8, c, it('ArchInset')); for (const q of [2.6, 5.4]) M.bx(x + k * 0.1, q, z, 0.12, 0.5, 0.4, g, lit('Nozzle')); } };
  /** Приёмный шлюз в стекле бокса: k — куда смотрит дверца по x. */
  const pass = (x, b, z, k, g = C.main) => { M.bx(x, b + 3.3, z, 1.5, 1.6, 1.4, PL, it('PassBox')).bx(x + k * 0.76, b + 3.5, z, 0.08, 1.2, 1.05, C.dark, it('PassDoor')).bx(x + k * 0.8, b + 4.55, z, 0.08, 0.14, 0.9, g, lit('Led')); };
  /** Подвод к арке шлюза: два патрубка от перемычки до потолка. */
  const feeds = (x0, x1, y0, y1, z, c = GR) => { for (const x of [x0, x1]) M.cyl('y', x, (y0 + y1) / 2, z, 0.45, y1 - y0, c, it('ArchFeed')).cyl('y', x, y0 + 0.15, z, 0.62, 0.3, C.dark, it('ArchFlange')); };

  // ── лестничные клетки: по два полумарша на этаж, вертикальная полоса света ──
  const flight = (x, b, z, dir, inner, side) => M.at(x, b, z, dir > 0 ? 0 : 180, () => {
    const w = 7.5, n = 7, Lh = Math.hypot(7, 10), pitch = -Math.atan2(7, 10) * 180 / Math.PI, q = inner * (w / 2 + 0.2);
    for (let i = 0; i < n; i++) M.box(-w / 2, i + 0.55, i * 10 / n, w / 2, i + 1 - (i === n - 1 ? 0.03 : 0), (i + 1) * 10 / n + 0.12, C.mid, { n: 'Step', col: false });
    for (const i of [0, n - 1]) M.box(-w / 2 + 0.05, i + 0.7, i * 10 / n - 0.05, w / 2 - 0.05, i + (i ? 1 : 1.03), i * 10 / n + 0.26, WH, it('Nosing'));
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
    M.text('n', 11.2, 5.4, 15.46, 6.4, 5, '73', C.dark); M.hatch('e', -15.46, 7.4, 13.4, 3, 5.4, { c: C.dark, step: 1.6 });
    M.crate(-11.4, 0, 13.7, 180, { w: 5, h: 4, n: '' }); M.barrier(-10.6, 0, -4.6, 90, { l: 7, hc: C.main });
  });

  // ── 1 этаж ──
  M.in('Lobby', () => {
    M.rbox(-8, 0, 29, 8, 3.4, 33.6, 1.8, WH, 'y', { n: 'Reception' }); M.rbox(-8.3, 3.4, 28.7, 8.3, 3.8, 33.9, 1.9, C.dark, 'y', { n: 'ReceptionTop' });
    M.box(-7, 0, 25.4, 7, 9.6, 26.6, C.dark, { n: 'Screen' }); M.text('s', 0, 6.2, 26.64, 12, 5.6, '73', C.main); M.text('s', 0, 2.2, 26.64, 11, 1.4, 'CLOSED LABORATORY', C.light, { f: 'wide' }); M.neon(-7, 9.6, 25.8, 7, 9.9, 26.2, '#ffffff', 0.6, 14);
    M.column(-12, 0, 27, { band: C.dark, n: '1' }).column(12, 0, 27, { band: C.dark, n: '1' });
    M.bench(-12.4, 0, 47.2, 0, { w: 6, c: C.dark }); M.crate(12.6, 0, 46.8, 180, { w: 4, n: '04' });
    M.paint(-6.6, 36.4, 6.6, 49.4, 0, C.dark); M.hatch('u', 0, 0.09, 38.4, 13, 3, { c: C.main, step: 2 }); M.chevron('u', 0, 0.09, 44.6, 5, C.main, 0, 2); M.paint(-15.4, 34.6, 15.4, 35.4, 0, C.main);
    M.dots('e', -15.46, 7.2, 24, 10, 6, { c: C.dark, step: 1.4, r: 0.22 });
  });
  M.in('Receiving', () => {
    M.rover(-40, 0, 31, 0, { n: '73' }); M.container(-29, 0, 45.4, 0, { l: 12, h: 8, d: 5.4, n: '209', hatch: false }); M.shelf(-35, 0, 18.2, 0, { w: 10 });
    M.crate(-55, 0, 46.6, 180, { w: 5, h: 4, n: '' }).crate(-49.4, 0, 46.4, 180, { w: 4, n: '12' }).stack(-27, 0, 21, 0, {}).crate(-19, 0, 31, 270, { w: 5, h: 4, n: '14' }).barrier(-50, 0, 24, 0, { l: 7, hc: C.main, bg: C.dark });
    M.paint(-59.4, 25, -48, 43, 0, C.dark); M.hatch('u', -54, 0.09, 34, 10, 17, { c: C.main, step: 3 }); M.paint(-47, 38.8, -16.6, 40.8, 0, C.main); M.box(-59.4, 10.2, 27.4, -16.6, 11.4, 28.6, C.main, { n: 'CraneBeam', col: false }); M.box(-36, 9.2, 26.4, -32, 10.2, 29.6, C.dark, { n: 'CraneCart', col: false });
    M.text('n', -44, 7.8, 49.46, 13, 5, 'R-01', C.dark); M.hatch('n', -55, 7.8, 49.46, 6, 5, { c: C.dark, step: 2 });
  });
  M.in('Climate', () => {
    for (const z of [-13, -2, 9]) M.cyl('x', -58.6, 6, z, 4, 1.8, C.dark, { n: 'FanHousing' }).cyl('x', -57.6, 6, z, 3.4, 0.3, C.main, { n: 'Fan' }).cyl('x', -57.4, 6, z, 0.9, 0.8, C.dark, { n: 'FanHub' }).box(-57.5, 5.7, z - 3.3, -57.3, 6.3, z + 3.3, C.dark, { n: 'FanBlade', col: false }).box(-57.52, 2.7, z - 0.3, -57.32, 9.3, z + 0.3, C.dark, { n: 'FanBlade', col: false });
    M.htank(-49, 0, -4, 90, { l: 15, r: 2.9, c: C.main, band: '#59666f' }); M.duct(-52.6, 9, -3.2, 90, { l: 34, w: 3.6, h: 2.6 }); M.pipe([[-43, 10.4, -24], [-43, 10.4, 14]], 0.7, C.main, { flange: 10 });
    M.crate(-54, 0, 13.4, 180, { w: 4.6, h: 4, n: '' }); M.neon(-59.5, 0.8, -25, -59.2, 1, 15, C.main, 0); M.light([-57, 1.4, -20], [-57, 1.4, 12], C.main, 0.9, 12); M.hatch('u', -50, 0.05, -20.6, 9, 4, { c: C.main, step: 2 });
    M.text('w', -40.54, 6.4, 5, 9, 4.6, 'AIR', C.main, { f: 'wide' });
  });
  M.in('Quarantine', () => {
    cell(-39.4, -14, -31.4, -4, 0, { gaps: { e: [-11.5, -6.5] }, glow: '#9dffee' }); cell(-39.4, 2, -31.4, 12, 0, { gaps: { e: [4.5, 9.5] }, glow: '#9dffee' }); cell(-24.6, -9.5, -16.6, 2.5, 0, { gaps: { w: [-6, -1] }, glow: C.accent, i: 1.6 });
    M.pod(-36, 0, -9, 0, { l: 7, glow: C.main }); M.pod(-36, 0, 7, 0, { l: 7, glow: C.main }); M.pod(-20, 0, -3.5, 0, { l: 7, glow: C.accent });
    M.part('b', [-18.1, 3.2, -3.5], [0.4, 4.4, 6], '#dfe1df', { r: [0, 0, -14], n: 'PodLid' });
    M.paint(-30.4, -25.4, -29.6, 15.4, 0, C.main); M.paint(-26.4, -25.4, -25.6, 15.4, 0, C.main); M.hatch('u', -28, 0.05, -12, 3, 18, { c: C.main, step: 3 });
    M.text('w', -16.54, 6, -18, 9, 5.4, 'Q-02', C.dark); M.crate(-19, 0, -23, 0, { w: 4, n: '!', tc: C.accent }).barrier(-34.4, 0, -16.8, 0, { l: 5, hc: C.accent }); M.hatch('e', -39.46, 6, 14, 3, 6, { c: C.dark, step: 1.5 });
  });
  M.in('Samples', () => {
    M.lockers(-28, 0, -48.2, 0, { n: 8, h: 9, door: '#7fb8ff', k: 2 }); M.shelf(-31, 0, -40.6, 0, { w: 11, c: C.cobalt, h: 8.4 }); M.crate(-21, 0, -31, 0, { w: 5, h: 4, n: '−80' });
    M.box(-38.4, 9.2, -49.5, -17.6, 10, -46.95, '#dfe9f0', { n: 'FreezerHood', col: false }); for (const x of [-34, -28, -22]) M.neon(x - 1.8, 9.45, -46.98, x + 1.8, 9.75, -46.8, '#a9d2ff', 0.5, 12); M.text('w', -16.54, 8, -31, 7, 4, 'K-05', C.cobalt); M.hatch('u', -28, 0.05, -29.5, 9, 3, { c: C.cobalt, step: 2 });
  });
  M.in('Cryo', () => {
    for (const x of [-9.8, -5.6, 5.6, 9.8]) M.pod(x, 0, -44.7, 0, { l: 7, glow: '#ff9cc8', c: '#e6c3d2' }); for (const x of [2, 8]) M.pod(x, 0, -23.5, 0, { l: 7, glow: '#ff9cc8', c: '#e6c3d2' });
    M.cyl('y', 0, 1.2, -38.4, 4.4, 2.4, C.dark, { n: 'CryoBase' }).cyl('y', 0, 6, -38.4, 3.3, 7.4, '#ffb7d2', { n: 'CryoGlass', m: 'Glass', t: 0.55, sh: false }).cyl('y', 0, 6, -38.4, 1.5, 7.2, '#ff6fa5', { n: 'CryoCore', m: 'Neon' }).cyl('y', 0, 10.8, -38.4, 4.4, 2.4, C.dark, { n: 'CryoCap' }); M.light([0, 3, -37], [0, 9, -37], '#ff5f9d', 2.2, 24);
    M.pipe([[-15, 10.6, -48], [15, 10.6, -48]], 0.7, C.dark, { flange: 10, fc: C.accent }); M.bx(0, 0, -47.8, 6, 9, 3, '#3a1a2a', { n: 'CryoCabinet' }); M.text('e', -15.46, 7.2, -28, 13, 6.4, 'CRYO', '#5a0c2f'); M.hatch('u', -10, 0.05, -21, 8, 5, { c: '#5a0c2f', step: 2 }); M.crate(-13, 0, -33, 90, { w: 4, n: '0K', c: '#e6c3d2' });
  });
  M.in('Power', () => {
    M.htank(39, 0, -31, 0, { l: 13, r: 3.6, c: C.main }); M.tank(25.5, 0, -44, { r: 4.4, h: 9.4, c: WH, n: '01', leg: 1 }); M.tank(55, 0, -26, { r: 3.4, h: 10.5, c: C.main, leg: 1 });
    racks(57.3, 0, -41.4, 270, { n: 4, led: C.accent }); M.pipe([[25.5, 10.4, -43], [25.5, 10.4, -20], [59.5, 10.4, -20]], 0.8, C.main, { flange: 8 }); M.pipe([[33, 4.6, -31], [22, 4.6, -31], [22, 0, -31]], 0.8, C.light);
    M.barrier(40, 0, -40.4, 0, { l: 10, hc: C.main, bg: C.dark }); M.crate(51.6, 0, -37, 90, { w: 4, n: '16' }); M.hatch('u', 42, 0.05, -45, 15, 8, { c: C.main, step: 3 });
    M.text('n', 39, 8, -16.54, 11, 5, 'E-7', C.main); M.text('e', 16.54, 8.2, -45, 6, 5, '7', C.main); M.neon(33, 7.9, -31.3, 45, 8.2, -30.7, '#c9fff6', 0.9, 16);
  });
  M.in('WetLab', () => {
    M.table(24, 0, 6, 90, { w: 13, d: 4 }); M.table(32.6, 0, -5, 90, { w: 12, d: 4 }); M.lockers(38.4, 0, -9, 270, { n: 4, h: 8 });
    M.console(19.6, 0, -13.6, 0, { w: 5, screen: C.main }); M.dots('u', 34, 0.05, 8, 7, 7, { c: C.main, step: 1.7, r: 0.26 }); M.text('n', 25, 7.7, 15.46, 9, 5, 'W-03', C.dark); M.paint(27.4, -15.4, 28.6, 15.4, 0, C.main);
  });
  M.in('Airlock', () => {
    for (const z of [-9, 15]) { M.bx(42.2, 0, z, 2.2, 10, 1.6, WH, { n: 'Arch' }).bx(57.8, 0, z, 2.2, 10, 1.6, WH, { n: 'Arch' }).box(41.1, 8.8, z - 0.8, 58.9, 10.4, z + 0.8, WH, { n: 'Arch' }); M.neon(43.6, 8.5, z - 0.3, 56.4, 8.8, z + 0.3, z < 0 ? C.accent : '#ffffff', 1.3, 15); M.hatch('u', 50, 0.05, z, 12, 3, { c: C.main, step: 2 }); }
    M.crate(44, 0, -1, 90, { w: 5, h: 4, n: '31' }).crate(56.6, 0, 11, 0, { w: 4.4, h: 4, n: '32' }).container(50, 0, 5.4, 0, { l: 8, h: 7, d: 4, n: 'X7', tc: C.accent, hatch: false }); M.lockers(57.8, 0, 20.4, 270, { n: 3, door: C.main }); M.text('e', 40.54, 7.6, 18.6, 9, 4.6, 'EAST', C.main, { f: 'wide' }); M.paint(53, -5.6, 59.4, 5.6, 0, C.dark); M.chevron('u', 56, 0.09, 0, 5, C.accent, 90, 1);
  });
  M.in('Decon', () => {
    for (const x of [22, 28, 34]) M.box(x - 0.3, 0, 45, x + 0.3, 8, 49.5, WH, { n: 'Stall' }); for (const x of [19, 25, 31, 37]) { M.cyl('y', x, 9, 47.4, 1.1, 0.5, C.dark, { n: 'Shower', col: false }); M.neon(x - 1.6, 9.3, 49, x + 1.6, 9.6, 49.3, '#ffffff', x === 25 || x === 31 ? 0.9 : 0, 12); }
    for (const z of [23, 35]) { M.bx(22, 0, z, 1.8, 9.6, 1.4, C.main, { n: 'Arch' }).bx(34, 0, z, 1.8, 9.6, 1.4, C.main, { n: 'Arch' }).box(21.1, 8.6, z - 0.7, 34.9, 10, z + 0.7, C.main, { n: 'Arch' }); M.neon(23.4, 8.3, z - 0.25, 32.6, 8.6, z + 0.25, '#ffffff', 0.7, 13); }
    M.lockers(38.1, 0, 22.2, 270, { n: 2, w: 2.2, h: 7.6, d: 2.8 }); M.bench(28, 0, 41.6, 0, { w: 9, c: C.main }); M.barrier(31, 0, 26.6, 90, { l: 5.4, h: 7, hc: C.main, bg: C.dark }); M.hatch('u', 28, 0.05, 27.4, 14, 2, { c: C.main, step: 2 }); M.text('e', 16.54, 7.6, 31.9, 6.4, 3.6, 'DECON', C.dark); // в просвете между аркой и барьером: D-04 стоял за стойкой и повторял подпись двери
  });

  // ── проработка: 1 этаж ──
  M.in('Shaft', () => {
    // цоколь ядра и разъёмы, куда приходят трассы с пола
    for (let k = 0; k < 4; k++) M.at(0, 0, 0, k * 90, () => M.bx(0, 0.4, 6, 6, 1.7, 0.24, C.dark, it('BasePanel')).bx(2, 1.45, 6.1, 1.3, 0.3, 0.12, k % 2 ? C.accent : '#ffffff', lit('Led')));
    socket('e', -15.5, 12.5); socket('n', 15.5, -7.5); socket('w', 15.5, 9.5); socket('s', -15.5, 4); socket('e', -15.5, -10);
    M.risers('w', 15.5, -13.7, 0, { h: 40, c: [C.main, SKIN, C.dark] }); M.spool(12.4, 0, -12.6, 0, { r: 1.8, w: 2 }); M.console(14, 0, 4.6, 270, { w: 5, screen: C.main, i: 0 });
    M.extinguisher('e', -15.5, 14, 15.6); vent('s', 9.1, 4, 15.8, { w: 3.6, h: 1 }); ebox('s', -15.5, -6, 31.2, { up: 5 });
  });
  for (const [g, f, w, x0, x1, z, k, c, tc, s] of [['StairA', 'n', 'w', -56.6, -40.5, -26.5, -1, C.main, C.main, 'A-73'], ['StairB', 's', 'e', 56.4, 40.5, 26.5, 1, C.accent, C.dark, 'B-73']]) M.in(g, () => {
    const q = (d) => z + k * d; M.risers(f, z, x0, 0, { h: 40, n: 2, r: 0.3, c: [c, C.mid] }); M.extinguisher(w, x1, q(9.8)); ebox(w, x1, q(13.2), 3, { c: SKIN }); vent(w, x1, q(11.5), 17.4, { w: 5, h: 2.4 });
    M.mark(f, (x0 < 0 ? -1 : 1) * 50, 10.6, z + k * 0.04, { w: 5.4, h: 1.8, s, v: 2, c: tc });
  });
  M.in('Lobby', () => {
    // стойка: рабочие места, подсветка, табличка
    M.monitor(-7, 3.8, 31, 168, { w: 1.8 }); M.trinkets(5.4, 3.8, 32.2, 180, { w: 3.4, d: 1, n: 2 }); M.bx(0, 0.5, 33.6, 11.6, 0.22, 0.12, C.main, lit('DeskGlow')); M.mark('s', -3.6, 2, 33.64, { w: 4.2, h: 1.5, s: 'DESK-1', v: 1 });
    M.screen('n', 25.4, 0, 3.8, { w: 8, h: 4.2, v: 2 }); M.screen('w', 15.5, 30.6, 4.2, { w: 6.2, h: 3.8, v: 1 }); M.dispenser(-12.4, 0, 18.1, 0, { c: WH, glow: '#dffbf6', i: 0 });
    for (const x of [-8, 8]) { const k = Math.sign(x); M.bx(x, 0, 45, 0.8, 6.4, 2.4, WH, { n: 'ScanPost' }).bx(x - k * 0.4, 0.8, 45, 0.1, 5, 0.4, C.main, lit('ScanGlow')).bx(x, 0, 45, 1.1, 0.5, 2.7, C.dark, it('ScanFoot')).bx(x, 6.3, 45, 1, 0.4, 2.6, C.dark, it('ScanCap')).bx(x + k * 0.4, 1.1, 45, 0.12, 2.6, 1.7, C.mid, it('ScanDoor')); M.text(x > 0 ? 'e' : 'w', x + k * 0.43, 5, 45, 1.9, 1.7, x > 0 ? 'B' : 'A', C.dark); }
    M.hang(0, 12, 41, 0, { s: 'SHAFT', w: 7.6 }); cvent(0, 12, 21.4); grate(0, 0.06, 48.2, 0, { l: 12.4 });
  });
  M.in('Receiving', () => {
    // приёмный стол у ворот, тележка с пробами под краном
    M.console(-54.6, 0, 18.2, 0, { w: 6, screen: C.main, i: 0 }); M.screen('s', 16.5, -54.6, 6.2, { w: 6, h: 3.2, v: 1 }); M.chair(-54.6, 0, 21, 180); M.mark('s', -54.6, 10.4, 16.54, { w: 5, h: 1.4, s: 'INTAKE', v: 2 });
    M.cart(-28.4, 0, 35, 0, { load: false }); dewar(-29.4, 1.1, 35, { r: 0.95, h: 2.9 }); dewar(-27, 1.1, 35, { r: 0.95, h: 2.9, k: C.accent });
    for (const x of [-52, -40, -24]) M.bx(x, 11.4, 28, 0.4, 0.6, 1.2, C.dark, it('Hanger')); M.bx(-34, 7.6, 28, 0.16, 1.6, 0.16, C.dark, it('CraneCable')).bx(-34, 6.9, 28, 1.2, 0.8, 0.7, C.main, it('CraneHook'));
    M.risers('n', 49.5, -19.6, 0, { h: 12, c: [C.main, WH, C.dark] }); vent('w', -16.5, 23, 8.2, { w: 5.4, h: 2.2 });
  });
  M.in('Climate', () => {
    for (const z of [-18, -5, 8]) M.hanger(-43, 10.4, z, 12, { r: 0.7, ax: 'z' }); for (const z of [-7.5, 3.5]) M.risers('e', -59.5, z, 0, { h: 12, n: 2, c: [C.main, C.mid] });
    M.pipe([[-49, 3.9, 4], [-49, 3.9, 7.8], [-49, 0, 7.8]], 0.6, C.main); wheel('s', 8.3, -49, 2.4);
    M.bay('w', -40.5, -10.4, 2.4, { w: 7.4, h: 5.6, c: C.graph, trim: C.dark, v: 2 }); ebox('w', -40.5, -4, 3, { c: C.mid, up: 5.4 }); M.mark('w', -40.54, 9.2, -10.4, { w: 4.6, h: 1.4, s: 'HEPA-4', v: 1, c: C.main });
    vent('n', 15.5, -54.4, 6.4, { w: 6, h: 3 }); M.extinguisher('s', -25.5, -43); grate(-45, 0, -4, 90, { l: 14 });
  });
  M.in('Quarantine', () => {
    // боксы: капельница, монитор, приёмный шлюз в стекле, фильтр на крыше
    iv(-33, 0, -5.5); vital(-33, 0, -12.2, 90); pass(-31.5, 0, -5.45, 1); iv(-33, 0, 10.4); vital(-33, 0, 3.9, 90); pass(-31.5, 0, 10.4, 1); iv(-23, 0, 1, 180, C.accent); vital(-23, 0, -7.9, 270, C.accent); pass(-24.5, 0, 0.55, -1, C.accent);
    for (const [x, z] of [[-37, -9], [-37, 7], [-19, -3.5]]) M.bx(x, 11, z, 2.6, 1, 3.4, C.mid, it('HepaBox')); M.text('e', -31.17, 10.36, -9, 4, 1.1, 'Q-A', C.dark).text('e', -31.17, 10.36, 7, 4, 1.1, 'Q-B', C.dark).text('w', -24.83, 10.36, -3.5, 4, 1.1, 'Q-C', C.accent);
    for (const [f, a, b, c] of [['s', -20, 9.75, 16.52], ['n', -20, 10.75, 15.48]]) M.text(f, a, b, c, 6, 1.4, 'Q-02', C.dark); M.text('e', -15.48, 9.75, 8, 6, 1.4, 'Q-02', C.dark).text('w', -16.52, 10.75, 8, 6, 1.4, 'Q-02', C.dark); // надпись целиком на своём поле: у общей подписи двери пояс стены шёл поперёк букв
    M.niche('s', -25.5, -35.4, 0.3, { w: 7.5, h: 7.9, c: WH, back: C.graph }); M.on('s', -25.3, -35.4, 0.7, () => { // полка с масками и пакетами; костюмы висят в шлюзе и дезактивации
      for (const q of [2.3, 4.7]) M.bx(0, q, 0.45, 6.6, 0.2, 0.9, C.mid, it('MaskShelf')); for (const x of [-2.1, 0, 2.1]) M.ball(x, 5.5, 0.5, 0.62, x ? PL : C.main, it('Mask')).bx(x, 5.2, 0.95, 0.9, 0.44, 0.3, C.dark, it('MaskVisor')); [[-2, 1.7, C.main], [0.1, 1.3, PL], [2.1, 1.6, C.main]].forEach(([x, h, c]) => M.bx(x, 2.5, 0.45, 1.7, h, 0.8, c, it('SuitPack'))); M.bx(-1.4, 0, 0.5, 3, 1.7, 0.9, PL, it('SuitBin')).bx(1.9, 0, 0.5, 2.4, 1.3, 0.9, C.accent, it('SuitBin'));
    }); M.mark('s', -35.4, 8.86, -25.46, { w: 4, h: 1.1, s: 'PPE-2', v: 1 });
    M.cyl('z', -37, 11.5, -1, 0.36, 12.6, C.main, it('HepaPipe')); for (const z of [-5.4, 3.4]) M.cyl('z', -37, 11.5, z, 0.5, 0.5, C.dark, it('PipeClamp')).bx(-37, 11.8, z, 0.24, 0.25, 0.24, C.dark, it('Hanger'));
  });
  M.in('Samples', () => {
    // азотный пост: сосуды у торца стеллажа, коллектор, испаритель над ними
    for (const z of [-42.6, -40.1, -37.6]) { dewar(-38, 0, z, { h: 5, k: C.cobalt }); M.cyl('y', -38.8, 5.6, z, 0.12, 1.4, C.dark, it('Hose')); } M.pipe([[-39, 6.2, -44.6], [-39, 6.2, -36.6]], 0.24, C.cobalt); M.risers('e', -39.5, -45.4, 0, { h: 12, n: 2, c: [C.cobalt, '#7d94a8'] });
    M.on('e', -39.5, -40, 8.4, () => { M.bx(0, 0, 0.95, 7, 2.7, 1.9, '#dfe9f0', it('Cooler')).bx(0, -0.16, 0.95, 7.2, 0.2, 2.1, C.dark, it('CoolerTray')); for (const k of [-1, 1]) M.cyl('z', k * 1.7, 1.4, 1.9, 1.05, 0.16, C.dark, it('CoolerFan')).cyl('z', k * 1.7, 1.4, 2, 0.35, 0.1, '#7fb8ff', it('CoolerFan')); });
    M.screen('n', -26.5, -36.6, 4.2, { w: 4.4, h: 3, c: '#7fb8ff', v: 0 }); M.mark('n', -36.6, 8.4, -26.54, { w: 4.4, h: 1.5, s: '-196 C', v: 1, c: C.cobalt }); grate(-31, 0, -37.8, 0, { l: 10 });
  });
  M.in('Cryo', () => {
    const PK2 = '#ff9cc8', DK = '#5a0f42';
    // питание капсул: стояки к общей трубе, силовой шкаф за колонной
    for (const x of [-9.8, -5.6, 5.6, 9.8]) M.cyl('y', x + 1.2, 7, -48.7, 0.16, 6.8, PK2, it('Hose')); for (const x of [-13, 13]) M.hanger(x, 10.6, -48, 12, { r: 0.7 }); for (const x of [-1.8, 1.8]) M.cyl('y', x, 9.7, -48, 0.4, 1.6, DK, it('Riser'));
    M.screen('s', -46.3, 0, 5, { w: 4.8, h: 2.8, c: PK2 }); vent('s', -46.3, 0, 1.2, { w: 4.6, h: 2.4, c: '#1c0d15', k: '#8f5a74' }); for (const a of [-1, 1]) for (const b of [-1, 1]) M.cyl('y', a * 2.55, 6, -38.4 + b * 2.55, 0.24, 7.4, C.dark, it('CryoRib'));
    ['01', '02', '03', '04'].forEach((s, i) => M.text('u', [-9.8, -5.6, 5.6, 9.8][i], 0.05, -40, 2.6, 1.7, s, DK)); vital(5, 0, -27.2, 0, '#c94a7c'); M.paint(-0.5, -34, 0.5, -28.4, 0, DK).paint(-0.5, -29.4, 7.4, -28.4, 0, DK, { up: 0.07 });
    ebox('w', 15.5, -23.4, 3.4, { c: '#e6c3d2', led: PK2, up: 5 }); M.risers('w', 15.5, -19.6, 0, { h: 12, c: [PK2, DK, '#e6c3d2'] }); M.mark('w', 15.46, 6, -27, { w: 3.6, h: 1.8, s: 'C-173', v: 3, c: DK });
  });
  M.in('Power', () => {
    // распредщит под «E-7»: четыре ячейки с приборами и изоляторами
    M.at(38.8, 0, -17.8, 180, () => { M.bx(0, 0.3, 0, 11.2, 4.1, 2.2, WH, { n: 'Switchgear' }).bx(0, 0, 0, 10.9, 0.3, 2, C.dark, it('SwitchgearBase')); for (let i = 0; i < 4; i++) { const q = (i - 1.5) * 2.8; M.cyl('y', q, 4.7, 0, 0.26, 0.7, C.dark, it('Insulator')); if (i === 1) continue; /* вскрытая ячейка: см. «ремонт у распредщита» */ M.bx(q, 0.6, 1.1, 2.4, 3.5, 0.12, i === 2 ? C.main : '#c4ced0', it('SwitchDoor')).cyl('z', q - 0.5, 3.3, 1.2, 0.46, 0.12, C.dark, it('Meter')).cyl('z', q - 0.5, 3.3, 1.24, 0.34, 0.12, PL, it('Meter')).bx(q - 0.5, 3.3, 1.3, 0.08, 0.28, 0.06, C.accent, it('Meter')).bx(q + 0.6, 3.2, 1.18, 0.5, 0.2, 0.08, C.main, lit('Led')); } M.bx(0, 5.02, 0, 10.6, 0.26, 0.5, C.main, it('Busbar'));
      // торцы в краске с буквами HV (от дверей щит виден только сбоку), над дверцами световая полка
      for (const [f, k] of [['e', 1], ['w', -1]]) { M.bx(k * 5.68, 0.3, 0, 0.2, 4.1, 2.3, C.main, it('SwitchgearSide')).bx(k * 5.8, 0.6, 0, 0.1, 1.2, 1.7, C.dark, it('SwitchgearVent')); M.text(f, k * 5.8, 3, 0, 2, 1.7, 'HV', C.dark); }
      M.bx(0, 4.4, 1.25, 11.2, 0.3, 0.9, C.dark, it('SwitchgearShelf')).bx(0, 4.3, 1.3, 10.6, 0.12, 0.5, '#ffffff', lit('SwitchgearLamp')); M.light([-4, 4, 2.4], [4, 4, 2.4], '#ffffff', 0.8, 13); });
    M.mark('e', 16.54, 8.6, -26, { w: 4.4, h: 1.5, s: 'VOLT', v: 4, c: C.main }); M.extinguisher('e', 16.5, -26); wheel('s', -30.25, 22, 2.6);
    M.risers('s', -49.5, 31, 0, { h: 12, c: [C.main, WH, C.dark] }); ebox('s', -49.5, 53.6, 3.4, { w: 3, up: 5 }); for (const x of [34, 50]) M.hanger(x, 10.4, -20, 12, { r: 0.8 }); M.hanger(25.5, 10.4, -29, 12, { r: 0.8, ax: 'z' });
    lot(43.4, 12, -38.6, 0, { l: 28 }); M.cyl('y', 56.6, 10, -37.8, 0.17, 2, C.main, it('CableDrop')).cyl('y', 56.6, 10, -39.4, 0.17, 2, C.accent, it('CableDrop'));
    for (const q of [3.4, 8.4]) M.bx(20.85, q, -44, 0.9, 0.24, 1.8, C.dark, it('LadderClamp'));
  });
  M.in('WetLab', () => {
    // два рабочих стола: приборы вместо коробок, мостик с реактивами, вытяжной шкаф
    fuge(24.2, 3, 0.9, 270); ana(24.4, 3, 3.5, 270); gantry(24, 3, 7.3, 90, { w: 4.4 }); tubes(23.4, 3, 7.3, 90, [C.main, PL, C.accent]); scope(23.6, 3, 11, 270); M.chair(20.4, 0, 10.4, 90, { c: C.main });
    scope(33.2, 3, -1, 90); ana(32.6, 3, -4.4, 90, C.main, '#d9fff8'); flasks(32.6, 3, -7.2, 90); M.monitor(32.2, 3, -9.4, 90); M.chair(36.2, 0, -3.6, 270, { c: C.main });
    hood(35.1, 0, -14.1, 0); M.wallshelf('w', 39.5, -0.6, 4.6, { w: 5, c: C.graph }); M.extinguisher('n', 15.5, 18.4); M.mark('s', 19.6, 7.6, -15.46, { w: 4.4, h: 1.8, s: 'W-03-A', v: 0 }); grate(20, 0, 4.6, 90, { l: 7 });
  });
  M.in('Airlock', () => {
    for (const z of [-9, 15]) { nozzles(43.3, 56.7, z, C.dark, z < 0 ? C.accent : C.main); for (const [f, k] of [['s', 1], ['n', -1]]) M.on(f, z + k * 0.8, 50, 0, () => board(6.4, 8.98, 0.05, 1.24, z < 0 ? 'LOCK A' : 'LOCK B')); }
    // пост шлюза: экран давления, щиток, костюмы, баллоны с воздухом
    M.screen('e', 40.5, -3.6, 4.4, { w: 4.8, h: 3.2, v: 2 }); M.mark('e', 40.54, 8.8, -3.6, { w: 4.4, h: 1.5, s: 'P 1.2', v: 3, c: C.main }); ebox('e', 40.5, 1.6, 3.2, { up: 5.2 }); suits('e', 40.5, -12.9, 0.7, { n: 2 }); M.bottles(58.3, 0, -12.9, 270, { n: 3, c: [C.main, WH, C.accent] });
    vent('n', 25.5, 43.2, 8.2, { w: 4, h: 2.2 }); for (const z of [-9, 15]) feeds(44.6, 55.4, 10.4, 12, z); grate(50, 0, -12.6, 0, { l: 10 });
  });
  M.in('Decon', () => {
    // душевые: общая труба, стояки, вентили, сливы
    M.pipe([[17, 11.2, 47.4], [39, 11.2, 47.4]], 0.28, C.main); for (const x of [22, 34]) M.hanger(x, 11.2, 47.4, 12, { r: 0.28 }); for (const x of [19, 25, 31, 37]) { M.cyl('y', x, 10.2, 47.4, 0.18, 2, C.dark, it('ShowerPipe')).bx(x, 3.2, 49.4, 1, 1.7, 0.3, C.dark, it('ShowerPanel')).cyl('z', x, 4.3, 49.2, 0.34, 0.2, C.accent, it('Valve')); sump(x, 0, 47.2); } for (const x of [22, 28, 34]) M.bx(x, 0, 45, 0.9, 8.1, 0.3, C.dark, it('StallPost'));
    nozzles(22.9, 33.1, 23, C.dark); nozzles(22.9, 33.1, 35, C.dark); for (const [z, s] of [[22.3, 'WASH 1'], [34.3, 'WASH 2']]) M.on('n', z, 28, 0, () => board(6.4, 8.68, 0.05, 1.24, s));
    M.niche('w', 39.5, 38.4, 0.3, { w: 7.7, h: 7.9, c: WH, back: C.graph }); suits('w', 39.3, 38.4, 0.7, { n: 3 }); M.mark('w', 39.46, 9.4, 38.4, { w: 4.6, h: 1.5, s: 'SUIT-4', v: 4 }); bin(24.4, 0, 17.9, 0); bin(27, 0, 17.9, 0, C.accent); M.screen('s', 16.5, 25.7, 5.6, { w: 5.4, h: 3, v: 1 }); cvent(28, 12, 29); grate(25, 0, 31, 0, { l: 8 });
  });

  // ── 2 этаж ──
  M.in('Servers', () => {
    for (const z of [-19, -9.6]) racks(-36, y, z, 0, { n: 5, w: 3.8, both: true }); racks(-57.8, y, -13.6, 90, { n: 3 }); M.text('n', -57.8, y + 6.6, -18.74, 2.8, 2.8, 'C', C.main);
    M.neon(-59.4, y + 0.8, -25, -59.1, y + 1, -1, C.main, 0); M.light([-58, y + 1.5, -22], [-58, y + 1.5, -4], C.main, 1, 14); M.neon(-45, y - 0.1, -14.6, -27, y + 0.12, -14.2, C.main, 0); M.light([-43, y + 1, -14.4], [-28, y + 1, -14.4], C.main, 1.1, 13);
    M.text('w', -16.54, y + 7, -18, 9, 5, 'SRV', C.main); M.duct(-38, y + 9.4, -23.6, 0, { l: 40 }); M.crate(-20, y, -14.6, 0, { w: 4, n: '' });
  });
  M.in('GlassWay', () => {
    // два бокса поперёк коридора; проходы смещены, полосы на полу ведут точно в проёмы
    cell(-51.5, 0.5, -43.5, 15.5, y, { sides: 'we', gaps: { w: [2, 8], e: [8, 14] }, glow: '#a8fff0', i: 1.2 }); cell(-39.5, 0.5, -31.5, 15.5, y, { sides: 'we', gaps: { w: [8, 14], e: [5, 11] }, glow: '#a8fff0', i: 1.2 });
    M.pod(-49, y, 11.7, 0, { l: 6.2, glow: C.main }); M.lockers(-35.9, y, 1.9, 0, { n: 2, h: 6 });
    M.paint(-59.4, 3.6, -51.7, 6.4, y, C.accent); M.paint(-43.3, 9.6, -39.7, 12.4, y, C.accent); M.paint(-31.3, 6.6, -16.6, 9.4, y, C.accent); for (const [x, z] of [[-54.2, 5], [-41.5, 11], [-26.6, 8]]) M.chevron('u', x, y + 0.09, z, 2.6, C.dark, 90, 1); M.crate(-56.6, y, 2.2, 0, { w: 4.4, h: 4, n: '21' }).barrier(-21.5, y, 12.6, 0, { l: 6, hc: C.main });
    M.text('s', -47.5, y + 8, 0.54, 6.6, 2.2, 'BOX-1', C.dark); M.text('s', -35.5, y + 8, 0.54, 6.6, 2.2, 'BOX-2', C.dark);
  });
  M.in('Archive', () => { for (const z of [-47, -41.4, -35.8]) M.shelf(-31, y, z, 0, { w: 11, h: 9 }); M.crate(-20, y, -47, 0, { w: 4.6, h: 4, n: 'A' }); M.text('w', -16.54, y + 7, -33, 7, 4.4, 'A-08', C.main); M.paint(-23.4, -49.4, -22.6, -26.6, y, C.main); });
  M.in('Observe', () => {
    M.console(-2, y, -19.8, 180, { w: 8, screen: C.main }).console(8, y, -19.8, 180, { w: 8, screen: C.main }); M.rbox(-7, y, -37, 7, y + 3, -30, 2.4, '#4a555d', 'y', { n: 'HoloTable' }); M.rbox(-6, y + 3, -36, 6, y + 3.2, -31, 2, C.main, 'y', { m: 'Neon', n: 'HoloTop', col: false }); M.light([-3, y + 5, -33.5], [3, y + 5, -33.5], C.main, 1.5, 18);
    racks(13.6, y, -43.4, 270, { n: 3 }); M.crate(-12.6, y, -30, 90, { w: 4.4, h: 4, n: '' }).barrier(8, y, -26, 90, { l: 6, c: C.main });
    for (const x of [-8.2, 0, 8.2]) M.cabinet(x, y, -48.1, 0, { w: 7, h: 2.9, d: 2.4, c: WH, k: 1 }); M.text('e', -15.46, y + 7.4, -26, 9, 4, 'O-05', C.main); M.hatch('u', 0, y + 0.05, -26, 12, 2, { c: C.main, step: 2 });
  });
  // пролом: рваный вырез, плита-пандус, обломки, свет сверху
  for (const h of [[31, -43.4, 50, -27.6], [35, -46.4, 45, -43.4], [27.4, -39, 31, -30.6], [39, -27.6, 47, -24.6]]) M.hole(h, 25, 28.5);
  M.in('Collapse', () => {
    const x0 = 28, x1 = 50, th = Math.atan2(14, x1 - x0), deg = th * 180 / Math.PI, cs = Math.cos(th), sn = Math.sin(th), Lr = 14 / sn;
    M.wedge(x0, 14, -41, x1, 28, -30, '+x', C.main, { t: 1, n: 'SlabCollider' });
    const plate = (u0, u1, z0, z1, top, thk, c, m) => { const u = (u0 + u1) / 2, d = top - thk / 2; M.part('b', [x0 + u * cs - d * sn, 14 + u * sn + d * cs, (z0 + z1) / 2], [u1 - u0, thk, z1 - z0], c, { r: [0, 0, deg], n: 'BrokenSlab', col: false, m }); };
    plate(0.4, 8.2, -41, -30, -0.06, 1.5, '#a4b0af', 'Concrete'); plate(8.6, 17.6, -40.6, -30.4, -0.1, 1.5, '#93a09f', 'Concrete'); plate(18, Lr, -41, -30, -0.06, 1.5, '#9eaaa9', 'Concrete');
    plate(0, Lr - 0.2, -41.3, -40.7, 0.1, 2, C.deep); plate(0, Lr - 0.2, -30.3, -29.7, 0.1, 2, C.deep); for (let i = 0; i < 7; i++) plate(1.6 + i * 3.4, 2.8 + i * 3.4, -40.5, -38.9, 0.02, 0.2, C.dark); plate(9, 17, -35.6, -34.8, 0.02, 0.2, C.accent);
    for (const [x, yy, z, s, r, c] of [[29.5, 14.6, -27.4, [7, 1, 4.6], [6, 24, 9], '#c3cecd'], [26, 14.5, -42.8, [5, 0.9, 5], [-8, -20, 6], '#b3c1c0'], [45.5, 15.2, -26.6, [5.5, 2.6, 4], [4, 34, 12], '#8fa09f'], [34, 15, -46.6, [6, 1.6, 3], [10, 12, -7], '#a9b7b6'], [22.6, 14.4, -34, [2.6, 1, 2.2], [0, 33, 8], '#8fa09f'], [46, 14.5, -44, [2.4, 1.2, 2], [12, 50, 0], '#7e8f8e']]) M.part('b', [x, yy, z], s, c, { r, n: 'Rubble', m: 'Concrete' });
    for (let i = 0; i < 9; i++) { const q = M.rand(), x = 32 + i * 1.95, z = i % 2 ? (x > 39 && x < 47 ? -24.55 : -27.55) : (x > 35 && x < 45 ? -46.45 : -43.45); M.part('c', [x, 25.4 - q, z], [2.6 + q * 2, 0.16, 0.16], '#1c2225', { r: [0, 20 * q, 78 + q * 24], n: 'Rebar', col: false }); }
    M.part('b', [41, 24.4, -26], [9, 0.5, 4], '#0e8274', { r: [28, 0, 0], n: 'CeilingPanel', col: false }); M.part('b', [30, 23.6, -43.4], [6, 0.5, 5], '#0e8274', { r: [-20, 14, 16], n: 'CeilingPanel', col: false });
    M.light([34, 25, -36], [48, 25, -36], '#ffffff', 3.6, 30); M.light([32, 18, -44], [48, 18, -44], '#eafffb', 1.6, 18); M.light([22, 23, -22], [54, 23, -22], '#9dffee', 0.7, 22);
    capsule(52, -48.4, 59, -39.6, y, { n: '73', glow: '#9dffee', i: 1.2 }); M.table(22, y, -47.4, 0, { w: 8 }); M.lockers(58.2, y, -31, 270, { n: 4, h: 8, c: WH, door: C.deep }); M.htank(22.4, y, -19.2, 0, { l: 5, r: 1.6, c: WH, lift: 0.4 }); M.barrier(39, y, -21.6, 0, { l: 9, hc: C.dark });
    M.pipe([[17.4, 24.2, -46], [17.4, 24.2, -28]], 0.8, C.deep, { flange: 5 }); M.pipe([[20, 24.6, -18], [58, 24.6, -18]], 0.8, C.deep, { flange: 6 }); M.text('n', 39.5, y + 6.4, -16.54, 12, 5.4, 'L-06', C.dark); M.hatch('u', 28, y + 0.05, -21.4, 8, 4, { c: C.main, step: 2 }); M.crate(57.4, y, -19.4, 0, { w: 4, n: '' });
  });
  M.in('Culture', () => {
    incub(21, y, -6, 90, { s: '1' }); incub(35, y, -6, 90, { s: '2' }); incub(28, y, 9.6, 90, { w: 9, glow: '#ff86b4', s: '3' }); incub(20.6, y, 20, 90, { w: 8, s: '4' }); M.lockers(32, y, 17.4, 0, { n: 3, door: C.main }); M.table(28, y, -5, 90, { w: 8, d: 3.6 }); M.pipe([[37.4, 25, -15.5], [37.4, 25, 25.5]], 0.6, C.deep, { flange: 14 }); M.text('s', 34, y + 7, -15.46, 6, 4, 'C-06', C.dark); 
  });
  M.in('Med', () => {
    M.pod(34.2, y, 45.9, 0, { l: 7, glow: '#ffd0e2' }).pod(26.6, y, 45.9, 0, { l: 7, glow: '#ffd0e2' }); for (const [x, z0, n] of [[24.2, 46, 3], [31.8, 41.3, 4]]) { const l = 48.7 - z0; M.bx(x, y + 0.6, z0 + l / 2, 0.3, 6.3, l, C.accent, { n: 'Curtain' }).bx(x, y + 6.9, 45, 0.4, 0.3, 8, C.dark, it('CurtainRail')); for (const z of [41.1, 48.9]) M.bx(x, y, z, 0.4, 7.2, 0.4, C.dark, { n: 'CurtainPost' }); for (let i = 0; i < n; i++) M.bx(x, y + 0.7, z0 + (i + 0.5) * l / n, 0.62, 6, n < 4 ? 0.55 : 0.7, '#e02a72', it('CurtainFold')); }
    // первая штора собрана к стене: от входа MED видны обе койки
    M.lockers(38.4, y, 37.6, 270, { n: 2 }); M.console(20, y, 47.8, 180, { w: 5, screen: '#ff9cc4' }); M.table(28, y, 34.6, 0, { w: 7 }); M.crate(19, y, 30, 0, { w: 4, n: 'M2', tc: C.accent }); M.paint(16.6, 39.4, 24, 40.6, y, C.accent);
  });
  M.in('Canteen', () => {
    for (const [x, z] of [[-6.8, 29], [7.4, 29], [-4, 42]]) { M.table(x, y, z, 0, { w: 9, d: 3.6 }); if (x < 7) M.bench(x, y, z - (x < -4 ? 4 : 3.4), x < -4 ? 13 : 0, { w: 8 }); M.bench(x, y, z + 3.4, 0, { w: 8 }); } // между столами проход 5 studs, у автоматов скамьи нет
    M.bx(9, y, 47.6, 12, 4, 3, WH, { n: 'Counter' }).bx(9, y + 4, 47.4, 12.4, 0.4, 3.6, C.dark, { n: 'CounterTop' }); M.dispenser(14, y, 20.7, 270, { c: C.accent, s: 'SNACK', i: 0, glow: '#9ccfc6' }).dispenser(14, y, 25.1, 270, { c: WH, s: 'H2O', i: 0, glow: '#9ccfc6' }); M.column(10.5, y, 36.6, { s: 2.6, n: '2' });
    M.paint(-15.4, 35.2, 15.4, 36, y, C.main, { up: 0.12 });
  });
  M.in('Loggia', () => {
    M.container(-38, y, 32, 0, { l: 12, h: 7, d: 6, n: '118', c: WH }); M.barrier(-26, y, 40, 90, { l: 8, hc: C.main }).barrier(-52, y, 29, 90, { l: 8 }); M.crate(-21, y, 46, 180, { w: 5, h: 4, n: '26' }); M.hatch('u', -48, y + 0.05, 45.6, 8, 6, { c: C.accent, step: 2 }); M.paint(-54, 21.2, -16.6, 22.8, y, C.main); M.text('s', -39.5, y + 1.6, 16.54, 9, 1.6, 'SECTOR 2', C.light, { f: 'wide' });
    M.cyl('y', -56, y + 6, 47, 1.5, 12, C.graph, { n: 'Column' }); M.cyl('y', -36, y + 6, 47.6, 1.5, 12, C.graph, { n: 'Column' });
  });

  // ── проработка: 2 этаж ──
  M.in('Servers', () => {
    for (const x of [-56, -43, -30, -20]) M.bx(x, y + 11.4, -23.6, 0.3, 0.6, 2, C.dark, it('Hanger'));
    // пост дежурного, лоток между рядами, буквы рядов
    M.console(-21.6, y, -24, 0, { w: 6, screen: C.main, i: 0 }); M.screen('s', -25.5, -21.6, y + 5.8, { w: 6, h: 3, v: 0 }); M.chair(-21.6, y, -21.2, 180);
    lot(-36, y + 12, -14.3, 90, { l: 9.6, drop: 1.6 }); for (const z of [-19, -9.6]) { M.cyl('y', -36.4, y + 9.8, z < -10 ? -18.4 : -10.2, 0.2, 1.6, C.main, it('CableDrop')); for (const [f, x] of [['e', -26.46], ['w', -45.54]]) M.text(f, x, y + 6.6, z, 2.8, 2.8, z < -10 ? 'A' : 'B', C.main); ebox('e', -26.5, z, y + 1.6, { w: 2, h: 3, c: C.graph, led: C.main }); }
    M.bay('n', -0.5, -50, y + 2.4, { w: 9, h: 4.4, c: '#3b444b', trim: C.dark, v: 2 }); M.wiring('n', -0.5, -46, y + 7.6, { l: 22, c: [C.main, C.accent, C.graph] }); ebox('n', -0.5, -36.4, y + 3.2, { c: C.graph, up: 0.9 }); M.extinguisher('n', -0.5, -18.4, y + 1.6); M.mark('n', -50, y + 9.55, -0.54, { w: 4.2, h: 1.2, s: 'SRV-20', v: 1, c: C.main });
  });
  M.in('GlassWay', () => {
    vital(-46, y, 14.2, 180); trolley(-33.4, y, 13.2, 90, { w: 3 }); tubes(-33.4, y + 2.92, 13.2, 90);
    for (const x of [-47.5, -35.5]) M.bx(x, y + 11, 3.4, 3.4, 1, 3, C.mid, it('HepaBox')); M.cyl('x', -41.5, y + 11.5, 3.4, 0.36, 8.6, C.main, it('HepaPipe'));
    M.risers('s', 0.5, -41.5, y, { h: 12, c: [C.main, WH, C.dark] }); M.screen('n', 15.5, -20.6, y + 4.6, { w: 5.2, h: 3.2, v: 1 }); M.mark('n', -20.6, y + 9.2, 15.46, { w: 4.2, h: 1.5, s: 'BOX-3', v: 2 });
  });
  M.in('Archive', () => {
    // место архивариуса под «A-08», лестница у стеллажа, номера рядов, рельсы
    M.table(-18.6, y, -32.6, 270, { w: 6.4, d: 2.8 }); M.monitor(-18.2, y + 3, -30.6, 270); M.trinkets(-18.6, y + 3, -34, 270, { w: 3, d: 1.6, n: 3 }); M.chair(-21.4, y, -32, 90);
    M.rungs('s', -34.3, -33.4, y, { h: 8.8 }); [-47, -41.4, -35.8].forEach((z, i) => { M.bx(-25.42, y + 4.4, z, 0.16, 2, 2.4, C.main, it('RowTag')); M.text('e', -25.31, y + 5.4, z, 2, 1.7, 'ABC'[i] + '1', C.dark); }); for (const x of [-35.6, -26.4]) M.paint(x - 0.18, -49.3, x + 0.18, -33.2, y, C.dark, { m: 'Metal' });
    M.bay('n', -26.5, -23.2, y + 3, { w: 7.4, h: 5, c: C.graph, trim: C.dark, v: 1 }); M.mark('n', -23.2, y + 9.6, -26.54, { w: 4.6, h: 1.6, s: 'A-08-C', v: 0, c: C.main }); vent('e', -39.5, -42, y + 8.2, { w: 6, h: 2.4 });
  });
  M.in('Observe', () => {
    // разрез шахты над столом, проектор, экран ядра
    holo(0, y + 3.2, -33.5); M.cyl('y', 0, y + 11.5, -33.5, 2.6, 1, C.dark, it('HoloLamp')).cyl('y', 0, y + 10.95, -33.5, 1.5, 0.2, C.main, lit('HoloLamp')); M.chair(-2, y, -23, 0);
    M.screen('w', 15.5, -32.8, y + 4.2, { w: 6.8, h: 4, v: 2 }); M.mark('w', 15.46, y + 9.4, -32.8, { w: 4.6, h: 1.5, s: 'CORE', v: 1, c: C.main });
  });
  M.in('Collapse', () => {
    // обрыв потолка: свисающие кабели, сорванный светильник; оцепление у пандуса
    for (const [x, z, h, c] of [[27.3, -36, 5, C.accent], [50.1, -34, 4, C.dark], [47.1, -26, 2.2, C.accent], [33, -43.45, 3, C.dark]]) M.cyl('y', x, 26.4 - h / 2, z, 0.12, h, c, it('LooseCable'));
    const f = { r: [0, 16, 22] }; M.part('b', [23, 24.6, -31.6], [8, 0.35, 1.5], C.dark, { ...f, ...it('FallenLamp') }).part('b', [23.07, 24.42, -31.6], [7.2, 0.24, 0.9], '#c9fff4', { ...f, ...lit('FallenLamp') });
    M.cone(24.2, y, -28.2, { c: C.accent }); for (const x of [26, 40, 54]) M.hanger(x, 24.6, -18, 26, { r: 0.8 }); M.risers('e', 16.5, -33, y, { h: 10.2, c: [C.deep, WH, C.dark] });
    scope(20, y + 3, -47.4, 0); fuge(23, y + 3, -47.4, 0); M.bay('s', -49.5, 42, y + 3.4, { w: 9, h: 5, c: '#12a892', trim: '#0a4a47', v: 1 }); M.extinguisher('s', -49.5, 32.4, y + 1.6); M.mark('w', 59.46, y + 9.9, -31, { w: 5, h: 1.8, s: 'UNSAFE', v: 4 });
  });
  M.in('Culture', () => {
    scope(28.2, y + 3, -2.2, 90); tubes(28, y + 3, -4.4, 90); ana(27.8, y + 3, -7.2, 90); M.chair(31.2, y, -3.4, 270); for (const z of [-4, 14]) M.hanger(37.4, 25, z, 26, { r: 0.6, ax: 'z' });
    M.bottles(25, y, 24.5, 180, { n: 3, c: [C.main, WH, C.deep] }); M.mark('n', 25, y + 7.6, 25.46, { w: 4.4, h: 1.7, s: 'CO2-3', v: 1 }); grate(24.6, y, -5, 90, { l: 9 });
  });
  M.in('Med', () => {
    // койки: капельницы, мониторы, медицинская шина; смотровой стол под лампой
    iv(37.3, y, 47.9, 0, '#ffd0e2'); iv(29.7, y, 47.9, 0, '#ffd0e2'); M.bx(30.6, y + 3.6, 49.35, 15, 0.8, 0.36, WH, it('MedRail')); for (const [x, c] of [[25.4, C.main], [27.2, C.accent], [33.4, C.main], [35.2, C.accent]]) M.bx(x, y + 3.8, 49.16, 0.6, 0.4, 0.1, c, it('MedOutlet'));
    M.bx(28, y + 3, 34.6, 6.4, 0.36, 2.8, '#e7a6bd', it('Mattress')).bx(25.6, y + 3.36, 34.6, 1.3, 0.3, 2.2, PL, it('Pillow')).cyl('y', 28, y + 11, 34.6, 0.14, 2, GR, it('ExamLamp')).cyl('y', 28, y + 9.9, 34.6, 1.4, 0.4, PL, it('ExamLamp')).cyl('y', 28, y + 9.68, 34.6, 0.8, 0.1, '#ffffff', lit('ExamLamp'));
    M.wallshelf('e', 16.5, 33.2, y + 4.6, { w: 5, c: C.graph }); M.screen('s', 26.5, 23.4, y + 4.4, { w: 6, h: 3.4, c: '#ff9cc4', v: 2 }); M.mark('s', 23.4, y + 9, 26.54, { w: 4, h: 1.4, s: 'X-RAY', v: 2 });
  });
  M.in('Canteen', () => {
    // раздача: дверцы, кофемашина, посуда, вывеска; следы завтрака на столах
    for (const x of [5, 9, 13]) M.bx(x, y + 0.6, 46.1, 3.6, 2.9, 0.14, C.main, it('CounterDoor')); M.bx(9, y, 46.1, 12, 0.4, 0.12, C.dark, it('CounterBase')).cyl('x', 9, y + 4.2, 45.3, 0.12, 11.6, GR, it('TrayRail')); for (const x of [4, 14]) M.bx(x, y + 4, 45.5, 0.2, 0.3, 0.6, C.dark, it('TrayRail'));
    M.bx(5.2, y + 4.4, 47.7, 2.6, 2.2, 1.7, C.dark, it('CoffeeMaker')).bx(5.2, y + 5.6, 46.84, 1.8, 0.6, 0.08, C.main, lit('CoffeeGlow')).bx(5.2, y + 4.5, 46.9, 1.4, 0.7, 0.6, PL, it('CoffeeMaker')); M.trinkets(11, y + 4.4, 47.2, 180, { w: 6, d: 1.6, n: 4 });
    M.trinkets(-6.8, y + 3, 29, 0, { w: 6, d: 2, n: 3 }).trinkets(7.4, y + 3, 29, 0, { w: 6, d: 2, n: 3 }).trinkets(-4, y + 3, 42, 0, { w: 6, d: 2, n: 3 }); M.hang(9, y + 12, 45.4, 0, { w: 8, h: 1.7, s: 'MENU' }); bin(-14, y, 48.1, 180); bin(-11.4, y, 48.1, 180, WH); M.extinguisher('w', 15.5, 44.5, y + 1.6);
  });
  M.in('Loggia', () => {
    // площадка пробоотборного дрона
    M.cyl('y', -24, y, 31.6, 3.2, 0.12, C.dark, it('DronePad')).cyl('y', -24, y + 0.02, 31.6, 2.6, 0.14, C.main, it('DronePad')).cyl('y', -24, y + 0.04, 31.6, 2.2, 0.16, C.dark, it('DronePad'));
    M.at(-24, y, 31.6, 24, () => { M.bx(0, 1, 0, 1.8, 0.9, 2.6, WH, { n: 'Drone' }).bx(0, 1.25, 1.3, 1, 0.4, 0.1, C.accent, lit('DroneEye')); for (const k of [-1, 1]) { M.part('b', [0, 1.75, 0], [6, 0.24, 0.4], C.dark, { ...it('DroneArm'), r: [0, k * 42, 0] }).bx(k * 1, 0.1, 0, 0.16, 1.2, 2.4, C.dark, it('DroneLeg')); for (const q of [-1, 1]) M.cyl('y', k * 2.1, 1.9, q * 1.9, 0.95, 0.12, C.main, it('DroneRotor')); } });
    M.bay('s', 16.5, -20.3, y + 3.6, { w: 5.4, h: 5, c: C.graph, trim: C.dark, v: 2 }); M.wiring('s', 16.5, -39.5, y + 10.4, { l: 15 }); for (const [x, z] of [[-56, 47], [-36, 47.6]]) M.cyl('y', x, y + 0.3, z, 1.9, 0.6, C.dark, it('ColumnFoot')).cyl('y', x, y + 5, z, 1.56, 0.5, C.main, it('ColumnRing'));
    M.softcase(-56.4, y, 37, 90, { w: 6, h: 3.3, s: 'L-2' });
  });

  // ── 3 этаж ──
  M.in('Command', () => {
    // помост высотой 1 stud: две широкие ступени по кругу, иначе без прыжка на него не взойти
    M.rbox(-50.8, Y, 27.2, -29.2, Y + 0.34, 46.8, 4.4, '#66737a', 'y', { n: 'DaisStep' }).rbox(-49.9, Y, 28.1, -30.1, Y + 0.67, 45.9, 3.7, '#788589', 'y', { n: 'DaisStep' });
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
    M.paint(-0.6, -29, 0.6, -16.6, Y, C.main); M.dots('n', -10, Y + 7.4, -16.54, 5, 4, { c: C.main, step: 1.2, r: 0.2 }); M.text('s', -1.5, Y + 7.8, -49.46, 7.6, 4, 'S-09', C.graph);
  });
  M.in('Meeting', () => {
    M.rbox(-9, Y, 29.6, 9, Y + 3, 35.4, 2.6, WH, 'y', { n: 'MeetingTable' }); M.rbox(-9.3, Y + 3, 29.3, 9.3, Y + 3.3, 35.7, 2.8, C.dark, 'y', { n: 'MeetingTop' }); for (const x of [-6, 0, 6]) for (const z of [26.6, 38.4]) if (x < 6 || z < 30) M.chair(x, Y, z, z > 30 ? 180 : 0, { c: C.accent });
    M.box(-8, Y, 44.6, 8, Y + 8, 45.4, C.dark, { n: 'ScreenWall' }); M.screen('n', 44.6, 0, Y + 2.2, { w: 14.4, h: 5.4, v: 0 }); M.light([-5, Y + 5, 42.6], [5, Y + 5, 42.6], C.main, 1, 14); M.crate(12.6, Y, 47, 0, { w: 4, n: '' }); M.lockers(13.8, Y, 38, 270, { n: 3, h: 7.6 });
  });

  // ── проработка: 3 этаж ──
  M.in('Command', () => {
    for (const x of [-52, -40, -28]) M.chair(x, Y, 49.4, 0, { c: C.accent }); for (const z of [26, 38]) M.chair(-57.4, Y, z, 270, { c: C.accent });
    holo(-40, Y + 4.2, 37, 1.2); M.bx(-25.5, Y + 8, 42.2, 1.3, 0.3, 10.7, C.dark, it('DividerTop')).bx(-25.5, Y, 42.2, 1.4, 0.4, 10.8, C.dark, it('DividerBase'));
    M.screen('s', 16.5, -49.3, Y + 4.4, { w: 4.8, h: 3.4, v: 0 }); M.mark('s', -57, Y + 11.2, 16.54, { w: 4.6, h: 1.1, s: 'STAIR', v: 2, c: C.dark });
  });
  M.in('Surgery', () => {
    // стол, лампа на штанге, робот с инструментом, наркозный пост
    M.bx(-28.3, Y + 3, 5, 2.8, 0.34, 6, '#aebcc0', it('Mattress')).bx(-28.3, Y + 3.34, 7.2, 1.8, 0.3, 1.2, C.accent, it('Pillow')).cyl('y', -28.3, Y + 9.2, 5, 0.2, 1.2, GR, it('OpLampArm')).cyl('y', -28.3, Y + 8.1, 5, 1.1, 0.12, '#e9ffff', lit('OpLampGlow'));
    M.cyl('z', -22.8, Y + 5.95, 8, 1, 3, C.dark, it('RobotJoint')).cyl('z', -28, Y + 5.95, 8, 0.66, 1.7, C.dark, it('RobotJoint')).bx(-28, Y + 4.4, 8, 0.6, 1.2, 0.6, WH, it('RobotTool')).bx(-28, Y + 3.9, 8, 0.2, 0.6, 0.2, C.accent, it('RobotTool')).bx(-22.8, Y, 8, 2.4, 0.4, 3.4, C.dark, it('RobotFoot'));
    trolley(-33.8, Y, 4.6, 90, { w: 4 }); tubes(-33.8, Y + 2.92, 5.4, 90); M.bx(-33.8, Y + 2.92, 3.4, 1.2, 0.2, 1.4, C.dark, it('ToolTray')); vital(-31.8, Y, 0, 30); iv(-31, Y, 8.8); M.bx(-28.5, Y + 11, 1, 4, 1, 3, C.mid, it('HepaBox'));
    // предоперационная: мойка у входа
    M.cabinet(-35.6, Y, -24.1, 0, { w: 5.4, h: 3.4, c: WH, k: 1 }); tap(-35.6, Y + 3.4, -24.1, 0); M.bay('s', -25.5, -35.6, Y + 5, { w: 5, h: 3.2, c: '#dfe9ea', trim: C.mid, v: 1 }); M.mark('s', -35.6, Y + 9.4, -25.46, { w: 4, h: 1.4, s: 'SCRUB', v: 4 });
    M.screen('s', -25.5, -19.8, Y + 4.6, { w: 5, h: 3.2, v: 2 });
    M.bx(-28.5, Y + 11.1, -13, 2, 0.9, 25, SKIN, it('CleanDuct')); for (const z of [-22, -13, -4]) M.bx(-28.5, Y + 11, z, 2.3, 1.02, 0.4, C.mid, it('DuctRing'));
  });
  M.in('Vault', () => {
    const V = '#dfe4ff';
    // витрина с образцом, рамка охраны, камеры, люк с маховиком
    M.bx(-28, Y + 3.4, -39, 4, 3, 2.6, '#aeb9ff', it('CaseGlass', { m: 'Glass', t: 0.66 })).cyl('y', -28, Y + 4.8, -39, 0.6, 2.4, '#aeb9ff', lit('Specimen')).bx(-28, Y + 6.4, -39, 4.4, 0.4, 3, C.dark, it('CaseTop')); for (const a of [-1, 1]) for (const b of [-1, 1]) M.bx(-28 + a * 1.95, Y + 3.4, -39 + b * 1.25, 0.2, 3, 0.2, C.dark, it('CasePost'));
    M.cyl('y', -28, Y + 11.6, -39, 2.2, 0.8, C.dark, it('CaseLamp')).cyl('y', -28, Y + 11.14, -39, 1.3, 0.14, '#7f8df0', lit('CaseLamp'));
    M.bay('w', -16.5, -33.6, Y + 2.6, { w: 5.6, h: 6.4, c: V, trim: '#131f7d', v: 1 }); wheel('w', -16.5, -33.6, Y + 6.4, { r: 1.2, c: C.cobalt, off: 0.2 }); cam('w', -16.5, -45.4, Y + 9.4); cam('n', -26.5, -38, Y + 9.4); M.screen('n', -26.5, -36, Y + 4.4, { w: 4.4, h: 3, c: '#7f8df0', v: 1 });
  });
  M.in('Sterile', () => {
    // изолятор с перчатками, стол анализа; стены почти пустые
    M.box(3.6, Y + 3.4, -26.4, 8.4, Y + 6.4, -22.6, G, it('IsolatorGlass', { m: 'Glass', t: 0.62 })).box(3.4, Y + 6.4, -26.6, 8.6, Y + 7.1, -22.4, WH, it('IsolatorTop')).box(3.3, Y + 3.36, -26.7, 8.7, Y + 3.6, -22.3, C.dark, it('IsolatorRim')).box(4, Y + 6.28, -24.8, 8, Y + 6.42, -24.2, '#ffffff', lit('IsolatorLamp')); for (const x of [5, 7]) M.cyl('z', x, Y + 4.7, -22.6, 0.62, 0.24, C.dark, it('GlovePort')).cyl('z', x, Y + 4.7, -22.55, 0.44, 0.24, C.main, it('GlovePort')); tubes(6, Y + 3.6, -24.6, 0);
    scope(-13.4, Y + 3, -46.6, 0); ana(-11.2, Y + 3, -46.7, 0); tubes(-8.65, Y + 3, -46.4, 0); M.chair(-11.6, Y, -43.4, 180, { c: WH });
    M.mark('w', 15.46, Y + 9.6, -21.4, { w: 4, h: 1.4, s: 'ISO-3', v: 1, c: C.mid });
  });
  M.in('Meeting', () => {
    M.cyl('y', 0, Y + 3.42, 32.5, 1, 0.26, C.dark, it('ConfPuck')).cyl('y', 0, Y + 3.5, 32.5, 0.7, 0.16, C.main, lit('ConfPuck')); for (const [x, z] of [[-6, 31], [6, 34], [-5.6, 34]]) M.bx(x, Y + 3.3, z, 1.3, 0.1, 0.9, C.main, lit('Tablet')); M.trinkets(5, Y + 3.3, 31.6, 0, { w: 3, d: 1, n: 2 });
    M.bay('w', 15.5, 29.6, Y + 3.8, { w: 6.4, h: 4.6, c: '#e4eaea', trim: C.deep, v: 0, s: 'PLAN-3' }); M.wallshelf('e', -15.5, 33.8, Y + 4.4, { w: 5.4 });
    M.bx(0, Y + 10, 36.6, 2.2, 0.8, 2.4, WH, it('Projector')).bx(0, Y + 10.7, 36.6, 0.24, 1.4, 0.24, C.dark, it('Projector')).cyl('z', 0.5, Y + 10.4, 37.85, 0.3, 0.2, '#ffffff', lit('Projector')); cvent(0, Y + 12, 24);
  });

  // ── фасад ──
  M.in('Facade', () => {
    // консоль пункта управления: чёрная рама, козырёк, светящийся низ
    M.box(-61, 38.4, 57, -19, 39.6, 59, C.dark, { n: 'Visor' }); M.box(-67, 38.4, 19, -65, 39.6, 53, C.dark, { n: 'Visor' }); M.box(-61, 29.8, 57, -19, 31, 57.6, C.dark, { n: 'Sill' }); M.box(-65.6, 29.8, 19, -65, 31, 53, C.dark, { n: 'Sill' });
    M.box(-64.9, 26.4, 51.2, -16.1, 26.98, 56.9, C.dark, { n: 'Soffit' }); M.box(-64.9, 26.4, 16.1, -61.2, 26.98, 51.2, C.dark, { n: 'Soffit' }); M.neon(-62, 26.2, 53.4, -19, 26.42, 54.2, '#ffffff'); M.neon(-63.4, 26.2, 19, -62.6, 26.42, 53, '#ffffff');
    // центр: портал
    M.box(-12, 0, 51, -10, 13, 57, C.main, { n: 'Portal' }).box(10, 0, 51, 12, 13, 57, C.main, { n: 'Portal' }).box(-12, 11.4, 51, 12, 13.4, 58, C.main, { n: 'Portal' }); for (const z of [52.6, 55.4]) M.neon(-9.6, 11.1, z, 9.6, 11.4, z + 0.6, '#ffffff'); M.on('s', 58, 0, 0, () => board(11, 11.7, 0.05, 2.7, 'LAB 73'));
    M.panel('s', 51, -15.9, 15.9, 25.4, 29.6, C.dark, { d: 0.25 }); M.hatch('s', 9, 27.5, 51.28, 12, 2.4, { c: SKIN, step: 1.6 }); M.barcode('s', -10, 27.5, 51.28, 9, 2.2, SKIN);
    // тёмный блок: буквы LAB читаются вместе с номером 73 на башне
    M.decal('s', 28, 19.6, 51.05, 21, 14, [{ t: 'text', x: 0, y: 0, w: 21, h: 10.4, s: 'LAB', c: C.light, f: 'mono', al: 'center', rot: 0 }, { t: 'rect', x: 0.6, y: 11.2, w: 19.8, h: 0.7, c: C.main }, { t: 'text', x: 0.6, y: 12.5, w: 19.8, h: 1.5, s: 'CLOSED LABORATORY', c: C.light, f: 'mono', al: 'center', rot: 0 }]);
    // башня с номером
    M.text('s', 47.6, 33.6, 51.05, 13, 17, '7', C.dark); M.text('s', 47.6, 19.4, 51.05, 13, 17, '3', C.dark); M.hatch('s', 47.6, 8, 51.05, 12, 5, { c: C.dark, step: 2.4 }); M.text('e', 61.05, 27, 36.5, 12, 14, 'B', C.dark); M.hatch('e', 61.05, 14.6, 36.5, 12, 4, { c: C.dark, step: 2.4 });
    // приём образцов
    M.text('s', -18.4, 7.4, 51.05, 4.6, 6, '1', C.light); M.hatch('s', -56, 7, 51.05, 6, 8, { c: C.main, step: 2.4 }); M.hatch('w', -61.05, 7, 20.6, 7, 7, { c: C.main, step: 2.4 }); M.text('w', -61.05, 7, 46.8, 5.4, 6, '1', C.light);
    // запад
    M.text('w', -61.05, 20.6, -13, 17, 8.4, 'S-73', C.graph); M.dots('w', -61.05, 15.6, -13, 20, 2.4, { c: C.main, step: 1.2, r: 0.24 }); M.text('w', -61.05, 32, -36, 11, 13, 'A', C.graph); M.hatch('w', -61.05, 20, -36, 11, 5, { c: C.main, step: 2.4 });
    M.pipe([[-63.4, 0, -22], [-63.4, 12.4, -22], [-63.4, 12.4, 12]], 1.5, C.main, { flange: 8 }); M.pipe([[-63.4, 12.4, 12], [-63.4, 0, 12]], 1.5, C.main, { flange: 8 }); M.ribs(-62.4, 1.6, -4, 90, { n: 4, r: 1.2, h: 7, c: SKIN });
    // восток и север
    M.box(61, 0, -8.6, 66, 12.4, -6.9, C.accent, { n: 'Portal' }).box(61, 0, 6.9, 66, 12.4, 8.6, C.accent, { n: 'Portal' }).box(61, 11, -8.6, 67, 13, 8.6, C.accent, { n: 'Portal' }); for (const x of [61.9, 64.5]) M.neon(x, 10.7, -6, x + 0.6, 11, 6, '#ffffff'); M.on('e', 67, 0, 0, () => board(12.6, 11.3, 0.05, 2.4, 'EAST LOCK'));
    M.text('e', 61.05, 20.4, -33, 22, 9, 'L-06', C.dark); M.hatch('e', 61.05, 15.6, -33, 28, 1.6, { c: C.dark, step: 1.8 }); M.text('n', 50, 20.4, -51.05, 14, 8, '06', C.dark); M.panel('n', -51, -10, 10, 3.4, 10.6, C.accent, { d: 0.12 }); M.text('n', 0, 7, -51.15, 17, 6, 'CRYO', '#f2f7f7'); M.hatch('n', -28, 7, -51.05, 16, 6, { c: C.light, step: 2.4 }); M.text('n', 26, 7, -51.05, 9, 6, 'E-7', C.main);
    M.panel('n', -51, -60.95, 15.9, 25.4, 29.6, C.main, { d: 0.25 }); M.text('n', -50.5, 14, -51.05, 18, 17, '73', C.graph);
    // голова ядра над крышей
    M.hole([-10, -10, 10, 10], 39, 42.5);
    for (const [x, b, z, c] of [[16.5, 28.2, -50.5, SKIN], [16.5, 28.2, 50.5, SKIN], [-40.5, 42.2, 15.5, C.main], [-15.5, 42.2, 50.5, C.main], [40.5, 28.2, -15.5, C.main]]) M.box(x - 0.56, b - 1.3, z - 0.56, x + 0.56, b + 1.3, z + 0.56, c, { n: 'CornerCap' });
    for (const [a, b, c, d] of [[-10, -10, 10, -9], [-10, 9, 10, 10], [-10, -9, -9, 9], [9, -9, 10, 9]]) { M.box(a, 40, b, c, 43.4, d, C.dark, { n: 'LanternBase' }); M.box(a + (c - a > 5 ? 0.6 : 0.35), 43.4, b + (d - b > 5 ? 0.6 : 0.35), c - (c - a > 5 ? 0.6 : 0.35), 47.4, d - (d - b > 5 ? 0.6 : 0.35), '#d5fbf6', { n: 'Lantern', m: 'Glass', t: 0.5, sh: false }); }
    for (const x of [-9.5, 9.5]) for (const z of [-9.5, 9.5]) M.bx(x, 43.4, z, 1.1, 4.4, 1.1, C.dark, { n: 'LanternPost' }); for (const [a, b, c, d] of [[-10.3, -10.3, 10.3, -8.6], [-10.3, 8.6, 10.3, 10.3], [-10.3, -8.6, -8.6, 8.6], [8.6, -8.6, 10.3, 8.6]]) M.box(a, 47.4, b, c, 48.6, d, C.main, { n: 'LanternRim' });
    for (const x of [-8.8, 8.8]) for (const z of [-8.8, 8.8]) M.neon(x - 0.2, 43.2, z - 0.2, x + 0.2, 47.2, z + 0.2, '#ffffff');
    M.rbox(-5, 46, -5, 5, 57, 5, 1.6, WH, 'y', { n: 'CoreHead' }); M.rbox(-5.2, 54, -5.2, 5.2, 55.4, 5.2, 1.7, C.dark, 'y', { n: 'CoreHeadBand' }); M.box(-3, 57, -3, 3, 58.6, 3, C.main, { n: 'CoreCap' }); M.text('s', 0, 50.6, 5.02, 7, 4.6, '73', C.dark); M.text('w', -5.02, 50.6, 0, 7, 4.6, '73', C.dark); M.mast(0, 57.6, 0, { h: 20 });
    // крыша 42
    M.hvac(-50, 42, 44, 0, { w: 12, d: 8, h: 4 }).hvac(-30, 42, 24, 90, { w: 9, d: 7 }).hvac(-28, 42, -36, 0, { w: 10, d: 8, c: C.main }); M.pipe([[-24, 44.4, -30], [-24, 44.4, 10], [-10, 44.4, 10]], 1.1, C.main, { flange: 9 }); M.htank(0, 42, -36, 0, { l: 15, r: 2.8, c: WH });
    M.text('u', -44, 42.05, 30, 18, 9, '73', C.light); for (const [x, z] of [[4, 36], [-58, 22]]) M.cross('u', x, 42.05, z, 5, C.light, 0.35);
    // западная крыша 28
    M.hvac(-55, 28, 5, 90, { w: 10, d: 7, h: 5.4 }); M.crate(-56, 28, -14, 0, { w: 5, h: 4, n: '41' }).barrier(-50, 28, -10, 0, { l: 7 }); 
    // крыша с проломом
    M.rail([[50.4, -44], [38, -47.4]], 28, C.accent).rail([[27, -40], [27, -30], [34, -26.8]], 28, C.accent); M.hvac(25, 28, -12, 0, { w: 16, d: 6, h: 6 }).hvac(31.4, 28, 6, 0, { w: 14, d: 8, h: 6, c: C.main }); M.barrier(55, 28, -32, 90, { l: 9, hc: C.accent }); M.container(28, 28, 46.2, 0, { l: 20, h: 7, d: 6.4, n: '426', c: C.graph, tc: C.light, hatch: false }); M.crate(36, 28, -20, 270, { w: 5, h: 4, n: '51' }).crate(36, 28, 37, 0, { w: 4, n: '53' }); M.container(49.6, 28, -21.9, 0, { l: 11, h: 6.6, d: 5, n: '6', c: WH, hatch: false });
    for (const [x, z] of [[33, 32]]) M.cross('u', x, 28.05, z, 4, C.light, 0.3); M.hatch('u', 53.6, 28.05, -36, 5, 10, { c: C.accent, step: 2 }); M.text('u', 30, 28.05, 20, 12, 6.6, 'ROOF', C.light);
    // прожекторная стойка у пролома
    M.bx(41, 28, -48.6, 0.8, 9, 0.8, C.dark, { n: 'FloodPole' }); M.box(36.5, 34, -48.6, 45.5, 38.4, -47.8, C.dark, { n: 'FloodFrame' }); for (const x of [38.2, 41, 43.8]) for (const b of [34.5, 36.5]) M.neon(x - 1.1, b, -47.8, x + 1.1, b + 1.5, -47.6, '#ffffff');
    // восточная терраса 14
    M.crate(44, 14, 20, 0, { w: 5, h: 4, n: '28' }); M.htank(57, 14, -4, 90, { l: 11, r: 2, c: C.main }); M.container(49.4, 14, 1.6, 90, { l: 9, h: 7, d: 4, n: '29', hatch: false }); M.bench(55.2, 14, 16.3, 90, { w: 8 });  M.hatch('u', 50, 14.05, 22, 8, 4, { c: C.main, step: 2 });
    // наружная лестница
    M.box(-52, 13.2, 51, -44, 14, 59, C.mid, { n: 'Landing', m: 'DiamondPlate' }); M.stairs(-24, 0, 55, '-x', { w: 7, side: C.accent }); M.rail([[-44, 58.8], [-51.8, 58.8], [-51.8, 51]], 14, C.accent); for (const x of [-51.2, -44.8]) M.bx(x, 0, 58.2, 1, 13.2, 1, C.dark, { n: 'Post' });
  });

  // ── двор ──
  M.in('Yard', () => {
    M.ground(-102, -86, 98, 100, -2, -0.02, '#55646d').ground(-420, -420, 420, 420, -8, -2.2, '#4a5f69', [], { n: 'Terrain', m: 'Ground', sh: false });
    M.paint(-14, 59, 14, 98, 0, '#7f9099').paint(-100, 22, -62, 46, 0, '#7f9099').paint(30, -84, 54, -52, 0, '#7f9099').paint(62, -10, 96, 10, 0, '#7f9099');
    for (let x = -100; x <= 96; x += 16) M.paint(x - 0.08, 52, x + 0.08, 99, 0.02, '#3c4950'); for (const z of [60, 76, 92]) M.paint(-101, z - 0.08, 97, z + 0.08, 0.02, '#3c4950');
    // те же швы с севера, запада и востока (под дорогами разрыв) и редкие плиты другого тона
    const sm = (x0, z0, x1, z1) => M.paint(x0 - 0.08, z0 - 0.08, x1 + 0.08, z1 + 0.08, 0.02, '#3c4950');
    for (let x = -84; x <= 92; x += 16) if (x !== 44) sm(x, -83.8, x, -52.4); sm(-95, -68, 29.8, -68); sm(54.2, -68, 95.8, -68); for (const z of [-52, -36, -20, -4, 12]) sm(-95, z, -62.4, z); for (const z of [-52, -36, -20, 12, 28, 44]) sm(62.4, z, 91, z);
    for (const [x, a, b] of [[-84, -52.4, 21.8], [-68, -52.4, 21.8], [-84, 46.2, 52], [-68, 46.2, 52], [76, -52.4, -10.2], [92, -52.4, -10.2], [76, 10.2, 52], [92, 10.2, 13.6]]) sm(x, a, x, b);
    for (const [x, z, k] of [[-68, -84, 1], [-20, -68, 0], [12, -84, 1], [76, -68, 1], [60, -84, 0], [-84, -36, 0], [-84, -4, 1], [-95, -68, 0], [76, -36, 1], [76, 28, 0], [-52, 60, 1], [-84, 76, 1], [-36, 76, 0], [28, 60, 0], [76, 76, 1], [-68, 60, 0]]) M.paint(x + 0.25, z + 0.25, x + (x === -95 ? 10.75 : 15.75), z + (z < -80 ? 15.75 : 15.75), -0.01, k ? '#5f6f78' : '#4c5a63', { up: 0.04 });
    M.chevron('u', 0, 0.08, 68, 9, C.main, 0, 2); M.text('u', 0, 0.08, 84, 20, 9, '73', C.main); M.hatch('u', -80, 0.08, 34, 12, 20, { c: C.main, step: 4 }); M.hatch('u', 42, 0.08, -68, 20, 10, { c: C.main, step: 4 }); M.chevron('u', 78, 0.08, 0, 7, C.accent, 90, 2);
    // посадочная площадка
    M.cyl('y', 54, 0, 76, 17, 0.12, '#39454d', { n: 'Pad', col: false, sh: false }); M.decal('u', 54, 0.08, 76, 32, 32, [{ t: 'ring', x: 16, y: 16, r: 15.6, w: 0.9, c: C.light }, { t: 'ring', x: 16, y: 16, r: 9, w: 0.4, c: C.main }, { t: 'rect', x: 11, y: 11, w: 2, h: 10, c: C.light }, { t: 'rect', x: 19, y: 11, w: 2, h: 10, c: C.light }, { t: 'rect', x: 13, y: 15, w: 6, h: 2, c: C.light }]); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; M.neon(54 + Math.cos(a) * 16.8 - 0.4, 0, 76 + Math.sin(a) * 16.8 - 0.4, 54 + Math.cos(a) * 16.8 + 0.4, 0.5, 76 + Math.sin(a) * 16.8 + 0.4, i % 2 ? '#ffffff' : C.accent); }
    M.container(-84, 0, -44, 90, { n: '738', c: WH }).container(-84, 8, -44, 90, { n: '247', c: C.main, hatch: false }).container(28, 0, 60, 90, { n: '031', c: WH }).container(86, 0, 38, 0, { n: '522', c: WH, hatch: false }).container(84, 0, -40, 90, { n: '640', c: C.main, hatch: false }).container(10, 0, -72, 0, { n: '718', c: WH }).container(-78, 0, -12, 90, { n: '266', c: C.main, hatch: false });
    M.rover(15, 0, 83.5, 28, { n: '73' }); M.htank(-20, 0, -68, 0, { l: 22, r: 4.6, c: C.main }); M.stack(-40, 0, 70, 20, {}); M.crate(-22, 0, 66, 12, { w: 5, h: 4, n: '' }).crate(18, 0, 74, 0, { w: 5, h: 4, n: '' }).crate(-84, 0, 54, 0, { w: 5, h: 4, n: '35' }).crate(72, 0, -24, 0, { w: 5, h: 4, n: '36' });
    M.barrier(-20, 0, 84, 0, {}).barrier(-58, 0, 76, 60, { hc: C.main }).barrier(-84, 0, 18, 0, {}).barrier(77.5, 0, 51, 90, { l: 10, h: 7, hc: C.accent }).barrier(80, 0, 14, 0, { hc: C.accent }).barrier(28, 0, -62, 90, {});
    // ограда со световой линией
    const F = (x0, z0, x1, z1) => { M.box(x0, 0, z0, x1, 7, z1, '#7b8a93', { n: 'Perimeter', m: 'Concrete' }); M.box(x0 - 0.1, 7, z0 - 0.1, x1 + 0.1, 7.9, z1 + 0.1, C.dark, { n: 'PerimeterCap' }); };
    F(-102, -86, 98, -84); F(-102, 98, 98, 100); F(-102, -84, -100, 98); F(96, -84, 98, 98);
    for (const x of [-80, -40, 40, 80]) { M.neon(x - 9, 5.6, 97.8, x + 9, 5.9, 98.02, '#ffffff'); if (x !== 40) M.neon(x - 9, 5.6, -84.02, x + 9, 5.9, -83.8, '#ffffff'); }
    for (const z of [-50, 0, 60]) { M.neon(-100.02, 5.6, z - 9, -99.8, 5.9, z + 9, '#ffffff'); if (z) M.neon(95.8, 5.6, z - 9, 96.02, 5.9, z + 9, '#ffffff'); } M.neon(1, 5.6, -84.02, 19, 5.9, -83.8, '#ffffff');
    // крашеные поля с номером под лампами: ограда читается издалека, по номеру можно назвать место
    [['n', 98, -80], ['n', 98, -40], ['n', 98, 40], ['n', 98, 80], ['e', -100, -50], ['e', -100, 0], ['s', -84, -80], ['s', -84, 10], ['w', 96, -50], ['w', 96, 60]].forEach(([f, at, a], i) => { const c = i % 2 ? SKIN : C.main;
      M.on(f, at, a, 0.7, () => { M.bx(0, 0, 0.04, 18, 4.6, 0.12, c, it('FencePanel')).bx(0, -0.05, 0.07, 18.3, 0.3, 0.24, C.dark, it('FencePanelBase')); M.text('s', -5.4, 2.5, 0.12, 6.4, 3.4, 'Y-' + (i + 1), C.dark).hatch('s', 4, 2.4, 0.12, 9, 3, { c: C.dark, step: 2.2 }); }); });
    // дороги приходили в глухую стену: четыре закрытых шлюза
    const lock = (f, at, a, s, c) => M.on(f, at, a, 0, () => {
      M.bx(0, 0, 0.2, 16.4, 7, 0.44, SKIN, it('FenceGate')).bx(0, 0, 0.32, 16.4, 0.9, 0.5, C.dark, it('FenceGateSill')); for (const q of [2.4, 3.9, 5.4]) M.bx(0, q, 0.42, 16.4, 0.14, 0.1, C.mid, it('FenceGateRib')); M.bx(0, 0.9, 0.42, 0.24, 6.1, 0.14, C.dark, it('FenceGateSeam'));
      for (const k of [-1, 1]) M.bx(k * 9, 0, 0.55, 1.8, 9, 1.2, C.dark, { n: 'FenceGatePost', col: false }).bx(k * 9, 4.6, 1.15, 0.9, 2.2, 0.1, c, lit('FenceGateLamp')); M.bx(0, 7, 0.6, 16.4, 2, 1.3, c, { n: 'FenceGateBeam', col: false }).bx(0, 6.84, 0.85, 15, 0.18, 0.4, '#ffffff', lit('FenceGateGlow'));
      board(9, 7.15, 1.3, 1.7, s); M.text('s', -4.2, 3.7, 0.5, 5, 4, s.slice(-1), C.dark).hatch('s', 4.2, 3.7, 0.5, 6, 3.4, { c: C.dark, step: 2 });
    }); lock('n', 98, 0, 'GATE 1', C.main); lock('e', -100, 34, 'GATE 2', C.main); lock('s', -84, 42, 'GATE 3', C.main); lock('w', 96, 0, 'GATE 4', C.accent);
    for (const [x, z] of [[-94, 92], [90, 92], [90, -78], [-94, -78]]) { M.bx(x, 0, z, 2.2, 22, 2.2, C.dark, { n: 'LampPole' }); M.bx(x, 22, z, 7, 1, 7, C.dark, { n: 'LampHead' }); M.neon(x - 3, 21.7, z - 3, x + 3, 22, z + 3, '#ffffff'); }
    // фон
    M.mesa(-150, -200, { n: 5, w: 130, d: 80, h: 84, c: '#4a6572', yaw: 12 }).mesa(0, -250, { n: 5, w: 170, d: 80, h: 60, c: '#52707c', yaw: -8 }).mesa(150, -210, { n: 5, w: 110, d: 90, h: 70, c: '#4a6572', yaw: 18 }).mesa(240, -40, { n: 4, w: 90, d: 130, h: 80, c: '#46606c' }).mesa(-240, -30, { n: 4, w: 90, d: 130, h: 56, c: '#4a6572', yaw: -14 }).mesa(-250, 150, { n: 3, w: 90, d: 90, h: 38, c: '#52707c' }).mesa(240, 150, { n: 3, w: 90, d: 100, h: 46, c: '#52707c', yaw: 25 });
  });

  // ── проработка: фасад и крыши ──
  M.in('Facade', () => {
    // юг: стояк у башни, решётки под лентой окон, щиток у портала
    M.risers('s', 51, 38.4, 0, { h: 12.6, n: 2, r: 0.32, c: [C.main, C.mid] }); for (const x of [23, 32]) vent('s', 51, x, 3, { w: 5, h: 2 }); ebox('s', 51, 17.3, 3.2, { c: C.mid });
    // запад: узел климат-блока
    vent('w', -61, -16.6, 3.4, { w: 5, h: 3 }); ebox('w', -61, 6.4, 3.4, { c: C.mid, w: 3, h: 4 }); M.mark('w', -61.06, 9.2, 6.4, { w: 4, h: 1.4, s: 'AIR-3', v: 1, c: C.light });
    // север: лестница на крышу, стояк и щиток у ворот, светильники
    M.on('n', -51, 18.2, 1, () => { for (const k of [-1, 1]) M.bx(k * 0.9, 0, 0.7, 0.2, 29.4, 0.2, C.main, it('Ladder')); for (let i = 0; i < 13; i++) M.bx(0, 0.8 + i * 2.2, 0.7, 1.8, 0.18, 0.18, C.main, it('Ladder')); for (const q of [1.4, 10, 19, 27]) M.bx(0, q, 0.35, 2.2, 0.26, 0.7, C.dark, it('Clamp')); });
    M.risers('n', -51, 55, 0, { h: 12.6, c: [C.main, SKIN, C.dark] }); ebox('n', -51, 58, 3.2, { c: C.mid }); vent('n', -51, -16.4, 3.2, { w: 5, h: 2.8 }); for (const x of [-39, -13]) M.sconce('n', -51, x, 10.8, { w: 3 });
    // восток: стояк, щиток и решётка у шлюза
    M.risers('e', 61, 24.6, 0, { h: 12.6, n: 2, r: 0.28, c: [C.main, C.mid] }); ebox('e', 61, -12.6, 3.4, { c: C.mid, w: 3, h: 4 }); vent('e', 61, -17.8, 3.2, { w: 4.6, h: 2.6 }); 
    // крыша 42: тарелка, световой люк, опоры трубы, люк, трубный пучок
    M.dish(-58.4, 42, 33.6, 300, { r: 3.2 }); M.skylight(-32, 42, -8, 90, { w: 9, d: 5 }); for (const z of [-26, -13, 0]) M.bx(-24, 42, z, 1.6, 1.6, 0.8, C.dark, it('PipeSaddle')); M.bx(-16.6, 42, 10, 0.8, 1.6, 1.6, C.dark, it('PipeSaddle'));
    M.pipes(2, 42, 26, 0, { l: 18, n: 2 }); M.bx(9, 42, -24, 3.4, 1.2, 3.4, C.graph, { n: 'RoofHatch' }).bx(9, 43.2, -24, 3.7, 0.3, 3.7, C.main, it('RoofHatchLid')).bx(9, 43.5, -22.9, 1, 0.24, 0.3, C.dark, it('Handle'));
    // крыша 28 и терраса 14
    M.skylight(-47.4, 28, 9.4, 90, { w: 8, d: 4.4 }); M.spool(29.4, 28, -47.4, 0, { r: 1.7, w: 2 }); M.dish(21.6, 28, 37.6, 210, { r: 2.4 }); M.drum(43, 14, -13.6);
  });

  // ── проработка: двор ──
  M.in('Yard', () => {
    M.mark('s', 76, 2.9, -83.95, { w: 9, h: 3, s: 'EXIT', v: 2, c: C.light }).mark('e', -99.95, 2.9, 60, { w: 9, h: 3, s: 'EXIT', v: 2, c: C.light });
    for (const [x, z, c] of [[-13.8, 60.4], [13.8, 60.4], [-64.6, 22.6], [-64.6, 45.4], [31.6, -54.6], [52.6, -54.6], [70, -10.6, C.accent], [70, 10.6, C.accent]]) M.bollard(x, 0, z, { c });
    grate(0, 0.06, 59.9, 0, { l: 18, w: 2 }); grate(-64.6, 0.06, 34, 90, { l: 16, w: 2 }); grate(42, 0.06, -54.4, 0, { l: 15, w: 2 }); M.manhole(-46, 0, 68);
    // запад: приёмка
    M.drum(-65, 0, 15.6).drum(-67.6, 0, 16.4, { c: WH }).drum(-65.9, 0, 18.5, { c: C.dark }); M.softcase(-66.4, 0, 51, 12, { s: 'R-1' });
    // север: кабель и баллоны у энергоблока, слив бака
    M.spool(57, 0, -56, 25, { r: 2.2 }); M.pipe([[-31.8, 5.6, -68], [-35.4, 5.6, -68], [-35.4, 0, -68]], 0.8, C.main, { flange: 5 }); wheel('w', -36.2, -68, 3.4, { r: 1.1 });
    // север, у ограды: газовый киоск с баллонами — закрывает пустой угол, центр двора чистый
    M.at(-60, 0, -81.7, 0, () => { M.bx(0, 0.4, 0, 8, 5.6, 4, WH, { n: 'GasKiosk' }).bx(0, 0, 0, 7.6, 0.4, 3.6, C.dark, it('KioskBase')).bx(0, 6, 0, 8.4, 0.4, 4.4, C.dark, it('KioskRoof')); for (const k of [-1, 1]) M.bx(k * 1.9, 0.8, 2, 3.5, 4.8, 0.14, k > 0 ? C.main : '#c4ced0', it('KioskDoor')).bx(k * 0.5, 2.6, 2.1, 0.2, 1, 0.16, C.dark, it('Handle')); for (const q of [3.7, 4.2, 4.7]) M.bx(1.9, q, 2.08, 2.4, 0.2, 0.1, C.dark, it('KioskSlot')); M.text('s', -2.3, 3.7, 2.09, 2.2, 1.7, 'N2', C.dark); });
    M.bottles(-52.2, 0, -82.5, 0, { n: 4, c: [C.main, WH] }); M.cyl('x', -53.2, 5.72, -82.5, 0.16, 6, C.dark, it('GasPipe')); grate(-56, 0.06, -77.6, 0, { l: 12, w: 2 });
    // восток и площадка
    M.softcase(66.4, 0, -14.4, 90, { s: 'E-4', w: 5.4 }); M.drum(65, 0, 13.4, { c: WH }); M.floodlight(73.4, 0, 62, 304, { glow: '#e8f6ff' }); M.stack(-97.2, 0, -68, 90, {}).drum(-98.2, 0, -63.6, { c: WH }).drum(-95.9, 0, -62.9); M.cone(37.6, 0, 66, { c: C.accent }); M.softcase(35.6, 0, 82, 70, { w: 5.4, c: C.main, s: 'PAD' });
    for (const [x, z] of [[-94, 92], [90, 92], [90, -78], [-94, -78]]) M.bx(x, 0, z, 3.6, 1.2, 3.6, '#7b8a93', { n: 'LampBase' });
  });

  // ── глубина (третий проход): потолки, порталы, ниши, зоны пола, следы людей ──
  const LEAF = '#5f9580', GLOW = '#ffffff';
  /** Лужа: три пятна в одной плоскости. */
  const puddle = (x, b, z, yaw, k = 1, c = '#86b9bb') => M.at(x, b, z, yaw, () => { for (const [p, q, r] of [[0, 0, 1.5], [1.6, 0.5, 0.9], [-1.4, 0.8, 0.7]]) M.cyl('y', p * k, 0.02, q * k, r * k, 0.2, c, it('Puddle')); });
  /** Вскрытый ящик: крышка прислонена сзади, кассеты рассыпаны спереди. */
  const spill = (x, b, z, yaw, { c = WH, k = [C.main, PL, C.accent, C.main, PL] } = {}) => M.at(x, b, z, yaw, () => {
    M.bx(0, 0, 0, 3.4, 1.7, 2.4, c, { n: 'OpenCase' }).bx(0, 1.66, 0, 2.9, 0.1, 1.9, C.dark, it('OpenCaseInside')).bx(0, 0.75, 0, 3.5, 0.24, 2.5, C.dark, it('OpenCaseBand')).bx(-0.7, 1.6, 0.2, 1, 0.45, 1.2, k[0], it('Cassette')); M.part('b', [0, 1.06, -1.65], [3.4, 2.2, 0.3], c, { ...it('OpenCaseLid'), r: [24, 0, 0] });
    [[-1.5, 2.2, 20], [0.2, 2.7, -34], [1.7, 1.9, 8], [2.6, 3.2, 62], [-0.6, 3.9, 80]].forEach(([p, q, a], i) => M.part('b', [p, 0.17, q], [1.2, 0.34, 0.75], k[i], { ...it('Cassette'), r: [0, a, 0] }));
  });
  /** Опрокинутый стул: тот же стул, лёжа на боку. */
  const tipped = (x, b, z, yaw, c = C.accent) => M.at(x, b, z, yaw, () => { M.cyl('x', -1.3, 0.85, 0, 0.85, 0.24, C.dark, it('ChairFoot')).cyl('x', -0.55, 0.85, 0, 0.16, 1.3, GR, it('ChairPost')).bx(0.25, 0, 0, 0.36, 1.7, 1.6, c, it('Chair')).bx(1.1, 0.05, -0.75, 1.5, 1.6, 0.28, c, it('Chair')); });
  /** Вскрытая ниша в стене: щиток без крышки, пучок проводов, крышка на полу. */
  const gutted = (face, at, a, yy, { w = 4, h = 4, c = SKIN, k = [C.main, C.accent, PL] } = {}) => M.on(face, at, a, yy, () => {
    M.bx(0, 0, 0.08, w, h, 0.2, C.dark, it('OpenPanel')); for (const [p, q, u, v] of [[0, h - 0.2, w + 0.3, 0.25], [0, -0.05, w + 0.3, 0.25], [-w / 2, 0, 0.25, h], [w / 2, 0, 0.25, h]]) M.bx(p, q, 0.14, u, v, 0.34, c, it('OpenPanelFrame'));
    k.forEach((q, i) => { const X = (i - 1) * w * 0.22; M.cyl('y', X, h * 0.62, 0.36, 0.11, h * 0.66, q, it('LooseWire')); M.part('c', [X + 0.25, h * 0.2, 0.62], [1.1, 0.22, 0.22], q, { ...it('LooseWire'), r: [0, -60, -50] }); }); M.bx(w * 0.32, h * 0.55, 0.26, 0.7, 1, 0.3, GR, it('Breaker')).bx(w * 0.32, h * 0.55 + 0.7, 0.42, 0.4, 0.14, 0.06, C.accent, lit('Led'));
    M.part('b', [-w * 0.75, h * 0.47 - yy + 0.02, 0.95], [w * 0.92, h * 0.94, 0.18], c, { ...it('PanelCover'), r: [-17, 0, 0] });
  });

  M.in('Shaft', () => {
    // порталы двух главных выходов, рёбра вокруг светового фонаря
    M.portal('n', 15.5, 0, 0, { w: 12, h: 9, s: 'LOBBY' }); M.portal('s', -15.5, -10, 0, { s: 'CRYO' });
    M.ribsceil(-15.5, -15.5, 15.5, -10, 40, { ax: 'z', n: 5, h: 1.5, c: C.graph }).ribsceil(-15.5, 10, 15.5, 15.5, 40, { ax: 'z', n: 5, h: 1.5, c: C.graph }); M.ribsceil(-15.5, -10, -10, 10, 40, { ax: 'x', n: 3, h: 1.5, c: C.graph }).ribsceil(10, -10, 15.5, 10, 40, { ax: 'x', n: 3, h: 1.5, c: C.graph });
    M.wear(3.4, 0, 12.6, 0, { w: 8, d: 4.4, v: 1 });
  });
  // лестничные клетки: рама вокруг полосы света, лампы под высокими площадками (со стороны полосы света их нет: линии складывались бы в крест; под нижней — низко), номера полуэтажей
  for (const [g, cx, cz, yaw, c, tc, lv] of [['StairA', -50, -38, 0, C.dark, C.main, 'A'], ['StairB', 50, 38, 180, C.main, C.dark, 'B']]) M.in(g, () => M.at(cx, 0, cz, yaw, () => {
    for (const k of [-1, 1]) M.pilaster('s', -11.5, k * 1.9, 0, { h: 39.6, w: 1.5, d: 0.6, c });
    for (const u of [13.2, 27.2]) { for (const k of [-1, 1]) M.bx(k * 5.6, u - 0.4, 8.25, 0.7, 0.44, 6.3, C.dark, it('LandingRib')); M.bx(0, u - 0.24, 8.25, 9.4, 0.28, 1, C.dark, it('LandingLamp')).bx(0, u - 0.34, 8.25, 8.8, 0.14, 0.6, GLOW, lit('LandingLamp')); }
    // под нижней площадкой было темно: светлый щит на её испод и лампа поперёк стены (вдоль неё сложилась бы в крест с полосой света)
    M.box(-9.3, 6.06, -11.3, 9.3, 6.24, -5.2, SKIN, it('LandingSoffit')); for (const k of lv === 'A' ? [-1, 1] : [-1]) M.bx(k * 5.4, 5.9, -8.2, 0.9, 0.2, 5, C.dark, it('LandingLamp')).bx(k * 5.4, 5.82, -8.2, 0.5, 0.12, 4.6, GLOW, lit('LandingLamp'));
    if (lv === 'A') M.light([-5.4, 5, -10], [-5.4, 5, -6], GLOW, 0.8, 14);
    ['1-2', '2-3'].forEach((s, i) => M.mark('s', lv === 'A' ? -6 : 6, 11.6 + i * 14, -11.46, { w: 4.8, h: 2.2, s: lv + ' ' + s, v: 1, c: lv === 'A' ? C.light : tc })); // у Б слева щелевое окно
  }));
  M.in('StairA', () => {
    // тайник под площадкой: спальник, лампа, термос
    M.niche('s', -49.5, -44.8, 1.4, { w: 6.4, h: 4, c: C.graph, back: C.deep }, () => { M.trinkets(-0.6, 0, 0.36, 0, { w: 4, d: 0.5, n: 3 }); });
    M.bx(-44.6, 0, -47.3, 6.2, 0.36, 2.5, C.accent, it('Bedroll')).bx(-42.2, 0.36, -47.3, 1.2, 0.4, 2, PL, it('Pillow')).bx(-48.2, 0, -47.6, 0.9, 1.1, 0.9, C.dark, it('Lantern')).bx(-48.2, 0.3, -47.6, 0.96, 0.5, 0.96, '#d9fff8', lit('Lantern')); M.softcase(-42, 0, -44.2, 90, { w: 3.4, h: 2.2, d: 2 });
  });
  M.in('StairB', () => {
    // авария под площадкой: вскрытый щит, лужа, конус
    gutted('n', 49.5, 45, 1.2, { w: 4.4, h: 4 }); puddle(44.4, 0, 46, 30); M.cone(47.6, 0, 45.6, { c: C.accent }); M.bx(42.2, 0, 47.4, 1.8, 0.9, 1.1, C.main, it('Toolbox')).bx(42.2, 0.9, 47.4, 1.2, 0.3, 0.2, C.dark, it('Toolbox'));
  });
  M.in('Lobby', () => {
    // короб потолка со светом, пара пилястр по линии шлюза, витрина с колбами
    M.soffit(-15.5, 16.5, 15.5, 49.5, 12, { c: WH, glow: GLOW }); for (const [f, a] of [['e', -15.5], ['w', 15.5]]) M.pilaster(f, a, 35, 0, { h: 10.8, w: 1.5, c: WH, glow: '#d9fff8' });
    M.niche('w', 15.5, 40.2, 2.4, { w: 7, h: 6.2, back: C.deep }, () => { for (const [x, h, c] of [[-2, 2.6, C.main], [0, 3.8, '#d9fff8'], [2, 2, C.accent]]) M.cyl('y', x, 0.4, 0.4, 0.62, 0.8, C.dark, it('CoreStand')).cyl('y', x, 0.8 + h / 2, 0.4, 0.42, h, c, lit('CoreSample')); });
  });
  M.in('Receiving', () => {
    for (const [f, at, a] of [['s', 16.5, -50], ['s', 16.5, -28.4], ['n', 49.5, -36]]) M.pilaster(f, at, a, 0, { h: 11.5, c: C.graph });
    M.zone(-59, 16.8, -51.4, 23.4, 0, { c: '#7b878c' }); M.tyres(-52.6, 0.06, 31, 90, { l: 13, w: 8 }); spill(-18.6, 0, 26.4, 270);
  });
  M.in('Climate', () => { M.portal('s', -25.5, -50, 0, { s: 'STAIR A' }); });
  M.in('Quarantine', () => { M.raft(-28, 12, -5, { w: 5, d: 30, c: C.main }); });
  M.in('Samples', () => { M.soffit(-39.5, -49.5, -16.5, -26.5, 12, { b: 2.2, c: '#c9dcea', glow: '#a9d2ff' }); });
  M.in('Cryo', () => {
    // рёбра по сторонам от колпака колонны и ламп, между капсулами — пилястры со светом
    for (const x of [-12, -5.8, 5.8, 12]) M.ribsceil(x - 1, -46.2, x + 1, -16.5, 12, { ax: 'z', n: 1, h: 1, w: 1, c: '#3a1a2a' }); for (const x of [-13.8, -7.7, 7.7, 13.8]) M.pilaster('s', -49.5, x, 0, { h: 9.8, w: 1.4, c: '#5a0f42', cap: '#3a1a2a', glow: '#ff9cc8' });
  });
  M.in('Power', () => {
    // ремонт у распредщита: зона, снятая дверца, кабель к баку
    M.zone(32.6, -23.8, 45, -19, 0, { c: '#6d787d' });
    M.part('b', [45.9, 1.78, -16.98], [2.3, 3.6, 0.16], '#c4ced0', { ...it('PanelCover'), r: [12, 0, 0] }).bx(40.2, 0.6, -18.98, 2.4, 3.5, 0.2, C.dark, it('OpenPanel')); [C.main, C.accent, PL].forEach((q, i) => M.cyl('y', 39.6 + i * 0.6, 2.2, -19.22, 0.1, 2.6, q, it('LooseWire')));
    M.floorcable([[40.2, -19.2], [40.2, -22.6], [36, -22.6], [36, -27.6]], 0, { c: C.accent }); M.bx(43.4, 0, -21.4, 1.8, 0.9, 1.1, C.main, it('Toolbox')).bx(43.4, 0.9, -21.4, 1.2, 0.3, 0.2, C.dark, it('Toolbox'));
    M.partition(29.6, 0, -26.4, 90, { l: 5.6, s: 'E-7' }); // ширма ремонта: закрывает сквозной прострел в криозал и склад
  });
  M.in('WetLab', () => {
    M.raft(28, 12, 0, { w: 6.4, d: 20, c: C.graph });
    puddle(23.6, 0, 13.9, 20, 0.8); M.part('c', [22.6, 0.2, 13.2], [1.1, 0.4, 0.4], C.main, { ...it('Flask'), r: [0, 34, 0] });
  });
  M.in('Airlock', () => { lot(55.4, 12, 3, 90, { l: 21 }); M.portal('e', 40.5, 8, 0, { s: 'WET LAB' }); M.wear(54.6, 0.06, -3, 90, { w: 7, d: 5, v: 1 }); });
  M.in('Decon', () => { puddle(33.4, 0, 44, 0, 0.9, '#8fbfbe'); M.cone(36.8, 0, 43.4, { c: C.accent }); });
  // 2 этаж
  M.in('Servers', () => {
    // пилястры со светом, вскрытый кабельный канал у ряда B
    for (const [f, a, x, h] of [['s', -25.5, -42, 9.3], ['s', -25.5, -26.9, 9.3], ['n', -0.5, -42, 7.4]]) M.pilaster(f, a, x, y, { h, w: 1.6, c: C.graph, glow: C.main });
    M.text('n', -24, y + 9.6, -0.54, 6, 1.3, 'BOX', C.main);
    M.zone(-52, -7.2, -47.2, -2.8, y, { c: '#14181b', rim: GR, marks: null }); [C.main, C.accent, PL].forEach((c, i) => M.cyl('x', -49.6, y + 0.14, -6.1 + i * 1.1, 0.14, 4.3, c, it('LooseWire'))); M.part('b', [-44.6, y + 0.13, -4.4], [4.4, 0.2, 4], C.mid, { ...it('FloorPlate', { m: 'DiamondPlate' }), r: [0, 22, 0] });
    M.floorcable([[-49.6, -6.4], [-49.6, -9.6], [-45.5, -9.6]], y, { c: C.accent }); M.cone(-52.9, y, -8.4, { c: C.accent });
  });
  M.in('GlassWay', () => { M.portal('s', 0.5, -24, y, { s: 'SERVERS' }); M.wear(-23.4, y, 7.6, 90, { w: 7, d: 5, v: 2 }); });
  M.in('Archive', () => { spill(-24.6, y, -28.3, 180); });
  M.in('Observe', () => {
    // тёмный потолок в световой раме, стол-разрез на подиуме
    M.soffit(-15.5, -49.5, 15.5, -16.5, y + 12, { c: C.dark, glow: C.main }); M.podium(-9.4, -38.9, 9.4, -29.4, y, { h: 0.36, c: '#6d787e', edge: C.dark, glow: C.main }); M.floorcable([[9.4, -36.4], [11, -36.4], [11, -42]], y);
  });
  M.in('Collapse', () => {
    // голые балки в проломе, пилястры на уцелевших стенах
    M.girder(40.5, 27.9, -42.7, 0, { l: 20, h: 1.3 }).girder(40.5, 27.9, -28.3, 0, { l: 20, h: 1.3 }).girder(33, 27.9, -35.5, 90, { l: 13.6, h: 1.3 });
    for (const [f, a, x] of [['s', -49.5, 35], ['s', -49.5, 48.6], ['n', -16.5, 32.6]]) M.pilaster(f, a, x, y, { h: 12, c: C.deep });
    M.wear(24.6, y, -38, 60, { w: 8, d: 6, c: '#0a4a47', v: 1 });
  });
  M.in('Culture', () => {
    M.zone(25.6, -9.8, 33, 0, y, { c: '#8aa3a1' });
    M.niche('s', -15.5, 20.2, y + 2.6, { w: 6, h: 5.6, back: C.deep, glow: '#d6fff6' }, () => { M.bx(0, 0, 0.36, 4.8, 0.7, 0.6, C.dark, it('SproutTray')); for (const x of [-1.5, 0, 1.5]) M.tuft(x, 0.6, 0.36, { s: 0.85, c: '#4fae8a', n: 5 }); });
  });
  M.in('Med', () => {
    M.soffit(16.5, 26.5, 39.5, 49.5, y + 12, { b: 2.2, h: 1.1, c: WH, glow: '#ff9cc4' });
    // линия пульса вместо знака
    const P = [[0, 2], [2.8, 2], [3.7, 0.3], [5, 3.7], [5.9, 2], [9, 2]]; M.decal('n', 28, y + 8.6, 49.46, 9, 4, P.slice(1).map(([x, q], i) => { const [a, b] = P[i], l = Math.hypot(x - a, q - b) + 0.3; return { t: 'rect', x: (a + x) / 2 - l / 2, y: (b + q) / 2 - 0.19, w: l, h: 0.38, c: C.main, rot: Math.atan2(q - b, x - a) * 180 / Math.PI }; }));
  });
  M.in('Canteen', () => {
    M.raft(0, y + 12, 33, { w: 10, d: 22, c: C.main }); M.slats('w', 15.5, 31.4, y + 4.5, { w: 7, h: 6.2 }); M.planter(-5, y, 48.2, 0, { l: 8, c: WH, leaf: LEAF });
    M.cyl('x', -10.4, y + 0.27, 27, 0.26, 0.8, PL, it('Cup'));
  });
  M.in('Loggia', () => {
    M.ribsceil(-59.5, 21.67, -16.5, 44.33, y + 12, { ax: 'x', n: 2, h: 1.1, c: C.graph }); M.planter(-58.1, y, 24.5, 90, { l: 10, c: WH, leaf: LEAF }).planter(-30.4, y, 48.1, 0, { l: 7, c: WH, leaf: LEAF }); M.wear(-46, y, 24.6, 0, { w: 8, d: 5, v: 2 });
  });
  // 3 этаж
  M.in('Command', () => {
    // балки между лампами, рабочие зоны операторов, портал в операционную
    M.ribsceil(-63.5, 22.67, -16.5, 49.33, Y + 12, { ax: 'x', n: 2, h: 1.2, w: 1.2 }); M.zone(-57.6, 47.6, -22.6, 55.2, Y, { c: C.graph }); M.zone(-63.3, 20.8, -55.4, 43.4, Y, { c: C.graph }); M.portal('s', 16.5, -28, Y, { s: 'SURGERY' });
    M.trinkets(-56, Y + 3, 52.9, 180, { w: 2, d: 1, n: 2 });
  });
  M.in('Surgery', () => { M.portal('s', -25.5, -28, Y, { s: 'VAULT' }); });
  M.in('Vault', () => { M.soffit(-39.5, -49.5, -16.5, -26.5, Y + 12, { b: 2.4, c: '#131f7d', glow: '#8f9dff' }); M.podium(-34, -44, -22, -34, Y, { h: 0.36, c: '#4a56a8', edge: '#dfe4ff', glow: '#8f9dff' }); });
  M.in('Sterile', () => {
    // белые стены чистые: глубину дают две решётки чистого воздуха между лампами и одна ниша с культурами
    for (const x of [-5.33, 5.33]) cvent(x, Y + 12, -33, { s: 5, c: C.mid, k: SKIN });
    M.niche('w', 15.5, -21.4, Y + 2.8, { w: 6.4, h: 5.8, back: '#b9c6c8' }, () => { M.bx(0, 0, 0.36, 5, 0.5, 0.6, C.dark, it('JarStand')); [C.main, PL, C.accent].forEach((c, i) => M.cyl('y', (i - 1) * 1.6, 1.4, 0.36, 0.5, 1.8, c, it('Jar')).cyl('y', (i - 1) * 1.6, 2.45, 0.36, 0.54, 0.3, C.dark, it('JarCap'))); });
  });
  M.in('Meeting', () => {
    M.raft(0, Y + 12, 32.5, { w: 12, d: 12, c: C.graph }); M.slats('e', -15.5, 26, Y + 3.6, { w: 8, h: 6, c: C.deep }); M.planter(-11.8, Y, 48.1, 0, { l: 6.4, c: WH, leaf: LEAF }); tipped(8.4, Y, 40, 205);
  });

  // ── глубина: фасад и крыши ──
  M.in('Facade', () => {
    /** Козырёк с доской на кромке: у общего canopy буквы 0.6 stud и стоят не по центру; над воротами доска выше. */
    const awn = (face, at, a, yy, o) => { const h = o.w > 15 ? 2.3 : 1.5; M.canopy(face, at, a, yy, { ...o, s: '' }); M.on(face, at, a, yy, () => board(Math.min(o.w - 0.6, o.s.length * h * 0.6 + 1), -0.5, o.d + 0.1, h, o.s)); };
    // козырьки над входами, рамы вокруг больших окон, рёбра на глухой стене хранилища
    awn('w', -61, -29.5, 10.2, { w: 9, d: 3.4, s: 'STAIR A' }); awn('e', 61, 29.5, 10.2, { w: 9, d: 3.4, c: C.accent, s: 'STAIR B' }); awn('w', -61, 34, 12.4, { w: 24, d: 5, s: 'RECEIVING' }); awn('n', -51, 42, 12.4, { w: 20, d: 5, c: SKIN, s: 'POWER' });
    M.oriel('w', -61, 8, 16.5, { w: 10, h: 7.5 }).oriel('n', -51, 0, 17, { w: 24, h: 6 }).oriel('n', -51, -28.5, 17, { w: 17, h: 6 }).oriel('s', 51, 0, 17, { w: 28, h: 7 }); M.fins('n', -51, -28, 30.8, { w: 20, h: 9, n: 9 });
    // западная крыша: бак с трассой, мачта, скамья с зеленью у стены
    M.tank(-56.2, 28, -20.4, { r: 2.6, h: 8, leg: 0.8, c: C.main }); M.pipes(-59.2, 28, -8.6, 90, { l: 17, n: 2, r: 0.35, c: [C.main, WH], lift: 0.5 }); M.mast(-43.6, 28, 13, { h: 18 }); awn('w', -41, -6, 37.4, { w: 9, d: 3.4, s: 'SURGERY' });
    M.planter(-42.5, 28, -16.6, 90, { l: 9, c: WH, leaf: LEAF }); M.bench(-45.4, 28, -16.6, 90, { w: 7 }); M.plate(-50, 28, -23.4, 0, { w: 7, d: 3.4 }).plate(-43.2, 28, -6, 90, { w: 7, d: 3.4 });
    // восточная терраса: пергола со скамьёй и зеленью, кадка под окном инкубатора
    for (const x of [54, 59.2]) for (const z of [11, 21.6]) M.bx(x, 14, z, 0.6, 9.6, 0.6, C.dark, { n: 'PergolaPost' }); for (const x of [54, 59.2]) M.bx(x, 23.6, 16.3, 0.6, 0.6, 12.2, C.dark, { n: 'PergolaBeam', col: false }); for (let i = 0; i < 7; i++) M.bx(56.6, 24.2, 10.9 + i * 1.8, 7, 0.5, 0.7, C.main, { n: 'PergolaSlat', col: false });
    M.planter(58, 14, 16.3, 90, { l: 9, c: WH, leaf: LEAF }).planter(42.6, 14, -6.6, 90, { l: 9, c: WH, leaf: LEAF }); awn('e', 41, 6, 23.7, { w: 10, d: 3.4, s: 'CULTURE' }); M.plate(43.2, 14, 6, 90, { w: 7, d: 3.4 });
    // крыша 42: три вытяжные трубы разной высоты
    for (const [x, z, h] of [[8.4, 42.4, 9], [11.6, 42.4, 12], [10, 45.4, 6.6]]) M.cyl('y', x, 42 + h / 2, z, 1.15, h, SKIN, { n: 'Stack' }).cyl('y', x, 42 + h - 0.5, z, 1.32, 1, C.dark, it('StackCap')).cyl('y', x, 42 + h * 0.62, z, 1.2, 0.8, C.main, it('StackBand')); M.bx(10, 42, 43.6, 7, 0.7, 6.4, C.dark, { n: 'StackBase' });
  });

  // ── глубина: двор и горизонт ──
  M.in('Yard', () => {
    const CB = '#93a3a9';
    /** Газон у ограды: грунт, бордюр по открытым сторонам, трава и камни. side — с какой стороны двор. */
    const bed = (x0, z0, x1, z1, side, seeds) => {
      M.paint(x0, z0, x1, z1, 0, '#4d625f', { up: 0.1, m: 'Ground' }); const h = { h: 0.4, c: CB };
      if (side !== 'e') M.curb(x0, z0, x0, z1, 0, h); if (side !== 'w') M.curb(x1, z0, x1, z1, 0, h); if (side !== 's') M.curb(x0, z0, x1, z0, 0, h); if (side !== 'n') M.curb(x0, z1, x1, z1, 0, h);
      for (const [k, x, z, q] of seeds) if (k) M.rock(x, 0, z, { s: k, c: '#61747b', yaw: q }); else M.tuft(x, 0.05, z, { s: q, c: LEAF, n: 6 });
    };
    bed(-100, -34, -95.4, -8, 'e', [[2.6, -98, -28, 20], [0, -97.4, -24, 1.5], [0, -98.4, -20.6, 1.1], [0, -97, -14, 1.3], [1.6, -97.6, -11, 60]]);
    bed(-100, 67, -95.4, 90, 'e', [[0, -97.6, 70.4, 1.3], [2.8, -97.8, 76, 80], [0, -97, 80, 1.6], [0, -98.2, 82.6, 1.1], [0, -97.4, 87, 1.4]]);
    bed(-72, 93.4, -36, 98, 'n', [[0, -69, 95.6, 1.3], [2.4, -63, 95.8, 10], [0, -59.4, 95.6, 1.6], [0, -52, 96, 1.2], [0, -45, 95.6, 1.5], [1.8, -41.6, 95.8, 40]]);
    bed(40, 93.4, 76, 98, 'n', [[1.8, 43.4, 95.8, 0], [0, 46.6, 95.6, 1.4], [0, 55, 95.8, 1.1], [2.8, 61, 95.8, 35], [0, 65, 95.6, 1.6], [0, 72.6, 95.8, 1.2]]);
    bed(91.4, 55, 96, 80, 'w', [[0, 93.6, 58, 1.2], [2.6, 93.8, 63, 70], [0, 93.4, 67.4, 1.6], [0, 94, 76, 1.3]]);
    bed(91.4, 14, 96, 30, 'w', [[0, 93.6, 17, 1.4], [2, 93.8, 21, 15], [0, 93.6, 26, 1.6]]);
    bed(-46, -84, -14, -79.4, 's', [[0, -42.6, -81.6, 1.5], [2.6, -36, -81.8, 25], [0, -32, -81.6, 1.2], [0, -24, -81.8, 1.6], [1.8, -18, -81.6, 60]]);
    // бордюры дорог с краской карты
    const RD = { c: CB, mark: C.main }; M.curb(-14.5, 63, -14.5, 97, 0, RD).curb(14.5, 63, 14.5, 77, 0, RD).curb(-98, 21.5, -70, 21.5, 0, RD).curb(-98, 46.5, -70, 46.5, 0, RD).curb(29.7, -82, 29.7, -69, 0, RD).curb(54.4, -82, 54.4, -61, 0, RD); for (const z of [-10.5, 10.5]) M.curb(74, z, 95, z, 0, { c: CB, mark: C.accent });
    M.planter(-17.6, 0, 73, 90, { l: 8, c: WH, leaf: LEAF }).planter(18.4, 0, 65.6, 90, { l: 8, c: WH, leaf: LEAF }).planter(-62.7, 0, -40.4, 90, { l: 9, c: WH, leaf: LEAF }).planter(62.7, 0, 41.6, 90, { l: 9, c: WH, leaf: LEAF }).planter(-28, 0, -52.7, 0, { l: 12, c: WH, leaf: LEAF });
    M.tyres(-5.4, 0.04, 80, 0, { l: 26, w: 7 }); M.tyres(-81, 0.04, 33, 90, { l: 26, w: 7 }); M.tyres(41, 0.04, -68, 0, { l: 20, w: 7 }); M.wear(76, 0.04, 0, 90, { w: 8, d: 6, v: 1 });
    // дальний план: промзона, эстакада, мачты — чуть темнее тумана
    const FC = '#45606b'; M.farplant(-214, 56, { yaw: 90, w: 96, h: 46, c: FC }).farplant(96, 214, { yaw: 180, w: 86, h: 40, c: FC }); M.farbridge(-70, 200, { l: 230, h: 24, c: FC }); M.farmast(204, 56, { h: 118, c: FC }); M.farmast(-74, -178, { h: 96, c: FC });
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
  const out = M.finish(); out.parts = out.parts.filter((p) => !(p.n === 'Belt' && p.s[1] < 0.2) && !(p.n === 'Seam' && Math.max(...p.s) < 2.1)); // обрезки пояса внутри подоконников и огрызки швов короче двух studs
  return out;
}
