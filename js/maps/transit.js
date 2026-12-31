// TRANSIT 38 — станция монорельса. Путь идёт вдоль x на втором ярусе насквозь: тоннель, перронный зал с поездом, тоннель; снаружи — эстакада на опорах.
// Под перроном вокзал и службы, над западным порталом диспетчерская. Служебные мостики вдоль эстакады — фланговые входы через торцы.
import { MapBuilder } from '../kit.js';
export const id = 'transit-38', name = 'Transit 38', color = '#6d3bf5';

export function make() {
  const C = { main: '#6d3bf5', deep: '#3b2391', dark: '#24232b', graph: '#454350', light: '#dedbe6', mid: '#8d8a99', accent: '#ff8a1e', floor: '#a9a6b1', ceil: '#cfccd8', roof: '#827f8d', line: '#66636f', glass: '#b9b4e6', cut: '#17161c' };
  const M = new MapBuilder({
    id, name, colors: C, onMain: '#ffffff', players: '8–12', size: [158, 110, 42],
    desc: 'Станция монорельса. Поезд стоит в высоком зале второго яруса, под ним вокзал; по эстакаде можно войти в здание через торец.',
    bounds: [-118, -94, 118, 94], planH: 176, planTilt: [0, 76], planCenter: [0, 4],
    ext: { c: C.light, lo: C.dark, loH: 2.6 }, parapet: 1.4, roofGrid: 14, seam: 16,
    walk: { p: [-12, 0, 88], yaw: -14 },
    levels: [{ name: '1 этаж', y: 0, cut: 9.5 }, { name: '2 этаж', y: 14, cut: 23.2 }, { name: '3 этаж', y: 28, cut: 36.86 }],
    view: { eye: [-128, 82, 148], look: [-8, 10, 6] },
    env: { sky: ['#54479a', '#f6c4a6', '#a58a9c'], fog: { c: '#d3aeae', d: 0.0026 }, hemi: ['#ece4f6', '#a3969a', 2.1], sun: { c: '#ffcf98', i: 3.7, dir: [-0.62, 0.46, 0.64] }, planet: { dir: [0.07, 0.27, -0.96], size: 0.19, c: '#8a6fc0', c2: '#ffd9c2' }, exposure: 1.12, bloom: 0.26, gain: 0.62 },
  });
  const y = 14, Y = 28, WH = '#efedf3', PALE = '#c4c0d0', NIGHT = '#17161c', DIM = '#c9b8ff', WARM = '#fff2e0';
  M.room = function (o) { return MapBuilder.prototype.room.call(this, { grid: 12, skirt: false, ...o }); };
  // дешёвый трап: рама и три прута вдоль
  M.drain = function (x, b, z, yaw, { l = 8, w = 1.6 } = {}) { return this.at(x, b, z, yaw, () => { this.box(-l / 2, -0.1, -w / 2, l / 2, 0.05, w / 2, C.dark, it('Drain')); for (const k of [-1, 0, 1]) this.box(-l / 2 + 0.25, -0.05, k * w * 0.27 - 0.12, l / 2 - 0.25, 0.1, k * w * 0.27 + 0.12, C.mid, it('DrainBar')); }); };
  const L = (o) => ({ c: '#fff4e6', i: 1.35, n: 2, amb: 0.4, haze: '#cbc3d2', hd: 0.004, ...o });
  const it = (n, o) => ({ col: false, sh: false, n, ...o }), lit = (n, o) => it(n, { m: 'Neon', ...o }), B = (n, o) => ({ col: false, n, ...o });
  const EX = { c: C.light }, EH = { c: C.light, hi: C.main, top: 39 }, EG = { c: C.graph };

  // ══ комнаты ══ 1 ярус
  M.room({ id: 'Atrium', name: 'Вестибюль', r: [-24, 28, 24, 60], h: 26, wall: { c: WH, lo: C.main, loH: 3 }, floor: '#bab6c2', ceil: '#d6d3dd', ext: { c: C.light, hi: C.main, top: 25 }, light: L({ n: 0, amb: 0.38, haze: '#d8cdd6' }) });
  M.room({ id: 'Concourse', name: 'Вокзальный зал', r: [-28, -22, 28, 28], wall: { c: C.light, lo: C.graph, loH: 2.6 }, floor: '#b7b3bf', light: L({ n: 0, amb: 0.44 }) });
  M.room({ id: 'Shop', name: 'Магазин', r: [-52, 28, -24, 50], wall: { c: WH, hi: C.main, hiH: 2 }, floor: '#cfccd6', light: L({ kind: 'panels', n: 3, len: 20, i: 1.1 }) });
  M.room({ id: 'Cafe', name: 'Кафе', r: [24, 28, 52, 50], wall: { c: '#e9e4ea', lo: C.main, loH: 3.4 }, floor: '#a39eab', light: L({ kind: 'round', c: '#ffe2bd', n: 2, len: 18, i: 1.35, haze: '#dcc3b4', hd: 0.006 }) });
  M.room({ id: 'Lockers', name: 'Камера хранения', r: [-52, 12, -28, 28], wall: { c: C.main, lo: C.deep, loH: 3 }, floor: '#8579b8', ceil: '#5a30d0', light: L({ c: '#cbb8ff', n: 1, len: 18, i: 1.7, amb: 0.36, haze: '#7a52ee', hd: 0.012 }) });
  M.room({ id: 'Baggage', name: 'Багажная сортировка', r: [-76, -22, -28, 12], wall: { c: C.light, lo: C.dark, loH: 4 }, floor: '#918e9a', light: L({ n: 0, amb: 0.38 }) });
  M.room({ id: 'StairW', name: 'Западная лестница', r: [-76, 28, -52, 50], h: 40, wall: { c: WH, lo: C.main, loH: 3 }, floor: '#9b98a5', ext: { c: C.light, lo: C.dark, loH: 2.6 }, light: L({ n: 0, amb: 0.42 }) });
  M.room({ id: 'Post', name: 'Почта', r: [-76, 12, -52, 28], wall: { c: C.light, lo: C.mid, loH: 3 }, floor: '#a4a1ac', light: L({ kind: 'pendant', n: 1, len: 18, i: 1.6 }) });
  M.room({ id: 'Workshop', name: 'Мастерская', r: [28, -22, 76, 12], wall: { c: '#d3d0db', lo: C.main, loH: 3.6 }, floor: '#8b8894', light: L({ n: 0, amb: 0.38 }) });
  M.room({ id: 'Security', name: 'Охрана', r: [28, 12, 52, 28], wall: { c: C.graph, lo: C.dark, loH: 3 }, floor: '#65626f', light: L({ n: 1, len: 16, i: 1.5, amb: 0.36, haze: '#8d8798' }) });
  M.room({ id: 'Arcade', name: 'Зал автоматов', r: [52, 12, 76, 50], wall: { c: '#3d3850', lo: '#201d2a', loH: 3 }, floor: '#565064', ceil: '#2a2636', light: L({ c: '#c3b0ff', n: 1, dir: 'z', len: 30, i: 1.3, amb: 0.4, haze: '#4a2fa0', hd: 0.012 }) });
  M.room({ id: 'Battery', name: 'Аккумуляторная', r: [-76, -50, -40, -22], wall: { c: C.accent, lo: '#7a3a10', loH: 3 }, floor: '#9a7762', ceil: '#d8761e', light: L({ kind: 'cage', c: '#ffd2a0', n: 2, len: 24, i: 1.35, amb: 0.36, haze: '#ef9440', hd: 0.012 }) });
  M.room({ id: 'Vent', name: 'Венткамера', r: [-40, -50, -16, -22], wall: { c: C.mid, lo: C.dark, loH: 3 }, floor: '#74717d', light: L({ kind: 'cage', n: 1, dir: 'z', len: 18, i: 1.4, amb: 0.32 }) });
  M.room({ id: 'Staff', name: 'Комната персонала', r: [-16, -50, 12, -22], ext: { c: C.main, lo: C.dark, loH: 2.6 }, wall: { c: WH, lo: PALE, loH: 3 }, floor: '#a7a3b0', light: L({ kind: 'round', c: '#ffeacf', n: 2, len: 18, i: 1.25 }) });
  M.room({ id: 'Toilets', name: 'Туалеты', r: [12, -50, 28, -22], wall: { c: '#f3f1f6', lo: C.main, loH: 5 }, floor: '#d5d2dc', light: L({ kind: 'panels', n: 1, dir: 'z', len: 20, i: 1.4 }) });
  M.room({ id: 'Dock', name: 'Грузовой док', r: [28, -50, 76, -22], wall: { c: C.light, lo: C.main, loH: 4 }, floor: '#94919d', light: L({ kind: 'cage', n: 2, len: 30, i: 1.7 }) });
  // 2 ярус
  M.room({ id: 'Hall', name: 'Перронный зал', r: [-44, -28, 44, 28], y, h: 26, wall: { c: C.light, lo: C.graph, loH: 3 }, floor: '#b5b1bd', ceil: '#d0cdd8', ext: EH, light: L({ n: 0, amb: 0.42, haze: '#d6c6cf', hd: 0.005 }) });
  M.room({ id: 'TunnelW', name: 'Западный тоннель', r: [-76, -12, -44, 12], y, wall: { c: C.graph, lo: C.dark, loH: 3 }, floor: '#6a6774', ceil: '#2f2d38', ext: EX, light: L({ n: 0, amb: 0.3, c: '#d9ccff', haze: '#6f5fa8', hd: 0.007 }) });
  M.room({ id: 'TunnelE', name: 'Восточный тоннель', r: [44, -12, 76, 12], y, wall: { c: C.graph, lo: C.dark, loH: 3 }, floor: '#6a6774', ceil: '#2f2d38', ext: EX, light: L({ n: 0, amb: 0.3, c: '#d9ccff', haze: '#6f5fa8', hd: 0.007 }) });
  M.room({ id: 'Switch', name: 'Депо-щитовая', r: [-76, -50, -44, -12], y, wall: { c: '#3b3944', lo: C.main, loH: 1.4 }, floor: '#686572', ceil: '#34323d', ext: EX, light: L({ n: 2, dir: 'z', len: 28, i: 1.5, amb: 0.34, haze: '#7f7a90' }) });
  M.room({ id: 'Crew', name: 'Комната машинистов', r: [-76, 12, -44, 28], y, wall: { c: '#e6e3ec', lo: C.main, loH: 3 }, floor: '#a29eab', ext: EX, light: L({ kind: 'round', c: '#ffe8cc', n: 1, len: 24, i: 1.7 }) });
  M.room({ id: 'Office', name: 'Администрация', r: [-52, 28, -24, 50], y, wall: { c: WH, lo: C.graph, loH: 3 }, floor: '#b3afbb', ext: EX, light: L({ kind: 'panels', n: 2, len: 20, i: 1.25 }) });
  M.room({ id: 'Waiting', name: 'Зал ожидания', r: [44, 12, 76, 50], y, wall: { c: '#ebe8f0', hi: C.main, hiH: 2 }, floor: '#c0bcc8', ext: { c: C.light, hi: C.main, top: 25 }, light: L({ kind: 'round', c: '#fff0dc', n: 2, dir: 'z', len: 26, i: 1.35, haze: '#d9c9cb' }) });
  M.room({ id: 'Lost', name: 'Бюро находок', r: [44, -28, 76, -12], y, wall: { c: C.graph, lo: C.dark, loH: 3, hi: C.main, hiH: 1.6 }, floor: '#77738a', ext: EX, light: L({ n: 1, len: 24, i: 1.7, amb: 0.36, haze: '#8f88a4' }) });
  // 3 ярус
  M.room({ id: 'Control', name: 'Диспетчерская', r: [-82, -14, -44, 28], y: Y, h: 10, wall: { c: '#3a3844', hi: C.main, hiH: 1.2 }, floor: '#676471', ceil: '#2f2d38', ext: { c: C.graph, lo: C.main, loH: 1.2, base: 27 }, light: L({ c: '#efe6ff', n: 2, dir: 'z', len: 28, i: 1.5, amb: 0.38, haze: '#877ba6', hd: 0.005 }) });
  M.room({ id: 'Comms', name: 'Серверная связи', r: [-76, -38, -44, -14], y: Y, h: 10, wall: { c: '#2d2b36', hi: C.main, hiH: 1.2 }, floor: '#54515e', ceil: '#25232d', ext: { c: C.graph, lo: C.main, loH: 1.2, base: 27 }, light: L({ c: '#c9b6ff', n: 2, len: 22, i: 1.5, amb: 0.36, haze: '#5634c0', hd: 0.012 }) });

  // ══ проёмы ══
  const D = (ax, at, a, o = {}) => M.door(ax, at, a, { leaf: o.w > 7 ? false : undefined, ...o }), W = (...a) => M.window(...a);
  // 1 ярус
  M.gate('z', 60, 0, { w: 16, h: 10.4, drop: 0.8 }); for (const x of [-14, 14]) D('z', 28, x, { w: 12, h: 9.6 });
  D('x', -24, 44, {}); D('x', 24, 44, {}); D('z', 28, -40, {}); D('x', -52, 45, {}); D('x', 52, 40, {}); D('z', 28, 34, {}); D('z', 50, 40, {});
  D('x', -28, 23, {}); D('x', -28, 1, { w: 8 }); D('x', 28, 15.6, {}); D('x', 28, -16, { w: 8 }); D('z', -22, -22, {}); D('z', -22, -11, {}); D('z', -22, 22, {});
  D('x', -52, 17, {}); D('z', 12, -34, {}); D('z', 12, -68, {}); D('z', 28, -55.6, {}); D('x', -76, 20, {}); D('z', 50, -55.6, {});
  M.gate('x', -76, 0, { w: 14, h: 8.6, drop: 0.8, sill: C.accent }); D('z', -22, -66, {}); D('z', -22, -34, {});
  M.gate('x', 76, 0, { w: 14, h: 8.6, drop: 0.8, sill: C.accent }); D('z', 12, 40, {}); D('z', 12, 60, {}); D('z', -22, 36, {}); D('z', -22, 62, { w: 10, h: 9 });
  D('x', 52, 24, {}); D('x', 76, 18, {});
  D('x', -40, -36, {}); M.gate('z', -50, -60, { w: 12, h: 10 }); D('x', -16, -42, {}); D('z', -50, 4, {}); D('x', 12, -30, {}); D('x', 28, -44, {}); M.gate('z', -50, 54, { w: 18, h: 10.4 }); D('x', 76, -30, {});
  W('z', 60, -23, -9.4, 1.4, 25, { mull: 4.6 }); W('z', 60, 9.4, 23, 1.4, 25, { mull: 4.6 }); W('z', 60, -9.4, 9.4, 13.4, 25, { mull: 4.7 }); for (const x of [-24, 24]) W('x', x, 51.4, 59, 1.4, 25, { mull: 4 });
  W('z', 50, -49, -27, 1.6, 9.6, { mull: 7.4 }); W('z', 50, 25.6, 35.4, 1.6, 9.6, { mull: 5 }); W('z', 50, 44.6, 51, 1.6, 9.6, { mull: 7 }); W('x', 28, 20, 24.4, 3.6, 8.6, { mull: 7 });
  W('z', -50, -13, -2, 4.6, 9.4, { mull: 5.5 }); W('x', 76, -48, -36, 5.4, 9.6, { mull: 6 }); W('z', -50, 32, 42, 5.4, 9.6, { mull: 5 });
  // 2 ярус
  D('z', 28, 0, { y, w: 12, h: 9.2 }); W('z', 28, -22.6, -8, 16.4, 24.4, { mull: 5 }); W('z', 28, 8, 22.6, 16.4, 24.4, { mull: 5 });
  D('x', -24, 31.6, { y, w: 5 }); D('x', 24, 31.6, { y, w: 5 }); D('z', 28, -34, { y }); D('z', 28, 34, { y }); D('x', -44, 18, { y }); D('x', 44, 22, { y }); D('x', 44, -20, { y }); D('x', -44, -20, { y });
  D('z', -28, -8, { y }); D('z', -28, 32, { y }); for (const x of [-44, 44]) M.cut('x', x, -6, 6, 12.8, 25); D('x', -44, 9, { y, w: 4, pad: false, leaf: false }); D('x', 44, -9, { y, w: 4, pad: false, leaf: false });
  for (const x of [-76, 76]) { M.cut('x', x, -11.4, 11.4, 14, 25.4); M.cut('x', x, -6, 6, 12.8, 14); }
  D('x', -52, 44, { y }); D('z', 28, -55.6, { y }); D('z', 12, -60, { y }); D('z', -12, -60, { y }); D('x', -44, -42, { y }); D('z', 12, 60, { y }); D('z', -12, 60, { y }); D('x', 44, 40, { y }); D('z', -28, 60, { y });
  W('z', 50, -49, -27, 17, 24, { mull: 7.4 }); W('z', 50, 47, 73, 15.4, 24.6, { mull: 6.5 }); W('x', 76, 15, 47, 16.4, 24.6, { mull: 8 }); W('x', -76, 14.6, 25.4, 17, 23, { mull: 5.4 }); W('x', -76, -46, -20, 17.4, 23, { mull: 8.6 }); W('x', 76, -26, -14.6, 17.4, 23, { mull: 5.7 });
  for (const z of [-28, 28]) W('z', z, -42, 42, 30, 38.4, { mull: 10.5 }); W('x', 44, -21, 21, 30, 38.4, { mull: 10.5 });
  // 3 ярус
  D('z', 28, -55.6, { y: Y }); D('x', -52, 39, { y: Y }); D('x', -44, -10, { y: Y }); D('x', -44, -20, { y: Y }); D('z', -14, -66, { y: Y }); D('z', -38, -56, { y: Y });
  W('x', -82, -12, 26, 30, 36.6, { mull: 7.6 }); W('x', -44, 2, 26, 30, 36.6, { mull: 8 }); W('x', -76, -36, -18, 31, 36, { mull: 9 }); W('z', 28, -80, -77.6, 30, 36.6, { mull: 9 }); W('z', -14, -80, -77.6, 30, 36.6, { mull: 9 });
  W('x', -76, 37, 41, 4, 38, { mull: 9 });

  // ══ путь ══ жёлоб сквозь здание, балка видна в потолке первого яруса
  M.hole([-76, -6, 76, 6], 11.5, 14.5);
  /** Опора эстакады: стойка и расширение кверху. */
  const pier = (x, { c = WH, k = C.main, s = '' } = {}) => {
    M.bx(x, 0, 0, 3.4, 7.4, 6, c, { n: 'Pier' }).bx(x, 0, 0, 4.4, 0.9, 7, C.dark, { n: 'PierFoot' }).bx(x, 7.4, 0, 3.4, 3.1, 6, c, B('PierHead')).bx(x, 1.6, 0, 3.56, 2, 6.16, k, B('PierBand'));
    M.wedge(x - 1.7, 7.4, 3, x + 1.7, 10.42, 5.9, '-z', c, { flip: true, n: 'PierHead', col: false }).wedge(x - 1.7, 7.4, -5.9, x + 1.7, 10.42, -3, '+z', c, { flip: true, n: 'PierHead', col: false });
    if (s) for (const [f, q] of [['s', 1], ['n', -1]]) M.text(f, x, 5.6, q * 3.03, 2.8, 2.6, s, C.dark);
  };
  M.in('Track', () => {
    M.box(-122, 10.4, -6, 122, 12.8, 6, '#a5a1b0', { n: 'TrackBeam', m: 'Concrete' });
    for (const k of [-1, 1]) { M.box(-122, 12.8, k * 2.4, 122, 13.06, k * 2.9, C.dark, B('TrackRail')); M.box(-76, 12.8, k * 5.7, 76, 13.96, k * 6, C.dark, B('TrackSide')); }
    M.box(-122, 12.8, -0.5, 122, 13.14, 0.5, C.accent, B('PowerRail'));
    for (const x of [-12, 12, -52, 52]) pier(x, { s: '' }); for (const x of [-96, 96]) pier(x, { s: x < 0 ? 'W1' : 'E1' }); for (const x of [-115, 115]) pier(x, {});
    // борта эстакады
    for (const s of [-1, 1]) for (const k of [-1, 1]) M.box(s * 77, 10.8, k * 6, s * 122, 14, k * 6.5, C.light, { n: 'Girder' }).box(s * 77, 11.9, k * 6.5, s * 122, 12.7, k * 6.58, C.main, it('GirderBand'));
    // переход между вагонами
    M.box(-5.7, 13.2, -6, 5.7, 14, 6, '#8f8b9b', { n: 'Crossing' }); for (const x of [-5.7, 5.2]) M.box(x, 13.9, -6, x + 0.5, 14.05, 6, C.accent, it('CrossingEdge'));
  });
  /** Вагон: 28 длиной, нос к dir. open — двери открыты, внутри сиденья; иначе закрытый. Ливрея: фиолетовый низ, тёмная лента окон, белый верх; к кабине краска уходит на крышу клином. */
  const car = (cx, dir, { open = true, s = '38', to = 'NORTH RIM' } = {}) => M.at(cx, 0, 0, dir > 0 ? 0 : 180, () => {
    const F = 14.1, T = 22.6, a = 4.8, b = 5.2;
    M.box(-13.6, 12.95, -3.6, 12.6, 13.45, 3.6, NIGHT, B('Underframe')); for (const x of [-9.5, 8]) M.box(x - 2.8, 12.85, -4.6, x + 2.8, 13.42, 4.6, C.dark, B('Bogie'));
    M.box(-14, 13.4, -b, 9, F, b, C.graph, { n: 'CarFloor' });
    for (const k of [-1, 1]) {
      const S = (x0, y0, x1, y1, c, n, o) => M.box(x0, y0, k * a, x1, y1, k * b, c, { n, ...o }), Q = (x0, y0, x1, y1, d, c, o) => M.box(x0, y0, k * b, x1, y1, k * (b + d), c, o);
      S(-14, 21.8, 9, T, WH, 'CarSide'); S(-14, F, -12, 17, C.main, 'CarSide'); S(-14, 17, -12, 20.8, C.dark, 'CarSide'); S(-14, 20.8, -12, 21.8, WH, 'CarSide'); S(-6, F, 0, 17, C.main, 'CarSide'); S(-6, 20.8, 0, 21.8, WH, 'CarSide'); S(6, F, 9, 17, C.main, 'CarSide'); S(6, 17, 9, 21.8, C.dark, 'CarSide');
      M.box(-6, 17, k * 4.92, 0, 20.8, k * 5.08, C.glass, { n: 'CarGlass', m: 'Glass', t: 0.66, sh: false }); for (const x of [-6, -0.5]) S(x, 17, x + 0.5, 20.8, C.dark, 'CarPost');
      for (const [x0, x1] of open ? [[-14, -12], [-6, 0], [6, 9]] : [[-14, 9]]) Q(x0, 16.86, x1, 17.16, 0.1, C.accent, it('CarLine'));
      M.wedge(6, 17.16, k > 0 ? b : -b - 0.07, 9, 23.3, k > 0 ? b + 0.07 : -b, '+x', C.main, it('CarSweep'));
      for (const x of [-12, 0]) {
        if (open) { M.box(x, 13.5, k * b, x + 6, 13.98, k * 6.02, C.dark, { n: 'DoorStep' }); for (const q of [x - 0.02, x + 5.72]) S(q, F, q + 0.3, 21.8, C.dark, 'CarDoorPost', { col: false }); Q(x + 0.6, 21.95, x + 5.4, 22.2, 0.08, '#ffffff', lit('CarDoorLamp')); }
        else { S(x, F, x + 6, 21.8, WH, 'CarDoor'); Q(x + 2.9, F, x + 3.1, 21.8, 0.05, C.dark, it('CarDoorGap')); for (const q of [x + 0.6, x + 3.5]) Q(q, 17.4, q + 1.9, 20.8, 0.06, C.dark, it('CarDoorGlass')); }
      }
      M.wedge(-14, 23.3, k > 0 ? 4 : -b, 9, 24, k > 0 ? b : -4, k > 0 ? '-z' : '+z', WH, { n: 'CarRoof' });
      M.text(k > 0 ? 's' : 'n', -3, 15.4, k * (b + 0.03), 4.6, 2.2, s, WH); M.text(k > 0 ? 's' : 'n', -3, 22.4, k * (b + 0.03), 7, 1.1, 'TRANSIT', C.dark, { f: 'wide' });
      // щека кабины и боковое стекло
      M.wedge(9, 17.6, k > 0 ? a : -b, 13.5, 23.3, k > 0 ? b : -a, '-x', C.main, B('CabCheek')); Q(9.4, 18, 11.5, 20, 0.05, C.dark, it('CabGlass'));
      Q(9, 16.86, 11.8, 17.16, 0.1, '#ffffff', lit('HeadLine')); M.cyl('y', 11.8, 17.01, k * 3, 2.3, 0.3, '#ffffff', lit('HeadLine')).cyl('y', 11.8, 15.45, k * 3, 2.2, 4.3, C.main, { n: 'CarNose' }).cyl('y', 11.8, 13.66, k * 3, 2.28, 0.72, C.dark, it('NoseLip'));
      M.box(13.96, 14.5, k * 1.6, 14.1, 16.3, k * 3.1, C.dark, B('HeadFrame')).box(14.06, 14.8, k * 1.8, 14.18, 16, k * 2.9, '#ffffff', lit('HeadLamp'));
      // торец: фонари
      M.box(-14.08, 15, k * 3.1, -13.96, 16.6, k * 4.3, C.dark, it('TailFrame')).box(-14.14, 15.3, k * 3.35, -14.04, 16.3, k * 4.05, C.accent, lit('TailLamp'));
    }
    // торец у межвагонного перехода
    for (const k of [-1, 1]) M.box(-14, F, k * 2.6, -13.6, T, k * a, WH, { n: 'CarEnd' }).box(-14.1, F, k * 2.3, -13.5, 21.8, k * 2.6, C.dark, B('CarEndPost'));
    M.box(-14, 21.8, -2.6, -13.6, T, 2.6, WH, { n: 'CarEnd' }); if (!open) { M.box(-13.9, F, -2.6, -13.7, 21.8, 2.6, C.graph, { n: 'CarEndDoor' }); for (const k of [-1, 1]) M.box(-13.98, 17.4, k * 0.3, -13.88, 20.8, k * 2, NIGHT, it('CarDoorGlass')); M.text('w', -14.03, 22.6, 0, 3.4, 1.2, s, C.main); }
    // крыша: короба и номер, который виден с галереи
    M.box(-14, T, -b, 9, 23.3, b, WH, { n: 'CarRoof' }).box(-14, 23.3, -4, 9, 24, 4, WH, { n: 'CarRoof' }); for (const x of [-9.2, 2.6]) M.box(x - 2.8, 24, -2.2, x + 2.8, 24.7, 2.2, C.mid, { n: 'CarHvac' }).box(x - 2.2, 24.68, -1.6, x + 2.2, 24.78, 1.6, C.dark, it('CarHvacGrille')); M.text('u', -3.3, 24.03, 0, 5, 4, s, C.main);
    // кабина: наклонное стекло, за ним пульт, кресло и маршрут
    M.box(8.6, F, -a, 9, 23.3, a, C.graph, { n: 'CabWall' }).box(9, 13.3, -b, 11.8, 17.6, b, C.main, { n: 'CarNose' }).box(11.8, 13.3, -3, 14, 17.6, 3, C.main, { n: 'CarNose' }).box(13.9, 13.3, -3, 14.08, 14.02, 3, C.dark, it('NoseLip')).box(13.95, 16.86, -3, 14.1, 17.16, 3, '#ffffff', lit('HeadLine'));
    M.wedge(9, 17.6, -a, 13.5, 23.3, a, '-x', C.dark, { t: 1, n: 'CabCollider' }); M.part('b', [11.2, 20.4, 0], [7.2, 0.16, a * 2], NIGHT, { r: [0, 0, -51.7], n: 'Windshield', m: 'Glass', t: 0.4, col: false, sh: false });
    M.box(11, 17.6, -3.6, 12.3, 18.4, 3.6, C.dark, it('CabDesk')).box(11.1, 18.4, -2.8, 11.7, 18.5, 2.8, DIM, lit('CabGlow')).box(9.5, 17.6, -0.8, 10, 19.9, 0.8, C.accent, it('CabSeat')).box(9.55, 19.85, -0.45, 9.95, 20.5, 0.45, C.accent, it('CabSeat')); M.text('e', 9.04, 21.35, 0, 7.4, 1, to, C.accent); M.text('e', 14.04, 15.45, 0, 3, 2, s, WH);
    if (!open) return;
    // салон: сиденья, поручни, свет, дверь кабины с табло
    for (const k of [-1, 1]) { M.box(-5.8, F, k * 3.1, -0.2, F + 1.5, k * 4.8, C.accent, { n: 'CarSeat' }).box(-5.8, F + 1.5, k * 4.4, -0.2, F + 2.8, k * 4.8, C.accent, B('CarSeatBack')).box(-5.8, F, k * 3.05, -0.2, F + 0.4, k * 3.3, C.dark, it('CarSeatBase')); M.box(-13.7, 21.2, k * 2.2 - 0.09, 8.7, 21.38, k * 2.2 + 0.09, C.mid, B('HandRail')); for (const x of [-12.2, -6.2, 0.2, 6.4]) M.box(x - 0.1, x > -7 && x < 1 ? F + 1.5 : F, k * 3.3 - 0.1, x + 0.1, T, k * 3.3 + 0.1, C.mid, B('HandPole')); M.box(6.5, F, k * 3.4, 8.6, F + 3.6, k * 4.8, WH, B('CarCase')).box(6.46, F + 2, k * 3.36, 8.6, F + 2.3, k * 4.8, C.main, it('CarCaseLine')); }
    M.box(-13, 22.42, -0.6, 8, 22.62, 0.6, '#ffffff', lit('CarLamp')); M.box(-13.4, F - 0.05, -0.7, 8.4, F + 0.04, 0.7, C.main, it('CarFloorLine')); M.box(8.46, F, -1.7, 8.62, 20.6, 1.7, C.main, B('CabDoor')).box(8.4, 17.2, -1.1, 8.5, 19.8, 1.1, NIGHT, it('CabDoorGlass')).box(8.4, 21.42, -3, 8.62, 22.38, 3, NIGHT, B('CarBoard')); M.text('w', 8.37, 21.9, 0, 5.6, 0.8, to, C.accent);
    M.light([-11, 21.6, 0], [6, 21.6, 0], '#fff2e2', 1.3, 13);
  });
  M.in('Train', () => { car(-20, -1, {}); car(20, 1, { s: '39' }); });
  M.in('TrainW', () => { car(-100, -1, { open: false, s: '40' }); M.light([-115.6, 15.4, -2], [-115.6, 15.4, 2], '#fff2e2', 1.1, 14); });

  // ══ лестницы ══
  const flight = (x, b, z, dir, side) => M.at(x, b, z, dir > 0 ? 90 : 270, () => {
    const w = 9, n = 7, Lh = Math.hypot(7, 10), pitch = -Math.atan2(7, 10) * 180 / Math.PI, q = -(w / 2 + 0.2);
    for (let i = 0; i < n; i++) M.box(-w / 2, i + 0.55, i * 10 / n, w / 2, i + 1 - (i === n - 1 ? 0.03 : 0), (i + 1) * 10 / n + 0.12, C.mid, { n: 'Step', col: false });
    for (const i of [0, n - 1]) M.box(-w / 2 + 0.05, i + 0.7, i * 10 / n - 0.05, w / 2 - 0.05, i + (i ? 1 : 1.03), i * 10 / n + 0.26, WH, it('Nosing'));
    for (const k of [-1, 1]) M.part('b', [k * (w / 2 + 0.2), 3.15, 5], [0.4, 1.7, Lh], side, { r: [pitch, 0, 0], n: 'Stringer' });
    M.part('b', [q, 7, 5], [0.3, 0.3, Lh], side, { r: [pitch, 0, 0], n: 'Rail' }); for (const k of [0, 0.5, 1]) M.bx(q, 7 * k - 0.2, 10 * k, 0.3, 3.7, 0.3, side, { n: 'RailPost', col: false });
    M.part('b', [q, 5.2, 5], [0.3, 3.2, Lh], side, { r: [pitch, 0, 0], n: 'RailCollider', t: 1 }); M.wedge(-w / 2, 0, 0, w / 2, 7, 10, '+z', side, { t: 1, n: 'StairCollider' });
  });
  M.in('StairW', () => {
    for (const b of [0, 14]) { flight(-59, b, 44.6, -1, C.accent); flight(-69, b + 7, 33.4, 1, C.accent); M.box(-75.5, b + 6.2, 28.5, -69, b + 7, 49.5, C.mid, { n: 'Landing' }).box(-59, b + 13.2, 28.5, -52.5, b + 14, 49.5, C.mid, { n: 'Landing' }); }
    M.rail([[-59.2, 39.2], [-59.2, 49.4]], Y, C.accent);
    M.light([-72.5, 3, 39], [-72.5, 37, 39], '#fff4e6', 1.5, 26); M.light([-55.5, 11, 39], [-55.5, 38, 39], '#fff4e6', 1, 22); M.light([-55.5, 11, 32], [-55.5, 11, 46], '#fff4e6', 0.8, 16);
  });
  M.in('Atrium', () => {
    M.box(-23.5, 13.2, 28.5, 23.5, 14, 35, '#a29eab', { n: 'Gallery' }); M.box(-23.5, 12.6, 34.6, 23.5, 14.06, 35.1, C.main, B('GalleryEdge'));
    M.stairs(0, 0, 54, '-z', { w: 12, run: 19, side: C.main, c: '#b8b4c0' }); M.wedge(-5.9, 0, 35.2, 5.9, 13.2, 53.4, '-z', WH, { n: 'StairBody', col: false });
    for (const k of [-1, 1]) M.rail([[k * 6.4, 34.8], [k * 23.4, 34.8]], y, C.main);
    for (const z of [38, 45, 52]) M.light([-14, 24, z], [14, 24, z], '#fff2e0', 1.25, 30); M.light([-20, 11.6, 32], [20, 11.6, 32], '#fff2e0', 1.1, 18); for (const x of [-15, 15]) M.light([x, 11, 40], [x, 11, 54], '#fff2e0', 0.9, 20);
  });
  M.hole([0, -20.4, 14, -11.6], 11, 14.5); M.in('Concourse', () => M.stairs(-6, 0, -16, '+x', { w: 8, side: C.main, c: '#b8b4c0' }));
  M.hole([67, 23.5, 75, 37.5], 11, 14.5); M.in('Arcade', () => M.stairs(71, 0, 43.5, '-z', { w: 7, side: C.accent })); M.in('Waiting', () => M.rail([[66.7, 23.5], [66.7, 37.8], [75.4, 37.8]], y, C.main));
  M.in('Hall', () => {
    M.stairs(-16, y, -24.3, '-x', { w: 6, side: C.main }); M.box(-43.5, 27.2, -27.5, -36, 28, -5.4, '#a29eab', { n: 'Gallery' }); M.box(-36.3, 26.6, -21, -35.9, 28.06, -5.3, C.main, B('GalleryEdge')).box(-43.5, 26.6, -5.7, -36.3, 28.06, -5.3, C.main, B('GalleryEdge')); M.rail([[-36.2, -21], [-36.2, -5.6], [-43.4, -5.6]], Y, C.main);
    for (const z of [-17, 17]) for (const x of [-28, 0, 28]) M.light([x - 9, 31, z], [x + 9, 31, z], '#fff1dd', 2.3, 32);
  });
  // тоннели: ступень из жёлоба на перрон в зале и свет
  M.in('Hall', () => { for (const k of [-1, 1]) M.wedge(k * 43.4, 12.8, 2.6, k * 37.4, 14, 6, '+z', C.mid, { n: 'TrackRamp' }).wedge(k * 43.4, 12.8, -6, k * 37.4, 14, -2.6, '-z', C.mid, { n: 'TrackRamp' }); });
  for (const [g, a, b] of [['TunnelW', -64, -57], ['TunnelE', 66, 72.4]]) M.in(g, () => M.wedge(a, 12.8, 2.6, b, 14, 6, '+z', C.mid, { n: 'TrackRamp' }).wedge(a, 12.8, -6, b, 14, -2.6, '-z', C.mid, { n: 'TrackRamp' })); // переход через путь без прыжка: от двери к двери
  for (const [g, s] of [['TunnelW', -1], ['TunnelE', 1]]) M.in(g, () => { for (const x of [50, 60, 70]) M.light([s * x, 24.6, -9], [s * x, 24.6, 9], '#ffe6c8', 1.1, 18); });

  // ══ служебные мостики вдоль эстакады ══
  M.in('Viaduct', () => {
    M.box(-108, 13.3, 6.5, -77, 14, 12, '#8f8b9b', { n: 'Walkway', m: 'DiamondPlate' }); M.stairs(-105, 0, 32, '-z', { w: 6, side: C.accent }); M.rail([[-101.8, 11.8], [-77.2, 11.8]], y, C.accent).rail([[-107.9, 11.8], [-107.9, 6.8]], y, C.accent);
    M.box(77, 13.3, -12, 108, 14, -6.5, '#8f8b9b', { n: 'Walkway', m: 'DiamondPlate' }); M.stairs(105, 0, -32, '+z', { w: 6, side: C.accent }); M.rail([[101.8, -11.8], [77.2, -11.8]], y, C.accent).rail([[107.9, -11.8], [107.9, -6.8]], y, C.accent);
    for (const s of [-1, 1]) for (const x of [84, 104]) M.bx(s * x, 0, -s * 11.2, 1, 13.3, 1, C.dark, { n: 'Post' });
    // платформа с катушками кабеля на пути: укрытие для бегущего по восточному мостику
    M.box(86, 13.5, -4.2, 100, 14.2, 4.2, C.main, { n: 'FlatCar' }); for (const x of [88.4, 97.6]) M.cyl('z', x, 13.4, 0, 0.55, 6.6, C.dark, B('Wheel')); for (const [x, c] of [[89.6, C.accent], [96.4, C.main]]) M.spool(x, 14.2, 0, 90, { r: 2.5, w: 5, c });
  });

  // ══ свои формы ══ напольные: (x, низ, z, yaw), лицом к +z; настенные: (face, плоскость, центр, низ)
  /** Ряд станционных кресел на общей балке. */
  const seats = (x, b, z, yaw, { n = 4, c = C.main, k = 2 } = {}) => M.at(x, b, z, yaw, () => {
    const l = n * 2.1; M.bx(0, 1.25, 0, l, 0.35, 1.9, C.dark, { n: 'SeatBeam' }); for (const q of [-1, 1]) M.bx(q * (l / 2 - 1), 0, 0, 0.5, 1.25, 1.7, C.dark, it('SeatLeg'));
    for (let i = 0; i < n; i++) { const q = (i - (n - 1) / 2) * 2.1, cc = i === k ? C.accent : c; M.bx(q, 1.6, 0.05, 1.86, 0.26, 1.8, cc, B('Seat')).bx(q, 1.86, -0.8, 1.86, 1.9, 0.3, cc, B('SeatBack')); }
  });
  /** Чемодан. */
  const bag = (x, b, z, yaw, { w = 2, h = 2.8, d = 1.1, c = C.main } = {}) => M.at(x, b, z, yaw, () => { M.bx(0, 0.2, 0, w, h - 0.2, d, c, B('Bag')).bx(0, 0.02, 0, w - 0.3, 0.22, d - 0.2, C.dark, it('BagWheels')).bx(0, h, 0, w * 0.45, 0.5, 0.16, C.dark, it('BagHandle')); for (const k of [-1, 1]) M.bx(k * w * 0.26, 0.4, 0, 0.16, h - 0.55, d + 0.08, C.dark, it('BagRib')); });
  /** Чемодан, лежащий плашмя на ленте или полке. */
  const flat = (x, b, z, yaw, { w = 2.6, h = 1, d = 1.8, c = C.main } = {}) => M.at(x, b, z, yaw, () => { M.bx(0, 0, 0, w, h, d, c, B('Bag')); for (const k of [-1, 1]) M.bx(k * w * 0.28, 0, 0, 0.16, h + 0.06, d + 0.06, C.dark, it('BagRib')); M.bx(0, h * 0.4, d / 2 + 0.05, w * 0.3, 0.2, 0.14, C.dark, it('BagHandle')); });
  /** Ленточный конвейер вдоль x. */
  const belt = (x, b, z, yaw, { l = 20, w = 3.4, h = 2.6, c = C.main } = {}) => M.at(x, b, z, yaw, () => {
    M.bx(0, h - 0.9, 0, l, 0.8, w, C.graph, { n: 'Conveyor' }).bx(0, h - 0.12, 0, l - 0.5, 0.16, w - 0.9, NIGHT, B('BeltTop')); for (const k of [-1, 1]) M.bx(0, h - 0.7, k * (w / 2), l + 0.1, 0.9, 0.3, c, B('BeltRail')).cyl('z', k * (l / 2), h - 0.5, 0, 0.42, w - 0.5, C.mid, it('BeltRoller'));
    const n = Math.max(2, Math.round(l / 7)); for (let i = 0; i < n; i++) M.bx(-l / 2 + 1.2 + (l - 2.4) * i / (n - 1), 0, 0, 0.7, h - 0.9, w - 0.8, C.dark, { n: 'BeltLeg' });
  });
  /** Табло отправления: тёмный экран со строками. rows: [номер, направление, время]. */
  const tablo = (f, at, a, yy, { w = 14, h = 3, rows = [['T38', 'NORTH RIM', '17:38'], ['T12', 'SALT FLATS', '17:52']], c = C.accent, d = 0.7 } = {}) => M.on(f, at, a, yy, () => {
    M.bx(0, 0, d / 2, w, h, d, C.dark, B('Board')).bx(0, h - 0.02, d / 2, w + 0.3, 0.24, d + 0.2, C.main, it('BoardCap')); const n = rows.length, q = (h - 0.5) / n, T = (x, i, ww, s, col, al = 'left') => ({ t: 'text', x, y: 0.05 + i * q, w: ww, h: q * 0.86, s, c: col, f: 'mono', al });
    M.decal('s', 0, h / 2, d + 0.02, w - 0.8, h - 0.4, rows.flatMap(([a0, b0, t0], i) => [T(0, i, (w - 0.8) * 0.17, a0, c), T((w - 0.8) * 0.21, i, (w - 0.8) * 0.52, b0, '#ffffff'), T((w - 0.8) * 0.78, i, (w - 0.8) * 0.22, t0, c, 'right')]));
  });
  /** Станционные часы. */
  const dial = (r) => { M.cyl('z', 0, 0, 0.3, r, 0.6, C.dark, B('Clock')).cyl('z', 0, 0, 0.6, r * 0.86, 0.1, '#ffffff', lit('MonitorGlow')).part('b', [r * 0.12, r * 0.2, 0.7], [0.18, r * 0.62, 0.08], C.dark, it('ClockHand', { r: [0, 0, -38] })).part('b', [-r * 0.18, -r * 0.3, 0.72], [0.14, r * 0.8, 0.08], C.main, it('ClockHand', { r: [0, 0, -30] })).cyl('z', 0, 0, 0.74, r * 0.09, 0.1, C.dark, it('ClockHub')); for (let i = 0; i < 4; i++) M.part('b', [Math.sin(i * Math.PI / 2) * r * 0.7, Math.cos(i * Math.PI / 2) * r * 0.7, 0.66], [0.16, r * 0.18, 0.06], C.dark, it('ClockMark', { r: [0, 0, -i * 90] })); };
  const clock = (f, at, a, yy, r = 1.6) => M.on(f, at, a, yy, () => dial(r));
  /** Турникет: тумба, стеклянная створка, сигнал. side — куда створка по x. */
  const pass = (x, b, z, side, c = C.main) => { M.bx(x, b, z, 1.2, 3.4, 4, WH, { n: 'Turnstile' }).bx(x, b, z, 1.3, 0.5, 4.1, C.dark, it('TurnstileFoot')).bx(x, b + 3.36, z, 1.3, 0.24, 4.1, C.dark, it('TurnstileTop')).bx(x, b + 1.1, z - 0.1, 1.3, 1.5, 3, c, it('TurnstilePanel')).bx(x, b + 1.3, z + 2, 0.8, 1.2, 0.1, c, lit('TurnstileGlow')).bx(x, b + 3.55, z + 1.2, 0.7, 0.16, 0.9, C.accent, lit('TurnstilePad')); if (side) M.bx(x + side * 1, b + 1, z - 0.4, 0.8, 2, 0.14, C.glass, it('TurnstileWing', { m: 'Glass', t: 0.5 })); };
  /** Киоск на перроне: скруглённый объём, прилавок с подсветкой, вывеска; полное укрытие. */
  const kiosk = (x, b, z, yaw, { w = 9, d = 5.4, h = 8.4, s = 'NEWS', c = C.main, glow = WARM, back = true } = {}) => M.at(x, b, z, yaw, () => {
    M.rbox(-w / 2, 0, -d / 2, w / 2, h, d / 2, 1.1, WH, 'y', { n: 'Kiosk' }); M.bx(0, 0, 0, w - 1.6, 0.5, d + 0.1, C.dark, it('KioskBase')); M.rbox(-w / 2 - 0.3, h, -d / 2 - 0.3, w / 2 + 0.3, h + 0.36, d / 2 + 0.3, 1.3, C.dark, 'y', B('KioskRoof')).bx(0, h + 0.3, 0, w - 1.8, 0.14, d - 1.4, c, it('KioskTop'));
    M.bx(0, 3, d / 2 - 0.05, w - 2.4, 3, 0.24, C.dark, B('KioskNiche')).bx(0, 5.6, d / 2 + 0.05, w - 3, 0.2, 0.2, glow, lit('KioskLamp')).bx(0, 2.7, d / 2 + 0.35, w - 2, 0.3, 1, C.dark, B('KioskCounter')); for (let i = 0; i < 4; i++) M.bx((i - 1.5) * (w - 3.4) / 4, 3.05, d / 2 + 0.2, (w - 3.4) / 4 - 0.35, 1 + (i % 2) * 0.5, 0.36, [c, C.accent, '#ffffff', c][i], it('KioskGoods'));
    M.bx(0, 6.4, d / 2 + 0.05, w - 2.2, 1.6, 0.3, c, B('KioskSign')); M.text('s', 0, 7.2, d / 2 + 0.22, w - 3, 1.2, s, '#ffffff', { f: 'wide' });
    for (const k of [-1, 1]) M.bx(k * w / 2, 0.9, 0, 0.16, 1.9, d - 2.4, c, it('KioskSide')).bx(k * w / 2, 3, 0, 0.16, 0.24, d - 2.4, C.dark, it('KioskSide'));
    if (!back) return; M.bx(0, 1.4, -d / 2 - 0.02, w - 2.4, 5.6, 0.16, c, B('KioskPoster')); M.decal('n', 0, 4.2, -d / 2 - 0.12, w - 3, 5, [{ t: 'text', x: 0, y: 0, w: w - 3, h: 3, s: '38', c: '#ffffff', f: 'mono', al: 'left' }, { t: 'rect', x: 0, y: 3.3, w: w - 3, h: 0.24, c: C.accent }, { t: 'text', x: 0, y: 3.8, w: w - 3, h: 0.8, s: 'RIDE NORTH', c: '#ffffff', f: 'mono', al: 'left' }]);
  });
  /** Рекламный щит-лайтбокс: тонкое высокое укрытие. */
  const lightbox = (x, b, z, yaw, { l = 5, h = 8.2, c = C.main, s = '38', t = 'NEXT STOP' } = {}) => M.at(x, b, z, yaw, () => { M.bx(0, 0, 0, l, h, 0.9, C.dark, { n: 'LightBox' }).bx(0, 0, 0, l + 0.3, 0.6, 1.5, C.dark, it('LightBoxFoot')); for (const [f, k] of [['s', 1], ['n', -1]]) { M.bx(0, 1.1, k * 0.45, l - 0.7, h - 1.7, 0.12, k > 0 ? c : WH, B('LightBoxFace')); M.decal(f, 0, h / 2 + 0.3, k * 0.54, l - 1.3, h - 2.6, [{ t: 'text', x: 0, y: 0, w: l - 1.3, h: 2.6, s, c: k > 0 ? '#ffffff' : c, f: 'mono', al: 'left' }, { t: 'rect', x: 0, y: 3, w: l - 1.3, h: 0.22, c: C.accent }, { t: 'text', x: 0, y: 3.5, w: l - 1.3, h: 0.8, s: t, c: k > 0 ? '#ffffff' : C.dark, f: 'mono', al: 'left' }]); } });
  /** Рекламная тумба: круглое высокое укрытие со светящимся поясом. */
  const totem = (x, b, z, c = C.main, s = '38') => { M.cyl('y', x, b + 4.3, z, 1.7, 8.6, WH, { n: 'Totem' }).cyl('y', x, b + 0.3, z, 1.9, 0.6, C.dark, it('TotemFoot')).cyl('y', x, b + 4.6, z, 1.76, 4.4, c, B('TotemPoster')).cyl('y', x, b + 7.4, z, 1.76, 0.3, '#ffffff', lit('TotemGlow')).cyl('y', x, b + 8.66, z, 2, 0.4, C.dark, B('TotemCap')); for (const [f, k] of [['s', 1], ['n', -1]]) M.bx(x, b + 3, z + k * 1.72, 2.2, 2.8, 0.14, c, it('TotemPlate')).text(f, x, b + 4.4, z + k * 1.81, 2, 2, s, '#ffffff'); };
  /** Игровой автомат. */
  const game = (x, b, z, yaw, c = C.main, i = 0) => M.at(x, b, z, yaw, () => { M.bx(0, 0, -0.2, 2.8, 7, 2.4, NIGHT, { n: 'Game' }).bx(0, 2.4, 1.2, 2.8, 0.7, 1.2, c, B('GameDesk')).bx(0, 3.5, 0.98, 2.3, 2, 0.1, i % 2 ? '#ffffff' : DIM, lit('MonitorGlow')).bx(0, 5.9, 1.05, 2.7, 0.9, 0.5, c, lit('GameSign')).bx(-0.6, 3.1, 1.3, 0.16, 0.5, 0.16, C.mid, it('GameStick')).bx(0.5, 3.1, 1.3, 0.8, 0.12, 0.3, C.accent, lit('GameButton')); for (const k of [-1, 1]) M.bx(k * 1.36, 0.6, 0, 0.14, 6, 2.6, c, B('GameSide')); });
  /** Тележка вагона: боковины снаружи стальных колёс с ребордами, буксы, пружины, шкворень. */
  const bogie = (x, b, z, yaw, c = C.main) => M.at(x, b, z, yaw, () => { M.bx(0, 0, 0, 7.6, 2.6, 5.6, c, { t: 1, n: 'BogieCollider' }).bx(0, 1.5, 0, 2.4, 1, 5.4, c, B('BogieFrame')).cyl('y', 0, 2.75, 0, 0.95, 0.7, C.dark, B('BogiePivot')).cyl('y', 0, 3.1, 0, 0.45, 0.3, C.mid, it('BogiePivot'));
    for (const q of [-2.5, 2.5]) { M.cyl('z', q, 1.3, 0, 0.32, 5.2, C.mid, B('Axle')); for (const k of [-1, 1]) M.cyl('z', q, 1.3, k * 1.9, 1.3, 0.4, '#a7a4b2', B('Wheel')).cyl('z', q, 1.3, k * 1.62, 1.48, 0.16, C.graph, B('WheelFlange')).bx(q, 0.75, k * 2.75, 1.2, 1.15, 0.7, C.dark, B('AxleBox')).cyl('z', q, 1.3, k * 3.12, 0.34, 0.1, C.mid, it('AxleCap')); }
    for (const k of [-1, 1]) { M.bx(0, 1.85, k * 2.75, 7.8, 0.75, 0.55, c, B('BogieSide')); for (const q of [-0.62, 0.62]) M.cyl('y', q, 2.95, k * 2.75, 0.42, 0.8, C.accent, it('BogieSpring')); } });
  /** Ряд стоек одним корпусом: двери, блоки, огоньки. */
  const racks = (x, b, z, yaw, { n = 4, w = 3.4, h = 8.6, d = 3.4, led = C.accent, c = C.dark, both = false } = {}) => M.at(x, b, z, yaw, () => {
    const len = n * w; M.bx(0, 0, 0, len, h, d, c, { n: 'Racks' }).bx(0, h - 0.02, 0, len - 1, 0.3, d - 0.9, C.mid, it('RackVent')); for (const k of [-1, 1]) M.bx(k * len / 2, 0.8, 0, 0.16, h - 1.6, d - 1, C.main, it('RackEnd')).bx(k * (len / 2 + 0.06), h * 0.62, 0, 0.12, 0.2, d - 1, led, lit('RackEndLed'));
    for (const s of both ? [1, -1] : [1]) for (let i = 0; i < n; i++) { const q = -len / 2 + (i + 0.5) * w, f = s * d / 2; M.bx(q, 0.6, f, w - 0.4, h - 1.2, 0.24, c === C.dark ? '#3a3845' : WH, B('RackDoor')).bx(q + 0.4, 1.5 + ((i * 5) % 3) * 1.6, f + s * 0.1, w - 1.6, 1.3, 0.14, C.mid, it('RackUnit')).bx(q - w * 0.3, 1.3, f + s * 0.12, 0.26, 4.4, 0.14, i % 3 === 1 ? C.main : led, lit('Led')); }
  });
  /** Аккумуляторный шкаф: ячейки в раме, шины сверху. */
  const cells = (x, b, z, yaw, { n = 4, top = 12 } = {}) => M.at(x, b, z, yaw, () => { const w = n * 2.6; M.bx(0, 0, 0, w + 0.6, 0.6, 3.4, C.dark, { n: 'CellBase' }).bx(0, 0.6, 0, w, 7, 3, C.graph, { n: 'CellBank' }).bx(0, 7.6, 0, w + 0.5, 0.4, 3.4, C.dark, B('CellTop')).bx(0, 7.94, 0, w - 0.2, 0.12, 2.7, '#b98a63', it('CellLid')); for (const s of [1, -1]) for (let i = 0; i < n; i++) for (const q of [0.9, 4.2]) { const X = (i - (n - 1) / 2) * 2.6; M.bx(X, q, s * 1.5, 2.2, 2.9, 0.3, WH, B('Cell')).bx(X - 0.6, q + 2.2, s * 1.62, 0.6, 0.24, 0.14, (i + (q > 2)) % 4 ? '#ffffff' : C.main, lit('CellLed')); } for (const k of [-1, 1]) M.bx(k * w * 0.3, 8, 0, 0.5, top - 8, 0.5, C.dark, it('Busbar')); });
  /** Стол с монитором, папками и лампой. */
  const desk = (x, b, z, yaw, { w = 7, c = C.main } = {}) => { M.table(x, b, z, yaw, { w, d: 3 }); M.at(x, b, z, yaw, () => { M.monitor(-w * 0.18, 3, -0.6, 0, { c }).bx(-w * 0.18, 3, 0.7, 1.8, 0.12, 0.6, C.dark, it('Keyboard')).bx(w * 0.3, 3, -0.4, 1.2, 0.7, 0.9, C.accent, it('Folder')).bx(w * 0.3, 3.7, -0.4, 1.1, 0.14, 0.8, '#ffffff', it('Paper')); }); };
  /** Указатель на подвесе: стрелка и подпись. */
  const sign = (x, top, z, yaw, s, { w = 8, drop = 1.4, c = C.main } = {}) => M.hang(x, top, z, yaw, { w, h: 1.7, s, drop, c, tc: '#ffffff' });
  /** Трубчатый светильник с телом: свет ставится отдельно. */
  const tube = (x0, z0, x1, z1, yy, c = '#ffffff') => { const X = Math.abs(x1 - x0) > Math.abs(z1 - z0), g = 0.55; M.box(x0 - (X ? 0.3 : g), yy, z0 - (X ? g : 0.3), x1 + (X ? 0.3 : g), yy + 0.4, z1 + (X ? g : 0.3), C.dark, it('LampBody')).box(x0 - (X ? 0 : 0.32), yy - 0.16, z0 - (X ? 0.32 : 0), x1 + (X ? 0 : 0.32), yy + 0.05, z1 + (X ? 0.32 : 0), c, lit('LampTube')); };
  /** Доска: рама, плита, лист графики. */
  const board = (f, at, a, yy, w, h, items, { c = WH, trim = C.dark } = {}) => M.on(f, at, a, yy, () => { M.bx(0, 0, 0.08, w, h, 0.22, trim, B('BoardFrame')).bx(0, 0.2, 0.18, w - 0.4, h - 0.4, 0.14, c, B('BoardPlate')); if (items) M.decal('s', 0, h / 2, 0.27, w - 0.8, h - 0.8, items); });
  /** Схема линии: станции на прямой, ветка, текущая отмечена. */
  const route = (f, at, a, yy, w, h, { c = WH, k = C.dark } = {}) => { const W0 = w - 0.8, H0 = h - 0.8, r = Math.min(H0 * 0.055, 0.3), X = (i) => 0.9 + i * (W0 - 1.8) / 6, y0 = H0 * 0.55, it0 = [{ t: 'text', x: 0, y: 0, w: W0 * 0.5, h: H0 * 0.2, s: 'LINE 38', c: k, f: 'mono', al: 'left' }, { t: 'rect', x: X(0), y: y0 - r * 0.4, w: X(6) - X(0), h: r * 0.8, c: C.main }, { t: 'rect', x: X(3), y: y0 + H0 * 0.27, w: X(5) - X(3), h: r * 0.8, c: C.accent }, { t: 'rect', x: X(3) - r * 0.4, y: y0, w: r * 0.8, h: H0 * 0.27 + r * 0.8, c: C.accent }];
    for (let i = 0; i < 7; i++) it0.push({ t: 'disc', x: X(i), y: y0, r: i === 3 ? r * 2 : r * 1.3, c: i === 3 ? C.accent : k }, { t: 'rect', x: X(i) - 0.4, y: y0 - H0 * 0.2, w: 0.8 + (i * 7 % 3) * 0.2, h: r * 0.5, c: k }); it0.push({ t: 'disc', x: X(5), y: y0 + H0 * 0.27 + r * 0.4, r: r * 1.3, c: k }); return board(f, at, a, yy, w, h, it0, { c }); };
  const num = (f, x, yy, z, s, c, w = 6, h = 7) => M.text(f, x, yy, z, w, h, s, c);

  // ══ 1 ярус: сцены ══
  M.in('Atrium', () => {
    // турникеты по обе стороны большой лестницы, широкий проход у стены
    for (const k of [-1, 1]) { pass(k * 10, 0, 38, k); pass(k * 14.4, 0, 38, -k, C.accent); M.bx(k * 21.6, 0, 38, 3.6, 3.2, 0.3, C.glass, { n: 'PassGlass', m: 'Glass', t: 0.55 }).bx(k * 21.6, 3.2, 38, 3.8, 0.26, 0.5, C.dark, it('PassRail')).bx(k * 19.8, 0, 38, 0.6, 3.4, 0.6, C.dark, { n: 'PassPost' }); }
    M.portal('s', 28.5, -14, 0, { w: 12, h: 9.6 }).portal('s', 28.5, 14, 0, { w: 12, h: 9.6 }); M.portal('s', 28.5, 0, y, { w: 12, h: 9.2, s: 'PLATFORM 1', tc: '#ffffff' });
    for (const k of [-1, 1]) tablo('s', 35.1, k * 15, 10.1, { w: 14, h: 2.4, rows: k < 0 ? [['T38', 'NORTH RIM', '17:38'], ['T12', 'SALT FLATS', '17:52']] : [['T24', 'OLD HARBOR', '18:05'], ['T38', 'NORTH RIM', '18:20']] });
    for (const [f, k] of [['e', 1], ['w', -1]]) M.text(f, k * 5.93, 3.7, 40.6, 7, 5, '38', C.main);
    // зона ожидания у остекления
    for (const k of [-1, 1]) { M.planter(k * 17, 0, 57.4, 0, { l: 10, leaf: '#7d8a5a' }); seats(k * 17, 0, 50.8, 0, { n: 4, k: k < 0 ? 0 : 3 }); } bag(-11.6, 0, 50.4, 20, { c: C.accent }); bag(11.2, 0, 56.6, 340);
    M.wear(0, 0, 57, 0, { w: 12, d: 4 }); for (const k of [-1, 1]) M.paint(k * 7.8 - 0.6, 38.6, k * 7.8 + 0.6, 57, 0, C.main); M.hatch('u', 0, 0.06, 57.2, 14, 2.4, { c: C.dark, step: 1.6 });
    // верх: рёбра держат светильники, на подвесе часы
    M.ribsceil(-23.5, 33, 23.5, 57, 26, { ax: 'x', n: 3, h: 1.3, c: C.main }); for (const z of [41, 49]) tube(-15, z, 15, z, 25.6); for (const z of [37, 45, 53]) tube(-14, z, 14, z, 24.4);
    M.at(0, 20.5, 45, 0, () => { dial(2.1); M.at(0, 0, 0, 180, () => dial(2.1)); M.bx(0, 2, 0, 0.3, 2.6, 0.3, C.dark, it('Hanger')); });
    for (const x of [-15.4, 15.4]) M.risers(x < 0 ? 'e' : 'w', Math.sign(x) * 23.5, 49.6, 0, { h: 26, n: 2, r: 0.3, c: [C.main, C.mid] });
    M.extinguisher('e', -23.5, 40.2); M.mark('w', 23.47, 6.4, 38.4, { w: 4.4, h: 1.8, s: 'CAFE', v: 2 }).mark('e', -23.47, 9.6, 44, { w: 4.6, h: 1.4, s: 'SHOP', v: 2 }); 
  });
  M.in('Concourse', () => {
    M.wedge(-5.4, 0, -19.9, 13.9, 13, -12.1, '+x', WH, { n: 'StairBody', col: false }); M.box(13.7, 0, -20, 14.1, 12.9, -12, C.main, { n: 'StairEnd' }); num('e', 14.13, 6.4, -16, '2', '#ffffff', 6, 7);
    // кассы: стойка с тремя окнами
    M.box(20.6, 0, -9.6, 27.5, 8.6, 9.6, WH, { n: 'TicketOffice' }).box(20.4, 0, -9.8, 27.5, 0.6, 9.8, C.dark, it('TicketBase')).box(20, 8.6, -10.2, 27.5, 9, 10.2, C.dark, B('TicketRoof')).box(20.7, 8.9, -9.5, 27.5, 9.08, 9.5, PALE, it('TicketTop')).box(20.3, 6.7, -9, 20.7, 8.2, 9, C.main, B('TicketSign')); M.text('w', 20.28, 7.45, 0, 12, 1.1, 'TICKETS', '#ffffff', { f: 'wide' });
    [-6, 0, 6].forEach((z, i) => { M.box(20.42, 3, z - 1.9, 20.7, 6.2, z + 1.9, C.dark, B('TicketWindow')).box(20.34, 3.3, z - 1.6, 20.5, 5.9, z + 1.6, i === 1 ? WARM : '#cfc4e6', lit('KioskGlow')).box(19.6, 2.7, z - 2.1, 20.7, 3, z + 2.1, C.dark, B('TicketShelf')); M.text('w', 20.3, 4.6, z, 1.6, 1.6, `${i + 1}`, C.dark); });
    route('s', 9.6, 24, 3.6, 5.8, 3.4);
    // табло под балкой, указатели
    tablo('s', 6, 0, 7.6, { w: 19, h: 2.9 }); M.text('n', 0, 9, 5.98, 7, 2, '38', C.main).text('s', 0, 9, -5.98, 7, 2, '38', C.main); tablo('n', -6, 0, 7.6, { w: 19, h: 2.9, rows: [['T24', 'OLD HARBOR', '18:05'], ['T38', 'NORTH RIM', '18:20']] });
    for (const z of [-6.05, 6.05]) M.box(-27.5, 10.6, z - 0.06, 27.5, 11.1, z + 0.06, C.main, it('BeamBand')); for (const z of [-4.6, 4.6]) { M.box(-27, 10.28, z - 0.2, 20, 10.44, z + 0.2, '#ffffff', lit('BeamGlow')); M.light([-22, 9.8, z], [17, 9.8, z], WARM, 1.1, 18); }
    for (const x of [-22, -5, 5]) M.box(x - 0.5, 9.9, -6.2, x + 0.5, 12, 6.2, C.graph, B('BeamRib'));
    // справочная
    M.rbox(-13, 0, 12.6, -4, 3.4, 17, 1.7, C.main, 'y', { n: 'InfoDesk' }); M.rbox(-13.3, 3.4, 12.3, -3.7, 3.8, 17.3, 1.8, PALE, 'y', { n: 'InfoTop' }); M.monitor(-10.6, 3.8, 14.8, 180).trinkets(-6.6, 3.8, 14.6, 0, { w: 3, d: 1 }); for (const x of [-11.4, -5.6]) M.bx(x, 3.8, 15.6, 0.3, 0.6, 0.3, C.dark, it('InfoPole')); M.bx(-8.5, 4.3, 15.6, 6.4, 3.4, 0.5, C.dark, { n: 'InfoSign' }); for (const [f, k] of [['s', 1], ['n', -1]]) M.decal(f, -8.5, 6, 15.6 + k * 0.28, 5.8, 2.8, [{ t: 'text', x: 0, y: 0.2, w: 1.6, h: 2.4, s: '?', c: C.accent, f: 'mono', al: 'left' }, { t: 'text', x: 1.9, y: 0.3, w: 3.9, h: 1, s: 'INFO 38', c: '#ffffff', f: 'mono', al: 'left' }, { t: 'rect', x: 1.9, y: 1.6, w: 3.6, h: 0.16, c: '#ffffff' }, { t: 'rect', x: 1.9, y: 2.1, w: 2.4, h: 0.16, c: '#ffffff' }]); totem(-16.6, 0, 3.8, C.main, 'RIM');
    // ожидание у стены, автоматы
    M.dispenser(-26, 0, 8.6, 90, { i: 0.4, c: C.main, s: 'H2O', glow: '#efe8ff' }).dispenser(-26, 0, 13.4, 90, { i: 0, c: WH, s: 'SNACK', glow: '#ffe9cf' }); seats(-20, 0, -8.8, 90, { n: 5 }); seats(-22.4, 0, -8.8, 270, { n: 5, k: 0 }); bag(-17.4, 0, -11.4, 80, { c: '#ffffff' }); bag(-17.2, 0, -5, 95, { c: C.accent, h: 2.2 });
    M.column(-14, 0, 22.6, { s: 2.6, n: 'A' }).column(15.2, 0, 20.6, { s: 2.6, n: 'B' }); M.planter(24.4, 0, 12.4, 90, { l: 4.4, w: 2.2 });
    M.paint(-10.6, 6.6, -9.8, 11.6, 0, C.main); M.paint(-15.4, -16.6, -11.6, -15.4, 0, C.main).paint(-15.4, -16.6, -14.6, 6.6, 0, C.main, { up: 0.07 }); M.chevron('u', -9.4, 0.08, -16, 2.6, C.main, 270, 2); M.wear(14, 0, 24.6, 0, { w: 9, d: 4, v: 1 });
    // пролитое и конус
    M.cyl('y', 8.6, 0, 10.4, 1.5, 0.1, '#8d88a6', it('Puddle')).cyl('y', 9.9, 0, 11.2, 0.9, 0.11, '#8d88a6', it('Puddle')); M.cone(7, 0, 9.4, { c: C.accent });
    M.raft(-13, 12, 17.6, { w: 20, d: 7 }).raft(12, 12, 19, { w: 20, d: 7 }); tube(-22, 11, 0, 11, 11.6); tube(3, 25.4, 22, 25.4, 11.6); M.light([-22, 10.6, 17], [-4, 10.6, 17], WARM, 1.5, 22); M.light([4, 10.6, 19], [22, 10.6, 19], WARM, 1.5, 22); tube(-25, -14.6, -9, -14.6, 11.6); M.light([-25, 10.8, -14], [-9, 10.8, -14], WARM, 1.5, 22); tube(20.6, -20, 20.6, -11.4, 11.6); M.light([21, 10.8, -19], [21, 10.8, -12], WARM, 1.2, 18);
    M.ebox('e', -27.5, -16, 3.6, { up: 4.8, s: 'S1' }).risers('e', -27.5, -19.6, 0, { c: [C.main, WH, C.dark] }); M.mark('s', -16.6, 6.2, -21.47, { w: 4.4, h: 1.8, s: 'STAFF', v: 0 }); M.extinguisher('w', 27.5, 11.4); M.cvent(-24, 12, 25); M.drain(14, 0, 26, 0, { l: 11 });
  });
  M.in('Shop', () => {
    // прилавки: на торце цена, на полках ряды упаковок
    for (const z of [36, 42.8]) M.at(-39, 0, z, 0, () => { M.bx(0, 0, 0, 12, 0.6, 3, C.dark, { n: 'GondolaBase' }).bx(0, 0.6, 0, 11.6, 5.8, 0.4, C.main, { n: 'GondolaBack' }).bx(0, 6.4, 0, 12, 0.4, 1.2, C.dark, B('GondolaTop')); for (const k of [-1, 1]) { M.bx(k * 5.85, 0.6, 0, 0.3, 5.8, 2.8, WH, { n: 'GondolaSide' }).bx(k * 6.02, 3, 0, 0.1, 1.6, 1.6, C.accent, it('PriceTag')); for (const [q, n] of [[0.6, 0], [2.5, 1], [4.4, 2]]) { if (n) M.bx(0, q - 0.2, k * 0.8, 11.4, 0.2, 1.3, WH, it('GondolaShelf')); for (let i = 0; i < 5; i++) if ((i * 2 + n + (k > 0)) % 7 !== 3) M.bx(-4.5 + i * 2.25, q, k * 0.75, 1.9, 0.8 + ((i + n) % 3) * 0.3, 0.9, [C.main, WH, C.accent, WH, C.mid][(i + n * 2 + (k > 0 ? 1 : 0)) % 5], B('Goods')); } } }); [30.6, 34.5, 38.4].forEach((z, i) => M.dispenser(-50, 0, z, 90, { w: 3.7, c: i === 1 ? C.main : WH, i: 0, s: ['MILK', 'H2O', 'ICE'][i], glow: '#e9e4ff' }));
    for (const z of [36, 42.8]) for (const [f, k] of [['e', 1], ['w', -1]]) M.text(f, -39 + k * 6.09, 3.8, z, 1.4, 0.9, '-38%', WH);
    // касса у входа из вестибюля
    M.cabinet(-28.2, 0, 34, 270, { w: 7, k: 1, c: C.main }); M.at(-28.2, 3.4, 34, 270, () => { M.bx(-1.8, 0, 0, 1.6, 0.8, 1.4, C.dark, B('Till')).bx(-1.8, 0.8, -0.2, 1.4, 1, 0.3, C.dark, B('Till')).bx(-1.8, 0.95, 0, 1.1, 0.7, 0.08, '#ffffff', lit('MonitorGlow')).bx(1.4, 0, 0.3, 1.3, 1.1, 1, C.accent, it('Goods')); }); M.chair(-25.6, 0, 34, 270);
    M.niche('s', 28.5, -30.4, 3.2, { w: 7, h: 5.6 }, () => { for (const q of [0.2, 1.9, 3.6]) { M.bx(0, q, 0.2, 5.8, 0.16, 0.9, WH, it('Shelf')); for (let i = 0; i < 4; i++) M.bx(-2.1 + i * 1.4, q + 0.16, 0.2, 0.8, 0.7 + (i * 3 % 4) * 0.12, 0.6, [C.main, C.accent, WH, C.mid][(i + Math.round(q)) % 4], it('Goods')); } });
    M.text('e', -51.46, 9, 34.5, 10, 1.5, 'SHOP', C.main, { f: 'wide' }); M.cone(-33, 0, 47, { c: C.accent }); M.crate(-47, 0, 47.4, 180, { w: 3.6, h: 2.8, n: '7' }); M.bx(-43.6, 0, 47.6, 2, 1.4, 1.6, C.accent, B('Basket')).bx(-43.6, 1.4, 47.6, 2, 1.2, 1.6, C.main, B('Basket')); M.wear(-28, 0, 41.4, 90, { w: 7, d: 4 });
  });
  M.in('Cafe', () => {
    // стойка с витриной, за ней полки и кофемашина
    M.box(39.4, 0, 33, 49.6, 3.6, 35.4, C.main, { n: 'Counter' }).box(39.1, 3.6, 32.7, 49.9, 4, 35.7, C.dark, { n: 'CounterTop' }).box(40, 0.8, 35.36, 49, 2.8, 35.5, C.deep, it('CounterPanel')); M.box(44.8, 4, 33.4, 49.4, 5.8, 35, C.glass, { n: 'CakeCase', m: 'Glass', t: 0.55, sh: false }).box(44.8, 5.8, 33.4, 49.4, 6, 35, C.dark, it('CakeTop')); for (const x of [45.8, 47.2, 48.6]) M.cyl('y', x, 4.3, 34.2, 0.45, 0.5, x > 47 && x < 48 ? C.accent : '#ffffff', it('Cake'));
    M.cabinet(44.6, 0, 29.8, 0, { w: 10, k: 1, c: WH }); M.bx(42, 3.4, 29.6, 2.6, 2.2, 1.7, C.dark, B('CoffeeMaker')).bx(42, 4.6, 30.5, 1.8, 0.6, 0.1, C.accent, lit('CoffeeGlow')).bx(42, 3.5, 30.5, 1.4, 0.7, 0.5, WH, it('CoffeeMaker')); M.trinkets(46.6, 3.4, 29.6, 0, { w: 4, n: 3 }); M.wallshelf('s', 28.5, 46.4, 6.4, { w: 6 }); M.box(41.6, 4, 33.2, 44.4, 6.4, 35.2, C.graph, { n: 'Espresso' }).box(41.5, 6.4, 33.1, 44.5, 6.7, 35.3, C.dark, it('EspressoTop')).box(42, 4.6, 35.18, 44, 5.6, 35.3, C.accent, lit('KioskGlow')); M.hang(44.5, 12, 34.2, 0, { w: 9, s: 'COFFEE', drop: 1.2, c: C.accent }); tube(40, 31.4, 49, 31.4, 11.6);
    for (const [x, z] of [[30, 37.4], [30.4, 46.8], [46.6, 45.6]]) { M.cyl('y', x, 2.9, z, 2, 0.3, WH, { n: 'CafeTable' }).cyl('y', x, 1.4, z, 0.25, 2.8, C.dark, { n: 'CafeTable' }).cyl('y', x, 0.12, z, 1, 0.24, C.dark, it('CafeFoot')).cyl('y', x + 0.5, 3.4, z - 0.4, 0.26, 0.7, C.accent, it('Cup')); for (const [q, a] of [[-3, 90], [3, 270]]) M.chair(x + q, 0, z + (q > 0 ? 0.4 : -0.3), a + 8, { c: q > 0 ? C.accent : C.main }); }
    M.slats('e', 24.5, 36, 3.4, { w: 9, h: 6, c: C.main }); M.text('e', 24.54, 10.6, 36, 8, 1.6, 'CAFE', C.dark, { f: 'wide' }); M.zone(40.6, 42.6, 50.6, 49.4, 0, { c: '#8d8898' }); M.mark('w', 51.47, 6.2, 34.4, { w: 4, h: 1.8, s: 'C-12', v: 1 }); M.extinguisher('w', 51.5, 45.6);
  });
  M.in('Lockers', () => {
    M.lockers(-42.6, 0, 19, 180, { n: 4, h: 8.2, c: WH, door: C.accent }); M.lockers(-42.6, 0, 21.4, 0, { n: 4, h: 8.2, c: WH, door: C.deep, k: 2 }); M.lockers(-43.6, 0, 13.8, 0, { n: 4, h: 8.2, c: '#cfc4f5', door: C.deep, k: 2 }); M.lockers(-48.4, 0, 26.2, 180, { n: 2, h: 8.2, c: '#cfc4f5', door: C.deep });
    for (const [x, z0, z1] of [[-47.8, 18.2, 22.2], [-37.4, 18.2, 22.2], [-38.4, 13, 14.6]]) M.box(x - 0.1, 1, z0, x + 0.1, 7.4, z1, WH, it('LockerEnd')).box(x - 0.15, 4.4, z0, x + 0.15, 4.8, z1, C.accent, it('LockerEnd'));
    // открытая ячейка, вещи на полу
    M.bx(-34.6, 0, 26.3, 4, 8.2, 2.2, '#cfc4f5', { n: 'OpenLocker' }).bx(-34.6, 0.7, 25.3, 3.2, 3.2, 0.4, NIGHT, B('LockerInside')).bx(-34.6, 4.4, 25.3, 3.2, 3.2, 0.3, C.deep, B('LockerDoor')); M.part('b', [-36.3, 2.3, 24.2], [0.2, 3.2, 2.2], C.accent, { ...B('LockerDoor'), r: [0, 6, 0] }); flat(-34.2, 0, 22.8, 200, { w: 2.2, h: 1.3, c: C.accent }); bag(-31.4, 0, 18.4, 250, { c: WH, h: 2.4 });
    M.hatch('u', -33, 0.05, 19.4, 7, 2.4, { c: WH, step: 1.6 }); M.text('w', -28.54, 6.8, 17, 6, 4, '24H', WH); M.text('e', -51.46, 7, 23, 6, 3.4, 'A-52', WH); M.console(-30, 0, 14.2, 0, { w: 2.7, screen: DIM, i: 0 }); M.wiring('s', 12.5, -44, 9.6, { l: 13, c: [WH, C.accent, C.dark] }); M.drain(-40, 0, 24.4, 0, { l: 6 });
  });
  M.in('Baggage', () => {
    // лента через сканер, вторая — на погрузку
    belt(-51, 0, -13, 0, { l: 31 }); M.box(-49.4, 0, -16, -42.6, 8.4, -14.8, WH, { n: 'Scanner' }).box(-49.4, 0, -11.2, -42.6, 8.4, -10, WH, { n: 'Scanner' }).box(-49.4, 5.6, -14.8, -42.6, 8.4, -11.2, WH, { n: 'Scanner' }); for (const x of [-49.5, -42.5]) M.box(x - 0.1, 0, -16.15, x + 0.1, 8.5, -14.6, C.main, B('ScannerRim')).box(x - 0.1, 0, -11.4, x + 0.1, 8.5, -9.85, C.main, B('ScannerRim')).box(x - 0.1, 5.4, -14.6, x + 0.1, 8.5, -11.4, C.main, B('ScannerRim')).box(x - 0.05, 2.6, -14.7, x + 0.05, 5.5, -11.3, NIGHT, it('ScannerCurtain', { t: 0.15 })); M.box(-48.6, 8.4, -15.6, -43.4, 8.8, -10.4, C.dark, B('ScannerTop')).box(-48, 3.4, -9.98, -44, 6.4, -9.84, C.accent, lit('MonitorGlow')); M.mark('s', -46, 4.9, -9.8, { w: 3.2, h: 2, s: 'X-RAY', v: 4 });
    [[-63, C.main], [-59.4, C.accent, 1.4], [-55.6, WH], [-52.4, C.mid, 1.3], [-39.6, C.main, 1.3], [-37, WH]].forEach(([x, c, h], i) => flat(x, 2.62, -13 + (i % 2 ? 0.2 : -0.15), i * 17 - 30, { c, h: h || 1 }));
    belt(-55.4, 0, 7.4, 0, { l: 15, c: C.accent }); flat(-60.6, 2.62, 7.4, 12, { c: WH }); flat(-57, 2.62, 7.3, -20, { c: C.main, h: 1.4 }); flat(-51, 2.62, 7.5, 5, { c: C.mid });
    // тележки и контейнер — укрытия
    M.container(-40.6, 0, 0.6, 90, { l: 9, h: 7.4, d: 5.6, n: 'B4', hatch: false }); M.cart(-63, 0, -3.4, 0, { load: false }); for (const [q, c] of [[-1.2, C.main], [0.6, WH], [2, C.accent]]) bag(-63 + q, 1.1, -3.4, 0, { c, w: 1.4, h: 2.4 }); M.cart(-70, 0, -14.6, 90, {}); M.crate(-42.4, 0, 9.6, 180, { w: 4.4, h: 4, n: '46' });
    // стена с жёлобом и пост оператора
    M.console(-30.6, 0, -9.6, 270, { w: 6, screen: C.accent, i: 0.3 }); M.screen('w', -28.5, -9.6, 6, { w: 6, h: 3.2, v: 2 }); M.chair(-33.6, 0, -9.6, 90, { c: C.accent }); M.bay('s', -21.5, -50, 4.6, { w: 10, h: 5, c: C.main, v: 2 }); M.ebox('s', -21.5, -57.6, 4.6, { up: 3.8, s: 'B2' }).ebox('s', -21.5, -60.6, 4.6, { up: 3.8, led: C.main }); M.mark('s', -42, 6.6, -21.47, { w: 5, h: 2, s: 'BAG-38', v: 3 }); M.text('n', -51, 7.6, 11.46, 16, 4.4, 'BAGGAGE', C.dark, { f: 'wide' });
    for (const [a, b] of [[-72, -54], [-50, -32]]) { M.lamp((a + b) / 2, 11.98, -17.6, 'x', 16, '#fff4e6', 1.05); M.lamp((a + b) / 2, 11.98, 9.4, 'x', 16, '#fff4e6', 0.95); } for (const z of [-4.6, 4.6]) { M.box(-75, 10.28, z - 0.2, -29, 10.44, z + 0.2, '#ffffff', lit('BeamGlow')); M.light([-72, 9.8, z], [-32, 9.8, z], WARM, 1, 18); }
    M.duct(-52, 9.6, -19.8, 0, { l: 46, h: 1.6, w: 2.4 }); M.paint(-75, -7, -70, 7, 0, C.dark); M.hatch('u', -72.6, 0.07, 0, 4.6, 13, { c: C.accent, step: 2.4 }); M.tyres(-66, 0, 1.8, 90, { l: 14 }); M.drain(-46, 0, 4.6, 0, { l: 7 });
  });
  M.in('StairW', () => {
    board('w', -52.5, 37.5, 2.8, 4.8, 5.6, [2, 1, 0].flatMap((n, i) => [...(n ? [] : [{ t: 'rect', x: 0, y: 3.2, w: 4, h: 1.6, c: C.main }]), { t: 'text', x: 0.2, y: 0.2 + i * 1.6, w: 1, h: 1.2, s: String(n + 1), c: n ? C.main : '#ffffff', f: 'mono', al: 'left' }, { t: 'text', x: 1.25, y: 0.42 + i * 1.6, w: 2.65, h: 0.76, s: ['STATION', 'PLATFORM', 'CONTROL'][n], c: n ? C.dark : '#ffffff', f: 'mono', al: 'left' }]));
    for (const [k, b] of [['1', 0], ['2', 14], ['3', 28]]) M.text('w', -52.54, b + 6.6, 32.4, 5, 6, k, C.main); M.text('w', -52.54, 37.7, 45.2, 7, 2.6, 'ROOF', C.accent); M.risers('e', -75.5, 31, 0, { h: 40, n: 2, r: 0.32, c: [C.main, C.mid] }); M.extinguisher('n', 49.5, -61.4); M.ebox('s', 28.5, -61.6, 3.4, { up: 8, s: 'W' });
    M.crate(-73, 0, 46.6, 90, { w: 4, h: 3.2, n: '' }); M.softcase(-73, 0, 31.4, 90, { w: 5, h: 3 }); for (const b of [14, 28]) M.box(-59.3, b - 1.6, 28.6, -58.9, b - 0.8, 49.4, C.main, it('LandingEdge')); for (const b of [2, 16, 30]) M.box(-75.5, b, 43.8, -75.2, b + 7, 44.6, WARM, lit('StairGlow'));
  });
  M.in('Post', () => {
    // ячейки для писем: рама и ряды отделений
    M.box(-74.6, 0, 25, -60.4, 8.6, 27.5, WH, { n: 'PostWall' }).box(-74.8, 8.6, 24.8, -60.2, 9, 27.5, C.dark, B('PostTop')); for (let i = 0; i < 7; i++) for (let j = 0; j < 3; j++) if ((i * 3 + j) % 7 !== 2) M.box(-74.2 + i * 1.98, 2.6 + j * 1.9, 24.92, -72.5 + i * 1.98, 4.2 + j * 1.9, 25.1, (i + j * 2) % 5 === 1 ? C.main : (i + j) % 6 === 4 ? C.accent : '#6f6b7b', it('PostSlot')); M.box(-74.4, 0.6, 24.9, -60.6, 2.2, 25.06, C.graph, it('PostKick'));
    M.table(-63.4, 0, 19.4, 0, { w: 9, d: 4 }); M.bx(-65.6, 3, 19.2, 2, 1.4, 1.8, '#cdb08a', B('Parcel')).bx(-63, 3, 20, 1.6, 0.9, 1.4, WH, B('Parcel')).bx(-60.6, 3, 19, 1.4, 1.7, 1.4, '#cdb08a', B('Parcel')).bx(-65.6, 3.5, 20.12, 0.7, 0.5, 0.06, C.main, it('Stamp')); M.chair(-64, 0, 16.4, 0, { c: C.accent });
    M.stack(-57, 0, 14.4, 0, { w: 4.4, d: 3, n: 4, c: C.main }); M.cart(-73.2, 0, 14.6, 0, { l: 4, load: false, c: C.accent }); M.screen('s', 12.5, -62.4, 5.4, { w: 5, h: 3, v: 1, c: C.accent }); M.text('w', -52.54, 7, 23.6, 6, 3.6, 'P-5', C.dark); M.raft(-64, 12, 16, { w: 14, d: 4 }); M.paint(-75.4, 19, -68.6, 21, 0, C.main); M.vent('e', -75.5, 25.6, 9.2, { w: 3, h: 1.6 });
  });
  M.in('Workshop', () => {
    // кузовная секция на стапелях: торец открыт, видны шпангоуты
    M.at(61, 0, -9.4, 0, () => {
      for (const x of [-5, 0, 5]) for (const k of [-1, 1]) M.bx(x, 0, k * 2.8, 1, 1.8, 1.2, C.accent, { n: 'Trestle' }); M.box(-7, 1.8, -4, 7, 2.5, 4, C.graph, { n: 'ShellFloor' });
      for (const k of [-1, 1]) { M.box(-7, 2.5, k * 3.6, 7, 5.2, k * 4, C.main, { n: 'Shell' }).box(-7, 8.4, k * 3.6, 7, 9.2, k * 4, WH, { n: 'Shell' }); for (const x of [-6.75, -2.3, 2.3, 6.75]) M.box(x - 0.25, 5.2, k * 3.6, x + 0.25, 8.4, k * 4, WH, { n: 'Shell' }); M.box(-2.05, 5.2, k * 3.74, 2.05, 8.4, k * 3.88, C.glass, { n: 'ShellGlass', m: 'Glass', t: 0.6, sh: false }); M.box(-6.5, 5.2, k * 3.74, -2.55, 8.4, k * 3.9, C.mid, { n: 'ShellBlank' }); }
      M.box(-7, 9.2, -4, 7, 9.8, 4, WH, { n: 'Shell' }); for (const x of [-3.5, 0, 3.5]) M.box(x - 0.15, 8.8, -3.6, x + 0.15, 9.25, 3.6, C.dark, it('ShellRib')); M.box(6.6, 2.5, -3.6, 6.9, 9.2, 3.6, C.graph, { n: 'ShellBulkhead' }); M.text('s', 4.4, 3.8, 4.03, 4, 2, '41', WH).text('n', 4.4, 3.8, -4.03, 4, 2, '41', WH);
    });
    // тележка под козловым подъёмником
    bogie(39, 0, -5, 0); for (const k of [-1, 1]) M.bx(39 + k * 5.6, 0, -5, 0.8, 9, 0.8, C.accent, { n: 'HoistPost' }).bx(39 + k * 5.6, 0, -5, 1.2, 0.5, 5.4, C.dark, { n: 'HoistFoot' }); M.bx(39, 9, -5, 12.4, 0.9, 1, C.accent, B('HoistBeam')).bx(39, 7.9, -5, 1.6, 1.1, 1.2, C.dark, B('Hoist')).cyl('y', 39, 5.7, -5, 0.12, 4.6, C.dark, it('HoistChain')).bx(39, 3.2, -5, 3, 0.4, 0.6, C.accent, it('HoistHook')); M.zone(31.6, -9.6, 46.4, -0.4, 0, {});
    // верстак и щит с инструментом
    M.cabinet(45.4, 0, -20, 0, { w: 9, c: C.main }).trinkets(43.6, 3.4, -20, 0, { w: 4, n: 3 }); M.bx(48, 3.4, -20, 1.4, 1, 1.4, C.accent, B('Vise')).bx(48, 4.4, -20, 0.5, 0.4, 2, C.mid, B('Vise')); board('s', -21.5, 45.4, 4.8, 9, 4.2, null, { c: C.graph, trim: C.dark }); M.on('s', -21.5, 45.4, 4.8, () => { [[-3.4, 2.4, C.accent], [-2.2, 1.8, WH], [-1.2, 2.6, WH], [2.8, 1.6, C.main], [3.5, 2.2, WH]].forEach(([q, h, c]) => M.bx(q, 3.4 - h, 0.34, 0.34, h, 0.2, c, B('Tool')).bx(q, 3.3, 0.36, 0.9, 0.4, 0.24, C.mid, B('Tool'))); M.cyl('z', 0.8, 2.2, 0.34, 1, 0.2, C.main, B('Tool')).cyl('z', 0.8, 2.2, 0.4, 0.55, 0.2, C.graph, B('Tool')); });
    // колёсные пары, баллоны, стеллаж
    for (const x of [66.6, 70]) { M.cyl('z', x, 1.5, 8.4, 0.34, 5, C.mid, { n: 'Axle' }); for (const [z, q] of [[6.6, 1], [10.2, -1]]) M.cyl('z', x, 1.5, z, 1.32, 0.5, '#a7a4b2', B('Wheel')).cyl('z', x, 1.5, z + q * 0.3, 1.5, 0.18, C.graph, { n: 'WheelFlange' }).cyl('z', x, 1.5, z - q * 0.3, 0.55, 0.14, C.accent, it('Hub')); } M.box(64.6, 0, 7.8, 72, 0.4, 9, C.dark, it('WheelRack')); M.shelf(48, 0, 9.8, 180, { w: 9, h: 8 }); M.bottles(33.4, 0, 10.8, 180, { n: 3 }); M.crate(30.8, 0, 5.2, 90, { w: 4, h: 3.4, n: 'K2' }); M.spool(73, 0, -19, 0, { r: 1.7, w: 2.2 });
    M.console(54.9, 0, 9.9, 180, { w: 3.6, screen: C.accent, i: 0 });
    for (const x of [40, 64]) { M.lamp(x, 11.98, -16.4, 'x', 18, '#fff4e6', 1.15, null, 'pendant'); M.lamp(x, 11.98, 9, 'x', 18, '#fff4e6', 1.05, null, 'pendant'); } for (const z of [-4.6, 4.6]) { M.box(29, 10.28, z - 0.2, 75, 10.44, z + 0.2, '#ffffff', lit('BeamGlow')); M.light([32, 9.8, z], [72, 9.8, z], WARM, 1, 18); }
    M.text('e', 28.54, 7.6, 2, 13, 4.4, 'BOGIE', C.dark, { f: 'wide' }); M.risers('w', 75.5, -12, 0, { c: [C.main, WH, C.accent] }).ebox('w', 75.5, -15.4, 4, { up: 4.4, s: 'W4' }).hose('w', 75.5, 9.6, 4, { c: C.accent }); M.extinguisher('n', 11.5, 65); M.paint(70, -7, 75, 7, 0, C.dark); M.hatch('u', 72.6, 0.07, 0, 4.6, 13, { c: C.accent, step: 2.4 }); M.floorcable([[44, -5], [50, -5], [50, -18]], 0); M.drain(39, 0, 5, 0, { l: 12 }); M.tyres(66, 0, 1.6, 90, { l: 12 }); M.wear(56, 0, -17.4, 0, { w: 9, d: 4 });
  });
  M.in('Security', () => {
    // пост: пульт под стеной экранов
    M.console(43.4, 0, 25.4, 180, { w: 9, screen: C.accent, i: 0.3 }); for (const [x, v, c] of [[40, 0, C.main], [46.8, 2, C.accent]]) M.screen('n', 27.5, x, 5.6, { w: 6.2, h: 3.6, v, c }); M.chair(43.4, 0, 21.6, 0, { c: C.accent }); M.podium(37.4, 23.4, 47.6, 27.4, 0, { c: C.graph, edge: C.accent });
    M.partition(37.6, 0, 20.8, 90, { l: 7, h: 7.4, c: C.main, s: 'POST 2' }); M.lockers(47.4, 0, 13.9, 0, { n: 2, w: 2.8, h: 8, c: C.mid, door: C.accent, k: 2 }); M.crate(46, 0, 18.6, 90, { w: 4.4, h: 4, n: 'S1' }); M.text('w', 51.46, 9.5, 17.5, 6.4, 3.2, 'S-2', C.accent); M.table(30, 0, 22, 90, { w: 5, d: 2.4 }).trinkets(30, 3, 22, 90, { w: 4, n: 3 });
    M.raft(40, 12, 24.4, { w: 14, d: 4, c: C.dark }); M.ebox('e', 28.5, 24, 9.2, { w: 2, h: 1.6 }); M.hatch('u', 40, 0.05, 14.8, 7, 3, { c: C.accent, step: 1.6 });
  });
  M.in('Arcade', () => {
    [30, 33.2, 36.4].forEach((z, i) => { game(58.7, 0, z, 270, i % 2 ? C.accent : C.main, i); game(61.3, 0, z, 90, i % 2 ? C.main : C.accent, i + 1); }); M.bx(60, 0, 28.2, 5.4, 7.6, 0.5, C.graph, { n: 'GameWall' }).bx(60, 0, 38.2, 5.4, 7.6, 0.5, C.graph, { n: 'GameWall' }); for (const [z, k] of [[27.92, 0], [38.48, 1]]) for (const q of [3.5, 5.9]) M.bx(60, q, z, 4.6, 0.16, 0.1, k ? C.accent : C.main, lit('GameLine')); M.box(57.2, 7.6, 27.8, 62.8, 8.2, 38.6, C.deep, { n: 'GameRoof' }).box(57.1, 7.7, 27.7, 57.25, 8.1, 38.7, C.accent, lit('GameLine')).box(62.75, 7.7, 27.7, 62.9, 8.1, 38.7, C.main, lit('GameLine'));
    // аэрохоккей и призовой автомат
    M.bx(64, 0.9, 20.4, 9, 2.1, 5, C.main, { n: 'AirHockey' }).bx(64, 0, 20.4, 7.6, 0.9, 3.6, NIGHT, { n: 'AirHockeyBase' }).bx(64, 2.98, 20.4, 8.2, 0.12, 4.2, '#e9e2ff', lit('MonitorGlow')).bx(64, 3.02, 20.4, 0.16, 0.12, 4.2, C.accent, it('AirLine')).cyl('y', 62, 3.2, 21, 0.45, 0.3, C.accent, it('Mallet')).cyl('y', 65.6, 3.2, 19.8, 0.45, 0.3, C.accent, it('Mallet')); M.light([62, 4.6, 20.4], [66, 4.6, 20.4], DIM, 1, 14);
    M.bx(55, 0, 47, 4.4, 2.8, 4, C.accent, { n: 'PrizeBase' }).bx(55, 2.8, 47, 4, 4.4, 3.6, C.glass, { n: 'PrizeGlass', m: 'Glass', t: 0.55, sh: false }).bx(55, 7.2, 47, 4.4, 1, 4, C.accent, { n: 'PrizeTop' }); for (const [q, w, c] of [[-1, -0.6, C.main], [0.4, 0.3, WH], [1, -0.9, C.accent], [-0.3, 0.9, WH]]) M.ball(55 + q, 3.4, 47 + w, 0.7, c, B('Prize')); M.cyl('y', 55, 6.4, 47, 0.08, 1.6, C.mid, it('Claw')); M.dispenser(59.8, 0, 47.9, 180, { w: 3.8, i: 0.5, c: C.main, glow: DIM, s: 'COIN' }); M.bench(63.6, 0, 48, 180, { w: 3.4, c: C.accent });
    for (const [z0, z1, c] of [[28.4, 36.4, C.accent], [43.8, 49.2, C.main]]) M.box(52.5, 8.6, z0, 52.72, 8.9, z1, c, lit('WallLine')); M.neon(53, 11.75, 13, 53.3, 12, 49, C.main, 0); M.neon(66, 11.75, 13, 66.3, 12, 25.6, C.accent, 0); M.light([54, 10, 28], [54, 10, 48], C.main, 1.8, 20); M.light([57, 10, 14], [73, 10, 14], C.accent, 1.1, 18); M.light([64, 8, 28], [64, 8, 46], '#ff9b45', 0.9, 16);
    M.text('e', 52.56, 6.2, 32, 8, 3.4, 'PLAY', C.accent, { f: 'wide' }); for (const [f, z] of [['n', 27.93], ['s', 38.47]]) M.text(f, 60, 4.8, z, 4.6, 1.8, 'GAME', C.accent, { f: 'wide' }); M.checker('u', 56.4, 0.05, 17.6, 6.7, 6.7, 5, C.main); M.text('n', 71, 8, 49.46, 6, 5, '2', C.main); M.wedge(67.7, 0, 23.8, 74.3, 13, 42.9, '-z', '#3b3553', { n: 'StairBody', col: false }); M.mark('n', 71, 7.2, 23.76, { w: 5.6, h: 2, s: 'TRACK E', v: 2, c: C.accent }); M.box(68, 5.2, 23.7, 74, 5.45, 23.9, C.accent, lit('WallLine'));
  });
  M.in('Battery', () => {
    cells(-69.6, 0, -35, 0, { n: 4 }); cells(-49.6, 0, -41.6, 0, { n: 4 }); cells(-52, 0, -31.2, 0, { n: 5 }); for (const [z, l, x] of [[-35, 34, -58], [-31.2, 20, -52]]) M.tray(x, 12, z, 0, { l, drop: 0.9, c: [C.dark, WH, C.main] });
    // зарядная стойка у ворот, тягач на зарядке
    M.at(-71, 0, -46, 45, () => { M.bx(0, 0, 0, 4, 7, 2.2, WH, { n: 'Charger' }).bx(0, 0, 0, 4.2, 0.6, 2.4, C.dark, it('ChargerBase')).bx(0, 4.2, 1.1, 2.6, 1.8, 0.12, C.main, lit('MonitorGlow')).bx(0, 2, 1.15, 1.2, 1.4, 0.4, C.dark, it('ChargerPlug')); }); M.cart(-66.4, 0, -44, 60, { load: false, c: C.dark }); M.pipe([[-69.6, 2.6, -45], [-69.6, 0.2, -45], [-68, 0.2, -45]], 0.16, C.dark, it('ChargeCable'));
    M.text('e', -75.46, 7.6, -28.2, 9.8, 4, 'CELL', '#7a3a10', { f: 'wide' }); M.mark('n', -54, 7, -22.53, { w: 6, h: 2.4, s: '600 V', v: 4, c: '#5a2708' }); M.extinguisher('n', -22.5, -61.4).ebox('n', -22.5, -46, 3.6, { up: 4.8, s: 'B1' }).ebox('n', -22.5, -43, 3.6, { up: 4.8, led: C.main }); M.hatch('u', -60, 0.05, -46.6, 11, 4, { c: C.dark, step: 2 }); M.drain(-59.4, 0, -36.4, 90, { l: 9 }); M.hose('w', -40.5, -28, 4, { c: WH }); M.drum(-42.4, 0, -47.6, { c: WH }).drum(-45, 0, -48, { c: C.dark }); M.wear(-60, 0, -25.6, 0, { w: 8, d: 4 });
  });
  M.in('Vent', () => {
    for (const x of [-34, -23.6]) { M.bx(x, 0.8, -49.1, 9.4, 9.4, 0.7, '#6a6775', B('FanFrame')).cyl('z', x, 5.5, -48.4, 4, 1.2, C.dark, { n: 'FanHousing' }).cyl('z', x, 5.5, -47.7, 3.4, 0.2, x < -30 ? C.main : C.accent, B('Fan')).cyl('z', x, 5.5, -47.5, 0.9, 0.7, C.dark, B('FanHub')); for (const a of [0, 60, 120]) M.part('b', [x, 5.5, -47.54], [6.4, 0.7, 0.14], C.dark, it('FanBlade', { r: [0, 0, a] })); }
    // приточная установка в центре: секции, дверцы, короб к потолку
    M.bx(-28.4, 7.34, -35, 9.4, 0.12, 5.4, C.mid, it('AirLid')).bx(-28.4, 0.5, -35, 10, 6.6, 6, WH, { n: 'AirUnit' }).bx(-28.4, 0, -35, 9.4, 0.5, 5.4, C.dark, { n: 'AirBase' }).bx(-28.4, 7.1, -35, 10.2, 0.3, 6.2, C.dark, B('AirTop')).bx(-25.2, 7.4, -35, 3.2, 4.6, 3.4, C.mid, { n: 'AirDuct' }).bx(-25.2, 8.6, -35, 3.5, 0.4, 3.7, C.dark, it('DuctRing')); for (const k of [1, -1]) { for (const q of [-3.1, 0, 3.1]) M.bx(-28.4 + q, 1.1, -35 + k * 3, 2.7, 5.2, 0.16, q ? '#c9c5d3' : C.main, it('AirDoor')).bx(-28.4 + q + 0.9, 3.2, -35 + k * 3.1, 0.2, 0.9, 0.2, C.dark, it('Handle')); } M.text('s', -28.4, 5.2, -31.9, 2.4, 1.4, 'A3', WH);
    M.rack(-30.2, 0, -28.4, 0, { w: 3.6, h: 8, led: C.accent, c: C.graph }); M.duct(-28, 9, -26, 0, { l: 23, w: 2.8, h: 2.2, c: '#b9b5c4' }); M.risers('w', -16.5, -28, 0, { c: [C.main, WH, C.accent] }).ebox('w', -16.5, -31.6, 3.8, { up: 4.6, s: 'V1' }); M.vent('e', -39.5, -28, 4, { w: 6, h: 3.4 }); M.text('e', -39.46, 7.4, -44, 8, 4, 'AIR', C.dark, { f: 'wide' }); M.drain(-28, 0, -43.8, 0, { l: 10 }); M.crate(-18.6, 0, -47.4, 0, { w: 3.4, h: 3, n: '9' });
  });
  M.in('Staff', () => {
    // стол смены, кухня, диван, доска
    M.table(-1.4, 0, -36.6, 0, { w: 9, d: 4 }); for (const [x, z, a] of [[-3.6, -33.4, 180], [1.2, -33.2, 170], [-3.4, -39.8, 0], [1.6, -40.4, 20]]) M.chair(x, 0, z, a, { c: a % 180 ? C.accent : C.main }); M.trinkets(-1.4, 3, -36.6, 0, { w: 7, n: 4 });
    M.cabinet(1.6, 0, -23.9, 180, { w: 9, k: 1, c: WH }); M.bx(-1.4, 3.4, -23.8, 1.8, 1.7, 1.5, C.dark, B('CoffeeMaker')).bx(-1.4, 3.9, -24.6, 1.1, 0.7, 0.1, C.accent, lit('CoffeeGlow')).bx(3.4, 3.4, -23.9, 2.4, 0.1, 1.5, C.mid, it('Sink')).cyl('y', 3.4, 3.9, -23.1, 0.12, 1.1, C.dark, it('Tap')); M.wallshelf('n', -22.5, 1.6, 6.6, { w: 7 }); M.dispenser(8.6, 0, -24.2, 180, { i: 0, s: 'H2O', c: C.main, glow: '#efe8ff' });
    M.lockers(-14.3, 0, -31, 90, { n: 4, h: 8, k: 2 }); M.rbox(7.4, 0, -46.6, 11.4, 1.7, -37, 0.7, C.main, 'y', { n: 'Sofa' }); M.box(10, 1.7, -46.4, 11.4, 3.8, -37.2, C.main, { n: 'SofaBack' }); for (const z of [-44, -39.8]) M.box(7.6, 1.7, z - 1.9, 10, 2.1, z + 1.9, C.deep, B('Cushion')); M.paint(-7.4, -42.4, 5, -31, 0, C.graph, { m: 'Fabric' });
    route('w', 11.5, -41.8, 5.4, 8.4, 4.2); M.mark('e', -15.47, 9.8, -31, { w: 4.6, h: 1.4, s: 'CREW B', v: 1 }); M.raft(-1.4, 12, -36.6, { w: 13, d: 3.4 }); M.screen('s', -49.5, 9.6, 5.8, { w: 3.6, h: 2.6, v: 1 }); M.extinguisher('s', -49.5, -14.6); bag(-13.6, 0, -47.6, 30, { c: C.accent });
  });
  M.in('Toilets', () => {
    // кабинки вдоль западной стены, одна дверь распахнута
    for (const z of [-49.4, -45.7, -42, -38.3, -34.7]) M.box(12.5, 0.6, z - 0.15, 17.8, 7.4, z + 0.15, C.main, { n: 'Stall' }); M.box(17.5, 7, -49.5, 17.9, 7.5, -34.6, C.dark, B('StallRail')); [-47.5, -43.85, -40.15, -36.5].forEach((z, i) => { M.bx(17.7, 0, z - 1.8, 0.36, 7.4, 0.36, C.dark, it('StallPost')); if (i === 2) M.part('b', [18.9, 3.9, z - 1.5], [2.8, 6.2, 0.2], WH, { ...B('StallDoor'), r: [0, 18, 0] }); else M.box(17.6, 0.8, z - 1.6, 17.8, 7, z + 1.6, WH, { n: 'StallDoor' }).box(17.78, 3.6, z + 0.9, 17.95, 4, z + 1.3, i === 1 ? C.accent : C.main, lit('StallLed')); M.bx(14, 0, z, 1.8, 1.5, 1.5, '#ffffff', B('Toilet')).bx(13, 1.5, z, 0.7, 1.6, 1.7, '#ffffff', B('Toilet')); });
    // умывальники и зеркало
    M.box(25.4, 2.6, -38.6, 27.5, 3.1, -26.4, C.dark, { n: 'Vanity' }).box(26.6, 0, -38.4, 27.5, 2.6, -26.6, WH, { n: 'VanityBase' }).box(27.3, 4.4, -38.6, 27.48, 8.4, -26.4, '#b9b3d2', B('Mirror')).box(27.24, 4.4, -34.6, 27.4, 8.4, -34.4, C.dark, it('MirrorGap')).box(27.24, 4.4, -30.6, 27.4, 8.4, -30.4, C.dark, it('MirrorGap')).box(27.2, 4.2, -38.8, 27.5, 4.5, -26.2, C.dark, it('MirrorRim')).box(27.2, 8.4, -38.8, 27.5, 8.7, -26.2, '#ffffff', lit('MirrorGlow')); for (const z of [-36.4, -32.5, -28.6]) M.bx(26.3, 3.08, z, 1.4, 0.1, 2, '#ffffff', it('Basin')).bx(27, 3.1, z, 0.2, 0.9, 0.2, C.mid, it('Tap')).bx(26.7, 3.9, z, 0.7, 0.18, 0.2, C.mid, it('Tap'));
    M.partition(22.4, 0, -40.4, 0, { l: 6, h: 7, c: WH, s: 'WC' }); M.checker('u', 20.8, 0.05, -29.8, 6, 12, 4, '#b3aec2'); M.drain(21.4, 0, -46, 90, { l: 5, w: 1.2 }); M.mark('n', 16, 7.6, -22.53, { w: 3.6, h: 1.4, s: 'T-04', v: 1, c: C.dark }); M.bx(24.4, 0, -47.6, 1.8, 2.6, 1.8, C.main, { n: 'Bin' }).bx(24.4, 2.6, -47.6, 2, 0.3, 2, C.dark, it('BinLid')); M.cone(20.4, 0, -36, { c: C.accent });
  });
  M.in('Dock', () => {
    M.rover(39.6, 0, -36.4, 0, { n: '58' }); M.at(39.6, 0, -36.4, 0, () => M.box(5.9, 2.1, -1.8, 6.3, 2.8, 1.8, C.dark, it('BumperArm'))); M.container(69.6, 0, -40.6, 90, { l: 13, h: 7.6, d: 6.4, n: '642' }); M.stack(65, 0, -47, 0, { n: 4 }).stack(56, 0, -30, 0, { w: 5, d: 4, n: 4, c: C.accent }); M.crate(46.4, 0, -30.3, 0, { w: 5, h: 4, n: '81' }).crate(46.4, 4, -30.3, 8, { w: 3.8, h: 2.8, n: '82', c: C.main }); M.crate(32, 0, -27.4, 0, { w: 4, n: '83' }); M.shelf(47.4, 0, -24.2, 180, { w: 9, h: 8.6 });
    // таль на балке вдоль ворот
    M.girder(52, 12, -45.6, 0, { l: 47, h: 1.4 }); M.bx(58, 9.6, -45.6, 2.4, 1.2, 1.8, C.accent, B('Hoist')).cyl('y', 58, 8.6, -45.6, 0.14, 2, C.dark, it('HoistCable')).bx(58, 7.2, -45.6, 1.2, 0.6, 0.6, C.accent, it('HoistHook'));
    M.paint(45, -49.4, 63, -45, 0, C.dark); M.hatch('u', 54, 0.07, -47.2, 17, 4, { c: C.accent, step: 2.4 }); M.tyres(54, 0, -38, 0, { l: 13 }); M.text('e', 28.54, 7.8, -34, 11, 4.4, 'DOCK', C.dark, { f: 'wide' }); M.risers('w', 75.5, -25, 0, { c: [C.main, WH, C.dark] }).ebox('s', -49.5, 69.4, 4, { up: 4.4, s: 'D1' }).ebox('s', -49.5, 72.6, 4, { up: 4.4, led: C.main }); M.console(73.6, 0, -34.6, 270, { w: 4, screen: C.accent, i: 0 }); M.extinguisher('n', -22.5, 70.2); M.mark('n', 54, 7.6, -22.53, { w: 5, h: 2, s: 'CARGO', v: 0 }); M.drain(54, 0, -44, 0, { l: 16 }); M.cart(66.4, 0, -28.4, 20, {});
  });

  // ══ 2 ярус: сцены ══
  M.in('Hall', () => {
    // рёбра крыши и световой фонарь над путём
    for (const x of [-31.5, -21, -10.5, 0, 10.5, 21, 31.5]) { M.box(x - 0.6, 37.8, -27.5, x + 0.6, 40, 27.5, C.main, B('RoofRib')).box(x - 0.8, 37.6, -27.5, x + 0.8, 37.9, 27.5, C.dark, it('RoofRibCap')); for (const k of [-1, 1]) M.wedge(x - 0.6, 32.4, k > 0 ? 20 : -26.8, x + 0.6, 37.8, k > 0 ? 26.8 : -20, k > 0 ? '+z' : '-z', C.main, { flip: true, n: 'RoofRib', col: false }).box(x - 0.8, 26, k * 26.7, x + 0.8, 38, k * 27.55, C.main, B('RoofPost')).box(x - 1, 25.6, k * 26.5, x + 1, 26.5, k * 27.55, C.dark, it('RoofCorbel')); }
    for (const z of [-17, 17]) for (const [a, b, h] of [[-34.9, -19, [-31.5, -21]], [-12, 12, [-10.5, 10.5]], [28.6, 40.4, [31.5, 38.6]]]) { tube(a, z, b, z, 31); for (const x of h) M.box(x - 0.1, 31.4, z - 0.1, x + 0.1, x > 38 ? 39.98 : 37.7, z + 0.1, C.dark, it('Hanger')); } // полосы не режут балку-указатель и перила галереи
    // навесы вдоль края перрона на колоннах
    for (const k of [-1, 1]) for (const s of [-1, 1]) { for (const [a, b] of [[7.6, 8.2], [11.8, 12.4]]) M.box(s * 8, 24, k * a, s * 38, 24.7, k * b, WH, { n: 'PlatformRoof' }); for (const x of [8.3, 17, 30, 37.7]) M.box(s * (x - 0.3), 24, k * 8.2, s * (x + 0.3), 24.6, k * 11.8, WH, { n: 'PlatformRoof' }); M.box(s * 8, 24.3, k * 8.1, s * 38, 24.46, k * 11.9, C.glass, { n: 'PlatformGlass', m: 'Glass', t: 0.74, sh: false }).box(s * 8, 23.9, k * 7.45, s * 38, 24.8, k * 7.65, C.main, it('PlatformRoofEdge')).box(s * 10, 23.86, k * 11, s * 36, 24.02, k * 11.3, '#ffffff', lit('PlatformLamp')); [17, 30].forEach((x, i) => M.column(s * x, y, k * 8.6, { s: 2.4, h: 10, c: WH, band: C.main, n: `${(s < 0 ? 1 : 3) + i}` })); }
    for (const k of [-1, 1]) for (const [a, b] of [[-44, -5.8], [5.8, 44]]) M.paint(a, k > 0 ? 6.5 : -7.1, b, k > 0 ? 7.1 : -6.5, y, C.accent);
    // лестничный тамбур: спуск в вокзальный зал
    M.box(-0.9, y, -21, -0.3, 22.4, -11, C.main, { n: 'StairHouse' }); for (const z of [-20.75, -11.25]) { M.box(-0.3, y, z - 0.25, 14.2, 17.2, z + 0.25, WH, { n: 'StairHouse' }).box(-0.3, 17.2, z - 0.08, 13.7, 21.4, z + 0.08, C.glass, { n: 'StairGlass', m: 'Glass', t: 0.6, sh: false }).box(-0.3, 21.4, z - 0.25, 14.2, 22.4, z + 0.25, WH, { n: 'StairHouse' }); for (const x of [4.4, 9, 13.9]) M.box(x - 0.25, 17.2, z - 0.2, x + 0.25, 21.4, z + 0.2, C.dark, { n: 'StairPost' }); }
    M.box(-1.2, 22.4, -21.4, 14.8, 22.78, -10.6, C.dark, { n: 'StairRoof' }).box(-0.6, 22.7, -20.8, 14.2, 22.86, -11.2, PALE, it('StairTop')).box(1, 22.24, -16.4, 13, 22.42, -15.6, '#ffffff', lit('StairLamp')); num('w', -0.93, 18.4, -16, '38', WH, 8, 6); M.box(-0.9, y, -21.12, 14.2, y + 0.6, -20.9, C.dark, it('StairHouseFoot')).box(-0.3, y + 1.5, -21.08, 14.2, y + 2.2, -20.9, C.main, it('StairHouseLine')).box(4.65, 17.4, -21.02, 8.75, 21.2, -20.8, C.main, it('StairHouseSign'));
    M.decal('n', 6.7, 19.3, -21.05, 3.6, 3, [{ t: 'rect', x: 0.2, y: 0.78, w: 3.2, h: 0.24, c: '#ffffff' }, { t: 'rect', x: 0.1, y: 0.42, w: 1, h: 0.24, c: '#ffffff', rot: -45 }, { t: 'rect', x: 0.1, y: 1.1, w: 1, h: 0.24, c: '#ffffff', rot: 45 }, { t: 'text', x: 0, y: 1.9, w: 3.6, h: 1.1, s: 'HALL', c: '#ffffff', f: 'mono', al: 'center' }]); M.box(14.2, 21.3, -20.4, 14.5, 22.6, -11.6, C.main, it('StairSign')); M.text('e', 14.53, 21.95, -16, 8, 0.95, 'STATION HALL', '#ffffff', { f: 'wide' });
    // киоски, кресла, автоматы
    kiosk(-25.6, y, 17.6, 180, { s: 'NEWS', w: 10, d: 6.6 }); kiosk(26, y, 19, 180, { s: 'TEA', c: C.accent, w: 8.4, d: 6.8 }); kiosk(27.4, y, -19.6, 0, { s: 'MAPS', w: 8.4, back: false }); totem(9, y, 14.4, C.main, 'SALT'); totem(-12.4, y, 14, C.main, 'RIM'); lightbox(36.6, y, 16, 90, { s: 'T24' }); lightbox(36.4, y, -12.8, 270, { l: 7, c: C.accent, s: 'GAP', t: 'MIND THE STEP' }); lightbox(-36.5, y, 10.8, 90, { s: 'T38' }); totem(-29.6, y, -13, C.accent, 'SEA');
    seats(14.6, y, 25, 180, { n: 5, k: 1 }); seats(-14.6, y, 25, 180, { n: 5, k: 4 }); seats(20.6, y, -25.8, 0, { n: 4 }); bag(-7.6, y, 25.4, 200, { c: WH }); bag(8, y, 24.8, 160, { c: C.accent }); bag(9.8, y, 25.6, 180, { h: 2 }); M.dispenser(41.8, y, 15.4, 270, { c: C.accent, i: 0, s: 'SNACK', glow: '#ffe9cf' }).dispenser(41.8, y, -26, 270, { c: C.main, i: 0, s: 'H2O', glow: '#efe8ff' });
    M.cart(-9, y, -14.6, 90, { load: false }); for (const [q, c, h] of [[-1.4, C.main, 2.6], [0, WH, 2.2], [1.5, C.accent, 2.8]]) bag(-9, y + 1.1, -14.6 + q, 90, { c, h, w: 1.8 }); M.planter(-40.3, y, 24.8, 0, { l: 4.8, h: 3 }); M.planter(-4.6, y, 18.4, 0, { l: 9, w: 3, h: 3.8, leaf: '#7d8a5a' }); M.crate(-41, y, -13.2, 0, { w: 3.6, h: 3.4, n: 'P' });
    // балка-указатель поперёк зала: режет дальний взгляд из диспетчерской
    M.box(26, 30, -27.4, 27, 34.6, 27.4, C.dark, { n: 'CrossBeam' }).box(25.7, 29.7, -27.4, 27.3, 30.2, 27.4, C.main, B('CrossBeamRim')).box(25.7, 34.4, -27.4, 27.3, 34.9, 27.4, C.main, B('CrossBeamRim')); for (const z of [-18, -6, 6, 18]) M.box(26.2, 34.9, z - 0.3, 26.8, 40, z + 0.3, C.dark, it('Hanger')); M.text('w', 25.98, 32.3, 0, 26, 3.4, 'NORTH RIM', '#ffffff', { f: 'wide' }).text('w', 25.98, 32.3, -20, 7, 3.6, '38', C.accent).text('w', 25.98, 32.3, 20, 7, 3.6, 'T38', C.accent).text('e', 27.02, 32.3, 0, 26, 3.4, 'TRANSIT', '#ffffff', { f: 'wide' });
    // табло, часы, надписи
    tablo('e', -43.5, 0, 25.6, { w: 11, h: 2.2 }); tablo('w', 43.5, 0, 26.1, { w: 15, h: 3, rows: [['T24', 'OLD HARBOR', '18:05'], ['T12', 'SALT FLATS', '17:52']] }); clock('w', 43.5, 13.4, 27, 2.2); clock('e', -43.5, 13.4, 27, 2.2); for (const [f, z, k] of [['s', -27.46, 1], ['n', 27.46, -1]]) M.text(f, k * 5.25, 27.8, z, 8.6, 2, 'TRANSIT', C.graph, { f: 'wide' }).text(f, k * 15.75, 27.8, z, 5, 3.4, '38', C.main);
    num('u', 33, 14.05, 24, '1', C.graph, 5, 5); M.decal('u', 21, 14.05, -10.2, 4, 4, [{ t: 'text', x: 0, y: 0, w: 4, h: 4, s: '2', c: C.graph, f: 'mono', al: 'center' }], { yaw: 180 }); for (const k of [-1, 1]) for (const x of [-23, -11, 11, 23]) M.chevron('u', x, 14.06, k * 9, 2.2, C.accent, k > 0 ? 0 : 180, 2);
    M.wedge(-35.9, y, -27.4, -16.4, 27, -21.4, '-x', WH, { n: 'StairBody', col: false }); num('s', -31, 18.6, -21.36, '3', C.main, 6, 6); route('n', 27.5, -41, y + 3.4, 5, 3); route('s', -27.5, 24, y + 4.4, 7.4, 4); M.extinguisher('n', 27.5, -29.6, y + 1.6).extinguisher('s', -27.5, 13, y + 1.6); M.bay('s', -27.5, 3.4, y + 3.6, { w: 8, h: 5, v: 1 });
    for (const [x, z] of [[-22, 14], [18, 22], [-10, -9]]) M.wear(x, y, z, 0, { w: 9, d: 4, v: 1 }); for (const x of [-38, 40]) M.box(x - 0.7, 27.9, -12, x + 0.7, 28, -11, C.dark, it('GalleryPlate', { t: 1 }));
    // уроненный на путь чемодан
    M.at(3.2, 14, 3.4, 24, () => { M.part('b', [0, 0.5, 0], [2.6, 0.9, 1.8], C.accent, B('Bag')); M.part('b', [-1.6, 1, 0.2], [2.6, 0.3, 1.8], C.accent, { ...B('Bag'), r: [0, 0, -52] }); M.bx(0.2, 0.9, 0, 1.6, 0.3, 1.1, WH, it('Clothes')); });
  });
  for (const [g, s] of [['TunnelW', -1], ['TunnelE', 1]]) M.in(g, () => {
    for (const x of [51.6, 68]) { for (const k of [-1, 1]) M.box(s * x - 0.7, y, k * 10.7, s * x + 0.7, 26, k * 11.5, C.main, B('TunnelRing')).box(s * x - 0.2, 16, k * 10.6, s * x + 0.2, 24.6, k * 10.75, '#ffffff', lit('TunnelGlow')); M.box(s * x - 0.7, 24.8, -11.5, s * x + 0.7, 26, 11.5, C.main, B('TunnelRing')); }
    for (const x of [50, 60, 70]) tube(s * x, -8, s * x, 8, 25.62, WARM); M.wiring('s', -11.5, s * 60, y + 9.6, { l: 14, c: [C.accent, WH, C.dark] }); M.pipe([[s * 45, 23.4, 10.6], [s * 75.4, 23.4, 10.6]], 0.5, C.accent, B('Pipe', { flange: 10 })); for (const x of [47, 60, 72]) M.hanger(s * x, 23.4, 10.6, 26, { r: 0.5 });
    // светофор у портала
    M.on(s < 0 ? 'w' : 'e', s * 44.5, s * 9, y + 5, () => { M.bx(0, 0, 0.5, 1.6, 3.6, 0.9, C.dark, B('Signal')).cyl('z', 0, 2.6, 1, 0.5, 0.2, C.accent, lit('SignalLamp')).cyl('z', 0, 1.1, 1, 0.5, 0.2, C.graph, it('SignalLamp')); });
    M.text(s < 0 ? 's' : 'n', s * 47.6, 19.6, s * 11.46, 5, 3.6, s < 0 ? 'W' : 'E', C.accent); M.rail([[s * 76.4, s * 11], [s * 76.4, s * 6.5]], y, C.accent);
  });
  M.in('TunnelW', () => { M.crate(-52, 13.1, -2.2, 90, { w: 5, h: 4.6, n: 'W3' }); });
  M.in('TunnelE', () => {
    // путевая тележка с грузом на рельсах
    M.box(55.4, 13.4, -4, 64.6, 14.2, 4, C.accent, { n: 'RailCart' }); for (const x of [57, 63]) M.cyl('z', x, 13.4, 0, 0.55, 6.6, NIGHT, B('Wheel')); M.crate(57, 14.2, -2.4, 90, { w: 5, h: 4.4, n: '74' }).crate(62.2, 14.2, -0.6, 90, { w: 4.4, h: 3.2, c: C.main, tc: WH, n: '75' }); M.crate(50.6, y, 9.2, 180, { w: 4.2, h: 4, n: 'E3' }); M.drum(72.6, y, -10, { c: C.main, r: 0.9, h: 3 });
  });
  M.in('Switch', () => {
    // щитовая: два ряда стоек, лотки над ними
    racks(-64.6, y, -26.6, 0, { n: 4, both: true }); racks(-64.6, y, -36, 0, { n: 4, both: true, led: DIM }); for (const z of [-26.6, -36]) M.tray(-64.6, y + 12, z, 0, { l: 19, drop: 1.7, c: [C.accent, WH, C.main] });
    // мнемосхема пути на северной стене
    board('s', -49.5, -61, y + 3.8, 18, 5.6, [{ t: 'text', x: 0, y: 0, w: 7, h: 1, s: 'TRACK 38', c: C.accent, f: 'mono', al: 'left' }, { t: 'rect', x: 0.4, y: 2.6, w: 16.4, h: 0.26, c: '#ffffff' }, { t: 'rect', x: 4.4, y: 3.9, w: 8.4, h: 0.26, c: '#ffffff' }, { t: 'rect', x: 2.55, y: 3.1, w: 2.3, h: 0.24, c: '#ffffff', rot: 34 }, { t: 'rect', x: 12.4, y: 3.1, w: 2.3, h: 0.24, c: '#ffffff', rot: -34 }, ...[1, 5, 8.4, 12, 15.6].map((x, i) => ({ t: 'disc', x, y: 2.73, r: 0.42, c: i === 2 ? C.accent : C.main })), ...[6.4, 10.4].map((x) => ({ t: 'disc', x, y: 4.03, r: 0.36, c: C.main }))], { c: C.dark, trim: C.main });
    M.console(-65, y, -46.6, 0, { w: 8, screen: C.accent, i: 0.4 }).console(-56, y, -46.6, 0, { w: 8, screen: DIM, i: 0 }); M.chair(-65, y, -42.8, 180, { c: C.accent }).chair(-56, y, -42.6, 160);
    // стрелочный привод на раме, запасной рельс
    M.at(-50.6, y, -31, 90, () => { M.bx(0, 0, 0, 9, 0.5, 4, C.dark, { n: 'PointBase' }).bx(-1.6, 0.5, 0, 4.4, 2.6, 2.8, C.accent, { n: 'PointMotor' }).bx(-1.6, 3.1, 0, 4.6, 0.3, 3, C.dark, B('PointLid')).cyl('x', 2.4, 1.7, 0, 0.3, 4, C.mid, B('PointRod')); for (const k of [-1, 1]) M.bx(3.4, 0.5, k * 1.3, 2, 1.4, 0.4, C.mid, B('PointRail')); });
    M.at(-71, y, -18.4, 0, () => { M.bx(0, 0.4, 0, 4.4, 5, 3.4, C.main, { n: 'Transformer' }).bx(0, 0, 0, 4.8, 0.4, 3.8, C.dark, { n: 'TransformerBase' }).bx(0, 5.4, 0, 4.6, 0.3, 3.6, C.dark, B('TransformerLid')); for (let i = 0; i < 5; i++) M.bx(-1.8 + i * 0.9, 1, 1.8, 0.3, 3.6, 0.6, C.dark, B('TransformerFin')); for (const k of [-1.3, 0, 1.3]) M.cyl('y', k, 6.3, 0, 0.4, 1.4, '#ffffff', B('Insulator')).cyl('y', k, 9.5, 0, 0.14, 5, C.dark, it('Busbar')); });
    M.text('w', -44.54, y + 7, -31, 11, 4.4, 'SWITCH', C.accent, { f: 'wide' }); M.ebox('w', -44.5, -14.6, y + 3.6, { up: 4.8, s: 'SW' }).extinguisher('w', -44.5, -37.4, y + 1.6); M.plate(-52, y, -21, 0, { w: 5, d: 3 }); M.hatch('u', -64.6, y + 0.05, -31.4, 14, 2, { c: C.accent, step: 1.8 }); M.mark('n', -51.4, y + 7, -12.53, { w: 5, h: 2.2, s: '3 kV', v: 4, c: C.accent }); M.cone(-54, y, -36.6, { c: C.accent });
  });
  M.in('Crew', () => {
    M.rbox(-73, y, 21.6, -62, y + 1.7, 26.4, 0.9, PALE, 'y', { n: 'Sofa' }); M.box(-72.6, y + 1.7, 25, -62.4, y + 3.8, 26.4, PALE, { n: 'SofaBack' }); for (const x of [-70, -65]) M.box(x - 2.3, y + 1.7, 22, x + 2.3, y + 2.1, 24.9, x < -68 ? C.accent : C.graph, B('Cushion')); M.table(-67.4, y, 17.6, 0, { w: 6, h: 2, d: 3 }).trinkets(-67.4, y + 2, 17.6, 0, { w: 5, n: 3 }); M.paint(-73, 15.2, -62, 21, y, C.graph, { m: 'Fabric' });
    // форма смены на вешалке, шкафчики
    M.lockers(-51.6, y, 14, 0, { n: 4, h: 8, k: 2 }); M.on('n', 27.5, -49, y, () => { M.bx(0, 8, 0.7, 6.6, 0.24, 1.3, C.dark, B('HangerShelf')).bx(0, 7.4, 0.6, 6.4, 0.16, 0.16, C.mid, it('HangerBar')).bx(-3.2, 7.4, 0.6, 0.16, 0.7, 0.16, C.dark, it('HangerArm')).bx(3.2, 7.4, 0.6, 0.16, 0.7, 0.16, C.dark, it('HangerArm')); [C.main, C.graph, C.main].forEach((c, i) => { const q = (i - 1) * 2.1; M.bx(q, 3, 0.6, 1.6, 4.2, 0.6, c, B('Uniform')).bx(q, 5.5, 0.6, 2.1, 1.2, 0.5, c, B('Uniform')).bx(q, 6.7, 0.6, 0.5, 0.7, 0.2, C.dark, it('UniformHook')).bx(q, 4.6, 0.92, 0.2, 2, 0.06, C.accent, it('UniformStripe')).cyl('y', q, 8.45, 0.7, 0.55, 0.4, c, B('Cap')).bx(q, 8.24, 1.25, 0.9, 0.1, 0.5, C.dark, it('CapPeak')); }); });
    M.cabinet(-60, y, 26.1, 180, { w: 3, k: 1, c: WH }); M.bx(-60, y + 3.4, 26, 1.7, 1.8, 1.5, C.dark, B('CoffeeMaker')).bx(-60, y + 3.9, 25.2, 1, 0.7, 0.1, C.accent, lit('CoffeeGlow')); board('s', 12.5, -69, y + 4.4, 8, 4, [{ t: 'text', x: 0, y: 0, w: 4, h: 0.7, s: 'SHIFTS', c: C.dark, f: 'mono', al: 'left' }, { t: 'rect', x: 0, y: 0.86, w: 7.2, h: 0.1, c: C.dark }, ...['A', 'B', 'C'].flatMap((s, i) => [{ t: 'text', x: 0, y: 1.14 + i * 0.72, w: 0.6, h: 0.56, s, c: C.dark, f: 'mono', al: 'left' }, { t: 'rect', x: 1 + i * 1.7, y: 1.2 + i * 0.72, w: 2.4, h: 0.42, c: [C.main, C.accent, C.graph][i] }])]); M.mark('n', -66, y + 7.6, 27.46, { w: 6, h: 2.2, s: 'SHIFT 2', v: 1 }); M.screen('w', -44.5, 23.8, y + 4.6, { w: 4.6, h: 3, v: 1 }); M.raft(-62, y + 12, 24, { w: 18, d: 4 });
  });
  M.in('Office', () => {
    desk(-45.4, y, 37.4, 0, { c: C.accent }); desk(-45.4, y, 41, 180, {}); M.chair(-46.6, y, 40, 180); M.chair(-44.4, y, 34.2, 0, { c: C.accent }).chair(-44, y, 44.6, 160); M.partition(-45.4, y, 39.2, 0, { l: 7, h: 5, c: C.main });
    // стол совещаний у окна, схема линии
    M.rbox(-37.4, y, 38.4, -29, y + 2.7, 44, 1.6, C.main, 'y', { n: 'MeetingTable' }); M.rbox(-37.7, y + 2.7, 38.1, -28.7, y + 3, 44.3, 1.7, PALE, 'y', { n: 'MeetingTop' }); for (const [x, z, a] of [[-35, 36.2, 0], [-31.4, 36.2, 0], [-35, 46.4, 180], [-31, 46.8, 200]]) M.chair(x, y, z, a, { c: x < -34 ? C.main : C.accent }); M.box(-35.8, y + 3, 40, -31, y + 3.1, 42.6, WH, it('Plan')).box(-35.4, y + 3.1, 41.1, -31.4, y + 3.16, 41.4, C.main, it('PlanLine')).bx(-33.4, y + 3.1, 41.2, 0.9, 0.5, 0.9, C.accent, it('PlanModel'));
    route('s', 28.5, -43.4, y + 4, 11, 5.2); M.cabinet(-50.2, y, 32.1, 90, { w: 7, h: 5, c: '#c9c5d3', k: 4 }); M.planter(-26.4, y, 47.4, 90, { l: 4, w: 2.2 }); M.text('e', -51.46, y + 8, 34, 7, 1.8, 'ADMIN', C.main); M.screen('w', -24.5, 41, y + 4.6, { w: 6, h: 3.6 }); M.soffit(-51.5, 28.5, -24.5, 49.5, y + 12, { b: 2.4, h: 1 });
  });
  M.in('Waiting', () => {
    // два двойных ряда кресел, между ними кадка
    for (const [z, n] of [[26.4, 4], [35.8, 3]]) { seats(55.2, y, z, 90, { n, k: 0 }); seats(52.8, y, z, 270, { n, k: 1 }); } M.planter(54, y, 31.6, 0, { l: 4.6, w: 2.4, h: 2.4 });
    kiosk(50.4, y, 46.6, 180, { s: 'COFFEE', c: C.main, w: 8.4, back: false }); M.dispenser(46, y, 30.6, 90, { c: C.accent, i: 0, s: 'SNACK', glow: '#ffe9cf' }).dispenser(46, y, 35, 90, { c: WH, i: 0, s: 'H2O', glow: '#efe8ff' });
    tablo('s', 12.5, 50.6, y + 6.6, { w: 11.4, h: 3 }); clock('s', 12.5, 68, y + 6.6, 1.9); M.portal('s', 12.5, 60, y, { s: 'TRACK E', tc: '#ffffff' }); M.in('Hall', () => M.portal('w', 43.5, 22, y, { s: 'WAITING', tc: '#ffffff' }));
    for (const x of [48, 60, 72]) M.box(x - 0.5, y + 10.6, 12.5, x + 0.5, y + 12, 49.5, C.main, B('CeilRib')); M.podium(58, 43.6, 72, 49.3, y, { c: '#d3cfda' }); seats(61, y + 0.42, 46.4, 180, { n: 3 }); seats(68.4, y + 0.42, 46.4, 180, { n: 3, k: 0 }); M.bx(64.8, y + 0.42, 46.6, 1.8, 1.6, 1.8, C.dark, { n: 'SideTable' }).cyl('y', 64.8, y + 2.3, 46.6, 0.3, 0.6, C.accent, it('Cup'));
    bag(58, y, 38.8, 100, { c: C.accent }); bag(50.4, y, 28.6, 80, { c: WH }); num('u', 60, y + 0.05, 20.6, 'E', C.main, 6, 5); M.text('e', 44.54, y + 9, 32.8, 8, 1.5, 'WAITING', C.main, { f: 'wide' }); M.wear(50, y, 21.8, 90, { w: 7, d: 5 }); M.extinguisher('s', 12.5, 45.6, y + 1.6); M.risers('w', 75.5, 13.6, y, { h: 12, n: 2, c: [C.main, C.mid] });
  });
  M.in('Lost', () => {
    // стойка выдачи и стеллажи с забытыми вещами
    M.rbox(50, y, -23, 53, y + 3.5, -16.6, 0.9, C.main, 'y', { n: 'LostDesk' }); M.rbox(49.7, y + 3.5, -23.3, 53.3, y + 3.9, -16.3, 1, C.dark, 'y', { n: 'LostTop' }); M.monitor(51.4, y + 3.9, -21, 270).bx(51.6, y + 3.9, -18, 1.1, 0.9, 0.9, C.accent, it('Bell')); M.chair(55.4, y, -20, 270, { c: C.accent });
    for (const z of [-25.4, -14.6]) M.at(70, y, z, z < -20 ? 0 : 180, () => { for (const q of [-4.8, 0, 4.8]) M.bx(q, 0, 0, 0.4, 8.6, 3, C.main, { n: 'ShelfPost' }); for (const [q, n] of [[0.4, 0], [3.2, 1], [6, 2]]) { M.bx(0, q, 0, 10, 0.3, 3, C.dark, { n: 'ShelfDeck' }); [-3.6, -1.4, 1.4, 3.6].forEach((X, i) => { if ((i + n) % 4 !== 3) (i + n) % 2 ? flat(X, q + 0.3, 0.1, i * 7 - 9, { w: 1.8, h: 1 + (i % 2) * 0.5, d: 1.8, c: [C.accent, WH, C.mid][(i + n) % 3] }) : bag(X, q + 0.2, 0, i * 9, { w: 1.6, h: 1.9, d: 1, c: [C.main, WH, C.accent][(i + n) % 3] }); }); } });
    // велосипед без хозяина, зонты, каска
    M.at(48.4, y, -26.8, 90, () => { for (const k of [-1, 1]) M.cyl('x', 0, 1.35, k * 1.9, 1.35, 0.24, NIGHT, B('BikeWheel')).cyl('x', 0, 1.35, k * 1.9, 1.05, 0.26, '#77738a', it('BikeRim')); });
    M.cyl('y', 47, y + 1.3, -14.2, 0.8, 2.6, C.graph, { n: 'UmbrellaStand' }); for (const [q, w, c] of [[-0.3, 0.2, C.accent], [0.35, -0.1, WH], [0, -0.35, C.main]]) M.part('b', [47 + q, y + 3, -14.2 + w], [0.3, 3.6, 0.3], c, B('Umbrella', { r: [q * 20, 0, w * 24] }));
    M.crate(64, y, -20, 90, { w: 4.4, h: 4, n: '?' }); M.text('n', 51, y + 7, -12.53, 9.6, 2.4, 'LOST+FOUND', C.accent, { f: 'wide' }); M.mark('w', 75.47, y + 9.7, -20, { w: 3.4, h: 1, s: 'L-38', v: 1, c: WH }); M.raft(56, y + 12, -23, { w: 14, d: 4, c: C.graph }); M.paint(49, -27, 49.6, -13, y, C.accent); M.screen('s', -27.5, 52.6, y + 4.8, { w: 5, h: 3.2, v: 1, c: C.accent });
  });
  // ══ 3 ярус ══
  M.in('Control', () => {
    // посты у окна на перрон
    M.podium(-52.6, -1.6, -44.6, 26, Y, { h: 0.4, c: C.graph, edge: C.main }); for (const [z, c, i] of [[3, C.accent, 0.35], [12, DIM, 0], [21, C.accent, 0.35]]) { M.console(-46.6, Y + 0.4, z, 270, { w: 7.6, screen: c, i }); M.chair(-50.2, Y + 0.4, z + 0.6, 90, { c: c === DIM ? C.main : C.accent }); }
    // стол-макет линии: светящийся путь, станции, поезд
    M.rbox(-70, Y, 3, -58.6, Y + 2.8, 11, 1.8, C.graph, 'y', { n: 'LineTable' }); M.rbox(-69.4, Y + 2.8, 3.6, -59.2, Y + 3, 10.4, 1.4, NIGHT, 'y', B('LineTop')).rbox(-70.06, Y + 1, 2.94, -58.54, Y + 1.7, 11.06, 1.86, C.main, 'y', it('LineTableBand')); M.decal('u', -64.3, Y + 3.05, 7, 9.4, 6, [...[0, 1.55, 3.1, 4.65, 6.2, 7.75, 9.3].map((x) => ({ t: 'rect', x, y: 0, w: 0.08, h: 6, c: C.main })), ...[0, 1.48, 2.96, 4.44, 5.92].map((q) => ({ t: 'rect', x: 0, y: q, w: 9.4, h: 0.08, c: C.main })), ...[[0.4, 4.7, 2.3, 1], [5, 0.4, 2.4, 0.8], [6.5, 3.3, 2.5, 0.9]].map(([x, q, w, h]) => ({ t: 'rect', x, y: q, w, h, c: C.deep }))]); M.box(-69, Y + 3, 6.8, -59.6, Y + 3.12, 7.2, C.accent, lit('LineGlow')).box(-66.4, Y + 3, 4.4, -66, Y + 3.12, 6.8, DIM, lit('LineGlow')); for (const [x, z, h, c] of [[-68, 8.4, 0.9, WH], [-65, 8.6, 1.6, C.main], [-62.4, 5.2, 1.2, WH], [-60.6, 8.6, 0.7, C.main], [-66.2, 4.6, 0.6, WH]]) M.bx(x, Y + 3, z, 1.2, h, 1, c, B('LineModel')); M.bx(-63.4, Y + 3.1, 7, 1.8, 0.4, 0.5, '#ffffff', lit('LineTrain')); M.light([-67, Y + 4.6, 7], [-61, Y + 4.6, 7], C.accent, 1, 15); M.raft(-64.3, Y + 10, 7, { w: 12, d: 7, c: C.graph });
    // западная стена: посты у панорамы, экраны
    M.console(-79.6, Y, 14, 90, { w: 8, screen: DIM, i: 0.3 }).console(-79.6, Y, 0, 90, { w: 8, screen: C.accent, i: 0 }); M.chair(-76, Y, 14, 270).chair(-76.4, Y, 0.6, 250, { c: C.accent }); racks(-74, Y, 25.4, 180, { n: 3, h: 8 }); M.screen('s', -13.5, -56, Y + 3.4, { w: 11, h: 5, v: 2, c: C.main }).screen('n', 27.5, -65, Y + 4, { w: 7, h: 4, v: 0, c: C.accent });
    M.crate(-63, Y, 18.6, 0, { w: 4.4, h: 4, n: 'C1' }); // стена экранов делит комнату на два поста
    M.box(-57.4, Y, -6.2, -56.4, Y + 8, 22.6, C.graph, { n: 'MediaWall' }).box(-57.7, Y, -6.4, -56.1, Y + 0.6, 22.8, C.dark, it('MediaFoot')).box(-57.6, Y + 7.8, -6.4, -56.2, Y + 8.2, 22.8, C.main, it('MediaTop')); M.screen('w', -57.4, 3.4, Y + 2.2, { w: 10.4, h: 5, v: 2, c: C.accent }).screen('w', -57.4, 14.2, Y + 2.2, { w: 10.4, h: 5, v: 0, c: DIM, i: 0.6 }); M.text('e', -56.36, Y + 4.8, 8.6, 14, 4.6, 'T38', C.main);
    racks(-59.3, Y, -11.8, 0, { n: 1, h: 8, led: C.accent }); racks(-71.6, Y, -7.4, 90, { n: 3, h: 8, led: DIM }); M.mark('s', -76, Y + 6.4, -13.46, { w: 5, h: 2, s: 'COMMS', v: 2, c: C.accent }); M.extinguisher('n', 27.5, -49.6, Y + 1.6); num('u', -53.6, Y + 0.05, -8, '38', C.main, 7, 5);
  });
  M.in('Comms', () => {
    racks(-63, Y, -21.8, 0, { n: 4, h: 8, both: true, led: C.accent }); racks(-63, Y, -30, 0, { n: 4, h: 8, both: true, led: DIM }); for (const z of [-21.8, -30]) M.tray(-63, Y + 10, z, 0, { l: 17, drop: 1.2, c: [C.accent, WH, C.main] }); M.neon(-75.5, Y + 0.7, -37, -75.1, Y + 0.95, -15, C.main, 0); M.light([-73, Y + 2, -34], [-73, Y + 2, -18], C.main, 1.6, 16); M.light([-68, Y + 1, -26], [-58, Y + 1, -26], C.accent, 0.8, 12); M.box(-70, Y - 0.1, -26.1, -56, Y + 0.1, -25.7, C.accent, lit('FloorGlow'));
    desk(-48.6, Y, -35.4, 0, { w: 6, c: DIM }); M.chair(-49, Y, -32.4, 180, { c: C.accent }); M.text('w', -44.54, Y + 6, -31, 8, 3.6, 'COM', C.accent, { f: 'wide' }); M.rack(-50.6, Y, -21.2, 90, { h: 7.8, led: C.accent }); M.ebox('n', -14.5, -52, Y + 3.4, { up: 3, s: 'C2' }).ebox('n', -14.5, -55, Y + 3.4, { up: 3, led: C.main }); M.plate(-53, Y, -26, 90, { w: 4, d: 4, c: C.graph }); M.extinguisher('s', -37.5, -61, Y + 1.6);
  });

  // ══ фасады ══
  M.in('Facade', () => {
    // западный портал: пилоны держат диспетчерскую, между ними ворота и путь
    for (const [x0, x1, zz] of [[-82, -77, [-12.7, 12.7]], [77, 80.6, [-12.7, 12.7]]]) for (const z of zz) M.box(x0, 0, z - 1.2, x1, 27, z + 1.2, C.main, { n: 'Portal' }).box(x0 - 0.12, 0, z - 1.3, x1 + 0.1, 1.2, z + 1.3, C.dark, it('PortalFoot')); M.box(-82, 0, 25.4, -77, 27, 28, C.main, { n: 'Portal' }).box(-82.12, 0, 25.3, -76.9, 1.2, 28.1, C.dark, it('PortalFoot'));
    M.box(-82, 25.2, -11.5, -77, 27, 11.5, C.main, { n: 'Portal', col: false }); M.box(77, 25.2, -13.9, 80.6, 29.6, 13.9, C.main, { n: 'Portal' }); for (const [x0, x1] of [[-80.6, -78.4], [78, 79.8]]) M.box(x0, 25, -9, x1, 25.24, 9, '#ffffff', lit('PortalGlow'));
    M.text('w', -82.03, 26.1, 0, 13, 1.3, 'PLATFORM W', '#ffffff', { f: 'wide' }); M.text('e', 80.63, 27.4, 0, 20, 3, 'TRANSIT', '#ffffff', { f: 'wide' });
    M.box(-81.9, 26.4, 14, -77.1, 26.98, 25.4, C.dark, { n: 'Soffit', col: false }); M.neon(-80, 26.2, 15, -79.2, 26.42, 24.6, '#ffffff', 0); M.oriel('w', -83, 7, 30, { w: 38, h: 6.6, d: 0.9, c: C.dark });
    // номер станции на лестничной башне
    M.text('s', -64, 31, 51.05, 21, 17, '38', C.main); M.box(-75, 20.6, 51, -53, 21.4, 51.3, C.accent, it('TowerLine')); M.text('s', -64, 18.4, 51.05, 21, 3, 'TRANSIT', C.dark, { f: 'wide' }); M.hatch('s', -68.4, 7.4, 51.05, 11, 4.6, { c: C.dark, step: 2.2 }); M.sconce('s', 51, -55.6, 9.8);
    M.box(-52, 28, 50.6, -50.4, 44, 51.4, C.main, { n: 'TowerFin', col: false });
    // пояс между ярусами южного фасада
    M.panel('s', 51, -51.9, -25, 12.6, 15.4, C.dark, { d: 0.25 }); M.text('s', -44, 14, 51.28, 11, 1.7, 'SHOP / CAFE', C.light, { f: 'wide' }); M.barcode('s', -30, 14, 51.28, 7, 1.5, C.light); M.panel('s', 51, 25, 76.9, 12.6, 15, C.dark, { d: 0.25 }); M.hatch('s', 33, 13.8, 51.28, 12, 1.6, { c: C.accent, step: 1.6 });
    // главный вход: козырёк на наклонных опорах
    M.box(-15, 11.8, 61, 15, 13.2, 70, C.main, { n: 'Canopy' }).box(-15.2, 13.2, 60.9, 15.2, 13.5, 70.2, C.dark, B('CanopyCap')).box(-14.6, 13.4, 61.2, 14.6, 13.62, 69.6, C.main, it('CanopyTop')).box(-13, 11.6, 64, 13, 11.84, 65, '#ffffff', lit('CanopyGlow')).box(-13, 11.6, 67, 13, 11.84, 67.4, '#ffffff', lit('CanopyGlow')); for (const k of [-1, 1]) M.part('b', [k * 13.6, 5.9, 67.8], [1.1, 12.4, 1.6], C.dark, { r: [0, 0, k * 8], n: 'CanopyLeg' }).bx(k * 14.5, 0, 67.8, 2.6, 0.5, 2.8, C.dark, B('CanopyFoot')); M.light([-10, 11, 65], [10, 11, 65], WARM, 1.6, 18); M.text('u', 0, 13.65, 65.4, 22, 5.4, 'ENTRY', '#ffffff', { f: 'wide' }).text('s', 0, 12.5, 70.03, 20, 1.15, 'STATION 38', '#ffffff', { f: 'wide' });
    // крыша вестибюля: вывеска
    for (const x of [-15, -5, 5, 15]) M.bx(x, 28, 57.3, 0.6, 2.6, 0.6, C.dark, B('SignPost')); M.box(-17, 30.4, 57.2, 17, 35.6, 57.8, C.dark, { n: 'SignBoard', col: false }).box(-17.2, 35.5, 57, 17.2, 35.9, 58, C.main, it('SignCap')).box(-17, 30.2, 57.3, 17, 30.45, 57.9, '#ffffff', lit('SignGlow')); M.text('s', -4.4, 33, 57.83, 22, 3.4, 'TRANSIT', '#ffffff', { f: 'wide' }).text('s', 12, 33, 57.83, 7, 4, '38', C.accent).text('n', 0, 33, 57.17, 27, 2.8, 'RIDE NORTH', C.accent, { f: 'wide' });
    // зал ожидания: рама большого окна
    M.oriel('s', 51, 60, 15.4, { w: 26, h: 9.2, d: 1.3, c: C.main }); M.oriel('e', 77, 31, 16.4, { w: 32, h: 8.2, d: 1.1, c: C.dark }); M.text('s', 64, 6.4, 51.05, 18, 5.4, 'E-38', C.dark); M.hatch('s', 55.6, 3.7, 51.05, 5, 1.6, { c: C.dark, step: 1.4 });
    // восток: мастерская и зал автоматов
    M.text('e', 77.05, 7, -20.4, 8, 5.4, 'E-4', C.dark); M.text('e', 77.05, 7.4, 34, 9.6, 2.6, 'ARCADE', C.dark, { f: 'wide' }); M.canopy('e', 77, 18, 10.2, { w: 8, d: 3 }); M.risers('e', 77, 24.4, 0, { h: 15.6, c: [C.main, WH, C.accent] }).ebox('e', 77, 27.2, 4, { s: 'E4' }).vent('e', 77, 42.6, 6, { w: 7, h: 3 });
    // север: ворота, стояки, лестница на террасу
    M.text('n', -60, 12.6, -51.05, 14, 2.4, 'POWER', C.main, { f: 'wide' }); M.hatch('n', -72, 6, -51.05, 6, 6, { c: C.accent, step: 2 }); M.panel('n', -51, 65.3, 76.95, 2.75, 15.2, C.main, { d: 0.16 }); M.text('n', 71.1, 8.6, -51.19, 10, 7.4, 'D1', '#ffffff'); M.hatch('n', 38, 3.4, -51.05, 9, 1.6, { c: C.dark, step: 1.6 }); M.risers('n', -51, -41.4, 0, { h: 13.6, c: [C.main, WH, C.accent] }); for (const x of [-34, -24]) M.vent('n', -51, x, 3.6, { w: 7, h: 5 }); M.text('n', -29, 11, -51.05, 8, 1.8, 'AIR-38', C.dark); M.ebox('n', -51, 9.4, 4, { s: 'N2' }).canopy('n', -51, 4, 10.3, { w: 9.4, d: 3, c: WH }); M.text('n', -8.4, 12.7, -51.05, 12, 2.4, 'NORTH', '#ffffff', { f: 'wide' }); for (const x of [-16, 12]) M.box(x - 1.15, 0.1, -51.45, x + 1.15, 15.3, -50.9, C.main, B('BlockRib')); M.text('n', -60, 21.4, -51.05, 18, 6, 'SW-38', C.dark); M.canopy('n', -51, 54, 11.6, { w: 22, d: 5 });
    M.fins('n', -51, 20, 3, { w: 10, h: 8, n: 6 });
    // запад: почта, щитовая
    M.canopy('w', -77, 20, 10, { w: 8, d: 3 }); M.text('w', -77.05, 7.4, -35.6, 11, 4, 'CELL', C.dark, { f: 'wide' }); M.hatch('w', -77.05, 7.4, -45.6, 7, 4, { c: C.accent, step: 2 }); M.fins('w', -77, -33, 17.4, { w: 26, h: 5.6, n: 9, d: 1.3 }); M.risers('w', -77, -18, 0, { h: 26, n: 3, c: [C.main, WH, C.mid] }); M.vent('w', -77, -26, 3.4, { w: 4.6, h: 3 }); M.text('w', -77.05, 7, 45.6, 6, 6, '1', C.dark);
  });
  // ══ крыши и террасы ══
  M.in('Roof', () => {
    // фонарь над путём
    M.hole([-34, -3.6, 34, 3.6], 39, 42.5); for (const [a, b, c, d] of [[-35, -4.6, 35, -3.6], [-35, 3.6, 35, 4.6], [-35, -3.6, -34, 3.6], [34, -3.6, 35, 3.6]]) M.box(a, 40, b, c, 43.6, d, WH, { n: 'LanternBase' }).box(a - 0.1, 43.6, b - 0.1, c + 0.1, 44, d + 0.1, C.main, B('LanternRim')); M.box(-34, 43.4, -3.6, 34, 43.6, 3.6, C.glass, { n: 'Lantern', m: 'Glass', t: 0.6, sh: false }); for (let x = -28.33; x < 30; x += 11.33) M.box(x - 0.2, 43.3, -3.6, x + 0.2, 43.8, 3.6, C.dark, B('LanternBar'));
    M.hvac(-22, 42, -16, 0, { w: 12, d: 8, h: 4 }).hvac(18, 42, 16, 0, { w: 10, d: 7 }).hvac(30, 42, -15, 90, { c: C.main }); M.pipes(2, 42, -20, 0, { l: 26, n: 2 }); M.text('u', -12, 42.05, 15, 24, 11, '38', C.light); M.mast(38, 42, 22, { h: 22 });
    // диспетчерская
    M.dish(-66, 40, 18, 230, { r: 4 }); M.skylight(-64, 42, 39, 0, { w: 12, d: 8 }); M.hvac(-58, 40, -4, 0, { w: 9, d: 7 }); M.mast(-76, 40, -8, { h: 30 }); M.skylight(-64, 40, 7, 0, { w: 10, d: 6 });
    // выход на крышу: тарелка связи
    M.dish(-67, Y, -44, 205, { r: 3.6 }); M.crate(-49, Y, -45.6, 0, { w: 4.4, h: 4, n: 'R1' }); M.barrier(-57, Y, -46, 0, { l: 7 }); M.pipes(-73.6, Y, -44, 90, { l: 10, n: 2 }); M.hatch('u', -56, Y + 0.05, -40.6, 6, 3, { c: C.accent, step: 1.6 });
    // южная крыша
    M.skylight(0, Y, 47, 0, { w: 14, d: 9 }); M.hvac(-38, Y, 43, 0, { w: 10, d: 7 }).vent('w', -43, 43, Y + 1.7, { w: 4.4, h: 2.4 }).hvac(-14, Y, 35, 0, { w: 8, d: 6, c: C.main }); M.barrier(-26, Y, 34, 90, { l: 8 }).crate(14, Y, 36, 0, { w: 5, h: 4, n: 'R2' }).barrier(12, Y, 53, 0, { l: 7 }); M.text('u', -44, Y + 0.05, 34, 9, 5, 'ROOF', C.light); M.pipes(-34, Y, 48.6, 0, { l: 22, n: 2, c: [C.accent, WH] });
    M.hvac(62, Y, 28, 0, { w: 14, d: 9, h: 5 }).hvac(66, Y, -20, 0, { w: 9, d: 7, c: C.main }).skylight(54, Y, 40, 0, { w: 9, d: 6 }); M.htank(60, Y, 2, 0, { l: 14, r: 2.6, c: WH });
    // северная терраса
    M.hvac(-30, y, -40, 0, { w: 10, d: 7, h: 5 }).hvac(16, y, -42.6, 0, { w: 9, d: 6, h: 5, c: C.main }); M.container(3, y, -37, 0, { l: 12, h: 7, d: 6, n: '905', hatch: false }); M.barrier(-14, y, -40, 0, { l: 8 }); M.crate(-20, y, -48, 0, { w: 5, h: 4, n: 'T3' }).crate(-20.4, y + 4, -48, 6, { w: 3.8, h: 2.8, c: C.main, tc: WH, n: 'T4' }).barrier(44, y, -38, 90, { l: 9 }); M.crate(27, y, -46, 0, { w: 5, h: 4, n: 'T1' }).crate(68, y, -34, 0, { w: 5, h: 4, n: 'T2' }); M.skylight(56, y, -44, 0, { w: 12, d: 6 }); M.pipes(34, y, -48, 0, { l: 26, n: 3 }); M.hatch('u', -8, y + 0.05, -31, 7, 3, { c: C.accent, step: 1.6 }).hatch('u', 32, y + 0.05, -31, 7, 3, { c: C.accent, step: 1.6 }); M.text('u', 50, y + 0.05, -33, 9, 4, 'N', C.light); M.box(17.6, y, -33.4, 22.4, y + 8, -29, C.light, { n: 'VentShaft' }).box(17.4, y, -33.6, 22.6, y + 0.8, -29, C.dark, B('VentShaftFoot')).box(17.3, y + 8, -33.7, 22.7, y + 8.5, -29, C.main, B('VentShaftCap')).vent('n', -33.4, 20, y + 3, { w: 3.6, h: 3.4 }).vent('e', 22.4, -31.2, y + 3, { w: 3, h: 3.4 }).vent('w', 17.6, -31.2, y + 3, { w: 3, h: 3.4 }); M.vent('n', -29, -26, y + 5, { w: 6, h: 3 }).vent('n', -29, 6, y + 5, { w: 6, h: 3 }); M.rungs('n', -29, 14, y, { h: 28 });
    // терраса кафе
    for (const [x, z] of [[30.4, 43.6], [36.6, 37]]) { M.cyl('y', x, y + 2.8, z, 1.9, 0.3, WH, { n: 'CafeTable' }).cyl('y', x, y + 4.5, z, 0.16, 9, C.dark, { n: 'CafePost' }).cyl('y', x, y + 9.1, z, 4, 0.3, C.accent, B('Parasol')).cyl('y', x, y + 9.4, z, 2.4, 0.4, C.accent, B('Parasol')).cyl('y', x, y + 0.1, z, 1.1, 0.24, C.dark, it('CafeFoot')); for (const [q, a] of [[-3, 90], [3, 270]]) M.chair(x + q, y, z, a, { c: C.main }); } M.planter(34, y, 47.8, 0, { l: 12, h: 2.4 }); M.barrier(27, y, 36.6, 90, { l: 6, h: 3.6, c: C.main, hc: WH });
  });
  // ══ двор ══
  M.in('Yard', () => {
    M.ground(-118, -94, 118, 94, -2, -0.02, '#6f6b76').ground(-420, -420, 420, 420, -8, -2.2, '#927f86', [], { n: 'Terrain', m: 'Ground', sh: false });
    const F = (x0, z0, x1, z1) => { M.box(x0, 0, z0, x1, 7, z1, '#aaa5b4', { n: 'Perimeter', m: 'Concrete' }); M.box(x0 - 0.1, 7, z0 - 0.1, x1 + 0.1, 7.8, z1 + 0.1, C.main, { n: 'PerimeterCap' }); };
    F(-118, -94, 118, -92); F(-118, 92, 118, 94); F(-118, -92, -116, 92); F(116, -92, 118, 92);
    // площадь перед входом, проезды, швы плит
    const Q = '#98939f'; M.paint(-24, 61.2, 24, 91.8, 0, Q).paint(-115.8, -14, -77.2, 14, 0, Q).paint(77.2, -14, 115.8, 14, 0, Q).paint(40, -91.8, 68, -51.2, 0, Q).paint(-70, -91.8, -50, -51.2, 0, Q); for (let x = -112; x <= 112; x += 16) for (const [a, b] of [[62, 91.8], [-91.8, -52]]) if (Math.abs(x) > 24 || a < 0) M.paint(x - 0.08, a, x + 0.08, b, 0.02, '#4f4b57'); for (const z of [-76, -60, 68, 84]) M.paint(-115.8, z - 0.08, 115.8, z + 0.08, 0.02, '#4f4b57');
    M.text('u', 0, 0.08, 82, 22, 12, '38', C.main); M.chevron('u', 0, 0.08, 73.4, 7, C.main, 0, 2); M.hatch('u', -96, 0.08, 0, 30, 8, { c: C.accent, step: 4 }); M.hatch('u', 54, 0.08, -62, 24, 10, { c: C.accent, step: 4 }); M.text('u', 54, 0.08, -80, 14, 8, 'D1', C.main, { yaw: 180 }); M.hatch('u', -60, 0.08, -58, 16, 8, { c: C.accent, step: 3 }); M.text('u', 98, 0.08, 0, 14, 7, 'E1', C.main, { yaw: 90 });
    for (const [a, b, c, d] of [[-24.6, 61.4, -24.6, 91.6], [24.6, 61.4, 24.6, 91.6]]) M.curb(a, b, c, d, 0, { mark: C.main }); for (const [a, b, c, d] of [[40, -91.6, 40, -53], [68, -91.6, 68, -53], [-70, -91.6, -70, -53], [-50, -91.6, -50, -53]]) M.curb(a, b, c, d, 0, {});
    for (const x of [-18.6, 18.6]) { M.planter(x, 0, 70, 90, { l: 9, h: 3.8 }); M.planter(x * 0.73, 0, 84, 90, { l: 9, h: 3.8 }); M.bollard(x * 0.62, 0, 75.4); }
    seats(-29.4, 0, 67, 180, { n: 4 }); seats(29.4, 0, 67, 180, { n: 4 }); // киоски у углов вестибюля: полное укрытие и конец сквозной линии вдоль фасада
    kiosk(-33, 0, 58, 90, { s: 'PRESS', w: 9 }); kiosk(33, 0, 58, 270, { s: 'TAXI', c: C.accent, w: 9 }); M.billboard(-34, 0, 86, 200, { w: 13, h: 6.4, up: 5, s: '38', t: 'LINE NORTH', tc: C.accent }); M.billboard(80, 0, -87, 14, { w: 12, h: 6, up: 5, s: 'D1', t: 'CARGO' });
    // юго-запад: контейнеры у спавна, под лестницей мостика
    M.container(-84, 0, 87.2, 0, { n: '619', c: WH, hatch: false }).container(-70, 0, 70, 0, { n: '284', c: C.main, tc: WH, l: 12, hatch: false }).container(-88, 0, 42, 90, { n: '733', c: C.mid, hatch: false }); M.barrier(-52, 0, 74, 0, {}).barrier(-104, 0, 58, 60, { hc: C.main }).barrier(-94, 0, 24, 0, {}); M.crate(-51, 0, 64, 12, { w: 5, h: 4, n: '12' }).crate(-84, 0, 60, 0, { w: 5, h: 4, n: '13' }); M.stack(-58, 0, 84, 15, {}); M.rover(-45, 0, 79.4, 184, { n: '27' }); M.at(-45, 0, 79.4, 184, () => M.box(5.9, 2.1, -1.8, 6.3, 2.8, 1.8, C.dark, it('BumperArm')));
    // запад и север: под эстакадой, у аккумуляторной
    M.container(-109.8, 0, -22, 0, { n: '150', c: WH, l: 12, hatch: false }).container(-98.5, 0, -52, 90, { n: '871', c: C.main, tc: WH }).container(-100, 0, -72, 0, { n: '346', c: C.mid, hatch: false }).container(-78, 0, -84.4, 270, { n: '562', c: WH, hatch: false }); M.crate(-104, 0, -44, 0, { w: 5, h: 4, n: '21' }).crate(-90, 0, 0, 90, { w: 5, h: 4, n: '22' }); M.container(-92, 0, -22, 0, { n: '156', c: C.mid, l: 11, hatch: false }); M.barrier(-60, 0, -74, 0, {}); M.stack(-108, 0, -56, 0, { c: C.accent });
    M.htank(-22, 0, -69.6, 0, { l: 22, r: 4.4, c: WH }); M.container(8, 0, -83, 90, { n: '418', c: C.main, tc: WH, hatch: false }).container(28.8, 0, -58.1, 90, { n: '907', c: WH, hatch: false }); M.barrier(-2, 0, -62, 0, {}).barrier(47, 0, -72, 90, {}); M.crate(14, 0, -60, 0, { w: 5, h: 4, n: '31' }); M.stack(-38, 0, -82, 0, {}); M.rover(80, 0, -66, 95, { n: '46', a: C.accent }); M.at(80, 0, -66, 95, () => M.box(5.9, 2.1, -1.8, 6.3, 2.8, 1.8, C.dark, it('BumperArm')));
    // восток: запчасти мастерской
    M.container(101, 0, -53, 0, { n: '735', c: WH, hatch: false }).container(96, 0, -78, 270, { n: '417', c: C.mid, hatch: false }).container(111.2, 0, 22, 90, { n: '264', c: C.main, tc: WH, hatch: false }).container(90, 0, 62, 90, { n: '580', c: WH, hatch: false }).container(62, 0, 75, 0, { n: '193', c: C.mid, hatch: false }).container(97, 0, 85, 12, { n: '027', c: C.main, tc: WH, hatch: false }); bogie(92, 0, -24, 20); bogie(88, 0, 24, 80, C.accent); M.spool(84, 0, -36, 30, {}).spool(106, 0, -40, 90, { c: C.accent }); M.crate(86, 0, 42, 0, { w: 5, h: 4, n: '41' }).crate(89, 0, 0, 90, { w: 5, h: 4, n: '42' }); M.container(102, 0, 38, 0, { n: '158', c: C.mid, l: 12, hatch: false }); M.barrier(44, 0, 80, 60, { hc: C.main }).barrier(76, 0, 62, 90, {}); M.stack(74, 0, 84, 10, { c: C.accent }); M.crate(50, 0, 60, 20, { w: 5, h: 4, n: '43' });
    // свет: мачты по углам, линия на ограде
    for (const [x, z] of [[-110, 88], [110, 88], [110, -88], [-110, -88]]) { M.bx(x, 0, z, 3.4, 1.2, 3.4, '#aaa5b4', { n: 'LampBase' }).bx(x, 1.2, z, 1.4, 22, 1.4, C.dark, { n: 'LampPole' }).bx(x, 23.2, z, 7, 0.9, 4, C.dark, { n: 'LampHead' }); M.neon(x - 3, 22.96, z - 1.6, x + 3, 23.24, z + 1.6, WARM); }
    for (const x of [-84, -44, 44, 84]) { M.neon(x - 9, 5.7, 91.82, x + 9, 5.95, 92.02, '#ffffff'); M.neon(x - 9, 5.7, -92.02, x + 9, 5.95, -91.82, '#ffffff'); M.hatch('n', x, 2.9, 91.97, 16, 3, { c: C.graph, step: 3 }); } for (const z of [-56, 56]) { M.neon(-116.02, 5.7, z - 9, -115.82, 5.95, z + 9, '#ffffff'); M.neon(115.82, 5.7, z - 9, 116.02, 5.95, z + 9, '#ffffff'); }
    // ограда: схема линии вдоль стен, прозрачные шумозащитные экраны над ними
    const at = (f, a, q) => f === 'n' ? [a, q] : [q, a], bar = (f, a0, a1, y0, y1, q0, q1, c, o) => { const [x0, z0] = at(f, a0, q0), [x1, z1] = at(f, a1, q1); M.box(Math.min(x0, x1), y0, Math.min(z0, z1), Math.max(x0, x1), y1, Math.max(z0, z1), c, o); };
    /** f — 'n' стена вдоль x, 'x' — вдоль z; q — внутренняя плоскость, k — куда смотрит. stops: [место, подпись]. */
    const fenceLine = (f, q, k, a0, a1, stops) => { { const [x, z] = at(f, (a0 + a1) / 2, q + k * 0.05); M.decal(f === 'n' ? (k > 0 ? 's' : 'n') : (k > 0 ? 'e' : 'w'), x, 2.55, z, a1 - a0, 0.5, [{ t: 'rect', x: 0, y: 0, w: a1 - a0, h: 0.5, c: C.main }]); } for (const [a, s] of stops) { const [x, z] = at(f, a, q + k * 0.1), [x2, z2] = at(f, a, q + k * 0.2); M.cyl(f === 'n' ? 'z' : 'x', x, 2.55, z, 1.15, 0.24, C.dark, it('FenceStop')).cyl(f === 'n' ? 'z' : 'x', x2, 2.55, z2, 0.72, 0.24, '#ffffff', it('FenceStop')); if (s) { const [tx, tz] = at(f, a, q + k * 0.06); M.text(f === 'n' ? (k > 0 ? 's' : 'n') : (k > 0 ? 'e' : 'w'), tx, 4.6, tz, 12, 1.3, s, C.graph, { f: 'wide' }); } } };
    fenceLine('x', -116, 1, 16, 88, [[24, 'WEST YARD'], [52, ''], [80, 'SALT FLATS']]); fenceLine('x', -116, 1, -88, -30, [[-40, 'NORTH RIM'], [-72, '']]); fenceLine('x', 116, -1, 30, 88, [[40, ''], [78, 'OLD HARBOR']]); fenceLine('x', 116, -1, -88, -14, [[-26, 'EAST YARD'], [-72, '']]); fenceLine('n', -92, 1, 16, 74, [[26, 'CARGO'], [62, '']]); fenceLine('n', 92, -1, 52.4, 75.6, [[64, '']]); fenceLine('n', 92, -1, -75.6, -52.4, [[-64, '']]);
    /** Экран: стойки, рельс поверху и одно длинное стекло. */
    const screenWall = (f, q, a0, n) => { const L = n * 9; for (let i = 0; i <= n; i++) bar(f, a0 + i * 9 - 0.25, a0 + i * 9 + 0.25, 7.6, 13.2, q - 0.3, q + 0.3, C.dark, B('ScreenPost')); bar(f, a0, a0 + L, 8.1, 12.9, q - 0.06, q + 0.06, '#8a6ff0', B('ScreenGlass', { m: 'Glass', t: 0.62, sh: false })); bar(f, a0 - 0.25, a0 + L + 0.25, 13.1, 13.5, q - 0.35, q + 0.35, C.main, B('ScreenRail')); };
    screenWall('n', -93, -62, 4); screenWall('n', -93, 12, 3); screenWall('n', 93, -82, 3); screenWall('n', 93, 40, 4); screenWall('x', -117, 26, 4); screenWall('x', -117, -72, 3); screenWall('x', 117, 30, 3); screenWall('x', 117, -60, 4);
    // запасы путевой службы у ограды: штабель рельсов, трубы для кабеля, запасной светофор
    M.at(-113.4, 0, 50, 90, () => { for (const x of [-5, 0, 5]) M.bx(x, 0, 0, 0.9, 0.5, 4, C.dark, { n: 'RailRest' }); for (const [q, b] of [[-1.5, 0.5], [-0.5, 0.5], [0.5, 0.5], [1.5, 0.5], [-1, 1.2], [0, 1.2], [1, 1.2]]) M.bx((q * 7) % 2 * 0.4, b, q, 14, 0.7, 0.62, b > 1 ? '#a7a4b2' : C.mid, { n: 'RailStock' }); for (const x of [-3.4, 3.4]) M.bx(x, 0.45, 0, 0.5, 1.52, 3.7, C.accent, it('RailStrap')); });
    for (const [x, b] of [[113.9, 1.8], [110.1, 1.8], [112, 5.05]]) { M.cyl('z', x, b, 52.6, 1.8, 9, WH, { n: 'DuctPipe' }); for (const z of [48.05, 57.15]) M.cyl('z', x, b, z, 1.35, 0.1, NIGHT, it('DuctPipeEnd')); M.cyl('z', x, b, 49.6, 1.87, 1.1, C.main, it('DuctPipeRing')); } M.box(107.9, 0, 50, 108.7, 0.9, 55, C.accent, B('DuctChock'));
    const semaphore = (x, z, yaw) => M.at(x, 0, z, yaw, () => { M.bx(0, 0, 0, 2.6, 0.9, 2.6, C.graph, { n: 'SignalFoot' }).bx(0, 0.9, 0, 0.7, 15, 0.7, C.dark, { n: 'SignalMast' }).bx(0, 10.6, 0.7, 2.2, 4.8, 0.9, C.dark, B('SignalHead')).bx(0, 15.4, 0.8, 2.6, 0.3, 1.5, C.main, it('SignalCap')).bx(0, 6.6, 0.5, 2.2, 2.2, 0.2, WH, B('SignalPlate')); [[14.2, C.accent], [13, C.graph], [11.8, C.graph]].forEach(([h, c], i) => M.cyl('z', 0, h, 1.2, 0.45, 0.16, c, i ? it('SignalLamp') : lit('SignalLamp'))); M.text('s', 0, 7.7, 0.62, 2, 1.4, 'S7', C.dark); });
    semaphore(31, -88.4, 0);
    // узлы у стен
    M.drain(0, 0.06, 62.4, 0, { l: 26, w: 2 }).drain(-80, 0, -28, 90, { l: 12, w: 2 }).drain(54, 0.06, -53, 0, { l: 20, w: 2 }).manhole(-34, 0, 70).manhole(84, 0, -8); for (const [x, z] of [[-84, -9.4], [-84, 9.4], [82.6, -9.4], [82.6, 9.4], [43, -54], [65, -54], [-68, -54], [-52, -54]]) M.bollard(x, 0, z, { c: C.accent }); M.drum(-80, 0, 32).drum(-80.4, 0, 35.2, { c: WH }).drum(-48, 0, -53, { c: C.accent }).drum(-45, 0, -53.6); M.softcase(-46, 0, 53, 0, { s: 'S-8' }).softcase(80.4, 0, 35, 90, { c: C.main, band: C.dark, s: 'E-2' }); M.bottles(-18, 0, -52.4, 180, { n: 4 }); M.floodlight(-80, 0, -58, 130, {}).floodlight(70, 0, -56, 200, {}); M.cone(-48, 0, -60, { c: C.accent }).cone(-72, 0, -60, { c: C.accent }).cone(36, 0, -58, { c: C.accent }); M.tyres(54, 0.04, -70, 0, { l: 26 }); M.tyres(-60, 0.04, -68, 0, { l: 22 }); M.text('s', -8, 3.6, -91.95, 12, 4, 'EXIT N', C.main).text('n', 0, 3.6, 91.95, 12, 4, 'EXIT S', C.main).mark('s', -34, 3.2, -91.95, { w: 8, h: 2.6, s: 'EXIT', v: 2, c: C.dark }).mark('n', 22, 3.2, 91.95, { w: 8, h: 2.6, s: 'EXIT', v: 2, c: C.dark }).hatch('u', -8, 0.08, -86, 9, 6, { c: C.main, step: 2 });
    // зелень вдоль ограды
    const GR = '#7f7a55'; for (const [x, z, s] of [[-112, 39, 1.6], [-111, -34, 1.5], [-60, 89, 1.5], [-24, 88.6, 1.1], [34, 89.4, 1.6], [58, 89, 1.2], [113, 45.4, 1.4], [112, -60, 1.5], [22, -89, 1.6], [-14, -89, 1.3], [-86, -89, 1.5], [88, -88.6, 1.2]]) M.tuft(x, 0, z, { s, c: GR, n: 5 }); for (const [x, z, s] of [[-112.4, 62, 3.4], [112.6, 66, 3], [-20, -88, 3], [104, -62, 2.6], [-100, 88.4, 2.8]]) M.rock(x, 0, z, { s, c: '#7d747e', yaw: x });
    // торцы эстакады у ограды: рама с решёткой, дальше — силуэт
    for (const s of [-1, 1]) { for (const z of [-7, 7]) M.box(s * 116 - 0.8, 7.8, z - 0.8, s * 116 + 0.8, 25, z + 0.8, C.dark, { n: 'TrackGate' }); M.box(s * 116 - 0.9, 23.6, -8, s * 116 + 0.9, 25.2, 8, C.main, { n: 'TrackGate' }).box(s * 116 - 1, 23.3, -6, s * 116 + 1, 23.62, 6, C.accent, lit('TrackGateGlow')); }
    // за ограду не перелезть: невидимая стена над всем периметром
    for (const s of [-1, 1]) M.box(s * 116, 7.8, -92, s * 116.4, 44, 92, C.dark, { t: 1, n: 'FenceCollider' }).box(-116.4, 7.8, s * 92, 116.4, 44, s * 92.4, C.dark, { t: 1, n: 'FenceCollider' });
    M.farbridge(-236, 0, { c: '#a98d9d', l: 230, h: 10, n: 8 }).farbridge(236, 0, { c: '#a98d9d', l: 230, h: 10, n: 8 }); M.farplant(150, -190, { c: '#a08698', w: 90, h: 44, lit: '#ffcf9a' }).farplant(-170, -180, { c: '#a48a9b', w: 76, h: 34, yaw: 24 }).farmast(60, -210, { c: '#a08698', h: 120 }).farmast(-214, 96, { c: '#a48a9b', h: 90 });
    const FAR = { m: 'Concrete', n: 'Cliff', col: false, sh: false }, LAMP = { ...FAR, m: 'Neon' };
    /** Далёкий поезд на эстакаде: светлый кузов, фиолетовый низ, лента окон. */
    const farTrain = (x, k) => { for (let i = 0; i < 3; i++) M.bx(x + k * i * 19, 13, 0, 18, 7.6, 9, '#d8bcc2', FAR).bx(x + k * i * 19, 12.9, 0, 18.1, 2.9, 9.2, '#8d68c4', FAR).bx(x + k * i * 19, 16.8, 0, 16, 1.7, 9.3, '#ffe0b4', LAMP); M.wedge(x + k * 47, 12.9, -4.5, x + k * 54, 20.4, 4.5, k > 0 ? '-x' : '+x', '#8d68c4', FAR); };
    farTrain(-168, -1); farTrain(186, 1);
    /** Далёкий город: узкие башни разной высоты, у части — светящиеся этажи и шпиль. */
    const farCity = (x, z, yaw, hs, c = '#a68a9c') => M.at(x, 0, z, yaw, () => hs.forEach((h, i) => { const q = (i - (hs.length - 1) / 2) * 15, w = 9 + (i * 5) % 7; M.bx(q, -4, (i * 7) % 11, w, h + 4, 11, i % 2 ? c : '#ab909f', FAR); if (h > 60) M.bx(q, h, (i * 7) % 11, 1.4, h * 0.28, 1.4, c, FAR).bx(q, h * 0.8, (i * 7) % 11 + 5.6, w * 0.7, 1.1, 0.3, '#ffd3a0', LAMP); else if (i % 2) M.bx(q, h * 0.66, (i * 7) % 11 + 5.6, w * 0.6, 1, 0.3, '#ffd3a0', LAMP); }));
    farCity(-226, -34, 62, [34, 58, 92, 46, 74, 38, 26]); farCity(228, 60, 292, [28, 44, 80, 52, 66, 30]); farCity(-70, 226, 170, [22, 40, 30, 64, 48, 26]);
    M.mesa(-60, -250, { n: 5, w: 170, d: 70, h: 52, c: '#a58896', yaw: -6 }).mesa(230, -110, { n: 4, w: 90, d: 120, h: 66, c: '#a08492', yaw: 14 }).mesa(-250, -80, { n: 4, w: 80, d: 120, h: 58, c: '#a08492' }).mesa(-240, 170, { n: 3, w: 90, d: 80, h: 34, c: '#ab8f9a' }).mesa(240, 130, { n: 3, w: 90, d: 90, h: 40, c: '#ab8f9a', yaw: 24 }).mesa(20, 250, { n: 4, w: 170, d: 60, h: 30, c: '#ab8f9a' });
  });

  M.spawn(-110, 0, 80, 330, 'A').spawn(110, 0, 74, 30, 'B').spawn(106, 0, -84, 170, 'C').spawn(-108, 0, -82, 250, 'D');
  M.loot(1, y, 0, 3).loot(-54, Y, -28, 3).loot(-54.6, Y, 8, 2).loot(16, Y, 40, 2).loot(-60, 0, -40, 1).loot(60, y, -20, 2).loot(21.4, 0, -44.6, 2).loot(-20, y, 0, 2).loot(36, 0, 32, 1).loot(-34, 0, 20, 1).loot(-40, y, 46, 1).loot(48, 0, -8, 1);
  M.exit(-8, 0, -86).exit(0, 0, 84);

  M.shot('Главный фасад', [-116, 25.4, 84], [-79.6, 21.4, 16], { fov: 52 });
  M.shot('Перрон', [40.6, 20.4, 11.4], [15, 18.4, -2.4], { fov: 74 });
  M.shot('Вестибюль', [18, 7, 56], [-6, 12, 30], { fov: 80 });
  M.shot('Вокзальный зал', [-21, 6.8, 19.6], [2, 5.8, 0], { fov: 80 });
  M.shot('Западный портал', [-112, 22, 30], [-78, 22, -2], { fov: 72 });
  M.shot('Диспетчерская', [-79.4, 35, 20.6], [-57, 30.2, -1], { fov: 76 });
  M.shot('Багажная сортировка', [-72, 8.4, -19], [-44, 3.4, -6], { fov: 78 });
  M.shot('Зал автоматов', [54.5, 6.4, 42.6], [63, 4.6, 26], { fov: 84 });
  M.shot('Вид с галереи', [-39, 33.4, -24], [6, 18, 6], { fov: 78 });
  const out = M.finish(); out.parts = out.parts.filter((p) => !(p.n === 'Belt' && p.s[1] < 0.2) && !(p.n === 'Seam' && Math.max(...p.s) < 2.1)); // обрезки пояса в подоконниках и огрызки швов
  return out;
}
