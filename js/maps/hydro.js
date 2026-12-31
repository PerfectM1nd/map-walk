// HYDRO 06 — насосная станция. Схема «кольцо вокруг резервуара»: двусветный зал в центре, комнаты по кругу, стеклянный мост в отдельный блок.
import { MapBuilder } from '../kit.js';
export const id = 'hydro-06', name = 'Hydro 06', color = '#c6e010';

export function make() {
  const C = { main: '#c6e010', dark: '#25272a', light: '#d9dbd8', mid: '#8a8f93', accent: '#12b3a4', hot: '#ff2f68', floor: '#a9aca9', ceil: '#c9ccc9', roof: '#8d8b88', line: '#6b6f70', glass: '#a8d4d2', cut: '#191b1d' };
  const M = new MapBuilder({
    id, name, colors: C, players: '8–12', size: [192, 112, 28],
    desc: 'Насосная станция. Комнаты кольцом вокруг высокого зала с резервуарами, стеклянный мост ведёт в отдельный док.',
    bounds: [-128, -84, 128, 96], planH: 185, planTilt: [0, 80], planCenter: [0, 2],
    ext: { c: C.main, lo: '#2b2d30', loH: 3 }, parapet: 1.4,
    levels: [{ name: '1 этаж', y: 0, cut: 9.5 }, { name: '2 этаж', y: 14, cut: 23.2 }],
    view: { eye: [92, 92, 172], look: [-4, 4, 6] },
    env: { sky: ['#5f8394', '#c3d0cd', '#8f9a98'], fog: { c: '#b4c2c1', d: 0.0034 }, hemi: ['#e8f0f2', '#c4c4ae', 2.5], sun: { c: '#fff1d6', i: 3.1, dir: [0.55, 0.75, 0.62] }, planet: { dir: [-0.5, 0.42, -0.9], size: 0.17, c: '#8fa9b4', c2: '#dfe6df' }, exposure: 1.18, bloom: 0.22, gain: 0.62 },
  });
  const LW = { c: '#ffffff', i: 1.5, n: 2, amb: 0.42, haze: '#c9d2cf', hd: 0.004 };
  const L = (o) => ({ ...LW, ...o });

  // ── свои мелкие формы: приборы, арматура, стекло ──
  const S = { col: false, sh: false }, B = { col: false }; // S — мелочь; B — заметные детали: с тенью (без неё просмотрщик рисует сквозь них затенение стены)
  /** Манометр: чёрный обод, белое поле, стрелка. */
  const gauge = (f, at, a, y, r = 0.9, k = 40) => M.on(f, at, a, y, () => { M.cyl('z', 0, 0, 0.25, r, 0.5, C.dark, { ...B, n: 'Gauge' }).cyl('z', 0, 0, 0.5, r * 0.8, 0.12, '#ffffff', { ...B, n: 'GaugeFace' }).part('b', [0, r * 0.12, 0.6], [r * 0.95, 0.14, 0.08], C.hot, { ...S, r: [0, 0, k], n: 'GaugeNeedle' }); });
  /** Маховик задвижки: ось 'x' | 'z', (x, y, z) — центр обода. */
  const wheel = (ax, x, y, z, r = 0.8) => M.cyl(ax, x, y, z, r, 0.24, C.hot, { ...B, n: 'Valve' }).cyl(ax, x, y, z, 0.2, 0.7, C.dark, { ...B, n: 'ValveHub' });
  /** Гребёнка: общий коллектор на стене и отводы вниз с задвижками. h — высота коллектора над y. */
  const manifold = (f, at, a, y, { l = 14, n = 4, h = 5, c = C.accent, c2 = C.light } = {}) => M.on(f, at, a, y, () => {
    M.cyl('x', 0, h, 0.65, 0.5, l, c, { ...B, n: 'Header' }); for (const k of [-1, 0, 1]) M.bx(k * l * 0.44, h - 0.7, 0.4, 0.4, 1.4, 0.8, C.dark, { ...S, n: 'Bracket' });
    for (let i = 0; i < n; i++) { const q = (i - (n - 1) / 2) * l / n; M.cyl('y', q, h / 2, 0.6, 0.3, h, i % 2 ? c : c2, { ...B, n: 'Riser' }); wheel('z', q, h * 0.55, 1.02, 0.6); }
    M.bx(0, 0.5, 0.35, l * 0.86, 0.3, 0.7, C.dark, { ...S, n: 'Clamp' });
  });
  /** Капсула с заглушкой под кабель (без неё трубка у изголовья висит). */
  const pod = (x, y, z, yaw, o) => M.at(x, y, z, yaw, () => M.pod(0, 0, 0, 0, o).bx(-1.1, 0, -(o.l || 8) / 2 - 0.7, 0.8, 0.8, 0.6, C.dark, { ...S, n: 'PodPlug' }));
  /** Штатив с пробирками. */
  const tubes = (x, y, z, yaw, c = C.accent) => M.at(x, y, z, yaw, () => { M.bx(0, 0, 0, 2.6, 0.2, 0.9, C.dark, { ...B, n: 'TubeRack' }).bx(0, 0.75, 0, 2.6, 0.12, 0.7, '#ffffff', { ...B, n: 'TubeRack' }); for (let i = 0; i < 4; i++) M.cyl('y', -0.96 + i * 0.64, 0.75, 0, 0.2, 1.2, i === 2 ? C.main : c, { ...B, n: 'Tube' }); });
  /** Колба: шар, горло, ободок. */
  const flask = (x, y, z, r, c) => M.ball(x, y + r * 0.92, z, r, c, { ...B, n: 'Flask' }).cyl('y', x, y + r * 2.1, z, r * 0.36, r * 1.1, '#ffffff', { ...B, n: 'FlaskNeck' });
  /** Раковина: светлый борт и тёмная чаша. */
  const basin = (x, y, z, w, d) => M.bx(x, y, z, w, 0.2, d, '#ffffff', { ...B, n: 'Sink' }).bx(x, y + 0.08, z, w - 0.4, 0.15, d - 0.4, C.mid, { ...B, n: 'SinkBowl' });
  /** Доска на стене с рисунком: рама, плита, лист графики. items — от левого верхнего угла плиты. */
  const board = (f, at, a, y, w, h, items, { c = '#dfe1de', trim = C.dark } = {}) => M.on(f, at, a, y, () => { M.bx(0, 0, 0.08, w, h, 0.22, trim, { ...B, n: 'BoardFrame' }).bx(0, 0.2, 0.18, w - 0.4, h - 0.4, 0.14, c, { ...B, n: 'Board' }); if (items) M.decal('s', 0, h / 2, 0.27, w - 0.8, h - 0.8, items); });
  /** План этажа по настоящим комнатам карты; here — комната, где висит план. */
  const plan = (f, at, a, y, w, h, lvl, here) => { const k = Math.min((w - 0.8) / 192, (h - 1.7) / 112), X = (x) => (x + 96) * k + (w - 0.8 - 192 * k) / 2, Z = (z) => (z + 52) * k + 0.85;
    const it = [{ t: 'text', x: 0, y: 0, w: w - 0.8, h: 0.62, s: `HYDRO 06 / ${lvl ? 2 : 1}`, c: C.dark, f: 'mono', al: 'left' }]; for (const q of M.rooms) if (q.y === lvl || (lvl && q.id === 'Hall')) it.push({ t: 'rect', x: X(q.r[0]) + 0.03, y: Z(q.r[1]) + 0.03, w: (q.r[2] - q.r[0]) * k - 0.06, h: (q.r[3] - q.r[1]) * k - 0.06, c: q.id === here ? C.hot : C.dark }); return board(f, at, a, y, w, h, it); };
  /** Подвесной указатель: стрелка вперёд и подпись, на каждой стороне своя. */
  const pointer = (x, y, z, w, h, drop, front, back) => { M.bx(x, y - drop - h, z, w, h, 0.36, C.main, { ...B, n: 'Pointer' }); for (const k of [-1, 1]) M.bx(x + k * w * 0.36, y - drop, z, 0.16, drop, 0.16, C.dark, { ...S, n: 'Hanger' });
    for (const [f, k, t] of [['s', 1, front], ['n', -1, back]]) M.decal(f, x, y - drop - h / 2, z + k * 0.2, w - 0.8, h - 0.5, [{ t: 'rect', x: 0.62, y: 0.2, w: 0.18, h: h - 0.8, c: C.dark }, { t: 'rect', x: 0.1, y: 0.4, w: 0.8, h: 0.18, c: C.dark, rot: -45 }, { t: 'rect', x: 0.52, y: 0.4, w: 0.8, h: 0.18, c: C.dark, rot: 45 }, { t: 'text', x: 1.9, y: 0.1, w: w - 2.8, h: h - 0.7, s: t, c: C.dark, f: 'mono', al: 'left' }]); };
  /** Каска: купол, гребень, козырёк, фонарь. dir — куда козырёк по x. */
  const helmet = (x, y, z, c, dir = 1) => M.ball(x, y + 0.42, z, 0.62, c, { ...B, n: 'Helmet' }).cyl('y', x, y + 0.16, z, 0.66, 0.3, c, { ...B, n: 'Helmet' }).bx(x + dir * 0.5, y + 0.2, z, 0.8, 0.12, 0.9, c, { ...B, n: 'HelmetPeak' }).bx(x, y + 0.5, z, 0.72, 0.58, 0.2, c, { ...B, n: 'HelmetRidge' }).bx(x + dir * 0.6, y + 0.55, z, 0.24, 0.34, 0.4, C.dark, { ...B, n: 'HelmetLamp' });
  /** Микроскоп. */
  const scope = (x, y, z, yaw) => M.at(x, y, z, yaw, () => { M.bx(0, 0, 0, 1.1, 0.25, 1.4, C.dark, { ...B, n: 'Scope' }).bx(0, 0.25, -0.45, 0.4, 1.5, 0.4, '#ffffff', { ...B, n: 'Scope' }).bx(0, 0.75, 0.1, 0.9, 0.14, 0.9, C.dark, { ...B, n: 'Scope' }); M.part('b', [0, 1.75, -0.05], [0.42, 0.42, 1.5], '#ffffff', { ...B, r: [-35, 0, 0], n: 'Scope' }); });

  // ── 1 этаж ──
  M.room({ id: 'Hall', name: 'Резервуар', r: [-56, -20, 0, 20], h: 26, volY: -6, wall: { c: C.light, lo: C.main, loH: 3.2, hi: C.dark, hiH: 2 }, walls: { s: { c: C.main, lo: C.dark, loH: 3.2 } }, floor: '#b4b7b3', ceil: '#3a3d40', ext: { c: '#c9ccc8', hi: C.main, top: 25 }, light: L({ kind: 'ring', i: 2.1, n: 3, dir: 'z', len: 26, amb: 0.5, haze: '#b9cfca', hd: 0.007 }) });
  M.room({ id: 'CorridorN', name: 'Северный коридор', r: [-56, -32, 0, -20], wall: { c: C.light, lo: C.dark, loH: 3 }, floor: '#8f9492', light: L({ kind: 'twin', n: 1, len: 40, i: 1.5 }) });
  M.room({ id: 'Filters', name: 'Фильтры', r: [-56, -52, -28, -32], wall: { c: C.accent, lo: '#0c5f5a', loH: 3 }, floor: '#7f9592', light: L({ c: '#d8fff6', amb: 0.4, haze: '#7ecabf', hd: 0.01 }) });
  M.room({ id: 'WaterLab', name: 'Лаборатория воды', r: [-28, -52, 0, -32], wall: { c: '#eceeec', hi: C.accent, hiH: 2 }, floor: '#d4d7d4', light: L({ kind: 'twin', i: 1.35 }) });
  M.room({ id: 'Reagents', name: 'Склад реагентов', r: [0, -52, 32, -20], wall: { c: C.main, lo: C.dark, loH: 4 }, floor: '#9b9e9b', light: L({ kind: 'cage', amb: 0.36 }) });
  M.room({ id: 'EastHall', name: 'Восточный холл', r: [0, -20, 32, 12], wall: { c: C.light, lo: C.main, loH: 4 }, floor: '#b8bbb7', light: L({ n: 2, dir: 'z', len: 18 }) }); // полоса, а не круглые: средний круг врезался бы в капители колонн
  M.room({ id: 'Duty', name: 'Дежурная', r: [0, 12, 32, 30], wall: { c: '#e6e8e5', lo: C.mid, loH: 3 }, floor: '#8b908f', light: L({ kind: 'round', n: 1, len: 20 }) });
  M.room({ id: 'Lockers', name: 'Раздевалка', r: [0, 30, 32, 52], wall: { c: C.hot, lo: '#7d1236', loH: 3 }, floor: '#b9bbb9', light: L({ c: '#ffe6ec', amb: 0.36, haze: '#d995a8', hd: 0.009 }) });
  M.room({ id: 'Check', name: 'Досмотр', r: [-12, 20, 0, 52], wall: { c: C.light, lo: C.dark, loH: 3 }, floor: '#8d9290', light: L({ kind: 'twin', n: 1, dir: 'z', len: 22 }) });
  M.room({ id: 'Lobby', name: 'Вестибюль', r: [-40, 20, -12, 52], wall: { c: C.main, lo: C.dark, loH: 3 }, floor: '#c2c5c1', light: L({ kind: 'round', n: 2, dir: 'z', len: 20, i: 1.8 }) });
  M.room({ id: 'Archive', name: 'Архив', r: [-56, 20, -40, 52], wall: { c: C.dark, hi: C.main, hiH: 2 }, floor: '#6f7475', light: L({ kind: 'cage', n: 1, dir: 'z', len: 18, i: 1.1, amb: 0.3 }) });
  M.room({ id: 'Pumps', name: 'Насосный зал', r: [-96, -32, -56, 20], wall: { c: C.light, lo: C.main, loH: 5 }, floor: '#9da19f', light: L({ n: 2, dir: 'z', len: 34, i: 2 }) });
  M.room({ id: 'Electrical', name: 'Щитовая', r: [-96, 20, -56, 52], wall: { c: '#3b3e42', lo: C.main, loH: 1.4 }, floor: '#63686a', light: L({ kind: 'cage', c: '#fff2c4', n: 2, i: 1.2, amb: 0.28, haze: '#a29d7c', hd: 0.007 }) });
  M.room({ id: 'Vent', name: 'Венткамера', r: [-96, -52, -56, -32], wall: { c: C.mid, lo: C.dark, loH: 3 }, floor: '#737879', light: L({ kind: 'cage', n: 1, len: 24, i: 1.2, amb: 0.3 }) });
  // отдельный блок
  M.room({ id: 'Dock', name: 'Погрузочный док', r: [56, -36, 96, 4], wall: { c: C.light, lo: C.main, loH: 5 }, floor: '#a4a7a4', ext: { c: '#cfd2ce', lo: '#2b2d30', loH: 3, hi: C.main, top: 11 }, light: L({ kind: 'cage', n: 3, i: 1.7 }) });
  M.room({ id: 'Workshop', name: 'Мастерская', r: [56, 4, 96, 36], wall: { c: C.accent, lo: C.dark, loH: 3 }, floor: '#8a9391', ext: { c: '#cfd2ce', lo: '#2b2d30', loH: 3, hi: C.main, top: 11 }, light: L({ kind: 'pendant', c: '#e2fff8', amb: 0.36, haze: '#8bcfc4', hd: 0.007 }) });
  // ── 2 этаж ──
  const y = 14;
  M.room({ id: 'Servers', name: 'Серверная', r: [-56, -52, -28, -20], y, wall: { c: '#2f3236', hi: C.accent, hiH: 1.5 }, floor: '#54595c', ceil: '#3a3d40', ext: { c: '#c9ccc8', hi: C.main, top: 24 }, light: L({ kind: 'twin', c: '#9ffbe9', i: 1.7, amb: 0.46, haze: '#2f6b66', hd: 0.007 }) });
  M.room({ id: 'Analytics', name: 'Аналитика', r: [-28, -52, 0, -20], y, wall: { c: '#eceeec', lo: C.main, loH: 3 }, floor: '#b9bcb9', ext: { c: C.dark, hi: C.main, top: 24 }, light: L({ kind: 'twin', i: 1.7 }) });
  M.room({ id: 'Control', name: 'Диспетчерская', r: [-44, 20, -8, 60], y, wall: { c: C.dark, lo: '#34373b', loH: 3, hi: C.main, hiH: 1.5 }, floor: '#5f6466', ceil: '#2f3235', ext: { c: C.dark, lo: C.main, loH: 1.6, base: 13, hi: C.main, top: 26.5 }, light: L({ c: '#f3ffd0', n: 2, i: 1.3, amb: 0.34, haze: '#8f9c74', hd: 0.006 }) });
  M.room({ id: 'UpperHall', name: 'Верхний холл', r: [0, -20, 32, 12], y, wall: { c: C.light, lo: C.dark, loH: 3 }, floor: '#aeb1ad', light: L({ kind: 'round', n: 2, dir: 'z', len: 18 }) });
  M.room({ id: 'Lounge', name: 'Комната отдыха', r: [0, 12, 32, 36], y, wall: { c: C.accent, hi: C.light, hiH: 3 }, floor: '#cfd1cd', light: L({ kind: 'round', i: 1.6, haze: '#a6d8d0', hd: 0.006 }) });
  M.room({ id: 'Bridge', name: 'Стеклянный мост', r: [32, -10, 56, 2], y, h: 10, wall: { c: C.dark }, floor: '#8c918f', ceil: '#dfe1de', parapet: 0.2, ext: { c: '#d5d8d4', lo: C.dark, loH: 1.4, base: 13 }, light: L({ kind: 'twin', n: 1, len: 16, i: 1 }) });
  M.room({ id: 'Barracks', name: 'Казарма смены', r: [56, -12, 96, 36], y, wall: { c: '#e4e6e3', lo: C.main, loH: 4 }, floor: '#9a9e9c', light: L({ n: 3, i: 1.6 }) });

  // ── проёмы ──
  const D = (ax, at, a, o) => M.door(ax, at, a, o);
  D('z', -20, -40, { label: 'N-01' }); D('z', -20, -8, { label: 'N-02' });
  D('z', 20, -26, { w: 12, h: 9 }); D('z', 20, -48, {}); D('x', -56, 14, { label: 'P-06' }); D('x', 0, -4, { w: 9, h: 9 });
  D('z', -32, -42, { label: 'F-03' }); D('z', -32, -14, {}); D('x', -56, -26, {}); D('x', 0, -26, {});
  D('x', -28, -46, {}); M.window('x', -28, -42, -34, 3.5, 9, { mull: 4 });
  D('x', -56, -42, {}); D('z', -32, -76, { w: 8 }); D('x', 0, -42, {}); D('z', -20, 28, { w: 6, label: 'R-04' });
  M.gate('x', 32, -36, { w: 14, h: 10.5 }); D('x', 32, -16, { w: 6 });
  D('z', 12, 8, {}); D('z', 30, 16, {}); D('x', 0, 24, {}); D('x', 0, 42, {}); D('x', 32, 42, {});
  M.window('x', 32, 15, 27, 4, 9.5, { mull: 6 });
  D('x', -12, 28, { w: 7 }); M.window('x', -12, 34, 48, 3.6, 9, { mull: 7 });
  D('x', -40, 40, {}); D('x', -56, 44, {}); D('z', 20, -84, { w: 8 }); D('x', -96, 40, {}); M.gate('x', -96, -8, { w: 18, h: 10.5 }); D('z', -52, -76, {});
  M.gate('z', 52, -26, { w: 16, h: 10, drop: 1.6 });
  M.gate('x', 56, -26, { w: 14, h: 10.5 }); M.gate('z', -36, 76, { w: 20, h: 10.5, drop: 2.4 }); D('z', 4, 64, { w: 10, h: 9 }); M.gate('z', 36, 68, { w: 14, h: 10.5 }); D('x', 96, -10, {});
  M.window('z', -52, -52, -32, 5, 9.5, { mull: 7 }); M.window('z', -52, -24, -4, 4, 9.5, { mull: 7 });
  M.window('x', 96, -32, -18, 5, 9.5, { mull: 7 });
  // 2 этаж
  D('z', -20, -46, { y }); D('z', -20, -8, { y }); M.window('z', -20, -26, -13, 16.5, 23, { mull: 6 }); D('x', -28, -36, { y });
  D('z', 20, -40, { y }); D('z', 20, -12, { y }); M.window('z', 20, -35, -17, 16.5, 23.5, { mull: 6 });
  D('x', 0, -16, { y }); D('x', 0, 16, { y }); D('x', -56, -16, { y }); D('x', -56, 16, { y });
  D('z', 12, 8, { y }); D('z', -20, 28, { y }); D('x', 32, -4, { y, w: 8, h: 8 }); D('x', 56, -4, { y, w: 8, h: 8 }); D('z', 36, 20, { y }); D('z', -12, 80, { y });
  M.window('z', -10, 33, 55, 15, 23, { mull: 7.3 }); M.window('z', 2, 33, 55, 15, 23, { mull: 7.3 });
  M.window('z', 60, -42, -10, 16.6, 23.6, { mull: 8 }); M.window('x', -44, 34, 58, 16.6, 23.6, { mull: 8 }); M.window('x', -8, 38, 58, 16.6, 23.6, { mull: 7 });
  M.window('z', -52, -24, -4, 17, 23, { mull: 7 }); M.window('x', 32, 15, 33, 17, 23, { mull: 6 });
  M.window('x', 96, -8, 32, 17, 23, { mull: 8 }); M.window('z', 36, 60, 92, 17, 23, { mull: 8 }); M.window('x', 56, 8, 32, 17, 23, { mull: 8 });

  // ── лестницы и дыры ──
  M.hole([9, -20, 24, -12], 11, 14.5); M.in('EastHall', () => M.stairs(4, 0, -15.8, '+x', { w: 7, c: C.mid }));
  M.in('UpperHall', () => M.box(0.5, 12, -19.98, 31.5, 13.98, -19.5, C.dark, { n: 'HoleTrim' }).rail([[24, -11.7], [8.7, -11.7], [8.7, -19.4]], y));
  M.hole([86, 10, 94, 26], 11, 14.5); M.in('Workshop', () => M.stairs(90, 0, 30, '-z', { c: C.mid }));
  M.in('Barracks', () => M.rail([[85.6, 26], [85.6, 10]], y).rail([[85.6, 26.4], [94.4, 26.4]], y));

  // ── зал с резервуарами ──
  M.in('Hall', () => {
    M.hole([-44, -10, -12, 10], -1.5, 0.5);
    M.box(-45, -5, -11, -11, -4, 11, '#0d5f59', { n: 'PoolFloor', m: 'Concrete' });
    for (const [a, b, c, d] of [[-45, -11, -43.9, 11], [-12.1, -11, -11, 11], [-44, -11, -12, -9.9], [-44, 9.9, -12, 11]]) M.box(a, -5, b, c, -0.02, d, '#0f8379', { n: 'PoolWall', m: 'Concrete' });
    M.box(-44, -2.1, -10, -12, -2, 10, '#1fe0cd', { n: 'Water', m: 'Glass', t: 0.35, col: false, sh: false });
    M.light([-40, -1, 0], [-16, -1, 0], '#23e6d2', 1.1, 18);
    M.wedge(-18, -4, -10, -12, 0, -4, '+x', C.dark, { n: 'PoolRamp' });
    M.tank(-36, -4, 0, { r: 6, h: 25, c: C.main, n: '06', leg: 3 }); M.at(-20, -4, 0, 180, () => M.tank(0, 0, 0, { r: 6, h: 25, c: '#dfe1de', n: '08', leg: 3, face: 'n' })); // развёрнут: лесенка не режет мостик
    M.pipe([[-34, 11.2, -5], [-34, 11.2, -19]], 1.1, C.main, { flange: 7 }); M.pipe([[-18, 11.2, 5], [-18, 11.2, 19]], 1.1, C.light, { flange: 7 });
    M.pipe([[-55.8, 23.6, -17], [-0.2, 23.6, -17]], 1, C.accent, { flange: 13 }); M.pipe([[-55.8, 23.6, 17], [-0.2, 23.6, 17]], 1, C.main, { flange: 13 });
    // галереи и мостик
    for (const [a, b, c, d] of [[-56, -20, 0, -12], [-56, 12, 0, 20], [-31, -12, -25, 12]]) M.box(a, 13.2, b, c, 14, d, '#7d8285', { n: 'Gallery', m: 'DiamondPlate' });
    for (const [a, b] of [[-47.5, -31.4], [-24.6, -0.5]]) M.box(a, 12.4, -12, b, 14.1, -11.4, C.main, { n: 'GalleryEdge' }); for (const [a, b] of [[-55.5, -31.4], [-24.6, -0.5]]) M.box(a, 12.4, 11.4, b, 14.1, 12, C.main, { n: 'GalleryEdge' });
    M.rail([[-47.4, -12.2], [-31.2, -12.2]], y).rail([[-24.8, -12.2], [-0.6, -12.2]], y).rail([[-55.4, 12.2], [-31.2, 12.2]], y).rail([[-24.8, 12.2], [-0.6, 12.2]], y);
    M.rail([[-31, -12], [-31, 12]], y, C.main).rail([[-25, -12], [-25, 12]], y, C.main);
    M.stairs(-51, 0, 8, '-z', { w: 6, c: C.mid });
    for (const x of [-44, -12]) for (const z of [-12.6, 12.6]) M.bx(x, 0, z, 1.4, 12.5, 1.4, C.dark, { n: 'Post' });
    // ограждение бассейна с проходами
    M.rail([[-44, 10.6], [-32, 10.6]], 0).rail([[-24, 10.6], [-12, 10.6]], 0).rail([[-44, -10.6], [-32, -10.6]], 0).rail([[-24, -10.6], [-18, -10.6]], 0);
    // графика
    M.text('s', -40, 20.2, -19.44, 24, 4.6, 'HYDRO', C.dark, { f: 'wide' }); M.text('e', -55.44, 19, 0, 14, 9, '06', C.dark);
    M.hatch('w', -0.56, 19, 0, 20, 5, { c: C.dark, step: 3 });
    M.paint(-55, 11.4, -1, 12, 0, C.main); M.paint(-55, -12, -1, -11.4, 0, C.main);
    M.hatch('u', -28, 0.05, 15.8, 20, 4, { c: C.main, step: 2.5 }); for (const x of [-52, -4]) for (const z of [-15.5, 15.5]) M.cross('u', x, 0.05, z, 3, C.dark);
    M.crate(-7, 0, 6, 0, { n: '12', w: 5, h: 4 }).crate(-6.4, 0, 1, 90, { n: '08' }).crate(-6.4, 3.2, 1, 84, { n: '09', w: 3.4, h: 2.7, d: 2.6, c: C.main }).barrier(-6, 0, -9, 90, { l: 6 });
  });
  M.in('CorridorN', () => {
    M.paint(-55.4, -27.2, -0.6, -24.8, 0, C.main); M.duct(-28, 10.7, -30.2, 0, { l: 54, h: 1.2 }); M.pipe([[-55.8, 10.6, -21.6], [-0.2, 10.6, -21.6]], 0.6, C.accent, { flange: 14 });
    M.lockers(-34.6, 0, -28.8, 90, { n: 2, w: 3, h: 7.5 }).crate(-4, 0, -30, 0, { n: '3' });
    M.chevron('u', -13, 0.1, -26, 3, C.dark, 90, 2).chevron('u', -42, 0.1, -26, 3, C.dark, 270, 2); // на открытом полу: под шкафами от стрелок торчали обрубки
  });
  M.in('Filters', () => {
    for (const [x, n] of [[-50, 'F1'], [-42, 'F2']]) M.tank(x, 0, -46, { r: 3, h: 9.5, c: '#dfe1de', band: C.dark, leg: 1, n });
    M.pipe([[-50, 10.6, -46], [-42, 10.6, -46], [-42, 10.6, -34]], 0.7, C.main, { flange: 6 }); M.shelf(-33, 0, -36, 90, { w: 7 }); M.crate(-51, 0, -36, 0, { n: 'F3', w: 5 });
    M.text('s', -42, 2.6, -51.46, 9, 3, 'F-03', '#dff7f3'); M.hatch('u', -46, 0.05, -40.5, 16, 2.4, { c: C.main, step: 2 });
  });
  M.in('WaterLab', () => {
    M.table(-15, 0, -42, 0, { w: 14, d: 4 }); M.console(-6, 0, -49.6, 0, { w: 8, screen: '#6ff5e2' }); M.lockers(-20, 0, -50.4, 0, { n: 3, door: C.accent });
    pod(-5.2, 0, -34.6, 90, { l: 7, glow: '#5ff2df' });
    M.cross('w', -0.54, 8, -47, 3, C.accent, 0.5);
  });
  M.in('Reagents', () => {
    for (const z of [-46, -39, -32]) M.shelf(9, 0, z, 0, { w: 12, h: 9 }); M.container(24, 0, -47, 0, { l: 12, h: 7, d: 6, n: '416' }); M.stack(19, 0, -38, 0, { n: 6, c: C.mid }); M.crate(20, 0, -24, 0, { n: '41', w: 4 }).crate(20.5, 0, -28.5, 10, { n: '42', w: 4 }).crate(20.4, 3.2, -28.6, 4, { n: '44', w: 3.6, h: 2.8, c: C.main });
    M.zone(22.8, -42.8, 31, -29.2, 0, { c: '#8f928f' }); M.text('s', 23.4, 9.7, -51.46, 11, 3.2, 'R-04', C.dark);
  });
  M.in('EastHall', () => {
    M.column(11, 0, -4, { n: '2' }).column(21, 0, -4, { n: '3' }); M.bench(27, 0, 10, 0, { w: 8 }).crate(28, 0, -4, 0, { n: '15', w: 5, h: 4 }).barrier(16, 0, 2, 0, { l: 8 });
    M.paint(6, -10.6, 9, 11.4, 0, C.main); M.text('u', 13, 0.05, 8, 7, 4, 'E-1', C.dark); M.chevron('u', 2.4, 0.05, -15.8, 2.4, C.main, 270, 1);
  });
  M.in('Duty', () => { M.console(20, 0, 14.4, 0, { w: 9, screen: C.main }); M.table(24, 0, 23, 0, { w: 8 }); M.lockers(4, 0, 28.2, 180, { n: 2 }); M.rack(30, 0, 14.6, 0); M.crate(11, 0, 20.9, 0, { n: 'D4' }).crate(11.1, 3.2, 20.9, 7, { n: 'D5', w: 3.4, h: 2.6, d: 2.6, c: C.main }); M.text('n', 25, 8.9, 29.46, 8, 3.2, 'DUTY', C.dark, { f: 'wide' }); });
  M.in('Lockers', () => { M.lockers(9, 0, 49.8, 180, { n: 5, door: C.dark }); M.lockers(27.3, 0, 32.4, 0, { n: 3, door: C.dark }); M.bench(10, 0, 40, 0, { w: 10, c: C.dark }).bench(22, 0, 42, 0, { w: 8, c: C.dark }); M.lockers(17, 0, 45, 90, { n: 2, w: 3, h: 6 }); M.text('w', 31.44, 8, 36, 5, 5, '30', '#ffd9e3'); M.paint(14, 30.6, 18, 51.4, 0, '#ffd9e3'); });
  M.in('Check', () => { for (const z of [27, 32.5]) { M.bx(-10.6, 0, z + 5, 1, 9, 1.4, C.main, { n: 'Scanner' }).bx(-1.4, 0, z + 5, 1, 9, 1.4, C.main, { n: 'Scanner' }).box(-11.1, 8.6, z + 4.3, -0.9, 9.6, z + 5.7, C.main, { n: 'Scanner' }); M.neon(-10.2, 8.4, z + 4.8, -1.8, 8.6, z + 5.2, '#ff3b52', 0.5, 12); } M.hatch('u', -6, 0.05, 24, 9, 5, { c: C.main, step: 2 }); M.crate(-3.4, 0, 48.6, 180, { n: 'X', w: 4 }); });
  M.in('Lobby', () => {
    M.rbox(-34, 0, 26, -20, 3.4, 31, 1.6, C.light, 'y', { n: 'Reception' }); M.rbox(-34.3, 3.4, 25.7, -19.7, 3.8, 31.3, 1.7, C.dark, 'y', { n: 'ReceptionTop' });
    M.column(-35.3, 0, 48.3, { n: '1' }).column(-15.6, 0, 42, { n: '1' }); M.barrier(-26, 0, 42, 0, { l: 10, hc: C.main, bg: C.dark });
    M.text('e', -39.46, 7.6, 29, 11, 5, '06', C.dark);
    M.paint(-28, 20.6, -24, 25, 0, C.dark); M.hatch('u', -26, 0.05, 48.5, 15, 4, { c: C.main, step: 2.5 }); M.bench(-15, 0, 48, 90, { w: 6 });
  });
  M.in('Archive', () => { for (const z of [26, 32, 49.6]) M.shelf(-51.8, 0, z, 0, { w: 7, h: 9, c: C.main }); M.crate(-42.6, 0, 29, 0, { n: 'A1' }).crate(-42.6, 3.2, 29, 8, { n: 'A2', w: 3.4, h: 2.6 }); M.table(-45, 0, 48.6, 0, { w: 6 }); });
  M.in('Pumps', () => {
    M.pump(-84, 0, -24, 0, { n: 'P1' }).pump(-84, 0, -14, 0, { c: C.accent, n: 'P2' }).pump(-66.6, 0, -24, 0, { n: 'P3' }).pump(-66.6, 0, 10, 0, { c: C.accent, n: 'P4' });
    M.pipe([[-81.3, 11, -31.8], [-81.3, 11, 13.6], [-81.3, 12, 13.6]], 1, C.main, { flange: 9 }).cyl('y', -81.3, 11.84, 13.6, 1.35, 0.3, C.dark, { ...B, n: 'Flange' }).pipe([[-63.9, 11, -31.8], [-63.9, 11, 19.8]], 1, C.accent, { flange: 9 });
    M.htank(-74, 0, 2, 90, { l: 12, r: 2.6 }); M.paint(-95, -12, -86, -4, 0, C.dark); M.hatch('u', -91, 0.1, -8, 9, 15, { c: C.main, step: 3 });
    M.text('e', -95.46, 8.6, 11, 12, 4, 'PUMP', C.dark, { f: 'wide' }); M.crate(-60, 0, -6, 90, { n: '22', w: 5, h: 4 }).stack(-60.4, 0, 1, 90); M.console(-93.6, 0, 13.6, 90, { w: 7, screen: C.main });
  });
  M.in('Electrical', () => { for (let i = 0; i < 6; i++) M.rack(-91 + i * 4.2, 0, 49, 180, { led: C.main }); for (let i = 0; i < 4; i++) M.rack(-80 + i * 4.2, 0, 34, 180, { led: C.main, c: C.main }); M.bx(-74, 0, 38, 17, 9, 1, C.dark, { n: 'Divider' }); M.text('s', -74, 5, 38.53, 14, 5, '220', C.main); M.barrier(-88, 0, 28, 90, { l: 7, hc: C.main, bg: C.dark }); M.hatch('u', -74, 0.05, 30, 18, 2, { c: C.main }); });
  M.in('Vent', () => { for (const x of [-90, -66]) { M.cyl('z', x, 5.5, -50, 4.2, 2.4, C.dark, { n: 'FanHousing' }).cyl('z', x, 5.5, -48.7, 3.5, 0.3, C.main, { n: 'Fan' }).cyl('z', x, 5.5, -48.5, 1, 0.8, C.dark, { n: 'FanHub' }); } M.duct(-76, 8.6, -39, 0, { l: 38.6, w: 3.8, h: 3, c: '#b5b9b7' }); M.hvac(-84, 0, -37, 0, { w: 8, h: 5, d: 5, c: C.main }); M.crate(-60.5, 0, -48, 0, { n: '9' }); });
  M.in('Dock', () => { M.rover(70, 0, -12, 90, { n: '31' }); M.container(89, 0, -24, 90, { l: 14, h: 8, d: 8, n: '573' }); M.stack(60, 0, -14, 90).stack(60, 0, -8, 90, { n: 3, c: '#dfe1de' }); M.crate(80, 0, -2, 0, { n: '61', w: 5, h: 4 }).crate(80, 4, -2, 6, { n: '62', w: 4 }).crate(75, 0, -1.6, 0, { n: '63' }); M.hatch('u', 73, 0.05, -28.4, 24, 9, { c: C.main, step: 4 }); M.text('w', 95.44, 8, -2, 8, 5, 'D2', C.dark); M.barrier(80, 0, -17, 0, { l: 8 }); });
  M.in('Workshop', () => { M.table(62, 0, 14, 90, { w: 12, d: 5 }); M.shelf(76, 0, 6.2, 0, { w: 14 }); M.htank(74, 0, 19, 0, { l: 11, r: 2.4, c: C.main }); M.lockers(58, 0, 28, 90, { n: 3 }); M.crate(80, 0, 31, 0, { n: '88', w: 5, h: 4 }).barrier(78, 0, 25, 0, { l: 6 }); M.text('n', 82, 8, 35.46, 9, 4, 'W-03', '#dff7f3'); M.hatch('u', 68, 0.05, 31.5, 13, 7, { c: C.main, step: 3 }); });
  M.in('Servers', () => { for (const z of [-47, -38, -29]) for (let i = 0; i < 4; i++) M.rack(-51 + i * 4, y, z, i % 2 ? 180 : 0, { led: i % 2 ? C.accent : C.main }); M.neon(-55.55, y + 0.8, -51, -55.2, y + 1, -21, C.accent, 0.8, 14); M.text('w', -28.56, y + 8, -27, 8, 4, 'SRV', C.accent); });
  M.in('Analytics', () => { M.console(-20, y, -49.4, 0, { w: 8, screen: C.main }).console(-10, y, -49.4, 0, { w: 8, screen: C.main }); M.table(-14, y, -36, 0, { w: 12, d: 6 }); M.box(-19, y + 3, -38, -9, y + 3.2, -34, C.accent, { m: 'Neon', n: 'MapTable', col: false }); M.light([-14, y + 4, -36], [-14, y + 4, -36], C.accent, 0.8, 14); M.lockers(-3, y, -36, 270, { n: 4 }); M.crate(-24, y, -24, 0, { n: 'G1' }); });
  M.in('Control', () => {
    M.at(-26, y, 25.4, 180, () => { M.console(-8, 0, 0, 0, { w: 8, screen: C.main }).console(0, 0, 0, 0, { w: 8, screen: C.main }).console(8, 0, 0, 0, { w: 8, screen: C.main }); });
    M.rbox(-33, y, 38, -19, y + 3, 46, 2.4, '#3c4044', 'y', { n: 'HoloTable' }); M.rbox(-32, y + 3, 39, -20, y + 3.2, 45, 2, C.main, 'y', { m: 'Neon', n: 'HoloTop', col: false }); M.light([-26, y + 5, 42], [-26, y + 5, 42], C.main, 1.4, 18);
    M.rack(-42, y, 27, 90, { led: C.main }).rack(-42, y, 31, 90, { led: C.main }); M.barrier(-26, y, 52, 0, { l: 10, c: C.main, h: 4 }); M.crate(-12, y, 34, 0, { n: 'C' }); M.hatch('u', -26, y + 0.05, 57, 28, 3, { c: C.main, step: 2.5 });
  });
  M.in('UpperHall', () => { M.barrier(14, y, -1, 0, { l: 9, hc: C.main, bg: C.dark }); M.crate(4, y, 8, 0, { n: '71', w: 5 }).bench(16, y, 10, 0); M.text('n', 20, y + 8.4, 11.46, 9, 3.4, 'E-2', C.dark); M.paint(0.6, -5.2, 22, -2.8, y, C.main); M.lockers(28, y, 4, 270, { n: 3 }); });
  M.in('Lounge', () => { M.rbox(6, y, 26, 20, y + 1.6, 32, 1.4, C.main, 'y', { n: 'Sofa' }); M.box(6.4, y + 1.6, 30.4, 19.6, y + 4, 31.8, C.main, { n: 'SofaBack' }); M.table(13, y, 22, 0, { w: 7, h: 2.2 }); M.lockers(26, y, 14.4, 0, { n: 4, h: 8 }); M.roundel('e', 0.56, y + 5, 28, 6.4, C.light, C.accent); });
  M.in('Bridge', () => { M.crate(37.9, y, -7.8, 0, { n: '26', w: 3.8, h: 3.6 }).softcase(50.4, y, -0.3, 180, { w: 4.2, d: 3, c: C.main }); });
  M.in('Barracks', () => { for (const z of [-4, 6, 16, 26]) pod(64, y, z, 90, { l: 8, glow: z % 4 ? C.accent : C.main, open: z === 26 }); for (const z of [1, 21]) M.partition(75, y, z, 90, { l: 12, h: 8 }); M.lockers(93.6, y, 2, 270, { n: 4 }); M.bench(80, y, 6, 90, { w: 10 }); M.text('w', 74.73, y + 5.8, 21, 8, 3.4, 'B-2', C.dark).text('e', 75.27, y + 5.8, 1, 8, 3.4, 'B-1', C.dark); M.crate(80, y, 26, 0, { n: '5', w: 4 }); });

  // ── фасад и крыша ──
  M.in('Facade', () => {
    // тёмный графический объём с номером, юго-восток
    M.box(33, 0, 13, 34.6, 27, 13.8, C.dark, { n: 'Fin' });
    M.panel('e', 33, 31, 51, 9.6, 15, C.dark, { d: 0.3 }); M.text('e', 33.34, 12.2, 36, 8, 4.4, '06', C.main); M.hatch('e', 33.34, 12.2, 46, 9, 3.4, { c: C.main, step: 2 });
    M.panel('s', 53, -3, 32.9, 3.2, 14.6, C.dark, { d: 0.25 }); M.text('s', 10, 10.2, 53.3, 19, 7.4, 'HYDRO', C.light, { f: 'wide' }); M.text('s', 26.4, 8.6, 53.3, 11, 10, '06', C.main); M.checker('s', 5, 5.4, 53.3, 12, 3, 8, '#3a3d41'); M.barcode('s', 14.6, 5.4, 53.3, 5, 2, C.light);
    M.panel('s', 53, -96.9, -57, 9.4, 11, C.dark, { d: 0.2 }); M.text('s', -86, 6.4, 53.05, 14, 5, 'P-06', C.dark); M.hatch('s', -66, 6.4, 53.05, 14, 5, { c: C.dark, step: 2.6 });
    M.roundel('w', -97.05, 6.4, -26, 5, C.dark, C.main); // знак станции
    M.hatch('w', -97.05, 7, -37.4, 14, 4.6, { c: C.dark, step: 2.6 });
    M.text('n', -62, 7.2, -53.05, 9, 6, '03', C.dark); M.text('n', 16, 8, -53.05, 22, 6.4, 'R-04', C.dark); M.hatch('n', 16, 3.9, -53.05, 26, 1.4, { c: C.dark });
    M.text('s', 84, 8, 37.05, 16, 5.2, 'DOCK', C.dark, { f: 'wide' });
    M.text('n', 60.5, 7, -37.05, 7, 6, 'D2', C.dark); M.hatch('n', 91, 7, -37.05, 8, 7, { c: C.dark, step: 2 });
    // опоры под диспетчерской
    for (const x of [-42.5, -9.5]) M.wedge(x - 1.2, 6, 53, x + 1.2, 13, 60.5, '+z', C.dark, { flip: true, n: 'Bracket' });
    M.box(-45.2, 24.8, 61, -6.8, 26.8, 61.6, C.main, { n: 'Visor' }); M.text('s', -26, 13.8, 61.05, 13, 1.2, 'CONTROL', C.dark, { f: 'wide' });
    M.neon(-40, 12.7, 54, -12, 12.95, 54.8, '#ffffff', 0.9, 22);
    // трубы по фасаду
    M.pipe([[-99, 0, -46], [-99, 11.2, -46], [-99, 11.2, -22], [-97, 11.2, -22]], 1.5, C.main, { flange: 9 }); M.pipe([[-97, 9, 47], [-99, 9, 47], [-99, 0, 47]], 1.5, C.main, { flange: 9 });
    M.pipe([[1, 24, -48], [34.8, 24, -48], [34.8, 0, -48]], 1.6, C.accent, { flange: 8 });
    M.ribs(-88, 2, -54, 0, { n: 5, r: 1.2, h: 7, c: C.accent });
    M.pipe([[56, 11, -15], [53, 11, -15], [53, 0, -15]], 1, C.main, { flange: 8 });
    // крыша зала
    M.pipe([[-50, 31, -8], [-6, 31, -8]], 2.2, C.main, { flange: 11 }); M.pipe([[-50, 31, -8], [-50, 28, -8]], 2.2, C.main); M.pipe([[-6, 31, -8], [-6, 28, -8]], 2.2, C.main);
    M.hvac(-38, 28, 8, 0, { w: 12, d: 8, h: 5 }).hvac(-20, 28, 9, 0, { w: 9, d: 7 }).mast(-6, 28, 12, { h: 30 }); M.hvac(-46, 28, -40, 90, {}).hvac(-14, 28, -40, 0, { w: 10 }); M.hvac(72, 28, 8, 0, { w: 14, d: 9, h: 5, c: C.main }).hvac(88, 28, 24, 90, {}); M.htank(18, 28, 22, 90, { l: 16, r: 3.4, c: C.accent });
    for (const [x, z] of [[-28, 14], [-46, -46], [-10, -46], [64, 28], [90, -4], [12, -10]]) M.cross('u', x, 28.05, z, 5, C.light, 0.35);
    M.text('u', 76, 28.05, 26, 16, 8, '06', C.light);
    // западная терраса
    M.tank(-84, 14, -20, { r: 7, h: 13, c: C.light, n: '01', leg: 1 }).tank(-84, 14, -38, { r: 7, h: 13, c: C.main, n: '02', leg: 1, nc: C.dark, face: 's' }); M.pipe([[-77, 21, -20], [-60, 21, -20], [-60, 21, -24], [-56, 21, -24]], 1.1, C.main, { flange: 6 });
    M.hvac(-70, 14, 32, 0, { w: 11, d: 7 }).hvac(-88, 14, 36, 90, { c: C.main }); M.barrier(-68, 14, 4, 0, {}).barrier(-82, 14, 6, 90, {}).crate(-62, 14, 24, 0, { n: '77', w: 5, h: 4 }); M.hatch('u', -64, 14.05, 16, 10, 5, { c: C.main, step: 2.5 }); for (const z of [-46, 0, 44]) M.cross('u', -74, 14.05, z, 5, C.light, 0.35);
    M.cut('x', -96, 0, 9, 14, 17); M.box(-106, 13, 0, -97, 14, 9, '#7d8285', { n: 'Landing', m: 'DiamondPlate' }); M.stairs(-101.6, 0, 29, '-z', { w: 7 }); M.rail([[-105.8, 9], [-105.8, 0], [-97, 0]], 14); for (const z of [1, 8]) M.bx(-105, 0, z, 1, 13, 1, C.dark, { n: 'Post' });
    // террасы над складом реагентов, раздевалкой и доком
    M.barrier(18, 14, -34, 0, {}).crate(6, 14, -28, 0, { n: '27', w: 5, h: 4 }).hvac(8, 14, -45, 0, { w: 9, d: 6 }).barrier(25, 14, -44, 90, {}); M.hatch('u', 28, 14.05, -24.5, 6, 4, { c: C.main, step: 2 });
    M.barrier(12, 14, 45, 0, {}).crate(21, 14, 48.6, 0, { n: '18', w: 5, h: 4 }); M.barrier(74, 14, -22, 0, {}).hvac(88, 14, -26, 0, {}).crate(62, 14, -28, 0, { n: '19', w: 5, h: 4 }); M.hatch('u', 80, 14.05, -16, 10, 5, { c: C.main, step: 2.5 });
    // подпорки моста
    for (const x of [38, 50]) M.wedge(x - 0.8, 10, -9.6, x + 0.8, 13, -6, '-z', C.dark, { flip: true, n: 'Bracket' });
    M.hatch('s', 44, 24.3, 3.05, 20, 1.6, { c: C.dark, step: 2 }); M.hatch('n', 44, 24.3, -11.05, 20, 1.6, { c: C.dark, step: 2 }); 
  });

  // ── двор ──
  M.in('Yard', () => {
    const pool = [[-45, -11, -11, 11]]; M.ground(-128, -84, 128, 96, -2, -0.02, '#5d6163', pool).ground(-420, -420, 420, 420, -8, -2.2, '#8a8c7c', pool, { n: 'Terrain', m: 'Ground', sh: false });
    M.paint(-52, 54, 0, 84, 0, '#a3a6a3').paint(33, -52, 55, 52, 0, '#77797a').paint(-122, -24, -98, 8, 0, '#a3a6a3').paint(58, -72, 94, -38, 0, '#a3a6a3').paint(56, 38, 98, 72, 0, '#a3a6a3');
    for (let x = -120; x <= 120; x += 20) M.paint(x - 0.08, 54.4, x + 0.08, 95, 0.02, '#474b4d'); for (let z = 62; z < 96; z += 16) M.paint(-127, z - 0.08, 127, z + 0.08, 0.02, '#474b4d');
    M.hatch('u', 44, 0.08, 20, 20, 22, { c: C.main, step: 5 }); M.hatch('u', 44, 0.08, -26, 20, 12, { c: C.main, step: 5 }); M.text('u', -26, 0.08, 74, 22, 10, '06', C.main); M.chevron('u', -26, 0.08, 62, 8, C.main, 0, 2); M.text('u', 76, 0.08, 62, 18, 8, 'D2', C.main);
    for (const x of [-120, -90, 20, 110]) M.cross('u', x, 0.08, 82, 6, C.main, 0.4);
    M.container(-70, 0, 70, 0, { n: '617' }).container(-70, 8, 70, 0, { n: '248', c: C.mid }).container(-86, 0, 82, 90, { n: '531', c: C.main }); M.container(18, 0, 72, 24, { n: '286' }).container(40, 0, 82, 0, { n: '694', c: C.main }).container(44, 0, 40, 0, { n: '046', l: 12 }); M.container(112, 0, -8, 90, { n: '916' }).container(112, 0, 24, 90, { n: '122', c: C.accent }).container(-112, 0, -50, 90, { n: '733', c: C.dark, tc: C.main, end: C.main });
    M.container(78, 0, -58, 0, { n: '327' }).container(-119, 0, 34, 0, { n: '158' }).container(118.4, 0, -40, 0, { n: '742', c: C.mid }).container(-54, 0, -74.4, 90, { n: '685' }).container(48, 0, -74.4, 90, { n: '239', c: C.main }).container(-66, 0, -61, 90, { n: '864', c: C.mid }).container(-50, 0, 88, 90, { n: '395' }).container(70, 0, 88, 90, { n: '156', c: C.dark, tc: C.main, end: C.main }).container(28, 0, 61, 90, { n: '473', c: C.mid });
    M.rover(96, 0, 58, 200, { n: '14' }); M.htank(-28, 0, -68, 0, { l: 30, r: 5.5, c: C.accent }).htank(14, 0, -70, 14, { l: 24, r: 5.5, c: C.accent }); M.stack(-104, 0, 20, 0).stack(-108, 0, 60, 30).stack(62, 0, 46, 0); M.crate(-48, 0, 62, 20, { n: '33', w: 5, h: 4 }).crate(2, 0, 60, 0, { n: '34', w: 5, h: 4 }).crate(52, 0, -48, 0, { n: '35', w: 5, h: 4 });
    M.barrier(-10, 0, 70, 90, {}).barrier(-44, 0, 78, 0, {}).barrier(44, 0, 8, 0, { l: 10, hc: C.main, bg: C.dark }).barrier(40, 0, -42, 90, {}).barrier(-112, 0, -10, 90, {}).barrier(66, 0, -64, 90, {});
    // ограда
    const F = (x0, z0, x1, z1) => { M.box(x0, 0, z0, x1, 7, z1, '#c4c8c4', { n: 'Perimeter', m: 'Concrete' }); M.box(x0 - 0.1, 7, z0 - 0.1, x1 + 0.1, 7.8, z1 + 0.1, C.main, { n: 'PerimeterCap' }); };
    F(-128, -84, 128, -82); F(-128, 94, 128, 96); F(-128, -82, -126, 94); F(126, -82, 128, 94);
    for (const x of [-100, -60, 60]) M.hatch('n', x, 3.6, 93.95, 14, 4, { c: C.dark, step: 3 });
    for (const x of [-60, 0, 60]) M.bx(x, 0, 92, 1, 24, 1, C.dark, { n: 'LampPole' }).box(x - 3, 23.5, 86, x + 3, 24.3, 93, C.dark, { n: 'LampHead' }).neon(x - 2.4, 23.3, 86.6, x + 2.4, 23.5, 91, '#ffffff');
    // фон
    M.mesa(-150, -190, { w: 120, d: 80, h: 78, c: '#7c868a', yaw: 12 }).mesa(-20, -230, { w: 150, d: 80, h: 58, c: '#828c8f', yaw: -8 }).mesa(130, -200, { w: 110, d: 90, h: 92, c: '#7a8488', yaw: 20 }).mesa(230, -60, { w: 80, d: 120, h: 66, c: '#808a8d' }).mesa(-240, -30, { w: 90, d: 130, h: 60, c: '#808a8d', yaw: -14 }).mesa(-250, 140, { w: 90, d: 90, h: 40, c: '#89928f' }).mesa(250, 120, { w: 90, d: 100, h: 44, c: '#89928f', yaw: 25 });
  });

  // ══ проработка ══ узлы и мелочи поверх готовых комнат; отдельным блоком, чтобы случайный рисунок полок и скал выше не сдвигался
  M.in('Hall', () => {
    // отборная труба: из бассейна вверх, под галереей к гребёнке на северной стене
    M.pipe([[-22, -4, -8.8], [-22, 10.4, -8.8], [-22, 10.4, -18.85], [-22, 6, -18.85]], 0.6, C.accent, { flange: 6 }); manifold('s', -19.5, -24, 1, { l: 14, n: 5, h: 5.4 }); gauge('s', -19.5, -14, 7.4).mark('s', -14, 5.7, -19.47, { w: 2, h: 0.9, s: 'AQ-1' });
    M.drain(-25, 0, -14.4, 0, { l: 11 });
    // пост у бассейна: пульт, экран уровня, приборы
    M.console(-39, 0, 17.9, 180, { w: 7, screen: C.accent, i: 0 }).screen('n', 19.5, -38.4, 6.2, { w: 6.6, h: 3.4, c: C.accent }); gauge('n', 19.5, -42.9, 8.6, 0.72); gauge('n', 19.5, -42.9, 6.9, 0.72, -30);
    M.at(-36.6, 0, -11.3, 180, () => { M.bx(0, 0, 0, 0.9, 0.2, 0.9, C.dark, { ...S, n: 'ProbeFoot' }).bx(0, 0, 0, 0.35, 6, 0.35, C.main, { ...B, n: 'Probe' }).bx(0, 5.7, -1.4, 0.3, 0.3, 3, C.main, { ...B, n: 'Probe' }).bx(0, 3.9, 0.1, 0.9, 1.3, 0.6, '#ffffff', { ...B, n: 'ProbeBox' }).cyl('y', 0, 1.8, -2.7, 0.1, 8, C.dark, { ...S, n: 'ProbeCable' }).cyl('y', 0, -1.8, -2.7, 0.34, 1, C.hot, { ...S, n: 'ProbeHead' }); });
    // юго-восточный угол: шланг между пилястрами, люк
    M.hose('n', 19.5, -12, 3.6).manhole(-9.5, 0, 16); M.mark('w', -0.53, 6.4, 13, { w: 4.6, h: 2, s: 'H-06', v: 4 });
    M.drum(-53.6, 0, -17.8).drum(-50.8, 0, -18, { c: C.accent }).drum(-48, 0, -17.8, { c: '#dfe1de' }).vent('s', -19.5, -50.5, 8, { w: 6 });
    // верх: балки держат трубы, баки подключены к магистралям
    for (const x of [-38, -18]) M.girder(x, 26, 0, 90, { l: 39 }); M.pipe([[-36, 22, 0], [-36, 23.6, 0], [-36, 23.6, 16.6]], 0.8, C.main, { flange: 9 }).pipe([[-20, 22, 0], [-20, 23.6, 0], [-20, 23.6, -16.6]], 0.8, C.accent, { flange: 9 });
  });
  // подписи дверей, у которых стена меняет цвет на высоте надписи
  M.in('WaterLab', () => M.text('n', -14, 9.35, -32.53, 5, 1, 'LAB', C.dark).text('s', -14, 9.75, -31.47, 6, 1.5, 'LAB', C.dark));
  M.in('Servers', () => M.text('n', -46, y + 9.6, -20.53, 5, 1.1, 'HALL', C.accent).text('s', -46, y + 9.75, -19.47, 6, 1.5, 'SRV', C.dark));
  M.in('CorridorN', () => {
    for (const x of [-52, -28, -4]) M.hanger(x, 10.6, -21.6, 12, { r: 0.6 });
    M.vent('s', -31.5, -20.4, 7.4, { w: 4 }).mark('s', -20.4, 5.6, -31.47, { w: 4, h: 1.6, s: 'N-12', v: 3 }).mark('n', -28, 6.4, -20.59, { w: 5.4, h: 2.2, s: 'POOL', c: '#ffffff', v: 2 }).bay('s', -31.5, -52, 3.8, { w: 5.2, h: 5, v: 1 });
  });
  M.in('Filters', () => {
    for (const x of [-50, -42]) { M.cyl('z', x + 1.4, 1.9, -42.9, 0.42, 1.6, C.main, { ...B, n: 'Outlet' }); wheel('z', x + 1.4, 1.9, -42, 0.8); }
    M.hanger(-46, 10.6, -46, 12, { r: 0.7 }).hanger(-42, 10.6, -40.2, 12, { r: 0.7, ax: 'z' }); M.cyl('y', -42, 11.2, -34, 0.7, 1.6, C.main, { ...B, n: 'Pipe' });
    M.drain(-46, 0, -38.3, 0, { l: 9 });
  });
  M.in('WaterLab', () => {
    // стол проб: штативы, колбы, микроскоп, монитор
    M.at(-1, 0, 0, 0, () => { tubes(-19, 3, -41.2, 0); tubes(-19, 3, -42.8, 0, C.hot); scope(-15.6, 3, -41.8, 180); flask(-13.2, 3, -42.8, 0.62, C.accent); flask(-11.9, 3, -41.6, 0.45, C.main); M.monitor(-9, 3, -42.6, 180, { c: '#6ff5e2' }).trinkets(-9.2, 3, -41, 0, { w: 3, d: 1.2 }); M.chair(-15.6, 0, -38.6, 180, { c: C.accent }).chair(-9, 0, -45.6, 0, { c: C.accent }); });
    // мойка у южной стены
    M.cabinet(-23.2, 0, -33.9, 180, { w: 7, k: 2, c: '#eceeec' }).pipe([[-24.6, 3.3, -33], [-24.6, 5, -33], [-24.6, 5, -34]], 0.16, C.mid, { ...S }).wallshelf('n', -32.5, -23.2, 7, { w: 6 }); basin(-24.6, 3.36, -34, 2.8, 1.7); M.drain(-23.4, 0, -36.7, 0, { l: 5, w: 1.2 });
    M.screen('w', -0.5, -35.2, 5.4, { w: 4.8, h: 3, c: '#6ff5e2', v: 1 });
  });
  M.in('Reagents', () => {
    // поддон с бочками и шланг розлива
    M.bx(10.4, 0, -22.1, 9.6, 0.5, 3.1, C.dark, { ...B, n: 'SpillTray' }).drum(7.4, 0.5, -22.1, { c: '#dfe1de' }).drum(10.2, 0.5, -22.1, { c: C.accent }).drum(13, 0.5, -22.1, { c: '#dfe1de' }).cyl('y', 6.8, 4.4, -22.1, 0.24, 1.2, C.mid, { ...B, n: 'DosePump' }).bx(6.8, 4.96, -22.1, 1.3, 0.18, 0.24, C.dark, { ...B, n: 'DosePump' }).cyl('z', 6.8, 4.5, -22.8, 0.12, 1.4, C.mid, { ...B, n: 'DosePump' }).cyl('y', 6.8, 4.25, -23.4, 0.12, 0.5, C.dark, { ...B, n: 'DosePump' }); M.hose('n', -20.5, 17.4, 4.6, { c: C.accent }).mark('n', 10.2, 7, -20.53, { w: 5.6, h: 2.2, s: 'ACID', v: 4 }); M.drain(10.4, 0, -25, 0, { l: 7 });
    M.extinguisher('e', 0.5, -34.6);
  });
  M.in('EastHall', () => {
    M.dispenser(19.6, 0, 9.9, 180, { i: 0, c: C.accent }).screen('n', 11.5, 27.2, 5.6, { w: 7, h: 3.8, v: 2 });
    M.vent('e', 0.5, -14.5, 7.6, { w: 5 }).text('w', 31.46, 7.4, 0, 10, 5, 'E-1', C.dark).manhole(27.4, 0, 4.4);
  });
  M.in('Duty', () => {
    // пост дежурного: два экрана над пультом, стол с монитором, доска смен у входа
    M.screen('s', 12.5, 17.5, 6, { w: 4.8, h: 3, v: 1 }).screen('s', 12.5, 22.7, 6, { w: 4.8, h: 3, c: C.accent }); M.chair(19, 0, 18.2, 180).chair(24, 0, 26.6, 180, { c: C.accent }); M.monitor(22.6, 3, 22.8, 0).trinkets(26, 3, 23, 0, { w: 3.4 });
  });
  M.in('Lockers', () => {
    // костюмы смены на вешалке: полка, штанга, тело, капюшон, пояс; под ними сапоги
    M.on('e', 0.5, 34.6, 0, () => { M.bx(0, 8, 0.6, 6.6, 0.24, 1.2, C.dark, { ...B, n: 'HangerShelf' }).bx(0, 7.4, 0.5, 6.4, 0.16, 0.16, C.mid, { ...S, n: 'HangerBar' });
      [C.main, '#dfe1de', C.main].forEach((c, i) => { const q = (i - 1) * 2.1; M.bx(q, 2.6, 0.5, 1.5, 4.2, 0.6, c, { ...B, n: 'Suit' }).bx(q, 5.4, 0.5, 2, 1.3, 0.5, c, { ...B, n: 'Suit' }).ball(q, 7, 0.55, 0.5, C.dark, { ...B, n: 'SuitHood' }).bx(q, 4.5, 0.5, 1.56, 0.3, 0.68, C.dark, { ...B, n: 'SuitBelt' }); for (const k of [-0.36, 0.36]) M.bx(q + k, 0, 0.9, 0.56, 1.1, 1, C.dark, { ...B, n: 'Boot' }); }); });
    // умывальник под зеркалом
    M.cabinet(6, 0, 32, 0, { w: 8, k: 1, c: '#dfe1de' }).bx(6, 4.6, 30.6, 8, 4, 0.22, C.dark, { ...B, n: 'MirrorFrame' }).bx(6, 4.8, 30.7, 7.6, 3.6, 0.14, '#bfe0e2', { ...B, n: 'Mirror' }); for (const x of [4, 8]) basin(x, 3.36, 32.2, 2, 1.4).bx(x, 3.4, 31.2, 0.24, 0.9, 0.24, C.mid, { ...B, n: 'Tap' }).bx(x, 4.2, 31.5, 0.24, 0.2, 0.8, C.mid, { ...B, n: 'Tap' });
    // душ в юго-восточном углу
    M.paint(21, 47, 31.4, 51.4, 0, '#ffd9e3').drain(26.2, 0.06, 48.2, 0, { l: 8, w: 1.2 }).bx(26.2, 0.9, 51.42, 10, 8, 0.2, '#ffd9e3', { ...B, n: 'ShowerWall' }).bx(20.6, 0, 49.5, 0.5, 0.5, 4, C.dark, { ...B, n: 'ShowerSill' }).bx(20.6, 0, 47.6, 0.4, 7.4, 0.4, C.dark, { ...B, n: 'ShowerPost' }).box(20.4, 7.1, 47.4, 20.8, 7.4, 51.5, C.dark, { ...B, n: 'ShowerTop' }).bx(20.6, 0.5, 49.6, 0.16, 6.6, 3.7, C.glass, { m: 'Glass', t: 0.55, sh: false, n: 'ShowerGlass' }).pipe([[21, 9.4, 51.3], [31.3, 9.4, 51.3]], 0.22, C.dark, S); for (const x of [23.6, 28.6]) M.pipe([[x, 3.6, 51.3], [x, 9.4, 51.3]], 0.16, C.mid, S).cyl('z', x, 9, 50.5, 0.14, 1.4, C.mid, { ...S, n: 'ShowerArm' }).cyl('y', x, 8.8, 49.9, 0.6, 0.24, C.dark, { ...S, n: 'ShowerHead' }).cyl('z', x, 4, 51.06, 0.4, 0.24, C.main, { ...B, n: 'Valve' });
    M.mark('s', 6, 9.8, 30.53, { w: 4.6, h: 1.6, s: 'CLEAN', c: '#ffd9e3', v: 1 }); helmet(7, 1.8, 40, C.main); helmet(23.6, 1.8, 42, '#ffffff', -1);
  });
  M.in('Check', () => {
    // рамки: башмаки, внутренние датчики с огоньками, накладка с номером
    [32, 37.5].forEach((z, i) => { for (const [x, k] of [[-10.6, 1], [-1.4, -1]]) M.bx(x, 0, z, 1.5, 0.5, 2, C.dark, { ...B, n: 'ScannerFoot' }).bx(x + k * 0.5, 1.4, z, 0.2, 6, 0.8, C.dark, { ...S, n: 'ScannerSensor' }).bx(x + k * 0.6, 2, z, 0.08, 4.8, 0.2, '#ff3b52', { ...S, m: 'Neon', n: 'ScannerLed' }); M.bx(-6, 8.7, z, 4, 0.8, 1.56, C.dark, { ...B, n: 'ScannerPlate' }); for (const [f, k] of [['n', -1], ['s', 1]]) M.text(f, -6, 9.1, z + k * 0.81, 3.4, 0.6, `GATE ${i + 1}`, C.main); });
    // стол досмотра под окном: лотки и монитор
    M.table(-10, 0, 43.6, 90, { w: 7, d: 2.4 }); for (const z of [41.6, 43.6]) M.bx(-10, 3, z, 1.6, 0.2, 1.5, C.mid, { ...B, n: 'Tray' }).bx(-10, 3.2, z, 0.9, 0.5, 0.8, z > 42 ? C.main : C.dark, { ...B, n: 'TrayItem' }); M.monitor(-10.2, 3, 45.8, 90, { w: 2.2 });
    M.screen('n', 51.5, -7.6, 5.4, { w: 6, h: 3.6, v: 1 }).softcase(-8.6, 0, 49.4, 180, { w: 5, h: 3, d: 2.8, c: '#dfe1de' });
    board('s', 20.5, -6, 4.6, 6.4, 3.8, null, { c: C.main }); M.mark('s', -6, 6.5, 20.77, { w: 5, h: 2.2, s: 'SCAN', v: 4 });
  });
  M.in('Lobby', () => {
    // стойка: световая линия, два монитора, мелочи; табло у входа в зал
    M.rbox(-34.1, 0, 25.9, -19.9, 0.5, 31.1, 1.65, C.dark, 'y', { ...B, n: 'ReceptionToe' }).rbox(-34.06, 0.9, 25.94, -19.94, 1.2, 31.06, 1.65, C.main, 'y', { ...B, n: 'ReceptionBand' }).box(-32, 0.86, 30.95, -22, 1.24, 31.16, C.main, { ...S, m: 'Neon', n: 'ReceptionGlow' }).mark('s', -27, 2.4, 31.03, { w: 5, h: 1.6, s: 'POST 06', v: 3 }).monitor(-30.6, 3.8, 28.4, 180).monitor(-27.4, 3.8, 28.4, 180, { c: C.accent }).trinkets(-23.6, 3.8, 28.6, 0, { w: 4 });
    M.screen('s', 20.5, -36.2, 5, { w: 5.4, h: 3.4, v: 1 }); plan('s', 20.5, -15.4, 4.5, 5.2, 4.4, 0, 'Lobby');
    pointer(-26, 12, 35.5, 8, 1.9, 1.1, 'HALL', 'EXIT'); M.drain(-26, 0, 45, 0, { l: 10, w: 2 });
  });
  M.in('Archive', () => {
    // место архивариуса и картотека
    M.monitor(-46.4, 3, 49, 180).trinkets(-43.6, 3, 48.6, 0, { w: 2.6 }).chair(-45.6, 0, 45.6, 0).screen('n', 51.5, -45, 5.6, { w: 6, h: 3.4, c: C.accent, v: 1 });
    M.cabinet(-42, 0, 24.2, 270, { w: 5, h: 5, c: '#dfe1de' }).mark('w', -40.53, 8.7, 24.2, { w: 5, h: 2, s: 'A-K', c: C.main, v: 1 }).wallshelf('w', -40.5, 47.6, 6, { w: 5.4 }).vent('e', -55.5, 37, 7, { w: 5, c: C.mid, k: '#25272a' });
    M.text('u', -46.6, 0.05, 37, 6, 3.4, 'A-K', C.main, { yaw: 180 });
  });
  M.in('Pumps', () => {
    // каждый насос: местный пост на раме и манометр на стояке
    for (const [x, z, k] of [[-84, -24, 40], [-84, -14, 10], [-66.6, -24, -20], [-66.6, 10, 60]]) { M.bx(x - 3.9, 1, z + 2.1, 0.24, 3.4, 0.24, C.dark, { ...B, n: 'PumpPost' }).bx(x - 3.9, 3.7, z + 2.2, 1.2, 1.7, 0.5, '#dfe1de', { ...B, n: 'PumpBox' }).bx(x - 3.9, 4.7, z + 2.47, 0.7, 0.3, 0.08, C.hot, { ...S, m: 'Neon', n: 'Led' }); gauge('s', z + 0.9, x + 2.7, 9.2, 0.75, k); }
    M.drain(-76, 0, -17, 90, { l: 12 }).plate(-76, 0, 12.6, 0, { w: 5, d: 2.6 });
    // северная стена: гребёнка у P1 и щиты у P3
    manifold('s', -31.5, -88, 0.8, { l: 11, n: 4, h: 6.4, c2: C.main }); M.text('w', -56.53, 7.8, -19.8, 5.6, 3.2, 'P-34', C.dark);
    // мнемосхема на южной стене, шланг и огнетушитель у двери
    M.screen('n', 19.5, -73.4, 5.8, { w: 9, h: 4.2, v: 2 }); M.vent('e', -95.5, -24, 7.4, { w: 5.6 }).bay('w', -56.5, -8, 5.6, { w: 9, h: 4.6, c: C.light, v: 2 });
  });
  M.in('Electrical', () => {
    // трансформатор: корпус, рёбра, изоляторы с шинами до потолка
    M.at(-60.4, 0, 27.4, 270, () => { M.bx(0, 0.4, 0, 5, 5, 3.6, C.main, { n: 'Transformer' }).bx(0, 0, 0, 5.6, 0.4, 4.2, C.dark, { n: 'TransformerBase' }).bx(0, 5.4, 0, 5.2, 0.3, 3.8, C.dark, { ...B, n: 'TransformerLid' }); for (let i = 0; i < 6; i++) M.bx(-2 + i * 0.8, 1, 1.9, 0.3, 3.6, 0.7, C.dark, { ...B, n: 'TransformerFin' }); for (const k of [-1.5, 0, 1.5]) M.cyl('y', k, 6.4, -0.4, 0.42, 1.5, '#ffffff', { ...B, n: 'Insulator' }).cyl('y', k, 9.5, -0.4, 0.14, 5, C.dark, { ...S, n: 'Busbar' }); });
    M.mark('w', -56.53, 7.4, 32.6, { w: 4, h: 1.8, s: 'HV-6', c: C.main, v: 4 });
    // перегородка за жёлтыми щитами: рама; над стойками лоток
    for (const x of [-82.6, -65.4]) M.bx(x, 0, 38, 0.6, 9.4, 1.5, C.main, { ...B, n: 'DividerPost' }); M.bx(-74, 9, 38, 17.4, 0.4, 1.4, C.main, { ...B, n: 'DividerTop' }).bx(-74, 1.4, 38, 16.6, 0.24, 1.1, C.mid, { ...S, n: 'DividerSeam' });
    M.tray(-80.5, 12, 49.4, 0, { l: 26, drop: 1.6 }); for (const i of [0, 2, 4]) M.bx(-91 + i * 4.2, 9.2, 49.4, 0.5, 1.4, 0.8, C.dark, { ...S, n: 'CableDrop' }); M.paint(-93.6, 43.4, -67.4, 46, 0, C.dark).plate(-63, 0, 46.6, 0, { w: 6, d: 4 });
    M.ebox('s', 20.5, -75.4, 3.8, { w: 3, h: 4.6, s: '24' }).ebox('s', 20.5, -71.8, 3.8, { w: 3, h: 4.6, s: '36', led: C.hot }).wiring('s', 20.5, -71.6, 9.2, { l: 18 }).cyl('y', -73.6, 8.8, 20.9, 0.2, 1, C.dark, { ...S, n: 'Conduit' });
    M.extinguisher('w', -56.5, 36.4).vent('n', 51.5, -61.6, 7.4, { w: 6, c: C.mid, k: C.dark });
  });
  M.in('Vent', () => {
    // вентиляторы: рама на стене, лопасти, ноги
    for (const x of [-90, -66]) { M.bx(x, 0.8, -51.1, 9.6, 9.6, 0.6, '#5c6164', { ...B, n: 'FanFrame' }); for (const a of [0, 60, 120]) M.part('b', [x, 5.5, -48.48], [6.6, 0.8, 0.14], C.dark, { ...S, r: [0, 0, a], n: 'FanBlade' }); for (const k of [-1, 1]) M.bx(x + k * 2.6, 0, -50, 0.7, 2.6, 2.2, C.dark, { ...B, n: 'FanLeg' }); }
    for (const x of [-91, -79, -61]) M.bx(x, 11.5, -39, 0.4, 0.5, 4.3, C.dark, { ...S, n: 'DuctHanger' }); M.bx(-81.6, 5.6, -38.4, 3, 3.1, 3, '#b5b9b7', { ...B, n: 'DuctDrop' }).bx(-81.6, 6.6, -38.4, 3.3, 0.4, 3.3, C.dark, { ...B, n: 'DuctRing' });
    M.vent('e', -95.5, -40.6, 3.8, { w: 8, h: 4.6, k: C.main }).mark('e', -95.47, 6.2, -34.4, { w: 3, h: 1.5, s: 'AIR-2', c: C.light, v: 1 });
    M.plate(-76, 0, -45.6, 0, { w: 6, d: 3 });
  });
  M.in('Dock', () => {
    // кран-балка с талью над воротами, заправка ровера у западной стены
    for (const z of [-22.7, -9.4]) M.girder(76, 12, z, 0, { l: 39, h: 1.3 }); M.bx(89, 9.9, -22.7, 2.2, 1.1, 1.6, C.main, { ...B, n: 'Hoist' });
    M.ebox('e', 56.5, -1.2, 3.4, { w: 3, h: 5, up: 3.4, s: 'EV' }).hose('e', 56.5, -4.8, 5.4, { c: C.accent }); M.at(70, 0, -12, 90, () => M.bx(6.1, 2.2, 0, 0.5, 0.6, 3, C.dark, { ...S, n: 'BumperMount' })); for (const x of [66.4, 73.6]) M.bx(x, 0, -14, 1.2, 0.6, 0.8, C.main, { ...S, n: 'Chock' });
    M.mark('n', 88.4, 7.4, 3.47, { w: 6.6, h: 2.6, s: 'OIL', v: 4 }).extinguisher('w', 95.5, -16.2);
    M.drum(87, 0, 1.6).drum(89.8, 0, 1.4, { c: C.accent });
  });
  M.in('Workshop', () => {
    // верстак: тиски, труба в работе, мелочи; над ним щит с инструментом
    M.at(62, 3, 9.6, 90, () => { M.cyl('y', 0, 0.15, 0, 0.8, 0.3, C.dark, { ...B, n: 'Vise' }).bx(0, 0.3, 0, 0.8, 0.5, 2, C.mid, { ...B, n: 'Vise' }).bx(0, 0.8, -0.75, 1.5, 0.65, 0.5, C.main, { ...B, n: 'ViseJaw' }).bx(0, 0.8, 0.45, 1.5, 0.65, 0.4, C.main, { ...B, n: 'ViseJaw' }); for (const q of [-0.46, 0.2]) M.bx(0, 1.15, q, 1.3, 0.4, 0.12, C.dark, { ...B, n: 'ViseJaw' });
      M.cyl('y', 0, 1.45, -0.13, 0.27, 1.1, '#ffffff', { ...B, n: 'VisePart' }).cyl('z', 0, 0.62, 1.4, 0.15, 1.5, C.mid, { ...B, n: 'ViseScrew' }).cyl('x', 0, 0.62, 2, 0.08, 1.5, C.mid, { ...B, n: 'ViseHandle' }); });
    M.cyl('z', 61.4, 3.75, 15.6, 0.45, 6, C.accent, { ...B, n: 'PipeStock' }); for (const z of [13.6, 17.6]) M.bx(61.4, 3, z, 1.5, 0.5, 0.5, C.dark, { ...B, n: 'PipeRest' }); M.trinkets(63.4, 3, 15, 90, { w: 6, n: 4 }).chair(66.6, 0, 13.4, 270);
    board('e', 56.5, 14, 4.8, 9.4, 4.2, null, { c: C.dark, trim: C.mid }); M.on('e', 56.5, 14, 4.8, () => { const T = { ...B, n: 'Tool' }, H = '#ffffff';
      M.bx(-3.5, 0.7, 0.34, 0.36, 2.2, 0.2, C.hot, T).bx(-3.35, 2.8, 0.36, 1.3, 0.6, 0.3, C.mid, T); // молоток
      M.bx(-1.9, 0.7, 0.34, 0.42, 2, 0.2, C.mid, T).bx(-1.9, 2.6, 0.34, 1, 0.4, 0.2, C.mid, T); for (const k of [-1, 1]) M.bx(-1.9 + k * 0.36, 2.9, 0.34, 0.28, 0.6, 0.2, C.mid, T); // ключ с зевом
      M.cyl('z', 0.1, 2.1, 0.34, 1.1, 0.2, C.main, T).cyl('z', 0.1, 2.1, 0.4, 0.62, 0.2, C.dark, T); // хомут
      for (const [q, h, c] of [[1.9, 1.1, C.main], [2.7, 0.8, H], [3.5, 0.6, C.main]]) M.bx(q, 2.1, 0.36, 0.44, 1.2, 0.26, c, T).bx(q, 2.1 - h, 0.34, 0.16, h, 0.14, C.mid, T); }); // отвёртки
    M.bottles(57.8, 0, 22, 90, { n: 2 }).extinguisher('s', 4.5, 84.6).vent('w', 95.5, 29, 7.4, { w: 6 }).drain(74, 0, 22.6, 0, { l: 6 });
  });
  M.in('Servers', () => {
    // лотки над рядами, рабочее место у двери, экран нагрузки
    for (const z of [-38, -29]) M.tray(-45, y + 12, z, 0, { l: 15, drop: 1.7, c: [C.main, C.accent] }); M.table(-30.2, y, -26.6, 270, { w: 5, d: 2.4 }).monitor(-29.8, y + 3, -26, 270, { c: C.accent }).chair(-32.8, y, -26.6, 90, { c: C.accent });
    M.screen('w', -28.5, -46, y + 4.8, { w: 7, h: 4, c: C.accent }).extinguisher('n', -20.5, -40.8, y + 1.6);
    // чиллер в углу и вскрытая плита фальшпола
    M.bx(-33.4, y, -50.2, 5, 8.4, 2.6, '#4a4e52', { n: 'Chiller' }).vent('s', -48.9, -33.4, y + 4.4, { w: 4.2, h: 3, c: C.dark, k: C.accent }).bx(-33.4, y + 8.4, -50.4, 3, 3.6, 1.8, C.mid, { ...B, n: 'ChillerDuct' });
  });
  M.in('Analytics', () => {
    // стол-карта: макет станции на светящейся плите; экраны на торцевых стенах
    for (const [x, z, w, h, d] of [[-16.6, -36.8, 2.4, 0.5, 1.4], [-14, -35.4, 1.6, 0.9, 1.6], [-14.4, -37.2, 1, 0.3, 0.8], [-11.6, -36.2, 1.8, 0.4, 2]]) M.bx(x, y + 3.2, z, w, h, d, C.dark, { ...B, n: 'MapModel' }); M.cyl('y', -12, y + 3.95, -36, 0.4, 0.7, C.main, { ...B, n: 'MapModel' });
    // доска с кривой уровня воды и пометками
    board('e', -27.5, -25.4, y + 4.2, 7.4, 4.8, [{ t: 'rect', x: 0.4, y: 0.3, w: 0.1, h: 3.2, c: C.dark }, { t: 'rect', x: 0.4, y: 3.4, w: 5.8, h: 0.1, c: C.dark }, ...[2.9, 2.5, 2.6, 1.9, 1.5, 1.7, 1, 0.8].flatMap((v, i, l) => i ? [{ t: 'rect', x: 0.75 + (i - 0.5) * 0.7 - Math.hypot(0.7, v - l[i - 1]) / 2, y: (v + l[i - 1]) / 2 - 0.07, w: Math.hypot(0.7, v - l[i - 1]) + 0.08, h: 0.14, c: C.hot, rot: Math.round(Math.atan2(v - l[i - 1], 0.7) * 180 / Math.PI) }] : []), { t: 'rect', x: 0.75, y: 1.6, w: 5.2, h: 0.06, c: C.accent }, { t: 'text', x: 0.8, y: 0.2, w: 3, h: 0.7, s: 'LEVEL', c: C.dark, f: 'mono', al: 'left' }]);
    M.chair(-20, y, -45.8, 180).chair(-10, y, -45.8, 180); M.screen('e', -27.5, -45.4, y + 4.6, { w: 8, h: 4.2 }).screen('w', -0.5, -25.4, y + 4.6, { w: 7, h: 4, c: C.accent, v: 2 });
  });
  M.in('Control', () => {
    // рабочие места и спинки пультов
    for (const [x, c] of [[-33.4, C.main], [-26, C.accent]]) M.chair(x, y, 22.2, 0, { c }); M.chair(-18.2, y, 22, 55); M.bx(-26, y + 0.5, 26.84, 24.4, 1.9, 0.26, C.dark, { ...B, n: 'DeskBack' }).bx(-26, y + 1.1, 27, 23, 0.3, 0.12, C.main, { ...S, m: 'Neon', n: 'DeskGlow' }); for (const x of [-34, -26, -18]) M.bx(x, y + 3.5, 26.6, 5, 1.2, 0.3, C.mid, { ...S, n: 'ScreenBack' });
    // стена экранов у восточной двери
    M.screen('w', -8.5, 27.4, y + 3.4, { w: 5.6, h: 3.2, v: 1 }).screen('w', -8.5, 33.4, y + 3.4, { w: 5.6, h: 3.2, c: C.accent, v: 2 }).screen('w', -8.5, 30.4, y + 7, { w: 11.6, h: 3.6, i: 0.5 }).wiring('w', -8.5, 30.4, y + 2.2, { l: 11.6 });
    // стол-макет: объёмы станции на светящейся плите
    for (const [x, z, w, h, d] of [[-29, 41, 3, 0.7, 2], [-22.6, 42.4, 2.6, 0.9, 2.4], [-26, 43.6, 2.6, 0.5, 1.2]]) M.bx(x, y + 3.2, z, w, h, d, C.dark, { ...B, n: 'HoloModel' }); for (const x of [-26.8, -25.2]) M.cyl('y', x, y + 3.8, 41.4, 0.6, 1.2, C.dark, { ...B, n: 'HoloModel' });
    M.plate(-26, y, 32.4, 0, { w: 8, d: 3 });
  });
  M.in('UpperHall', () => {
    M.screen('e', 0.5, -6.4, y + 4.8, { w: 7, h: 4, v: 2 }); plan('w', 31.5, -14.9, y + 4.4, 7.4, 5.4, y, 'UpperHall');
    M.vent('s', -19.5, 9, y + 7, { w: 6, h: 2.8 }).vent('s', -19.5, 16, y + 7, { w: 6, h: 2.8 }).mark('s', 12.5, y + 5.4, -19.47, { w: 5, h: 1.7, s: 'AIR-E', v: 3 });
  });
  M.in('Lounge', () => {
    // диван: подушки; напротив экран; ковёр, стол с посудой
    for (const x of [8.7, 13, 17.3]) M.bx(x, y + 1.6, 28.2, 4, 0.4, 4, '#a9c00e', { ...B, n: 'Cushion' }); for (const [x, c, a] of [[8, '#ffffff', 14], [17.6, C.dark, -12]]) M.part('b', [x, y + 2.9, 29.8], [2, 1.7, 0.6], c, { ...B, r: [-14, a, 0], n: 'Pillow' });
    M.screen('s', 12.5, 16.4, y + 4.6, { w: 6.2, h: 3.8 }).trinkets(13, y + 2.2, 22, 0, { w: 6, n: 4 });
    // кухня у южной двери: тумба, кофемашина, полка, автомат с водой
    M.cabinet(27.8, y, 34, 180, { w: 7, k: 2, c: C.light }).wallshelf('n', 35.5, 28.6, y + 6.6, { w: 5 }).bx(26, y + 3.4, 34, 1.7, 1.9, 1.6, C.dark, { ...B, n: 'CoffeeMachine' }).bx(26, y + 3.9, 33.3, 1, 0.9, 0.3, C.accent, { ...S, m: 'Neon', n: 'CoffeeGlow' }); basin(29.4, y + 3.36, 34, 2.4, 1.5); M.dispenser(3, y, 33.8, 180, { i: 0, c: '#dfe1de' });
  });
  M.in('Bridge', () => {
    for (const [z, c] of [[-9.05, C.accent], [1.05, C.main]]) M.pipe([[32.4, y + 9.4, z], [55.6, y + 9.4, z]], 0.4, c, { ...B, flange: 8 });
  });
  M.in('Barracks', () => {
    // у каждой капсулы номер на полу и рундук в ногах
    [-4, 6, 16, 26].forEach((z, i) => { M.bx(69.6, y, z, 1.6, 1.5, 2.8, i % 2 ? C.light : C.main, { ...B, n: 'Footlocker' }).bx(69.6, y + 1.05, z, 1.7, 0.16, 2.9, C.dark, { ...S, n: 'FootlockerSeam' }); M.text('u', 72.6, y + 0.05, z, 2.6, 2, `0${i + 1}`, C.dark, { yaw: 270 }); });
    M.mark('e', 75.27, y + 5.8, 21, { w: 6, h: 2.2, s: 'SHIFT B', v: 1 }).mark('w', 74.73, y + 5.8, 1, { w: 6, h: 2.2, s: 'SHIFT A', v: 1 });
    // стол смены у южного окна
    M.table(70, y, 33, 0, { w: 7, d: 3 }).trinkets(70, y + 3, 33, 0, { w: 6, n: 4 }).chair(71.2, y, 30.4, 0, { c: C.accent });
    M.screen('s', -11.5, 68, y + 4.8, { w: 8, h: 4.2, v: 1 }); M.duct(58.6, y + 10.3, 12, 90, { l: 47, w: 2.2, h: 1.4, c: C.light }); // воздух к капсулам
  });
  M.in('Facade', () => {
    // главный вход: щиток, светильник, столбики, кейс у стены
    M.ebox('s', 53, -37.2, 3.8, { s: '06' }).sconce('s', 53, -37.2, 9.4).sconce('s', 53, -14.8, 9.4).softcase(-48, 0, 55.2, 0, { w: 6, s: 'K6' });
    for (const x of [-36.6, -15.4]) M.bollard(x, 0, 58); for (const x of [63.6, 88.4]) M.bollard(x, 0, -40.6); for (const z of [-19.4, 3.4]) M.bollard(-100.6, 0, z);
    // запад: катушка и бочка у магистрали; лестница с террасы на крышу зала
    M.spool(-100.4, 0, -30.4, 0, {}).drum(-99.4, 0, -34.4, { c: C.accent }).vent('w', -97, 13, 6, { w: 6, h: 2.8 }); M.rungs('w', -57, 4, 14, { h: 15 }).vent('w', -57, -5, 17, { w: 7, h: 3.4 });
    // восток: стояки, решётка и щиток на глухой стене
    M.risers('e', 97, 8, 0, { h: 13.8, c: [C.main, C.light, C.accent] }).ebox('e', 97, 11.6, 4, { s: 'E6' }).vent('e', 97, 20, 7, { w: 7, h: 2.8 }); M.vent('e', 33, -8.4, 6.6, { w: 6 });
    M.floodlight(97, 0, -44, 215, {});
    // крыши
    M.dish(-15, 28, 30, 160, {}).skylight(-28, 28, 44, 0, { w: 10, d: 7 }).pipes(-30, 28, -29, 0, { l: 18, n: 2, c: [C.accent, C.light] }).skylight(74, 28, -5, 0, { w: 9, d: 5 }).manhole(62, 28, 14);
    for (const x of [-50, -6]) M.ball(x, 31, -8, 2.2, C.main, { n: 'Pipe' }); M.skylight(-80, 14, 20, 0, { w: 10, d: 7 });
    // раздача воды на южной стене насосной, номер мастерской в проезде под мостом
    manifold('s', 53, -76, 0.1, { l: 5.4, n: 3, h: 2.9 }); M.text('w', 54.97, 7, 19, 15, 5, 'W-03', C.dark);
    // двор: ливневые трапы у дальних углов и крупная разметка зон выхода
    M.drain(-94, 0, -66, 0, { l: 16, w: 2 }).manhole(-82, -0.02, -69).drain(103, 0, -52, 90, { l: 14, w: 2 });
    M.text('u', 111, 0.08, -60.8, 13, 5.2, 'EXIT', C.main).text('u', -110, 0.08, 73, 15, 6, 'EXIT', C.main);
    M.manhole(-58, -0.02, 60);
  });

  // ══ глубина ══ архитектура: порталы, пилястры, потолки, ниши, зоны, двор и горизонт; комната по комнате
  /** Лужа: два плоских стеклянных пятна. */
  const puddle = (x, z, y = 0, r = 1.6, c = C.accent) => { for (const [a, b, q, h] of [[0, 0, 1, 0.075], [r * 0.9, r * 0.35, 0.55, 0.095]]) M.cyl('y', x + a, y + h / 2, z + b, r * q, h, c, { ...S, m: 'Glass', t: 0.35, n: 'Puddle' }); return M; };
  M.in('Hall', () => {
    // галереи: рёбра снизу, подкосы у стоек, кромка бассейна со светом под водой
    for (const [a, b] of [[-19.5, -12], [12, 19.5]]) M.ribsceil(-55.5, a, -0.5, b, 13.2, { ax: 'z', n: 7, h: 0.7, w: 0.5 });
    for (const x of [-44, -12]) for (const z of [-12.6, 12.6]) for (const k of [-1, 1]) M.wedge(x + k * 0.6, 10, z - 0.35, x + k * 3.4, 13.2, z + 0.35, k > 0 ? '-x' : '+x', C.dark, { flip: true, n: 'Haunch', col: false });
    for (const [a, b, c, d] of [[-44.8, -10.8, -11.2, -10], [-44.8, 10, -11.2, 10.8], [-44.8, -10, -44, 10], [-12, -10, -11.2, 10]]) M.paint(a, b, c, d, 0, '#dfe1de', { up: 0.12 });
    for (const [a, b, c, d] of [[-43.9, -9.95, -12.1, -9.82], [-43.9, 9.82, -12.1, 9.95], [-43.95, -9.8, -43.82, 9.8], [-12.18, -3.8, -12.05, 9.8]]) M.box(a, -0.75, b, c, -0.5, d, '#8dfff0', { ...S, m: 'Neon', n: 'PoolGlow' });
    for (const [f, z, l] of [['s', -19.5, [-32, -16]], ['n', 19.5, [-16, -8]]]) for (const x of l) M.pilaster(f, z, x, 0, { h: 12.5, w: 1.5 });
    M.portal('w', -0.5, -4, 0, { w: 9, h: 9, s: 'EAST' });
    // экран на южной галерее: укрытие между двумя дверями, закрывает линию диспетчерская — аналитика
    M.partition(-10, y, 13, 0, { l: 10, h: 7.4, c: C.light }).text('n', -10, y + 5.2, 12.72, 8, 2.8, 'DECK 2', C.dark).text('s', -10, y + 5.2, 13.28, 8, 2.8, 'DECK 2', C.dark);
    puddle(-19.6, -16); M.cone(-17.4, 0, -17.2);
  });
  M.in('CorridorN', () => {
    // рамы поперёк коридора: пилястры и балка под коробом
    for (const x of [-48, -32, -24]) { for (const [f, z] of [['s', -31.5], ['n', -20.5]]) M.pilaster(f, z, x, 0, { h: 9.7, w: 1.4, c: C.main }); M.box(x - 0.6, 9.5, -31.5, x + 0.6, 10.02, -20.5, C.dark, { n: 'Beam', col: false }); }
    M.niche('s', -31.5, -28, 3.3, { w: 5.8, h: 5.6 }, () => { M.extinguisher('s', 0, -1.6, 0.8).hose('s', 0, 0.9, 1); });
    M.wear(-12, 0, -22.6, 0, { w: 8, d: 4, v: 1 });
  });
  M.in('Filters', () => {
    M.ribsceil(-55.5, -51.5, -28.5, -32.5, 12, { n: 1, h: 0.6, w: 1.2 });
    M.niche('n', -32.5, -51.6, 3.6, { w: 6.4, h: 4.6 }, () => { gauge('s', -0.04, -1.4, 2.4, 0.95); gauge('s', -0.04, 1.4, 2.4, 0.95, -20); M.mark('s', 0, 0.7, 0.02, { w: 4.4, h: 0.9, s: 'BAR 04', c: '#dff7f3', v: 1 }); });
  });
  M.in('WaterLab', () => {
    M.raft(-14, 12, -42, { w: 17, d: 6, c: C.accent }).slats('n', -32.5, -23.2, 3.5, { w: 7.2, h: 2.7, c: C.accent });
    // упавший штатив: две пробирки и лужица
    M.cyl('x', -20.6, 0.26, -37.2, 0.2, 1.2, C.hot, { ...B, n: 'Tube' }).part('c', [-21.8, 0.26, -36.4], [1.2, 0.4, 0.4], C.accent, { ...B, r: [0, 50, 0], n: 'Tube' }); puddle(-20.3, -36, 0, 0.7, C.hot);
  });
  M.in('Reagents', () => {
    M.ribsceil(0.5, -51.5, 31.5, -20.5, 12, { n: 3, h: 1.1, w: 0.9 }).pilaster('n', -20.5, 21.6, 0, { c: C.dark }).pilaster('w', 31.5, -25.75, 0, { c: C.dark });
  });
  M.in('EastHall', () => {
    M.box(12.6, 10.2, -4.9, 19.4, 11.9, -3.1, C.main, { n: 'Lintel', col: false }).box(12.4, 9.96, -5.05, 19.6, 10.24, -2.95, C.dark, { ...S, n: 'LintelEdge' }); for (const [f, k] of [['s', 1], ['n', -1]]) M.text(f, 16, 11.05, -4 + k * 0.93, 6, 1.1, 'SECTOR E', C.dark, { f: 'wide' });
    M.portal('e', 0.5, -4, 0, { w: 9, h: 9, s: 'HALL' }); for (const z of [-8, 8]) M.pilaster('w', 31.5, z, 0, {});
    M.wear(5, 0, -6, 90, { w: 7, d: 5 });
  });
  M.in('Duty', () => {
    M.soffit(0.5, 12.5, 31.5, 29.5, 12, { b: 2.6, h: 1, c: C.mid, glow: '#ffffff' }).zone(14.2, 12.7, 25.8, 20.8, 0, {});
    // рации на зарядке: одно гнездо пустое — кто-то на обходе
    M.niche('e', 0.5, 16.2, 3.8, { w: 6.2, h: 4.8 }, () => { M.bx(0, 0.5, 0.35, 5, 0.3, 0.7, C.mid, { ...B, n: 'RadioDock' }).mark('s', 0, 3.2, 0.02, { w: 4, h: 0.8, s: 'RADIO', c: '#dfe1de', v: 1 });
      [-1.8, -0.6, 0.6, 1.8].forEach((q, i) => { M.bx(q, 0.78, 0.62, 0.5, 0.1, 0.1, i === 2 ? C.hot : C.main, { ...S, m: 'Neon', n: 'Led' }); if (i !== 2) M.bx(q, 0.8, 0.3, 0.7, 1.3, 0.4, i ? '#dfe1de' : C.main, { ...B, n: 'Radio' }).bx(q + 0.22, 2, 0.3, 0.12, 0.8, 0.12, C.mid, { ...S, n: 'RadioAerial' }); }); });
  });
  M.in('Lockers', () => {
    M.cvent(16, 12, 41, { s: 5 });
    // незакрытый шкаф и полотенце на лавке
    for (const [x, b, z, w, h, d] of [[22.1, 0, 31.35, 2.6, 8, 0.3], [20.95, 0, 32.5, 0.3, 8, 2.2], [22.1, 0, 32.5, 2.3, 0.6, 2.2], [22.1, 7.7, 32.5, 2.3, 0.3, 2.2]]) M.bx(x, b, z, w, h, d, '#dfe1de', { n: 'LockerOpen' });
    M.bx(22.2, 5.6, 32.4, 2.2, 0.16, 1.9, C.dark, { ...B, n: 'LockerShelf' }).bx(21.9, 5.76, 32.5, 1.2, 0.7, 1.2, C.accent, { ...B, n: 'LockerBox' }).bx(22.2, 1.6, 32.1, 1.4, 4.02, 0.6, C.main, { ...B, n: 'Suit' }).bx(20.86, 0.8, 34.65, 0.16, 6.9, 2.1, '#dfe1de', { ...B, n: 'LockerDoorOpen' }).bx(20.98, 4, 35.4, 0.12, 0.9, 0.2, C.dark, { ...S, n: 'Handle' });
    M.bx(12.6, 1.8, 40, 1.7, 0.1, 2.2, '#ffffff', { ...B, n: 'Towel' }).bx(12.6, 0.8, 41.07, 1.7, 1.08, 0.1, '#ffffff', { ...B, n: 'Towel' });
  });
  M.in('Check', () => {
    M.soffit(-11.5, 20.5, -0.5, 51.5, 12, { b: 1.8, h: 1, c: C.dark, glow: '#ff3b52' }).zone(-9.4, 29.6, -2.6, 39.8, 0, { marks: C.hot });
  });
  M.in('Lobby', () => {
    M.raft(-26, 12, 36, { w: 9, d: 21 }).portal('s', 20.5, -26, 0, { w: 12, h: 9, c: C.dark, tc: C.main, s: 'HYDRO HALL', stripe: false });
    M.planter(-38.3, 0, 48, 90, { l: 6.4, w: 2.2, h: 2.2 });
  });
  M.in('Archive', () => {
    M.ribsceil(-55.5, 20.5, -40.5, 51.5, 12, { ax: 'z', n: 2, h: 0.9, c: '#3b3f43' });
    // выдвинутый ящик и рассыпанные кассеты
    M.bx(-43.9, 2.5, 24.2, 1.7, 1, 4, '#dfe1de', { ...B, n: 'DrawerOpen' }).bx(-43.9, 3.42, 24.2, 1.4, 0.12, 3.7, C.dark, { ...S, n: 'DrawerInside' }).bx(-44.8, 2.8, 24.2, 0.14, 0.2, 1.4, C.dark, { ...S, n: 'Handle' });
    [[-46.2, 25.4, 20, C.main], [-47.4, 27.2, -35, '#dfe1de'], [-45.8, 27.6, 70, C.accent], [-48, 24.6, 10, '#dfe1de'], [-46.8, 29.6, -15, C.main]].forEach(([x, z, a, c], i) => { M.part('b', [x, 0.2, z], [1.3, 0.34, 0.9], c, { ...B, r: [0, a, 0], n: 'Cassette' }); if (i < 3) M.part('b', [x, 0.39, z], [0.6, 0.06, 0.5], C.dark, { ...S, r: [0, a, 0], n: 'CassetteLabel' }); });
  });
  M.in('Pumps', () => {
    M.raft(-73.4, 12, -4, { w: 9, d: 27, c: '#3a3d40' }).portal('n', 19.5, -84, 0, { w: 8, s: 'POWER' }).wear(-72, 0, -22, 90, { w: 8, d: 5, v: 2 });
    for (const z of [-16, 0, 8]) M.pilaster('w', -56.5, z, 0, {}); for (const x of [-69, -59]) M.pilaster('s', -31.5, x, 0, {});
  });
  M.in('Electrical', () => {
    // пилястры со световой щелью у входа; над жёлтым блоком тёмная панель, от трансформатора кабель по полу
    for (const z of [24, 32, 48]) M.pilaster('e', -95.5, z, 0, { c: '#2c2f33', glow: C.main });
    M.raft(-74, 12, 36, { w: 20, d: 7, c: '#2c2f33', glow: C.main }); M.floorcable([[-62.2, 28.6], [-64.4, 28.6], [-64.4, 33.6], [-65.8, 33.6]], 0, { r: 0.2 }); M.wear(-84, 0, 24.6, 0, { w: 7, d: 5 });
  });
  M.in('Vent', () => {
    M.slats('n', -32.5, -64.6, 3.4, { w: 10, h: 6.4, step: 1.1, c: '#b5b9b7' }).ribsceil(-95.5, -51.5, -56.5, -43.5, 12, { n: 1, h: 0.9 });
    // снятые фильтры: стопка у стены, один прислонён
    for (let i = 0; i < 3; i++) M.bx(-93, i * 0.62, -46 + i * 0.16, 3, 0.56, 3, i % 2 ? C.mid : '#dfe1de', { ...B, n: 'FilterCassette' }); M.part('b', [-94.5, 1.55, -42.4], [0.5, 3.1, 3], C.main, { ...B, r: [0, 0, -14], n: 'FilterCassette' });
  });
  M.in('Dock', () => {
    M.zone(64.6, -20.4, 75.4, -4, 0, { c: '#8d9190' }).portal('n', 3.5, 64, 0, { w: 10, h: 9, s: 'WORKSHOP' }); for (const x of [60, 92]) M.pilaster('s', -35.5, x, 0, {}); M.pilaster('e', 56.5, -9.4, 0, { h: 10.6 });
  });
  M.in('Workshop', () => {
    M.raft(72, 12, 20, { w: 20, d: 7, c: C.main }).zone(57.6, 7.4, 68.8, 20.8, 0, { c: '#747d7b' }).floorcable([[59, 22.6], [65.6, 22.6], [65.6, 17.6], [64.4, 17.6]], 0, { c: C.main, r: 0.18 });
  });
  M.in('Servers', () => {
    // ряды на светящихся подиумах, балка вдоль зала, пилястры со щелью
    for (const z of [-47, -38, -29]) M.podium(-53.6, z - 2.5, -36.4, z + 2.5, y, { h: 0.4, c: '#454a4e', edge: '#2a2d30', glow: C.accent });
    M.ribsceil(-55.5, -51.5, -28.5, -20.5, y + 12, { ax: 'z', n: 1, h: 1, w: 1.6, c: '#26292c' }); for (const z of [-48, -40, -32, -24]) M.pilaster('e', -55.5, z, y, { c: '#26292c', glow: C.accent });
    M.portal('w', -28.5, -36, y, { c: C.accent, s: 'DATA' });
    // вскрытый фальшпол: кабели и снятая плита
    M.bx(-34, y, -36.2, 3.8, 0.07, 3.6, '#141517', { ...S, n: 'FloorPit' }); [[-1.1, C.main], [-0.2, C.accent], [0.7, C.hot]].forEach(([q, c]) => M.cyl('x', -34, y + 0.16, -36.2 + q, 0.17, 3.6, c, { ...B, n: 'Cable' })); M.part('b', [-33.6, y + 0.13, -31.6], [3.8, 0.16, 3.6], C.mid, { ...B, m: 'DiamondPlate', r: [0, 17, 0], n: 'FloorPlate' }); M.cone(-35.6, y, -33.4);
  });
  M.in('Analytics', () => M.podium(-21.4, -41, -6.6, -31, y, { h: 0.36, c: C.light, edge: C.dark, glow: C.accent }).cvent(-14, y + 12, -36, { s: 5 }));
  M.in('Control', () => {
    // подиум под столом-макетом и световое окно над ним
    M.podium(-35, 36.2, -17, 47.8, y, { h: 0.42, c: '#4b5054', glow: C.main }).soffit(-33.4, 32.6, -18.6, 51.4, y + 12, { b: 2.2, h: 1.4, c: '#3c4044', glow: C.main });
    M.box(-30.4, y + 11.7, 36, -21.6, y + 11.96, 48, '#a9c00e', { ...S, m: 'Neon', n: 'CeilScreen' }); for (const x of [-28.2, -26, -23.8]) M.box(x - 0.08, y + 11.6, 36, x + 0.08, y + 11.8, 48, C.dark, { ...S, n: 'CeilGrid' }); for (const z of [39, 42, 45]) M.box(-30.4, y + 11.58, z - 0.08, -21.6, y + 11.78, z + 0.08, C.dark, { ...S, n: 'CeilGrid' });
  });
  M.in('UpperHall', () => {
    M.soffit(0.5, -19.5, 31.5, 11.5, y + 12, { b: 2.6, h: 1, c: C.main, glow: '#ffffff' }).portal('w', 31.5, -4, y, { w: 8, s: 'BLOCK 2' }); for (const z of [0, 8]) M.pilaster('e', 0.5, z, y, { h: 11 });
  });
  M.in('Lounge', () => {
    // ковёр-подиум под диваном; реечная ширма с зеленью закрывает сквозной вид из окна на галерею
    M.podium(4.6, 18.4, 21.2, 32, y, { h: 0.3, c: C.dark, edge: '#3a3d40' }).raft(13, y + 12, 24, { w: 17, d: 7, c: '#3a3d40' });
    M.bx(23.6, y, 19.35, 0.5, 8.4, 7.5, C.dark, { n: 'Divider' }).bx(23.6, y + 8.3, 19.35, 1.4, 0.3, 7.7, C.dark, { ...B, n: 'DividerTop' }).slats('w', 23.35, 19.1, y + 0.4, { w: 6.6, h: 7.8 }).slats('e', 23.85, 19.1, y + 2.2, { w: 6.6, h: 6 }).planter(25.6, y, 19.1, 90, { l: 5.6, w: 2.2, h: 2 });
  });
  M.in('Bridge', () => {
    // шлюзовые переборки по импостам окон: проход змейкой, сквозной линии через мост нет
    for (const [x, a, b, e, s] of [[40.33, -9.5, -4, -4, 'S-1'], [47.67, -4, 1.5, -4, 'S-2']]) { M.box(x - 0.4, y, a, x + 0.4, y + 9.3, b, C.main, { n: 'Bulkhead' }); M.box(x - 0.55, y, e - 0.25, x + 0.55, y + 9.3, e + 0.25, C.dark, { ...B, n: 'BulkheadPost' }); const k = e === a ? -1 : 1; M.box(x - 0.14, y + 1.2, e + k * 0.2, x + 0.14, y + 8.8, e + k * 0.32, '#ffffff', { ...S, m: 'Neon', n: 'BulkheadGlow' }); M.box(x - 0.5, y, a + 0.2, x + 0.5, y + 0.9, b - 0.2, C.dark, { ...B, n: 'BulkheadFoot' });
      for (const [f, q] of [['w', -1], ['e', 1]]) M.text(f, x + q * 0.43, y + 5.6, (a + b) / 2 - k * 0.2, 4.6, 2.6, s, C.dark); M.box(x - 0.6, y + 8.9, -9.5, x + 0.6, y + 9.42, 1.5, C.dark, { ...B, n: 'BulkheadBeam' }); }
    for (const [a, b, c, d] of [[32.6, -2, 45, 0], [43, -7.9, 45, -2], [45, -7.9, 55.4, -5.9]]) M.paint(a, b, c, d, y, C.main);
  });
  M.in('Barracks', () => {
    M.podium(60, -7, 71, 29.4, y, { h: 0.36, c: '#b5b9b7' }).ribsceil(56.5, -11.5, 95.5, 35.5, y + 12, { ax: 'z', n: 2, h: 1 });
    // постель, с которой только что встали: сбитое одеяло и сапоги у подиума
    M.part('b', [63.2, y + 3.1, 26.2], [3.4, 0.3, 2.6], C.accent, { ...B, r: [0, 14, 5], n: 'Blanket' }); for (const [x, z, a] of [[72.3, 24.4, 80], [72.6, 23.3, 125]]) M.at(x, y, z, a, () => M.bx(0, 0, 0.2, 0.56, 0.42, 1.3, C.dark, { ...B, n: 'Boot' }).bx(0, 0.3, -0.16, 0.56, 1.1, 0.58, C.dark, { ...B, n: 'Boot' }).bx(0, 1.2, -0.16, 0.62, 0.2, 0.64, C.main, { ...S, n: 'BootTop' }));
  });
  M.in('Facade', () => {
    // терраса над раздевалкой: ветровой экран и вентблок перекрывают линию диспетчерская — казарма
    M.bx(30.8, 14, 45.4, 0.5, 7.4, 11.4, C.dark, { n: 'WindScreen' }).slats('w', 30.55, 45.4, 14.5, { w: 10.8, h: 6.6 }).slats('e', 31.05, 45.4, 14.5, { w: 10.8, h: 6.6 }); for (const z of [39.7, 51.1]) M.bx(30.8, 14, z, 1, 7.8, 0.7, C.dark, { n: 'WindScreenPost' }); M.bx(30.8, 21.3, 45.4, 1.2, 0.3, 12, C.dark, { ...B, n: 'WindScreenCap' });
    M.hvac(4.4, 14, 40.2, 270, { w: 6, h: 5.4, d: 5 });
  });
  M.in('Facade', () => {
    // козырьки над входами, наличники больших окон, рёбра на глухих стенах
    M.canopy('e', 33, 42, 8.95, { w: 10, d: 4, c: C.dark }).text('e', 37.03, 9.3, 42, 6, 0.7, 'STAFF', C.main, { f: 'wide' }).canopy('n', -53, -76, 8.95, { w: 10, d: 4, c: C.dark }).text('n', -76, 9.3, -57.03, 5, 0.7, 'VENT', C.main, { f: 'wide' }).canopy('w', -97, 40, 8.95, { w: 10, d: 4, c: C.dark }).text('w', -101.03, 9.3, 40, 6, 0.7, 'POWER', C.main, { f: 'wide' }).canopy('e', 97, -10, 8.95, { w: 10, d: 4, s: 'DOCK' });
    M.oriel('e', 97, 12, 17, { w: 40, h: 6, d: 1.3 }).oriel('s', 37, 76, 17, { w: 32, h: 6, d: 1.3 }).oriel('n', -53, -42, 5, { w: 20, h: 4.5, c: '#cfd2ce' }).oriel('n', -53, -14, 4, { w: 20, h: 5.5, c: '#cfd2ce' }).oriel('e', 97, -25, 5, { w: 14, h: 4.5, c: C.main });
    M.fins('n', -53, -42, 16.2, { w: 22, h: 7, n: 10, c: C.dark });
    // силуэт крыши: шахты над вентиляторами и надстройка с жалюзи
    for (const [x, h] of [[-90, 13], [-66, 10]]) { M.cyl('y', x, 14 + h / 2, -49, 1.7, h, '#c9ccc8', { n: 'Stack' }); for (const f of [0.12, 0.55]) M.cyl('y', x, 14 + h * f, -49, 1.84, 0.5, C.dark, { ...S, n: 'StackRing' }); M.cyl('y', x, 14 + h - 1, -49, 1.95, 2, C.main, { ...B, n: 'StackCap' }).cyl('y', x, 14 + h + 0.05, -49, 1.5, 0.2, C.dark, { ...S, n: 'StackMouth' }); }
    M.bx(23, 28, -12, 13, 7, 9, C.dark, { n: 'Penthouse' }).bx(23, 34.6, -12, 13.6, 1.6, 9.6, C.main, { n: 'PenthouseCap' }).vent('s', -7.5, 26, 29.4, { w: 5, h: 3.6, c: C.mid, k: C.dark }).text('s', 19.6, 31.3, -7.47, 5.6, 3.4, '06', C.main).fins('e', 29.5, -12, 28.4, { w: 7.4, h: 5.6, n: 6, d: 0.8 });
  });
  M.in('Yard', () => {
    M.crate(41, 0, -19, 0, { n: '52', w: 4.4, h: 3.4, d: 3.4 }).crate(40.8, 3.4, -19, 5, { n: '53', w: 3.8, h: 2.8, d: 3, c: C.accent });
    // въездные ворота в южной ограде: створка, стойки, балка, дорога к доку и щит рядом
    M.box(92, 0.3, 93.2, 108, 8.8, 93.9, C.dark, { n: 'YardGate' }); for (let i = 0; i < 7; i++) M.bx(93.4 + i * 2.2, 0.8, 93.12, 0.4, 7.6, 0.24, '#3d4145', { ...S, n: 'YardGateRib' }); for (const x of [91.2, 108.8]) { M.bx(x, 0, 92.9, 2, 12.4, 2.4, C.main, { n: 'YardGatePost' }).bx(x, 0, 92.9, 2.5, 1.2, 2.9, C.dark, { ...B, n: 'YardGateFoot' }).bx(x, 12.4, 92.9, 0.8, 0.5, 0.8, '#ffb52e', { ...S, m: 'Neon', n: 'Beacon' }); }
    M.box(90, 9.8, 92, 110, 11.6, 93.8, C.dark, { n: 'YardGateBeam' }).text('n', 100, 10.7, 91.96, 12, 1.3, 'HYDRO 06', C.main, { f: 'wide' }).paint(93, 72, 107, 93, 0, '#77797a').tyres(100, 0, 82, 0, { l: 18, w: 6 });
    M.billboard(82, 0, 91.6, 180, { w: 12, h: 5.6, up: 5, s: '06', t: 'HD-S' }).billboard(-124.2, 0, 14, 90, { w: 11, h: 5, up: 4.6, s: 'H2O', t: 'HD-W' });
    // бордюры площадок и следы шин у ворот
    M.curb(-52.4, 57, -52.4, 83, 0, { mark: C.main }).curb(0.4, 64, 0.4, 83, 0, { mark: C.main }).curb(58, 72.4, 90, 72.4).curb(94.4, -70, 94.4, -47, 0, { mark: C.main }).curb(57.6, -70, 57.6, -42).curb(-121, -24.4, -99, -24.4).curb(-121, 8.4, -107.4, 8.4);
    M.tyres(68, 0, 46.4, 0, { l: 16, w: 6 }).tyres(76, 0, -47, 0, { l: 18, w: 6 }).tyres(-108, 0, -8, 90, { l: 16, w: 6 });
    // кадки у входов
    M.planter(-41.4, 0, 56.8, 0, { l: 6 }).planter(-6, 0, 55.6, 0, { l: 9 }).planter(16, 0, 55.6, 0, { l: 10, c: C.dark });
    // углы двора: полосы грунта, камни, трава; северо-запад — штабель труб
    const soil = '#8a8c7c', bed = (a, b, c, d) => M.box(a, -0.3, b, c, 0.1, d, soil, { n: 'Soil', m: 'Ground', sh: false, col: false });
    for (const [a, b, c, d] of [[-126, -82, -99, -78.4], [-126, -78.4, -122.4, -60], [-126, 90.4, -98, 94], [-126, 62, -122.4, 90.4], [112, 90.4, 126, 94], [122.4, 56, 126, 90.4], [98, -82, 126, -78.4], [122.4, -78.4, 126, -52], [-46, -82, 40, -79]]) bed(a, b, c, d);
    for (const [x, z, s, r] of [[-123.4, -79.6, 4.4, 20], [-122.8, 91, 4, 70], [123.4, 91, 4.2, 140], [123.2, -79.4, 4.6, 200], [-101.5, -80.6, 2.4, 100], [124.4, 60, 2.6, 30], [-124.6, 66, 2.6, 10], [103, -80.6, 2.2, 0]]) M.rock(x, 0, z, { s, yaw: r });
    for (const [x, z, s] of [[-117, -80, 1.9], [-111, -80.6, 1.3], [-124.4, -72, 1.6], [-124, -64, 1.2], [-114, 92.4, 1.8], [-105, 92, 1.3], [-124.2, 82, 1.7], [-124, 74, 1.2], [118.4, 92.2, 1.6], [124.2, 82, 1.9], [124, 72, 1.3], [116, -80.4, 1.8], [109, -80, 1.3], [124.2, -70, 1.7], [124, -58, 1.3], [-38, -80.6, 1.5], [-4, -80.4, 1.8], [2, -80.8, 1.2], [36, -80.4, 1.5]]) M.tuft(x, 0.08, z, { s, n: 6 });
    for (const [z, h] of [[-75.9, 1.9], [-72, 1.9], [-73.95, 5.25]]) { M.cyl('x', -112, h, z, 1.95, 14, h > 3 ? '#dfe1de' : C.accent, { n: 'PipeStock' }); for (const k of [-1, 1]) M.cyl('x', -112 + k * 7, h, z, 2.1, 0.7, C.dark, { ...B, n: 'PipeFlange' }).cyl('x', -112 + k * 7.32, h, z, 1.5, 0.12, '#17181a', { ...S, n: 'PipeBore' }); }
    for (const x of [-116, -108]) M.bx(x, 0, -73.95, 0.8, 0.9, 7.6, C.dark, { ...B, n: 'Chock' });
    // контрфорсы ограды: ритм на длинной пустой стене
    const rib = (x, z, w, d) => M.bx(x, 0, z, w, 7.05, d, '#aeb3af', { n: 'FenceRib', m: 'Concrete', col: false }).bx(x, 0, z, w + 0.3, 0.8, d + 0.3, C.dark, { ...S, n: 'FenceRibFoot' });
    for (const x of [-96, -72, -48, -24, 0, 24, 72, 96]) rib(x, -81.7, 1.8, 0.8); for (const x of [-80, -40, -20, 20, 40]) rib(x, 93.7, 1.8, 0.8); for (const z of [-44, -20, 4, 28, 52]) { rib(-125.7, z, 0.8, 1.8); if (z > -44) rib(125.7, z, 0.8, 1.8); }
    // горизонт: промзоны, вышка, эстакада
    const far = '#96a4a5'; M.farplant(-70, 196, { c: far, w: 90, h: 34, n: 7, yaw: 180 }).farbridge(70, 214, { c: far, l: 240, h: 24, n: 7 }).farmast(118, 176, { c: far, h: 92 }).farplant(212, 34, { c: far, w: 64, h: 30, n: 5, yaw: 270 }).farmast(-196, 60, { c: far, h: 78 });
  });

  // ══ точечный проход ══ слабые места по одному: замена вместо добавления
  M.in('CorridorN', () => {
    // бирюзовый отрезок над водоводом: стены и пол между двумя рамами одного цвета — середина коридора узнаётся с обоих концов
    M.panel('s', -31.5, -31.28, -24.72, 3.16, 11.4, C.accent, { d: 0.07 }).panel('n', -20.5, -31.28, -24.72, 3.16, 11.4, C.accent, { d: 0.07 });
    for (const [a, b] of [[-31.4, -27.2], [-24.8, -20.6]]) M.paint(-31.28, a, -24.72, b, 0, C.accent);
    // щит водовода вместо второго такого же шкафа: место и размер укрытия прежние, стояки уходят в трубу над ним
    M.at(-20, 0, -23.2, 270, () => { M.bx(0, 0, 0, 6.3, 0.6, 2.4, C.dark, { n: 'WaterCabinetBase' }).bx(0, 0.6, 0, 6, 6.9, 2.4, C.accent, { n: 'WaterCabinet' }).bx(0, 7.48, 0, 6.2, 0.24, 2.6, C.dark, { ...B, n: 'WaterCabinetTop' }).bx(0, 1.1, 0, 5.2, 0.9, 2.56, C.dark, { ...B, n: 'WaterCabinetGrille' });
      for (const [f, k] of [['s', 1], ['n', -1]]) M.text(f, 0, 4.9, k * 1.23, 5.2, 2.5, 'AQ-2', '#ffffff'); });
    for (const z of [-22.4, -20.9]) M.cyl('y', -20, 9, z, 0.32, 2.9, z < -22 ? C.main : C.light, { ...B, n: 'Riser' }).cyl('y', -20, 7.86, z, 0.46, 0.4, C.dark, { ...S, n: 'Flange' });
  });

  M.in('Pumps', () => { for (const [x, z] of [[-81.3, -14], [-63.9, -24]]) M.cyl('z', x, 11, z, 1.24, 2.7, C.dark, { ...B, n: 'PipeTee' }); }); // тройник: стояк и магистраль разного цвета врезались друг в друга «крестом»
  M.in('Dock', () => {
    // траверса крана села на контейнер: рама по угловым стойкам, проушина под талью
    M.bx(89, 8.2, -24, 0.9, 0.55, 12.2, C.main, { ...B, n: 'Spreader' }); for (const z of [-30.5, -17.5]) M.bx(89, 8.2, z, 8, 0.55, 0.9, C.main, { ...B, n: 'Spreader' }); M.bx(89, 8.7, -22.7, 0.5, 1.3, 1.1, C.dark, { ...B, n: 'SpreaderLug' });
    // табло рейсов на южной стене, видно от ворот и от двери: номера настоящих контейнеров — этого, северного и восточного
    board('n', 3.5, 74.9, 5.6, 6.4, 4.4, [{ t: 'text', x: 0, y: 0, w: 3.4, h: 0.7, s: 'BAY / 31', c: C.main, f: 'mono', al: 'left' }, { t: 'rect', x: 0, y: 0.86, w: 5.6, h: 0.08, c: C.main },
      ...[['573', 'IN', C.main], ['327', 'OUT', C.accent], ['916', 'WAIT', '#dfe1de']].flatMap(([a, b, c], i) => [{ t: 'rect', x: 0, y: 1.2 + i * 0.82, w: 0.45, h: 0.55, c }, { t: 'text', x: 0.75, y: 1.12 + i * 0.82, w: 2, h: 0.72, s: a, c, f: 'mono', al: 'left' }, { t: 'text', x: 3, y: 1.12 + i * 0.82, w: 2.6, h: 0.72, s: b, c, f: 'mono', al: 'left' }])], { c: '#1d1f22', trim: C.mid });
    // стальной порог у северных ворот
    M.plate(76, 0, -34.35, 0, { w: 17, d: 1.8, c: '#7d8285' });
  });
  M.in('Yard', () => {
    // зоны выхода: кольцо со стрелкой к вывеске, четыре огня и вывеска над оградой — видно через весь двор
    const pad = (x, z, sx, sz, yaw) => { M.decal('u', x, 0.08, z, 12, 12, [{ t: 'ring', x: 6, y: 6, r: 5.2, w: 0.5, c: C.main }, ...[-1.1, 1.1].flatMap((q) => [-1, 1].map((k) => ({ t: 'rect', x: 6 + k * 1.05 - 1.7, y: 6 + q - 0.35, w: 3.4, h: 0.7, c: C.main, rot: (sz < z ? 45 : -45) * k })))]);
      for (const a of [-1, 1]) for (const b of [-1, 1]) M.cyl('y', x + a * 4.6, 0.14, z + b * 4.6, 0.62, 0.28, C.dark, { ...S, n: 'PadLamp' }).cyl('y', x + a * 4.6, 0.3, z + b * 4.6, 0.4, 0.12, C.main, { ...S, m: 'Neon', n: 'PadGlow' });
      M.at(sx, 0, sz, yaw, () => { for (const k of [-1, 1]) M.bx(k * 2.6, 0, 0, 0.8, 12.2, 0.8, C.dark, { n: 'ExitPost' }).bx(k * 2.6, 0, 0, 1.3, 0.7, 1.3, C.dark, { ...B, n: 'ExitFoot' }); M.bx(0, 8.8, 0.1, 8.4, 3.2, 0.9, C.main, { n: 'ExitSign', col: false }).bx(0, 11.9, 0.1, 8.7, 0.3, 1.2, C.dark, { ...S, n: 'ExitCap' }).bx(0, 8.6, 0.1, 7.6, 0.24, 0.5, '#ffffff', { ...S, m: 'Neon', n: 'ExitGlow' }).text('s', 0, 10.4, 0.58, 7.4, 2.4, 'EXIT', C.dark); }); };
    pad(-110, 84, -110, 92.8, 180); pad(114, -70, 113, -80.8, 0);
    // стороны двора подписаны на ограде: бойцу есть что назвать
    M.text('e', -125.95, 3.9, -32, 17, 5, 'WEST', C.dark, { f: 'wide' }).text('w', 125.95, 3.9, 40, 17, 5, 'EAST', C.dark, { f: 'wide' }).text('s', -84, 3.9, -81.95, 18, 5, 'NORTH', C.dark, { f: 'wide' });
    // будка у въезда: стенка в рост укрытия, стекло, монитор, плоская крыша
    M.box(111.2, 0, 88, 117.4, 3.4, 93.9, C.light, { n: 'Booth' }).box(111.1, 0, 87.9, 117.5, 0.6, 93.95, C.dark, { ...B, n: 'BoothFoot' }).box(111, 3.4, 87.8, 117.6, 3.7, 93.95, C.dark, { ...B, n: 'BoothSill' }).box(111.5, 3.7, 88.3, 117.1, 7.6, 93.6, C.glass, { m: 'Glass', t: 0.6, sh: false, n: 'BoothGlass' });
    for (const x of [111.5, 117.1]) for (const z of [88.3, 93.5]) M.bx(x, 3.6, z, 0.6, 4.1, 0.6, C.dark, { n: 'BoothPost' });
    M.box(110.5, 7.6, 87.2, 118.1, 8.4, 94.1, C.main, { n: 'BoothRoof' }).box(110.7, 8.4, 87.4, 117.9, 8.65, 93.9, C.dark, { ...B, n: 'BoothRoofTop' }).box(112, 7.45, 87.5, 116.6, 7.62, 87.9, '#ffffff', { ...S, m: 'Neon', n: 'BoothGlow' }).monitor(113.4, 3.7, 90.4, 150, { c: C.accent }).bx(115.8, 3.7, 91.6, 1.2, 1.6, 1, C.dark, { ...B, n: 'BoothRadio' }).text('n', 114.3, 2.05, 87.97, 4.6, 1.8, 'GATE', C.dark).hatch('w', 111.17, 2, 91, 4.6, 1.8, { c: C.dark, step: 1.3 });
  });
  M.in('Facade', () => {
    // террасы: глухая чёрная стена над складом и глухая жёлтая у казармы получают крупный номер и узел у двери
    M.text('e', 1.05, 19.6, -35.8, 11, 6.4, 'A-2', C.main).vent('e', 1, -44.4, 20, { w: 6, h: 2.8, c: C.mid, k: '#25272a' });
    M.text('n', 66.5, 21, -13.05, 13, 6.4, 'B-2', C.dark).canopy('n', -13, 80, 22.95, { w: 9, d: 3.4, c: C.dark }).vent('n', -13, 90.5, 17.6, { w: 6, h: 2.8 });
  });

  M.in('Vent', () => { // жёлтая вставка короба с надписью: серая комната получает второй ориентир
    M.box(-75.75, 8.53, -40.98, -69.85, 11.67, -37.02, C.main, { ...B, n: 'DuctSleeve' }); for (const [f, z] of [['n', -41.02], ['s', -36.98]]) M.text(f, -72.8, 10.1, z, 5, 2.2, 'AIR', C.dark, { f: 'wide' });
  });
  M.in('Lounge', () => { // спинка дивана с тыла была гладким жёлтым бруском во весь кадр от южной двери
    M.box(6.3, y + 3.9, 30.3, 19.7, y + 4.12, 31.92, C.dark, { ...B, n: 'SofaCap' }); for (const x of [10.8, 15.2]) M.bx(x, y + 1.7, 31.8, 0.16, 2.2, 0.16, C.dark, { ...S, n: 'SofaSeam' });
  });

  M.spawn(-26, 0, 84, 0, 'A').spawn(76, 0, -70, 180, 'B').spawn(-116, 0, -4, 270, 'C').spawn(112, 0, 78, 45, 'D');
  M.loot(-26, 14, 48.6, 3).loot(-42, 14, -40, 2).loot(-90, 0, 46, 2).loot(64, 14, 30, 2).loot(-14, 0, -46, 1).loot(17, 0, -48, 1);
  M.exit(-110, 0, 84).exit(114, 0, -70);

  M.shot('Главный вход', [2, 7, 88], [-22, 11, 48], { fov: 64 });
  M.shot('Резервуар', [-2.5, 23, -14], [-26, 10, 8], { fov: 82 });
  M.shot('Проезд под мостом', [47, 6, 33], [42, 11, -10], { fov: 68 });
  M.shot('Насосный зал', [-59, 8, -4], [-86, 4, -20], { fov: 80 });
  M.shot('Диспетчерская', [-12, 20.4, 57], [-30, 17, 26], { fov: 78 });
  M.shot('Серверная', [-30, 21, -41], [-46, 16, -31], { fov: 78 });
  M.shot('Западная терраса', [-62, 24, 26], [-84, 18, -26], { fov: 70 });
  return M.finish();
}
