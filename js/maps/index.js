import '../props.js';
import '../details.js';
import * as hydro from './hydro.js';
import * as depot from './depot.js';
import * as lab from './lab.js';
// короткая подпись для меню и цвет текста на краске карты
const CARD = {
  'hydro-06': ['Насосная станция: комнаты кольцом вокруг зала с резервуарами', '#191b1d'],
  'depot-14': ['Ремонтное депо: высокий ангар, мастерские и тоннели под полом', '#ffffff'],
  'lab-73': ['Закрытая лаборатория: три этажа вокруг сквозной шахты', '#0f1416'],
};
export const MAPS = [hydro, depot, lab].map((m) => ({ id: m.id, name: m.name, color: m.color, about: CARD[m.id][0], on: CARD[m.id][1], make: m.make }));
