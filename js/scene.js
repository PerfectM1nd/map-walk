// scene.js — превращает данные карты в three.js: инстансы, графика, свет по комнатам.
import * as THREE from 'three';

const PAD = 40, SLICES = 5;

const geos = (() => {
  const b = new THREE.BoxGeometry(1, 1, 1);
  const c = new THREE.CylinderGeometry(0.5, 0.5, 1, 28); c.rotateZ(Math.PI / 2);           // ось X, как в Roblox
  const s = new THREE.SphereGeometry(0.5, 24, 16);
  // WedgePart: низ целиком, верхнее ребро у +Z
  const v = [[-.5, -.5, -.5], [.5, -.5, -.5], [.5, -.5, .5], [-.5, -.5, .5], [-.5, .5, .5], [.5, .5, .5]];
  const tri = [[0, 1, 2], [0, 2, 3], [3, 2, 5], [3, 5, 4], [0, 4, 5], [0, 5, 1], [0, 3, 4], [1, 5, 2]];
  const w = new THREE.BufferGeometry();
  w.setAttribute('position', new THREE.Float32BufferAttribute(tri.flatMap((t) => t.flatMap((i) => v[i])), 3));
  w.computeVertexNormals();
  const C = new THREE.CylinderGeometry(0.5, 0.5, 1, 14); C.rotateZ(Math.PI / 2); // для тонких трубок и кнопок
  return { b, c, s, w, C };
})();
export { geos };

const _q = new THREE.Quaternion(), _e = new THREE.Euler(), _p = new THREE.Vector3(), _s = new THREE.Vector3();
export function partMatrix(p, m = new THREE.Matrix4()) {
  _e.set(p.r[0] * Math.PI / 180, p.r[1] * Math.PI / 180, p.r[2] * Math.PI / 180, 'YXZ');
  return m.compose(_p.fromArray(p.p), _q.setFromEuler(_e), _s.fromArray(p.s));
}
export function decalMatrix(d, m = new THREE.Matrix4()) { // Front (−Z) смотрит наружу
  _e.set(d.up ? Math.PI / 2 : 0, (d.yaw + (d.up ? 180 : 0)) * Math.PI / 180, 0, 'YXZ');
  return m.compose(_p.fromArray(d.p), _q.setFromEuler(_e), _s.set(1, 1, 1));
}

export const FONT = { mono: '700 {}px "Roboto Mono", monospace', wide: '400 {}px Michroma, sans-serif' };

const pxOf = (d, q) => { const k = Math.min(48, 1024 / d.w, 1024 / d.h) * q; return [Math.max(4, Math.round(d.w * k)), Math.max(4, Math.round(d.h * k))]; };
/** Рисует графику d в прямоугольник (x, y, w, h) холста g; всё, что выходит за край, обрезается. */
function drawDecal(g, d, x, y, w, h) {
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.translate(x, y); g.scale(w / d.w, h / d.h);
  for (const i of d.items) {
    g.save(); g.fillStyle = g.strokeStyle = i.c; g.globalAlpha = i.o ?? 1;
    if (i.t === 'rect') { g.translate(i.x + i.w / 2, i.y + i.h / 2); if (i.rot) g.rotate(i.rot * Math.PI / 180); g.fillRect(-i.w / 2, -i.h / 2, i.w, i.h); }
    else if (i.t === 'disc') { g.beginPath(); g.arc(i.x, i.y, i.r, 0, 7); g.fill(); }
    else if (i.t === 'ring') { g.lineWidth = i.w; g.beginPath(); g.arc(i.x, i.y, i.r - i.w / 2, 0, 7); g.stroke(); }
    else if (i.t === 'text') {
      g.translate(i.x + i.w / 2, i.y + i.h / 2); if (i.rot) g.rotate(i.rot * Math.PI / 180);
      const [w, h] = i.rot === 90 || i.rot === -90 ? [i.h, i.w] : [i.w, i.h], S = 100;
      g.font = FONT[i.f].replace('{}', S); const m = g.measureText(i.s).width / S;
      const fs = Math.min(h / 0.98, w / m); g.scale(fs / S, fs / S); g.textBaseline = 'alphabetic'; g.textAlign = i.al;
      g.fillText(i.s, i.al === 'left' ? -w / 2 * S / fs : i.al === 'right' ? w / 2 * S / fs : 0, S * 0.355);
    }
    g.restore();
  }
  g.restore();
}
/** Раскладка уникальной графики по листам 4096×4096 полками; возвращает листы и место каждой картинки. */
function packDecals(list, q) {
  const S = 4096, PAD = 6, it = list.map((d) => ({ d, s: pxOf(d, q) })).sort((a, b) => b.s[1] - a.s[1]), pages = []; let x = S, y = 0, row = 0, page = null;
  for (const o of it) { const [w, h] = o.s; if (x + w + PAD > S) { x = PAD; y += row; row = h + PAD; } if (!page || y + h + PAD > S) { page = { items: [], h: 0 }; pages.push(page); x = PAD; y = PAD; row = h + PAD; } o.x = x; o.y = y; o.page = pages.length - 1; page.items.push(o); page.h = Math.max(page.h, y + h + PAD); x += w + PAD; }
  return pages.map((p) => { const cv = document.createElement('canvas'); cv.width = S; cv.height = Math.min(S, 2 ** Math.ceil(Math.log2(p.h))); const g = cv.getContext('2d'); for (const o of p.items) drawDecal(g, o.d, o.x, o.y, ...o.s); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return { t, W: S, H: cv.height, items: p.items }; });
}

