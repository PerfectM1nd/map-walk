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

  // ── 1 этаж ──
  M.room({ id: 'Hall', name: 'Резервуар', r: [-56, -20, 0, 20], h: 26, volY: -6, wall: { c: C.light, lo: C.main, loH: 3.2, hi: C.dark, hiH: 2 }, walls: { s: { c: C.main, lo: C.dark, loH: 3.2 } }, floor: '#b4b7b3', ceil: '#3a3d40', ext: { c: '#c9ccc8', hi: C.main, top: 25 }, light: L({ i: 2.1, n: 3, dir: 'z', len: 26, amb: 0.5, haze: '#b9cfca', hd: 0.007 }) });
  M.room({ id: 'CorridorN', name: 'Северный коридор', r: [-56, -32, 0, -20], wall: { c: C.light, lo: C.dark, loH: 3 }, floor: '#8f9492', light: L({ n: 1, len: 40, i: 1.5 }) });
  M.room({ id: 'Filters', name: 'Фильтры', r: [-56, -52, -28, -32], wall: { c: C.accent, lo: '#0c5f5a', loH: 3 }, floor: '#7f9592', light: L({ c: '#d8fff6', amb: 0.4, haze: '#7ecabf', hd: 0.01 }) });
  M.room({ id: 'WaterLab', name: 'Лаборатория воды', r: [-28, -52, 0, -32], wall: { c: '#eceeec', hi: C.accent, hiH: 2 }, floor: '#d4d7d4', light: L({ i: 1.35 }) });
  M.room({ id: 'Reagents', name: 'Склад реагентов', r: [0, -52, 32, -20], wall: { c: C.main, lo: C.dark, loH: 4 }, floor: '#9b9e9b', light: L({ amb: 0.36 }) });
  M.room({ id: 'EastHall', name: 'Восточный холл', r: [0, -20, 32, 12], wall: { c: C.light, lo: C.main, loH: 4 }, floor: '#b8bbb7', light: L({ n: 2, dir: 'z', len: 18 }) });
  M.room({ id: 'Duty', name: 'Дежурная', r: [0, 12, 32, 30], wall: { c: '#e6e8e5', lo: C.mid, loH: 3 }, floor: '#8b908f', light: L({ n: 1, len: 20 }) });
  M.room({ id: 'Lockers', name: 'Раздевалка', r: [0, 30, 32, 52], wall: { c: C.hot, lo: '#7d1236', loH: 3 }, floor: '#b9bbb9', light: L({ c: '#ffe6ec', amb: 0.36, haze: '#d995a8', hd: 0.009 }) });
  M.room({ id: 'Check', name: 'Досмотр', r: [-12, 20, 0, 52], wall: { c: C.light, lo: C.dark, loH: 3 }, floor: '#8d9290', light: L({ n: 1, dir: 'z', len: 22 }) });
  M.room({ id: 'Lobby', name: 'Вестибюль', r: [-40, 20, -12, 52], wall: { c: C.main, lo: C.dark, loH: 3 }, floor: '#c2c5c1', light: L({ n: 2, dir: 'z', len: 20, i: 1.8 }) });
  M.room({ id: 'Archive', name: 'Архив', r: [-56, 20, -40, 52], wall: { c: C.dark, hi: C.main, hiH: 2 }, floor: '#6f7475', light: L({ n: 1, dir: 'z', len: 18, i: 1.1, amb: 0.3 }) });
  M.room({ id: 'Pumps', name: 'Насосный зал', r: [-96, -32, -56, 20], wall: { c: C.light, lo: C.main, loH: 5 }, floor: '#9da19f', light: L({ n: 2, dir: 'z', len: 34, i: 2 }) });
  M.room({ id: 'Electrical', name: 'Щитовая', r: [-96, 20, -56, 52], wall: { c: '#3b3e42', lo: C.main, loH: 1.4 }, floor: '#63686a', light: L({ c: '#fff2c4', n: 2, i: 1.2, amb: 0.28, haze: '#a29d7c', hd: 0.007 }) });
  M.room({ id: 'Vent', name: 'Венткамера', r: [-96, -52, -56, -32], wall: { c: C.mid, lo: C.dark, loH: 3 }, floor: '#737879', light: L({ n: 1, len: 24, i: 1.2, amb: 0.3 }) });
  // отдельный блок
  M.room({ id: 'Dock', name: 'Погрузочный док', r: [56, -36, 96, 4], wall: { c: C.light, lo: C.main, loH: 5 }, floor: '#a4a7a4', ext: { c: '#cfd2ce', lo: '#2b2d30', loH: 3, hi: C.main, top: 11 }, light: L({ n: 3, i: 1.7 }) });
  M.room({ id: 'Workshop', name: 'Мастерская', r: [56, 4, 96, 36], wall: { c: C.accent, lo: C.dark, loH: 3 }, floor: '#8a9391', ext: { c: '#cfd2ce', lo: '#2b2d30', loH: 3, hi: C.main, top: 11 }, light: L({ c: '#e2fff8', amb: 0.36, haze: '#8bcfc4', hd: 0.007 }) });
  // ── 2 этаж ──
  const y = 14;
  M.room({ id: 'Servers', name: 'Серверная', r: [-56, -52, -28, -20], y, wall: { c: '#2f3236', hi: C.accent, hiH: 1.5 }, floor: '#54595c', ceil: '#3a3d40', ext: { c: '#c9ccc8', hi: C.main, top: 24 }, light: L({ c: '#9ffbe9', i: 1.7, amb: 0.46, haze: '#2f6b66', hd: 0.007 }) });
  M.room({ id: 'Analytics', name: 'Аналитика', r: [-28, -52, 0, -20], y, wall: { c: '#eceeec', lo: C.main, loH: 3 }, floor: '#b9bcb9', ext: { c: C.dark, hi: C.main, top: 24 }, light: L({ i: 1.7 }) });
  M.room({ id: 'Control', name: 'Диспетчерская', r: [-44, 20, -8, 60], y, wall: { c: C.dark, lo: '#34373b', loH: 3, hi: C.main, hiH: 1.5 }, floor: '#5f6466', ceil: '#2f3235', ext: { c: C.dark, lo: C.main, loH: 1.6, base: 13, hi: C.main, top: 26.5 }, light: L({ c: '#f3ffd0', n: 2, i: 1.3, amb: 0.34, haze: '#8f9c74', hd: 0.006 }) });
  M.room({ id: 'UpperHall', name: 'Верхний холл', r: [0, -20, 32, 12], y, wall: { c: C.light, lo: C.dark, loH: 3 }, floor: '#aeb1ad', light: L({ n: 2, dir: 'z', len: 18 }) });
  M.room({ id: 'Lounge', name: 'Комната отдыха', r: [0, 12, 32, 36], y, wall: { c: C.accent, hi: C.light, hiH: 3 }, floor: '#cfd1cd', light: L({ i: 1.6, haze: '#a6d8d0', hd: 0.006 }) });
  M.room({ id: 'Bridge', name: 'Стеклянный мост', r: [32, -10, 56, 2], y, h: 10, wall: { c: C.dark }, floor: '#8c918f', ceil: '#dfe1de', parapet: 0.2, ext: { c: '#d5d8d4', lo: C.dark, loH: 1.4, base: 13 }, light: L({ n: 1, len: 16, i: 1 }) });
  M.room({ id: 'Barracks', name: 'Казарма смены', r: [56, -12, 96, 36], y, wall: { c: '#e4e6e3', lo: C.main, loH: 4 }, floor: '#9a9e9c', light: L({ n: 3, i: 1.6 }) });

  // ── проёмы ──
  const D = (ax, at, a, o) => M.door(ax, at, a, o);
  D('z', -20, -40, { label: 'N-01' }); D('z', -20, -8, { label: 'N-02' });
  D('z', 20, -26, { w: 12, h: 9 }); D('z', 20, -48, {}); D('x', -56, 14, { label: 'P-06' }); D('x', 0, -4, { w: 9, h: 9 });
  D('z', -32, -42, { label: 'F-03' }); D('z', -32, -14, { label: 'LAB' }); D('x', -56, -26, {}); D('x', 0, -26, {});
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
  D('z', -20, -46, { y, label: 'SRV' }); D('z', -20, -8, { y }); M.window('z', -20, -26, -13, 16.5, 23, { mull: 6 }); D('x', -28, -36, { y });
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
    M.tank(-36, -4, 0, { r: 6, h: 25, c: C.main, n: '06', leg: 3 }); M.tank(-20, -4, 0, { r: 6, h: 25, c: '#dfe1de', n: '08', leg: 3 });
    M.pipe([[-34, 11.2, -5], [-34, 11.2, -19]], 1.1, C.main, { flange: 7 }); M.pipe([[-18, 11.2, 5], [-18, 11.2, 19]], 1.1, C.light, { flange: 7 });
    M.pipe([[-54, 23.6, -17], [-2, 23.6, -17]], 1, C.accent, { flange: 13 }); M.pipe([[-54, 23.6, 17], [-2, 23.6, 17]], 1, C.main, { flange: 13 });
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
    M.crate(-7, 0, 6, 0, { n: '12', w: 5, h: 4 }).crate(-6.4, 0, 1.6, 90, { n: '08' }).barrier(-6, 0, -9, 90, { l: 6 });
  });
  M.in('CorridorN', () => {
    M.paint(-55.4, -27.2, -0.6, -24.8, 0, C.main); M.duct(-28, 10.7, -30.2, 0, { l: 54, h: 1.2 }); M.pipe([[-55, 10.6, -21.6], [-1, 10.6, -21.6]], 0.6, C.accent, { flange: 14 });
    M.lockers(-34, 0, -28.8, 90, { n: 2, w: 3, h: 7.5 }).lockers(-20, 0, -23.2, 270, { n: 2, w: 3, h: 7.5 }).crate(-4, 0, -30, 0, { n: '3' });
    M.chevron('u', -20, 0.1, -26, 3, C.dark, 90, 2).chevron('u', -36, 0.1, -26, 3, C.dark, 270, 2);
  });
  M.in('Filters', () => {
    for (const [x, z] of [[-50, -46], [-42, -46]]) M.tank(x, 0, z, { r: 3, h: 9.5, c: '#dfe1de', band: C.dark, leg: 1 });
    M.pipe([[-50, 10.6, -46], [-42, 10.6, -46], [-42, 10.6, -34]], 0.7, C.main, { flange: 6 }); M.shelf(-33, 0, -36, 90, { w: 7 }); M.crate(-51, 0, -36, 0, { n: 'F3', w: 5 });
    M.text('s', -42, 2.6, -51.46, 9, 3, 'F-03', '#dff7f3'); M.hatch('u', -46, 0.05, -40.5, 16, 2.4, { c: C.main, step: 2 });
  });
  M.in('WaterLab', () => {
    M.table(-14, 0, -42, 0, { w: 14, d: 4 }); M.console(-6, 0, -49.6, 0, { w: 8, screen: '#6ff5e2' }); M.lockers(-20, 0, -50.4, 0, { n: 3, door: C.accent });
    M.pod(-3.4, 0, -36.5, 0, { l: 7, glow: '#5ff2df' }); M.bx(-17, 3, -42, 1.2, 1.4, 1.2, C.accent, { n: 'Flask' }).bx(-13, 3, -41.6, 2, 0.9, 1.4, C.dark, { n: 'Kit' }).bx(-9.4, 3, -42.4, 0.9, 1.8, 0.9, C.main, { n: 'Flask' });
    M.dots('u', -14, 0.05, -46, 14, 4, { c: C.accent, step: 2, r: 0.24 }); M.cross('w', -0.54, 8, -47, 3, C.accent, 0.5);
  });
  M.in('Reagents', () => {
    for (const z of [-46, -39, -32]) M.shelf(9, 0, z, 0, { w: 12, h: 9 }); M.container(24, 0, -47, 0, { l: 12, h: 7, d: 6, n: '416' }); M.stack(19, 0, -38, 0, {}); M.crate(20, 0, -24, 0, { n: '41', w: 4 }).crate(20.5, 0, -28.5, 10, { n: '42', w: 4 });
    M.hatch('u', 25, 0.05, -36, 11, 13, { c: C.dark, step: 3 }); M.text('s', 16, 8.2, -51.46, 12, 3.6, 'R-04', C.dark);
  });
  M.in('EastHall', () => {
    M.column(10, 0, -4, { n: '2' }).column(22, 0, -4, { n: '3' }); M.bench(27, 0, 10, 0, { w: 8 }).crate(28, 0, -4, 0, { n: '15', w: 5, h: 4 }).barrier(16, 0, 3, 0, { l: 8 });
    M.paint(6, -10.6, 9, 11.4, 0, C.main); M.text('u', 16, 0.05, 8, 7, 4, 'E-1', C.dark); M.chevron('u', 2.4, 0.05, -15.8, 2.4, C.main, 270, 1);
  });
  M.in('Duty', () => { M.console(20, 0, 14.4, 0, { w: 9, screen: C.main }); M.table(24, 0, 23, 0, { w: 8 }); M.lockers(4, 0, 28.2, 180, { n: 2 }); M.rack(30, 0, 14.6, 0); M.crate(12, 0, 24, 0, { n: '' }); M.text('n', 25, 8, 29.46, 8, 3.2, 'DUTY', C.dark, { f: 'wide' }); });
  M.in('Lockers', () => { M.lockers(9, 0, 49.8, 180, { n: 5, door: C.dark }); M.lockers(24, 0, 32.4, 0, { n: 4, door: C.dark }); M.bench(10, 0, 40, 0, { w: 10, c: C.dark }).bench(22, 0, 42, 0, { w: 8, c: C.dark }); M.lockers(17, 0, 45, 90, { n: 2, w: 3, h: 6 }); M.text('w', 31.44, 8, 35, 5, 5, '30', '#ffd9e3'); M.paint(14, 30.6, 18, 51.4, 0, '#ffd9e3'); });
  M.in('Check', () => { for (const z of [27, 32.5]) { M.bx(-10.6, 0, z + 5, 1, 9, 1.4, C.main, { n: 'Scanner' }).bx(-1.4, 0, z + 5, 1, 9, 1.4, C.main, { n: 'Scanner' }).box(-11.1, 8.6, z + 4.3, -0.9, 9.6, z + 5.7, C.main, { n: 'Scanner' }); M.neon(-10.2, 8.4, z + 4.8, -1.8, 8.6, z + 5.2, '#ff3b52', 0.5, 12); } M.hatch('u', -6, 0.05, 24, 9, 5, { c: C.main, step: 2 }); M.crate(-3.4, 0, 48.6, 180, { n: 'X', w: 4 }); });
  M.in('Lobby', () => {
    M.rbox(-34, 0, 26, -20, 3.4, 31, 1.6, C.light, 'y', { n: 'Reception' }); M.rbox(-34.3, 3.4, 25.7, -19.7, 3.8, 31.3, 1.7, C.dark, 'y', { n: 'ReceptionTop' });
    M.column(-35, 0, 47, { n: '1' }).column(-17, 0, 40, { n: '1' }); M.barrier(-26, 0, 42, 0, { l: 10, hc: C.main, bg: C.dark });
    M.text('e', -39.46, 7.6, 29, 11, 5, '06', C.dark);
    M.paint(-28, 20.6, -24, 25, 0, C.dark); M.hatch('u', -26, 0.05, 48.5, 15, 4, { c: C.main, step: 2.5 }); M.bench(-15, 0, 48, 90, { w: 6 });
  });
  M.in('Archive', () => { for (const z of [26, 32, 49.6]) M.shelf(-51.4, 0, z, 0, { w: 7, h: 9, c: C.main }); M.crate(-43, 0, 30, 0, { n: 'A1' }).crate(-43, 3.2, 30, 8, { n: 'A2', w: 3.4, h: 2.6 }); M.table(-45, 0, 48.6, 0, { w: 6 }); });
  M.in('Pumps', () => {
    M.pump(-84, 0, -24, 0, { n: 'P1' }).pump(-84, 0, -14, 0, { c: C.accent, n: 'P2' }).pump(-68, 0, -24, 0, { n: 'P3' }).pump(-68, 0, 10, 0, { c: C.accent, n: 'P4' });
    M.pipe([[-81.3, 11, -29], [-81.3, 11, 17]], 1, C.main, { flange: 9 }).pipe([[-65.3, 11, -29], [-65.3, 11, 17]], 1, C.accent, { flange: 9 });
    M.htank(-74, 0, 2, 90, { l: 12, r: 2.6 }); M.paint(-95, -12, -86, -4, 0, C.dark); M.hatch('u', -91, 0.1, -8, 9, 15, { c: C.main, step: 3 });
    M.text('e', -95.46, 8.6, 11, 12, 4, 'PUMP', C.dark, { f: 'wide' }); M.crate(-60, 0, -6, 90, { n: '22', w: 5, h: 4 }).stack(-60.4, 0, 1, 90); M.console(-93.6, 0, 13.6, 90, { w: 7, screen: C.main });
  });
  M.in('Electrical', () => { for (let i = 0; i < 6; i++) M.rack(-91 + i * 4.2, 0, 49, 180, { led: C.main }); for (let i = 0; i < 4; i++) M.rack(-80 + i * 4.2, 0, 34, 0, { led: C.main, c: C.main }); M.bx(-74, 0, 38, 17, 9, 1, C.dark, { n: 'Divider' }); M.text('s', -74, 5, 38.53, 14, 5, '220', C.main); M.crate(-60, 0, 27, 0, { n: '' }).barrier(-88, 0, 28, 90, { l: 7, hc: C.main, bg: C.dark }); M.hatch('u', -74, 0.05, 30, 18, 2, { c: C.main }); });
  M.in('Vent', () => { for (const x of [-90, -66]) { M.cyl('z', x, 5.5, -50, 4.2, 2.4, C.dark, { n: 'FanHousing' }).cyl('z', x, 5.5, -48.7, 3.5, 0.3, C.main, { n: 'Fan' }).cyl('z', x, 5.5, -48.5, 1, 0.8, C.dark, { n: 'FanHub' }); } M.duct(-76, 8.6, -40, 0, { l: 36, w: 4, h: 3, c: '#b5b9b7' }); M.hvac(-84, 0, -37, 0, { w: 8, h: 5, d: 5 }); M.crate(-60.5, 0, -48, 0, { n: '9' }); });
  M.in('Dock', () => { M.rover(70, 0, -12, 90, { n: '31' }); M.container(89, 0, -24, 90, { l: 14, h: 8, d: 8, n: '573' }); M.stack(60, 0, -14, 90).stack(60, 0, -8, 90, { n: 3 }); M.crate(80, 0, -2, 0, { n: '61', w: 5, h: 4 }).crate(80, 4, -2, 6, { n: '62', w: 4 }).crate(75, 0, -1.6, 0, { n: '63' }); M.hatch('u', 73, 0.05, -29, 24, 10, { c: C.main, step: 4 }); M.text('w', 95.44, 8, -2, 8, 5, 'D2', C.dark); M.barrier(80, 0, -17, 0, { l: 8 }); });
  M.in('Workshop', () => { M.table(62, 0, 14, 90, { w: 12, d: 5 }); M.bx(62, 3, 12, 3, 2.4, 3, C.main, { n: 'Vice' }); M.shelf(76, 0, 6.2, 0, { w: 14 }); M.htank(74, 0, 19, 0, { l: 11, r: 2.4, c: C.main }); M.lockers(58, 0, 28, 90, { n: 3 }); M.crate(80, 0, 31, 0, { n: '88', w: 5, h: 4 }).barrier(78, 0, 25, 0, { l: 6 }); M.text('n', 82, 8, 35.46, 9, 4, 'W-03', '#dff7f3'); M.hatch('u', 68, 0.05, 31.5, 13, 7, { c: C.main, step: 3 }); });
  M.in('Servers', () => { for (const z of [-47, -38, -29]) for (let i = 0; i < 4; i++) M.rack(-51 + i * 4, y, z, i % 2 ? 180 : 0, { led: i % 2 ? C.accent : C.main }); M.neon(-55.3, y + 0.8, -51, -55, y + 1, -21, C.accent, 0.8, 14); M.text('w', -28.56, y + 8, -27, 8, 4, 'SRV', C.accent); });
  M.in('Analytics', () => { M.console(-20, y, -49.4, 0, { w: 8, screen: C.main }).console(-10, y, -49.4, 0, { w: 8, screen: C.main }); M.table(-14, y, -36, 0, { w: 12, d: 6 }); M.box(-19, y + 3, -38, -9, y + 3.2, -34, C.accent, { m: 'Neon', n: 'MapTable', col: false }); M.light([-14, y + 4, -36], [-14, y + 4, -36], C.accent, 0.8, 14); M.lockers(-3, y, -36, 270, { n: 4 }); M.crate(-24, y, -24, 0, { n: '' }); });
  M.in('Control', () => {
    M.at(-26, y, 25.4, 180, () => { M.console(-8, 0, 0, 0, { w: 8, screen: C.main }).console(0, 0, 0, 0, { w: 8, screen: C.main }).console(8, 0, 0, 0, { w: 8, screen: C.main }); });
    M.rbox(-33, y, 38, -19, y + 3, 46, 2.4, '#3c4044', 'y', { n: 'HoloTable' }); M.rbox(-32, y + 3, 39, -20, y + 3.2, 45, 2, C.main, 'y', { m: 'Neon', n: 'HoloTop', col: false }); M.light([-26, y + 5, 42], [-26, y + 5, 42], C.main, 1.4, 18);
    M.rack(-42, y, 27, 90, { led: C.main }).rack(-42, y, 31, 90, { led: C.main }); M.barrier(-26, y, 52, 0, { l: 10, c: C.main, h: 4 }); M.crate(-12, y, 34, 0, { n: 'C' }); M.hatch('u', -26, y + 0.05, 57, 28, 3, { c: C.main, step: 2.5 });
  });
  M.in('UpperHall', () => { M.barrier(14, y, -1, 0, { l: 9 }); M.crate(4, y, 8, 0, { n: '71', w: 5 }).bench(16, y, 10, 0); M.text('n', 20, y + 8.4, 11.46, 9, 3.4, 'E-2', C.dark); M.paint(0.6, -5.2, 22, -2.8, y, C.main); M.lockers(28, y, 4, 270, { n: 3 }); });
  M.in('Lounge', () => { M.rbox(6, y, 26, 20, y + 1.6, 32, 1.4, C.main, 'y', { n: 'Sofa' }); M.box(6.4, y + 1.6, 30.4, 19.6, y + 4, 31.8, C.main, { n: 'SofaBack' }); M.table(13, y, 22, 0, { w: 7, h: 2.2 }); M.lockers(26, y, 14.4, 0, { n: 4, h: 8 }); M.crate(28, y, 31, 0, { n: '' }); M.roundel('e', 0.56, y + 5, 28, 6.4, C.light, C.accent); });
  M.in('Bridge', () => { M.paint(32.6, -5.2, 55.4, -2.8, y, C.main); M.bx(41, y, -7.6, 4, 3.6, 3, C.light, { n: 'Crate' }).bx(48, y, -0.6, 4, 3.6, 3, C.main, { n: 'Crate' }); });
  M.in('Barracks', () => { for (const z of [-4, 6, 16, 26]) M.pod(64, y, z, 90, { l: 8, glow: z % 4 ? C.accent : C.main }); for (const z of [1, 21]) M.bx(75, y, z, 1, 8, 12, C.main, { n: 'Divider' }); M.lockers(93.6, y, 2, 270, { n: 4 }); M.bench(80, y, 6, 90, { w: 10 }); M.text('w', 74.46, y + 5, 21, 8, 4.4, 'B-2', C.dark).text('e', 75.54, y + 5, 1, 8, 4.4, 'B-1', C.dark); M.crate(80, y, 26, 0, { n: '5', w: 4 }); });

  // ── фасад и крыша ──
  M.in('Facade', () => {
    // тёмный графический объём с номером, юго-восток
    M.box(33, 0, 13, 34.6, 27, 13.8, C.dark, { n: 'Fin' });
    M.panel('e', 33, 31, 51, 9.6, 15, C.dark, { d: 0.3 }); M.text('e', 33.34, 12.2, 36, 8, 4.4, '06', C.main); M.hatch('e', 33.34, 12.2, 46, 9, 3.4, { c: C.main, step: 2 });
    M.panel('s', 53, -3, 32.9, 3.2, 14.6, C.dark, { d: 0.25 }); M.text('s', 10, 10.2, 53.3, 19, 7.4, 'HYDRO', C.light, { f: 'wide' }); M.text('s', 26.4, 8.6, 53.3, 11, 10, '06', C.main); M.checker('s', 5, 5.4, 53.3, 12, 3, 8, '#3a3d41'); M.barcode('s', 14.6, 5.4, 53.3, 5, 2, C.light);
    M.panel('s', 53, -96.9, -57, 9.4, 11, C.dark, { d: 0.2 }); M.text('s', -86, 6.4, 53.05, 14, 5, 'P-06', C.dark); M.hatch('s', -66, 6.4, 53.05, 14, 5, { c: C.dark, step: 2.6 });
    M.glyph('w', -97.05, 6.4, -26, 5, '1110110101111111010110111', C.dark); M.hatch('w', -97.05, 7.4, -40, 16, 5, { c: C.dark, step: 2.6 });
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
    M.barrier(10, 14, 44, 0, {}).crate(26, 14, 47, 0, { n: '18', w: 5, h: 4 }); M.barrier(74, 14, -22, 0, {}).hvac(88, 14, -26, 0, {}).crate(62, 14, -28, 0, { n: '19', w: 5, h: 4 }); M.hatch('u', 80, 14.05, -16, 10, 5, { c: C.main, step: 2.5 });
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
    M.container(78, 0, -58, 0, { n: '327' }).container(-119, 0, 34, 0, { n: '158' }).container(119, 0, -40, 0, { n: '742', c: C.mid }).container(-54, 0, -76, 90, { n: '685' }).container(48, 0, -76, 90, { n: '239', c: C.main }).container(-66, 0, -61, 90, { n: '864', c: C.mid }).container(-50, 0, 88, 90, { n: '395' }).container(70, 0, 88, 90, { n: '156', c: C.dark, tc: C.main, end: C.main }).container(28, 0, 61, 90, { n: '473', c: C.mid });
    M.rover(96, 0, 58, 200, { n: '14' }); M.htank(-28, 0, -68, 0, { l: 30, r: 5.5, c: C.accent }).htank(14, 0, -70, 14, { l: 24, r: 5.5, c: C.accent }); M.stack(-104, 0, 20, 0).stack(-108, 0, 60, 30).stack(62, 0, 46, 0); M.crate(-48, 0, 62, 20, { n: '33', w: 5, h: 4 }).crate(2, 0, 60, 0, { n: '34', w: 5, h: 4 }).crate(52, 0, -48, 0, { n: '35', w: 5, h: 4 });
    M.barrier(-10, 0, 70, 90, {}).barrier(-44, 0, 78, 0, {}).barrier(44, 0, 8, 0, { l: 10, hc: C.main, bg: C.dark }).barrier(40, 0, -42, 90, {}).barrier(-112, 0, -10, 90, {}).barrier(66, 0, -64, 90, {});
    // ограда
    const F = (x0, z0, x1, z1) => { M.box(x0, 0, z0, x1, 7, z1, '#c4c8c4', { n: 'Perimeter', m: 'Concrete' }); M.box(x0 - 0.1, 7, z0 - 0.1, x1 + 0.1, 7.8, z1 + 0.1, C.main, { n: 'PerimeterCap' }); };
    F(-128, -84, 128, -82); F(-128, 94, 128, 96); F(-128, -82, -126, 94); F(126, -82, 128, 94);
    for (const x of [-100, -60, 60, 100]) M.hatch('n', x, 3.6, 93.95, 14, 4, { c: C.dark, step: 3 });
    for (const x of [-60, 0, 60]) M.bx(x, 0, 92, 1, 24, 1, C.dark, { n: 'LampPole' }).box(x - 3, 23.5, 86, x + 3, 24.3, 93, C.dark, { n: 'LampHead' }).neon(x - 2.4, 23.3, 86.6, x + 2.4, 23.5, 91, '#ffffff');
    // фон
    M.mesa(-150, -190, { w: 120, d: 80, h: 78, c: '#7c868a', yaw: 12 }).mesa(-20, -230, { w: 150, d: 80, h: 58, c: '#828c8f', yaw: -8 }).mesa(130, -200, { w: 110, d: 90, h: 92, c: '#7a8488', yaw: 20 }).mesa(230, -60, { w: 80, d: 120, h: 66, c: '#808a8d' }).mesa(-240, -30, { w: 90, d: 130, h: 60, c: '#808a8d', yaw: -14 }).mesa(-250, 140, { w: 90, d: 90, h: 40, c: '#89928f' }).mesa(250, 120, { w: 90, d: 100, h: 44, c: '#89928f', yaw: 25 });
  });

  M.spawn(-26, 0, 84, 0, 'A').spawn(76, 0, -70, 180, 'B').spawn(-116, 0, -4, 270, 'C').spawn(112, 0, 78, 45, 'D');
  M.loot(-26, 14, 48.6, 3).loot(-42, 14, -40, 2).loot(-90, 0, 46, 2).loot(64, 14, 30, 2).loot(-14, 0, -46, 1).loot(17, 0, -48, 1);
  M.exit(-110, 0, 84).exit(114, 0, -70);

  M.shot('Главный вход', [2, 7, 88], [-22, 11, 48], { fov: 64 });
  M.shot('Резервуар', [-3, 8, 17.5], [-34, 9, -6], { fov: 82 });
  M.shot('Проезд под мостом', [47, 6, 33], [42, 11, -10], { fov: 68 });
  M.shot('Насосный зал', [-59, 8, -4], [-86, 4, -20], { fov: 80 });
  M.shot('Диспетчерская', [-12, 20.4, 57], [-30, 17, 26], { fov: 78 });
  M.shot('Серверная', [-54, 20.6, -23], [-38, 17, -46], { fov: 82 });
  M.shot('Западная терраса', [-62, 24, 26], [-84, 18, -26], { fov: 70 });
  return M.finish();
}
