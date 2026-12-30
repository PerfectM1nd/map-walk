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
  return { b, c, s, w };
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

function drawDecal(d) {
  const maxPx = 1024, k = Math.min(48, maxPx / d.w, maxPx / d.h);
  const cv = document.createElement('canvas'); cv.width = Math.max(4, Math.round(d.w * k)); cv.height = Math.max(4, Math.round(d.h * k));
  const g = cv.getContext('2d'); g.scale(cv.width / d.w, cv.height / d.h);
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
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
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
      Object.assign(sh.uniforms, U);
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP; varying vec3 vWN;')
        .replace('#include <project_vertex>', `#include <project_vertex>
        { vec4 wp = vec4(transformed,1.); vec3 wn = objectNormal;
        #ifdef USE_INSTANCING
          wp = instanceMatrix*wp; mat3 im2=mat3(instanceMatrix); wn /= vec3(dot(im2[0],im2[0]),dot(im2[1],im2[1]),dot(im2[2],im2[2])); wn = im2*wn;
        #endif
        vWP=(modelMatrix*wp).xyz; vWN=normalize(mat3(modelMatrix)*wn); }`);
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
        varying vec3 vWP; varying vec3 vWN;
        uniform highp usampler2D uIds; uniform highp sampler2D uRooms; uniform vec4 uBox; uniform float uSky; uniform vec3 uCutC; uniform float uGain;
        int roomId(vec3 p){ int k=int(floor((p.y+14.)/14.)); ivec2 c=ivec2(floor(p.xz-uBox.xy)); if(k<0||k>=${SLICES}||c.x<0||c.y<0||c.x>=int(uBox.z)||c.y>=int(uBox.w)) return 0; return int(texelFetch(uIds, ivec2(c.x, k*int(uBox.w)+c.y),0).r); }`)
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
        .replace('#include <opaque_fragment>', `${cap ? 'if(!gl_FrontFacing) outgoingLight=uCutC;' : ''}\n#include <opaque_fragment>`);
    };
    mat.customProgramCacheKey = () => 'room' + cap;
    return mat;
  };
  const clip = uniforms.planes;
  const base = { side: THREE.DoubleSide, shadowSide: THREE.BackSide, clippingPlanes: clip, clipShadows: true };
  const mats = {
    matte: inject(new THREE.MeshStandardMaterial({ ...base, roughness: 0.82, metalness: 0 }), true),
    satin: inject(new THREE.MeshStandardMaterial({ ...base, roughness: 0.5, metalness: 0.02 }), true),
    neon: new THREE.MeshBasicMaterial({ clippingPlanes: clip }),
    glass: inject(new THREE.MeshStandardMaterial({ roughness: 0.08, metalness: 0, transparent: true, opacity: 0.26, depthWrite: false, clippingPlanes: clip }), false),
  };
  const cls = (p) => p.m === 'Neon' ? 'neon' : p.m === 'Glass' ? 'glass' : (p.m === 'Concrete' || p.m === 'Rock' || p.m === 'Fabric' || p.m === 'Ground') ? 'matte' : 'satin';

  const buckets = new Map();
  for (const p of map.parts) { if (p.t >= 1) continue; const k = p.k + '|' + cls(p) + '|' + (p.sh ? 1 : 0) + '|' + (p.n === 'Cliff' ? 1 : 0); (buckets.get(k) || buckets.set(k, []).get(k)).push(p); }
  const m4 = new THREE.Matrix4();
  for (const [k, list] of buckets) {
    const [g, mt, sh, cl] = k.split('|');
    const im = new THREE.InstancedMesh(geos[g], mats[mt], list.length);
    list.forEach((p, i) => { im.setMatrixAt(i, partMatrix(p, m4)); col.set(p.c); if (mt === 'neon') col.multiplyScalar(uniforms.neon); im.setColorAt(i, col); });
    im.castShadow = sh === '1' && mt !== 'glass' && mt !== 'neon'; im.receiveShadow = mt !== 'neon'; im.frustumCulled = false;
    (mt === 'glass' ? noAO : cl === '1' ? far : root).add(im); if (mt === 'glass') im.renderOrder = 5; dispose.push(im);
  }
  // ── графика ──
  const cache = new Map(), plane = new THREE.PlaneGeometry(1, 1); plane.rotateY(Math.PI); dispose.push(plane);
  for (const d of map.decals) {
    const key = d.w + '|' + d.h + '|' + JSON.stringify(d.items);
    let mat = cache.get(key);
    if (!mat) { const t = drawDecal(d); mat = inject(new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: 0.8, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, depthWrite: false, clippingPlanes: clip }), false); cache.set(key, mat); dispose.push(t, mat); }
    const me = new THREE.Mesh(plane, mat); decalMatrix(d, me.matrix); me.matrix.multiply(m4.makeScale(d.w, d.h, 1)); me.matrixAutoUpdate = false; me.receiveShadow = true;
    const n = new THREE.Vector3(0, 0, -1).transformDirection(me.matrix); me.matrix.elements[12] += n.x * 0.05; me.matrix.elements[13] += n.y * 0.05; me.matrix.elements[14] += n.z * 0.05;
    me.renderOrder = 2; noAO.add(me);
  }
  Object.values(mats).forEach((m) => dispose.push(m));
  return { root, noAO, far, dispose() { root.removeFromParent(); dispose.forEach((d) => d.dispose()); } };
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