/**
 * Срез по этажам. Плоскость отсечения оставила бы стены полыми, и на срезе мигали бы внутренние грани соседних деталей (у них общие координаты).
 * Поэтому деталь укорачивается до высоты среза прямо в вершинном шейдере и остаётся сплошной; то, что целиком выше, схлопывается в точку.
 * Навесы, крыши вагонов и притолоки (низ не дальше 2.6 от среза) тоже не показываем: иначе они закрывают пол тёмными пятнами.
 * Наклонные детали укорачивать нельзя (исказятся) — их по-прежнему режет плоскость.
 */
const CUT_GLSL = `uniform float uCut;
vec4 cutTop(vec4 p, mat4 m){ if(uCut>500.) return p; vec3 c=abs(vec3(m[0].y,m[1].y,m[2].y)); float h=max(max(c.x,c.y),c.z);
  if(c.x+c.y+c.z>h*1.001) return p; float lo=m[3].y-h*.5, hi=m[3].y+h*.5; if(lo>=uCut-1.6||(hi>uCut&&lo>=uCut-2.6)) return vec4(m[3].xyz,1.); p.y=min(p.y,uCut-.01); return p; }`;
/** Подключает срез к шейдеру материала: положение вершины, тени и (через varying vWP) освещение считаются по укороченной детали. */
export function solidCut(sh, uCut) {
  sh.uniforms.uCut = uCut;
  sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\n' + CUT_GLSL)
    .replace('#include <project_vertex>', `vec4 mvPosition=vec4(transformed,1.);
      #ifdef USE_INSTANCING
        mvPosition=cutTop(instanceMatrix*mvPosition, instanceMatrix);
      #endif
      mvPosition=modelViewMatrix*mvPosition; gl_Position=projectionMatrix*mvPosition;`)
    .replace('#include <worldpos_vertex>', `#if defined(USE_ENVMAP) || defined(DISTANCE) || defined(USE_SHADOWMAP) || defined(USE_TRANSMISSION) || NUM_SPOT_LIGHT_COORDS > 0
      vec4 worldPosition=vec4(transformed,1.);
      #ifdef USE_INSTANCING
        worldPosition=cutTop(instanceMatrix*worldPosition, instanceMatrix);
      #endif
      worldPosition=modelMatrix*worldPosition;
      #endif`);
}

