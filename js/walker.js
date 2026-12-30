// walker.js — столкновения капсулы с картой. Физика как у Humanoid: скорость 16, гравитация 196.2, прыжок 7.2 studs.
import * as THREE from 'three';
import { MeshBVH } from 'three-mesh-bvh';
import { geos, partMatrix } from './scene.js';

export function colliderGeometry(parts) {
  const src = {}; for (const k in geos) { const g = geos[k].index ? geos[k].toNonIndexed() : geos[k]; src[k] = g.attributes.position.array; }
  const list = parts.filter((p) => p.col); let n = 0; for (const p of list) n += src[p.k].length;
  const out = new Float32Array(n), m = new THREE.Matrix4(), v = new THREE.Vector3(); let o = 0;
  for (const p of list) { partMatrix(p, m); const a = src[p.k]; for (let i = 0; i < a.length; i += 3) { v.set(a[i], a[i + 1], a[i + 2]).applyMatrix4(m); out[o++] = v.x; out[o++] = v.y; out[o++] = v.z; } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(out, 3)); return g;
}

export const BODY = { r: 1, h: 5.2, eye: 4.6, speed: 16, run: 24, g: 196.2, jump: 53 };

export class Walker {
  constructor(parts) { this.geo = colliderGeometry(parts); this.bvh = new MeshBVH(this.geo); this.pos = new THREE.Vector3(); this.vel = new THREE.Vector3(); this.ground = false; this.fly = false; }
  /** Выталкивает капсулу из геометрии; pos — точка у ступней. Возвращает вектор сдвига. */
  resolve(pos) {
    const r = BODY.r, seg = new THREE.Line3(new THREE.Vector3(pos.x, pos.y + r, pos.z), new THREE.Vector3(pos.x, pos.y + BODY.h - r, pos.z));
    const s0 = seg.start.clone(), box = new THREE.Box3(), a = new THREE.Vector3(), b = new THREE.Vector3(), dir = new THREE.Vector3(), best = new THREE.Vector3();
    // за проход снимаем самое глубокое касание: так на стыке треугольников пандуса нет бокового сноса
    for (let k = 0; k < 6; k++) {
      box.makeEmpty().expandByPoint(seg.start).expandByPoint(seg.end).expandByScalar(r); let depth = 1e-4;
      this.bvh.shapecast({ intersectsBounds: (bx) => bx.intersectsBox(box), intersectsTriangle: (t) => { const d = t.closestPointToSegment(seg, a, b); if (r - d > depth) { depth = r - d; dir.copy(b).sub(a); if (d > 1e-6) dir.divideScalar(d); else t.getNormal(dir); best.copy(dir); } } });
      if (depth <= 1e-4) break;
      seg.start.addScaledVector(best, depth); seg.end.addScaledVector(best, depth);
    }
    return seg.start.sub(s0);
  }
  step(dt, wish, jump) {
    if (this.fly) { this.pos.addScaledVector(wish, dt); return; }
    const n = Math.max(1, Math.ceil(dt / 0.008)); const h = dt / n;
    for (let i = 0; i < n; i++) {
      if (jump && this.ground) { this.vel.y = BODY.jump; this.ground = false; }
      this.vel.y = this.ground ? -8 : Math.max(this.vel.y - BODY.g * h, -160);
      this.pos.x += wish.x * h; this.pos.z += wish.z * h; this.pos.y += this.vel.y * h;
      const d = this.resolve(this.pos); this.pos.add(d); const up = d.y > Math.abs(h * this.vel.y * 0.25);
      if (up) { this.ground = true; this.vel.y = 0; } else { this.ground = false; if (d.y < -1e-4 && this.vel.y > 0) this.vel.y = 0; }
    }
  }
  dispose() { this.geo.dispose(); }
}
