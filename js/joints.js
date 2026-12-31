// joints.js — разводит грани разного цвета, попавшие в одну плоскость: без этого стык мигает (видеокарта не знает, что ближе).
// Меньшая из двух граней выдвигается наружу на STEP. Чистые данные, без three.js, поэтому правка одинаково попадает и в игру, и в Roblox.
const GAP = 0.015, STEP = 0.02, B = 0.05, RAD = Math.PI / 180;

/** Оси детали в мире: столбцы матрицы поворота YXZ. */
function axes(r) {
  if (!r[0] && !r[1] && !r[2]) return null;
  const [a, b, c] = r.map((v) => v * RAD), cx = Math.cos(a), sx = Math.sin(a), cy = Math.cos(b), sy = Math.sin(b), cz = Math.cos(c), sz = Math.sin(c);
  return [[cy * cz + sy * sx * sz, cx * sz, -sy * cz + cy * sx * sz], [-cy * sz + sy * sx * cz, cx * cz, sy * sz + cy * sx * cz], [sy * cx, -sx, cy * cx]];
}
const I = [[1, 0, 0], [0, 1, 0], [0, 0, 1]], N = [[-1, 0, 0], [0, -1, 0], [0, 0, -1]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const CIRCLE = Array.from({ length: 12 }, (_, i) => [Math.cos(i * Math.PI / 6) / 2, Math.sin(i * Math.PI / 6) / 2]);

/** Плоские грани детали: { p, a: ось, d: знак, n: нормаль, D: расстояние плоскости, lo/hi: габарит, s: площадь, P: точки (для прямых блоков не нужны) }. */
function faces(p, out) {
  const s = p.s, R = axes(p.r);
  if (!R && p.k === 'b') { // прямой блок: только числа
    const lo = [p.p[0] - s[0] / 2, p.p[1] - s[1] / 2, p.p[2] - s[2] / 2], hi = [p.p[0] + s[0] / 2, p.p[1] + s[1] / 2, p.p[2] + s[2] / 2];
    for (let a = 0; a < 3; a++) for (let d = -1; d < 2; d += 2) { const D = d > 0 ? hi[a] : -lo[a]; out.push({ p, a, d, n: d > 0 ? I[a] : N[a], D, lo, hi, s: s[(a + 1) % 3] * s[(a + 2) % 3], P: null, ax: a, key: a * 2 + (d > 0 ? 1 : 0) }); }
    return;
  }
  if (p.k === 's') return;
  const Q = R || I, at = (u) => [0, 1, 2].map((k) => p.p[k] + Q[0][k] * u[0] * s[0] + Q[1][k] * u[1] * s[1] + Q[2][k] * u[2] * s[2]);
  const add = (a, d, L, area, n) => { n ||= Q[a].map((v) => v * d); const P = L.map(at), lo = [0, 1, 2].map((k) => Math.min(...P.map((q) => q[k]))), hi = [0, 1, 2].map((k) => Math.max(...P.map((q) => q[k])));
    let ax = n.findIndex((v) => Math.abs(v) > 0.99999), key; if (ax >= 0) key = ax * 2 + (n[ax] > 0 ? 1 : 0); else key = 10 + (Math.round(n[0] * 40) + 40) * 6561 + (Math.round(n[1] * 40) + 40) * 81 + Math.round(n[2] * 40) + 40; out.push({ p, a, d, n, D: dot(n, P[0]), lo, hi, s: area, P, ax, key }); };
  if (p.k === 'c') { for (const d of [1, -1]) add(0, d, CIRCLE.map(([u, v]) => [d / 2, u, v]), s[1] * s[2] * 0.78); return; }
  const wedge = p.k === 'w';
  for (let a = 0; a < 3; a++) for (const d of [1, -1]) {
    if (wedge && ((a === 1 && d > 0) || (a === 2 && d < 0))) continue; const b = (a + 1) % 3, c = (a + 2) % 3;
    let L = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]) => { const q = [0, 0, 0]; q[a] = d / 2; q[b] = u / 2; q[c] = v / 2; return q; });
    if (wedge && a === 0) L = [[d / 2, -.5, -.5], [d / 2, -.5, .5], [d / 2, .5, .5]];
    add(a, d, L, s[b] * s[c] * (wedge && a === 0 ? 0.5 : 1));
  }
  if (wedge) { const l = Math.hypot(s[1], s[2]); add(3, 1, [[-.5, -.5, -.5], [.5, -.5, -.5], [.5, .5, .5], [-.5, .5, .5]], s[0] * l, [0, 1, 2].map((k) => (Q[1][k] * s[2] - Q[2][k] * s[1]) / l)); }
}
const pts = (f) => { if (f.P) return f.P; const b = (f.a + 1) % 3, c = (f.a + 2) % 3, mk = (u, v) => { const q = [0, 0, 0]; q[f.a] = f.d > 0 ? f.hi[f.a] : f.lo[f.a]; q[b] = u ? f.hi[b] : f.lo[b]; q[c] = v ? f.hi[c] : f.lo[c]; return q; }; return [mk(0, 0), mk(1, 0), mk(1, 1), mk(0, 1)]; };
/** Перекрываются ли грани одной плоскости хотя бы на 0.03 по каждой разделяющей оси. */
function overlap(f, g) {
  if (f.ax >= 0) for (let k = 0; k < 3; k++) if (k !== f.ax && Math.min(f.hi[k], g.hi[k]) - Math.max(f.lo[k], g.lo[k]) < 0.03) return false;
  if (!f.P && !g.P) return true;
  for (let k = 0; k < 3; k++) if (f.hi[k] < g.lo[k] - 0.02 || g.hi[k] < f.lo[k] - 0.02) return false;
  const A = pts(f), C = pts(g), n = f.n;
  for (const Q of [A, C]) for (let i = 0; i < Q.length; i++) { const a = Q[i], b = Q[(i + 1) % Q.length], e0 = b[0] - a[0], e1 = b[1] - a[1], e2 = b[2] - a[2]; let m = [e1 * n[2] - e2 * n[1], e2 * n[0] - e0 * n[2], e0 * n[1] - e1 * n[0]]; const l = Math.hypot(...m); if (l < 1e-6) continue; m = m.map((v) => v / l);
    let a0 = Infinity, a1 = -Infinity, b0 = Infinity, b1 = -Infinity; for (const q of A) { const v = dot(m, q); if (v < a0) a0 = v; if (v > a1) a1 = v; } for (const q of C) { const v = dot(m, q); if (v < b0) b0 = v; if (v > b1) b1 = v; } if (Math.min(a1, b1) - Math.max(a0, b0) < 0.03) return false; }
  return true;
}
function grow(f) { // выдвинуть грань наружу
  const p = f.p; if (f.a === 3) p.p = p.p.map((v, k) => v + f.n[k] * STEP); else { p.s[f.a] += STEP; p.p = p.p.map((v, k) => v + f.n[k] * STEP / 2); }
}
export function separate(parts, rounds = 14) {
  const list = parts.filter((p) => p.t < 1 && p.n !== 'Cliff' && p.n !== 'Ridge' && p.n !== 'Terrain'), hash = new Map(), slot = (f) => f.key * 1e5 + Math.floor(f.D / B) + 5e4;
  const put = (f) => { const k = slot(f), l = hash.get(k); if (l) l.push(f); else hash.set(k, [f]); }, F = []; for (const p of list) faces(p, F); for (const f of F) put(f);
  const rank = (f) => f.p.p[0] + f.p.p[1] * 3 + f.p.p[2] * 7; let hit = new Set(), moved = 0;
  const check = (f, g) => { if (f.p === g.p || f.old || g.old || Math.abs(f.D - g.D) >= GAP || (f.p.c === g.p.c && f.p.m === g.p.m) || !overlap(f, g)) return; hit.add(f.s < g.s || (f.s === g.s && rank(f) > rank(g)) ? f : g); };
  for (const [k, l] of hash) { // первый проход: все пары, с заметанием вдоль оси
    const x = l[0].ax === 0 ? 2 : 0; l.sort((p, q) => p.lo[x] - q.lo[x]); for (let i = 0; i < l.length; i++) { const f = l[i], h = f.hi[x]; for (let j = i + 1; j < l.length && l[j].lo[x] < h; j++) check(f, l[j]); }
    const m = hash.get(k + 1); if (m) { const e = (k % 1e5 - 5e4 + 1) * B, low = l.filter((f) => e - f.D < GAP); if (low.length) { const top = m.filter((f) => f.D - e < GAP); for (const f of low) for (const g of top) check(f, g); } }
  }
  for (let it = 0; hit.size && it < rounds; it++) { // дальше проверяем только сдвинутое
    moved += hit.size; const P = new Set(); for (const f of hit) { grow(f); P.add(f.p); } for (const f of F) if (P.has(f.p)) f.old = true;
    const fresh = []; for (const p of P) faces(p, fresh); hit = new Set(); for (const f of fresh) { F.push(f); put(f); }
    for (const f of fresh) { const k = slot(f); for (let q = k - 1; q <= k + 1; q++) for (const g of hash.get(q) || []) if (g !== f) check(f, g); }
  }
  for (const p of list) for (let k = 0; k < 3; k++) { p.p[k] = Math.round(p.p[k] * 1e4) / 1e4; p.s[k] = Math.round(p.s[k] * 1e4) / 1e4; }
  return moved;
}