export function buildMap(map, uniforms) {
  const root = new THREE.Group(), noAO = new THREE.Group(), far = new THREE.Group(); root.add(noAO, far); // far — скалы на фоне, в плане скрыты
  const dispose = [];

  // ── карта комнат: какая комната в этой точке ──
  const B = map.meta.bounds, x0 = B[0] - PAD, z0 = B[1] - PAD, W = B[2] - B[0] + 2 * PAD, H = B[3] - B[1] + 2 * PAD;
  const ids = new Uint8Array(W * H * SLICES);
  for (const q of map.rooms) for (let k = 0; k < SLICES; k++) {
    const lo = (k - 1) * 14, hi = k * 14, y0 = q.volY ?? q.y, y1 = q.y + q.h;
    if (Math.min(hi, y1) - Math.max(lo, y0) < 1) continue;
    for (let z = Math.floor(q.r[1]); z < q.r[3]; z++) for (let x = Math.floor(q.r[0]); x < q.r[2]; x++) ids[(k * H + (z - z0)) * W + (x - x0)] = q.idx;
  }
  const idTex = new THREE.DataTexture(ids, W, H * SLICES, THREE.RedIntegerFormat, THREE.UnsignedByteType);
  idTex.internalFormat = 'R8UI'; idTex.minFilter = idTex.magFilter = THREE.NearestFilter; idTex.unpackAlignment = 1; idTex.needsUpdate = true;
  // ── параметры света ──
  const NL = 10, RW = 1 + NL * 3, N = map.rooms.length + 1, data = new Float32Array(RW * N * 4);
  const col = new THREE.Color(), c2 = new THREE.Color();
  for (const q of map.rooms) {
    const L = q.light || { c: '#ffffff', amb: 0.25 };
    const wall = typeof q.wall === 'string' ? q.wall : q.wall?.c || map.meta.colors.light;
    col.set(L.ambC || L.c).lerp(c2.set(wall), 0.4).multiplyScalar(L.amb ?? 0.35);
    let o = q.idx * RW * 4; data.set([col.r, col.g, col.b, 0], o);
    const ls = map.lights.filter((l) => l.room === q.idx).slice(0, NL); data[o + 3] = ls.length;
    ls.forEach((l, i) => { const k = o + 4 + i * 12; col.set(l.c); data.set([...l.a, l.range, ...l.b, 0, col.r * l.i, col.g * l.i, col.b * l.i, 0], k); });
  }
  const roomTex = new THREE.DataTexture(data, RW, N, THREE.RGBAFormat, THREE.FloatType); roomTex.minFilter = roomTex.magFilter = THREE.NearestFilter; roomTex.needsUpdate = true;
  const U = { uIds: { value: idTex }, uRooms: { value: roomTex }, uBox: { value: new THREE.Vector4(x0, z0, W, H) }, uSky: uniforms.uSky, uCutC: uniforms.uCutC, uGain: uniforms.uGain };
  dispose.push(idTex, roomTex);

  const inject = (mat, cap) => {
    mat.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, U); solidCut(sh, uniforms.uCut);
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\ncentroid varying vec3 vWP; varying vec3 vWN;')
        .replace('vec4 mvPosition=vec4(transformed,1.);', `
        { vec4 wp = vec4(transformed,1.); vec3 wn = objectNormal;
        #ifdef USE_INSTANCING
          wp = cutTop(instanceMatrix*wp, instanceMatrix); mat3 im2=mat3(instanceMatrix); wn /= vec3(dot(im2[0],im2[0]),dot(im2[1],im2[1]),dot(im2[2],im2[2])); wn = im2*wn;
        #endif
        vWP=(modelMatrix*wp).xyz; vWN=normalize(mat3(modelMatrix)*wn); }
        vec4 mvPosition=vec4(transformed,1.);`);
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
        centroid varying vec3 vWP; varying vec3 vWN;
        uniform highp usampler2D uIds; uniform highp sampler2D uRooms; uniform vec4 uBox; uniform float uSky; uniform vec3 uCutC; uniform float uGain; uniform float uCut;
        int roomId(vec3 p){ int k=int(floor((p.y+14.6)/14.)); /* граница ярусов чуть ниже пола: иначе пиксель на кромке стены берёт свет комнаты под ней */ ivec2 c=ivec2(floor(p.xz-uBox.xy)); if(k<0||k>=${SLICES}||c.x<0||c.y<0||c.x>=int(uBox.z)||c.y>=int(uBox.w)) return 0; return int(texelFetch(uIds, ivec2(c.x, k*int(uBox.w)+c.y),0).r); }`)
        .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
        { vec3 wn=normalize(vWN); int rid=roomId(vWP+wn*.35);
          if(rid>0){
            reflectedLight.indirectDiffuse*=uSky; reflectedLight.indirectSpecular*=.3;
            vec4 A0=texelFetch(uRooms, ivec2(0,rid),0); vec3 irr=A0.rgb*(.82+.18*wn.y+.12*wn.x*wn.x); int n=int(A0.a+.5);
            for(int i=0;i<${NL};i++){ if(i>=n) break; int k=1+i*3;
              vec4 A=texelFetch(uRooms,ivec2(k,rid),0), B=texelFetch(uRooms,ivec2(k+1,rid),0), C=texelFetch(uRooms,ivec2(k+2,rid),0);
              vec3 ab=B.xyz-A.xyz; float t=clamp(dot(vWP-A.xyz,ab)/max(dot(ab,ab),1e-3),0.,1.); vec3 L=A.xyz+ab*t-vWP; float d2=dot(L,L), d=sqrt(d2);
              float nl=max(dot(wn,L)/max(d,.01)*.8+.2,0.); float w=max(1.-pow(d/(A.w*1.35),4.),0.); irr+=C.rgb*nl*w*w/(1.+d2/70.); }
            reflectedLight.directDiffuse+=irr*uGain*diffuseColor.rgb; } }`)
        .replace('#include <opaque_fragment>', `${cap ? 'if(!gl_FrontFacing||(uCut<500.&&vWP.y>uCut-.3)) outgoingLight=uCutC;' : ''}\n#include <opaque_fragment>`);
    };
    mat.customProgramCacheKey = () => 'room' + cap;
    return mat;
  };
  const clip = uniforms.planes;
  const base = { side: THREE.DoubleSide, shadowSide: THREE.DoubleSide, clippingPlanes: clip, clipShadows: true };
  const mats = {
    matte: inject(new THREE.MeshStandardMaterial({ ...base, roughness: 0.82, metalness: 0 }), true),
    satin: inject(new THREE.MeshStandardMaterial({ ...base, roughness: 0.5, metalness: 0.02 }), true),
    neon: Object.assign(new THREE.MeshBasicMaterial({ clippingPlanes: clip }), { onBeforeCompile: (sh) => solidCut(sh, uniforms.uCut), customProgramCacheKey: () => 'neoncut' }),
    glass: inject(new THREE.MeshStandardMaterial({ roughness: 0.08, metalness: 0, transparent: true, opacity: 0.26, depthWrite: false, clippingPlanes: clip }), false),
  };
  const cls = (p) => p.m === 'Neon' ? 'neon' : p.m === 'Glass' ? 'glass' : (p.m === 'Concrete' || p.m === 'Rock' || p.m === 'Fabric' || p.m === 'Ground') ? 'matte' : 'satin';

  // Крупная оболочка рисуется первой и закрывает то, что за стенами; остальное разбито на участки, чтобы невидимое отсекалось.
  // Мелочь (без коллизии и тени) не участвует в мягких тенях и в прогулке прячется вдали.
  const SOFT = /^(MonitorGlow|ScreenGlow|DispenserGlow|PodScreen|HangScreen|KioskGlow)$/; // экраны светят слабее ламп, чтобы на них читался рисунок
  const LINE = /^(Seam|Belt|Cornice|Skirting|Ledge|Tile|WallTint)$/; // линии стен видны всегда, чтобы ничего не появлялось рывком
  const SHELL = /^(Floor|Ceiling|Wall|Facade|Roof|Ground|Terrain|Perimeter|Gallery)$/, small = [], buckets = new Map();
  for (const p of map.parts) {
    if (p.t >= 1) continue; const c = cls(p), tiny = !p.col && !p.sh && c !== 'glass' && p.n !== 'Cliff', shell = SHELL.test(p.n), S = tiny ? 56 : 96;
    const cell = shell || p.n === 'Cliff' ? '' : Math.floor(p.p[0] / S) + ',' + Math.floor(p.p[2] / S) + (tiny ? ',' + Math.floor((p.p[1] + 1) / 14) : '');
    const wide = tiny && [...p.s].sort((x, y) => x - y)[1] > 0.3; // широкие накладки участвуют в мягких тенях, иначе сквозь них видны тени стены
    const k = [p.k === 'c' && tiny && p.s[1] < 1 ? 'C' : p.k, c, p.sh ? 1 : 0, p.n === 'Cliff' ? 1 : 0, tiny ? 1 : 0, shell ? 1 : 0, cell, wide ? 1 : 0, LINE.test(p.n) ? 1 : 0].join('|'); (buckets.get(k) || buckets.set(k, []).get(k)).push(p);
  }
  const m4 = new THREE.Matrix4();
  for (const [k, list] of buckets) {
    const [g, mt, sh, cl, tiny, shell, cell, wide, line] = k.split('|');
    const im = new THREE.InstancedMesh(geos[g], mats[mt], list.length);
    list.forEach((p, i) => { im.setMatrixAt(i, partMatrix(p, m4)); col.set(p.c); if (mt === 'neon') col.multiplyScalar(SOFT.test(p.n) ? 1.1 : uniforms.neon); im.setColorAt(i, col); });
    im.castShadow = sh === '1' && mt !== 'glass' && mt !== 'neon'; im.receiveShadow = mt !== 'neon'; im.frustumCulled = !!cell; im.computeBoundingSphere();
    (mt === 'glass' || (tiny === '1' && wide === '0') ? noAO : cl === '1' ? far : root).add(im); im.renderOrder = mt === 'glass' ? 5 : shell === '1' ? -2 : 0; if (tiny === '1' && mt !== 'neon' && line === '0') small.push(im); dispose.push(im);
  }
  // ── графика ──
  const cache = new Map(); // одинаковая графика рисуется один раз, вся графика карты лежит на 1–3 листах и выводится одним вызовом на лист
  for (const d of map.decals) { const key = d.w + '|' + d.h + '|' + JSON.stringify(d.items); (cache.get(key) || cache.set(key, []).get(key)).push(d); }
  const same = new Map([...cache.values()].map((l) => [l[0], l])), v = new THREE.Vector3(), nv = new THREE.Vector3();
  for (const pg of packDecals([...same.keys()], uniforms.decalScale || 1)) {
    const P = [], N = [], UV = [], X = [];
    for (const o of pg.items) for (const d of same.get(o.d)) { decalMatrix(d, m4); nv.set(0, 0, -1).transformDirection(m4); const k = P.length / 3; // лицо смотрит на −Z: право зрителя — это −X
      for (const [a, b] of [[0, 0], [1, 0], [1, 1], [0, 1]]) { v.set((0.5 - a) * d.w, (0.5 - b) * d.h, 0).applyMatrix4(m4).addScaledVector(nv, 0.05); P.push(v.x, v.y, v.z); N.push(nv.x, nv.y, nv.z); UV.push((o.x + a * o.s[0]) / pg.W, 1 - (o.y + b * o.s[1]) / pg.H); } X.push(k, k + 2, k + 1, k, k + 3, k + 2); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(UV, 2)); g.setIndex(X);
    const mat = inject(new THREE.MeshStandardMaterial({ map: pg.t, transparent: true, roughness: 0.8, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, depthWrite: false, clippingPlanes: clip }), false);
    const me = new THREE.Mesh(g, mat); me.receiveShadow = true; me.renderOrder = 2; me.frustumCulled = false; noAO.add(me); dispose.push(pg.t, mat, g);
  }
  Object.values(mats).forEach((m) => dispose.push(m));
  return { root, noAO, far, small, dispose() { root.removeFromParent(); dispose.forEach((d) => d.dispose()); } };
}

export function makeSky() {
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, depthTest: false, fog: false,
    uniforms: { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, bot: { value: new THREE.Color() }, pd: { value: new THREE.Vector3(0, .3, -1) }, ps: { value: 0.2 }, pc: { value: new THREE.Color() }, pc2: { value: new THREE.Color() } },
    vertexShader: 'varying vec3 d; void main(){ d=position; vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.); gl_Position=p.xyww; }',
    fragmentShader: `varying vec3 d; uniform vec3 top,hor,bot,pd,pc,pc2; uniform float ps;
      void main(){ vec3 v=normalize(d); vec3 c=v.y>0.?mix(hor,top,pow(v.y,.55)):mix(hor,bot,pow(-v.y,.4));
      if(ps>0.){ float a=acos(clamp(dot(v,normalize(pd)),-1.,1.)); float k=smoothstep(ps,ps-.004,a); vec3 e=normalize(pd); vec3 r=normalize(cross(vec3(0,1,0),e)); float s=dot(v,r)/sin(ps)*.5+.5; float b=.5+.5*sin((v.y-e.y)*70.+sin(s*4.)); vec3 pcol=mix(pc,pc2,clamp(s*.9+b*.12,0.,1.)); c=mix(c,mix(pcol,hor,.35+.4*clamp(1.-(v.y-e.y+ps)/(2.*ps),0.,1.)),k*.92);
        float rr=abs(length(vec2(dot(v,r), (v.y-e.y)*3.4+dot(v,r)*.7))-ps*1.75); c=mix(c,mix(pc2,hor,.4),smoothstep(.02,.0,rr)*.35*(1.-k)*step(0.,dot(v,e))); }
      gl_FragColor=vec4(c,1.); }`,
  });
  const m = new THREE.Mesh(new THREE.SphereGeometry(10, 32, 16), mat); m.frustumCulled = false; m.renderOrder = -10; return m;
}
