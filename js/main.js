import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { buildMap, makeSky, solidCut } from './scene.js';
import { Walker, BODY } from './walker.js';
import { MAPS } from './maps/index.js';

const $ = (id) => document.getElementById(id);
const coarse = matchMedia('(pointer: coarse)').matches; if (coarse) document.body.classList.add('touch');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

const renderer = new THREE.WebGLRenderer({ canvas: $('view'), antialias: false, powerPreference: 'high-performance' });
renderer.localClippingEnabled = true;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.shadowMap.autoUpdate = false;
renderer.toneMapping = THREE.NeutralToneMapping;
const scene = new THREE.Scene(); scene.fog = new THREE.FogExp2(0x9aa7ad, 0.002);
const camera = new THREE.PerspectiveCamera(50, 1, 0.3, 1600);
const sky = makeSky(); scene.add(sky);
const hemi = new THREE.HemisphereLight(0xffffff, 0x888888, 1.2), sun = new THREE.DirectionalLight(0xffffff, 3);
sun.castShadow = true; sun.shadow.mapSize.set(coarse ? 2048 : 4096, coarse ? 2048 : 4096); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.12;
scene.add(hemi, sun, sun.target);
const plane = new THREE.Plane(new THREE.Vector3(0, -1, 0), 999);
const uniforms = { planes: [plane], uCut: { value: 999 }, uSky: { value: 0.1 }, uCutC: { value: new THREE.Color('#17181a') }, uGain: { value: 1 }, neon: 2.2, decalScale: coarse ? 0.6 : 1 };

const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: coarse ? 0 : 4 }));
composer.addPass(new RenderPass(scene, camera));
let hidden = [];
const ao = new GTAOPass(scene, camera, 4, 4); ao.normalMaterial.clippingPlanes = [plane]; ao.normalMaterial.side = THREE.DoubleSide; ao.normalMaterial.onBeforeCompile = (sh) => solidCut(sh, uniforms.uCut);
ao.updateGtaoMaterial({ radius: 3.2, distanceExponent: 1.4, thickness: 2, scale: 1.25, samples: 12, distanceFallOff: 1, screenSpaceRadius: false });
ao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 5, radiusExponent: 1.4, rings: 2, samples: 12 }); ao.blendIntensity = 0.85;
// мягкое затенение ошибается на стыках граней: по кромкам и углам бегут светлые и тёмные пиксели.
// Берём медиану девяти соседних значений: цепочка пикселей в окне 3×3 — это всего три значения, она отбрасывается (сортировка тройками, без циклов)
ao.blendMaterial.fragmentShader = ao.blendMaterial.fragmentShader.replace('void main() {', `float at(vec2 o) { return texture2D(tDiffuse, vUv + o / vec2(textureSize(tDiffuse, 0))).r; }
  void main() { vec3 a = vec3(at(vec2(-1, -1)), at(vec2(0, -1)), at(vec2(1, -1))), b = vec3(at(vec2(-1, 0)), at(vec2(0, 0)), at(vec2(1, 0))), c = vec3(at(vec2(-1, 1)), at(vec2(0, 1)), at(vec2(1, 1)));
  vec3 t = min(a, b); b = max(a, b); a = t; t = min(b, c); c = max(b, c); b = t; t = min(a, b); b = max(a, b); a = t;
  float lo = max(max(a.x, a.y), a.z), hi = min(min(c.x, c.y), c.z), md = max(min(b.x, b.y), min(max(b.x, b.y), b.z)), m = max(min(lo, md), min(max(lo, md), hi));`).replace('vec4 texel = texture2D( tDiffuse, vUv );', 'vec4 texel = vec4(vec3(m), 1.);');
const aoR = ao.render.bind(ao); ao.render = (...a) => { hidden.forEach((o) => { o.visible = false; }); sky.visible = false; aoR(...a); hidden.forEach((o) => { o.visible = true; }); sky.visible = true; };
if (!coarse) composer.addPass(ao);
const bloom = new UnrealBloomPass(new THREE.Vector2(4, 4), 0.35, 0.7, 1.0); composer.addPass(bloom);
composer.addPass(new OutputPass());

const orbit = new OrbitControls(camera, renderer.domElement);
orbit.enableDamping = !calm; orbit.dampingFactor = 0.08; orbit.maxPolarAngle = Math.PI * 0.495; orbit.minDistance = 8; orbit.maxDistance = 900;
orbit.addEventListener('start', () => { fly = null; mark('shots', -1); });

const S = { i: -1, map: null, built: null, walker: null, view: 'out', yaw: 0, pitch: 0, room: null };
let fly = null, cutY = 999, cutTo = 999;
const store = new Map();
const lerpC = new THREE.Color(), tmp = new THREE.Vector3();

// Качество: если кадры стабильно долгие, снижаем разрешение, затем тени в углах. Обратно не поднимаем.
const Q = { level: 0, n: 0, sum: 0, skip: 40 };
function watchSpeed(d) {
  if (Q.level > 2 || document.hidden) return; if (Q.skip > 0) { Q.skip--; return; }
  if (d > 0.6) return; Q.sum += d; if (++Q.n < 45 && Q.sum < 3) return;
  if (Q.sum / Q.n > 1 / 38) { Q.level++; resize(); } Q.n = Q.sum = 0; Q.skip = 20;
}
function resize() {
  const w = innerWidth, h = innerHeight, pr = Math.min(devicePixelRatio, coarse ? 1.25 : 1.5) * [1, 0.7, 0.7, 0.5][Q.level]; ao.enabled = Q.level < 2;
  renderer.setPixelRatio(pr); renderer.setSize(w, h, false); composer.setPixelRatio(pr); composer.setSize(w, h);
  camera.aspect = w / h; camera.updateProjectionMatrix();
}
addEventListener('resize', resize);

function getMap(i) { if (!store.has(i)) store.set(i, MAPS[i].make()); return store.get(i); }

function setMap(i) {
  if (S.walk) stopWalk();
  S.built?.dispose(); S.walker?.dispose(); S.walker = null;
  const map = S.map = getMap(i); S.i = i;
  const E = map.meta.env;
  S.built = buildMap(map, uniforms); scene.add(S.built.root); hidden = [S.built.noAO];
  const u = sky.material.uniforms; u.top.value.set(E.sky[0]); u.hor.value.set(E.sky[1]); u.bot.value.set(E.sky[2]);
  if (E.planet) { u.pd.value.fromArray(E.planet.dir).normalize(); u.ps.value = E.planet.size; u.pc.value.set(E.planet.c); u.pc2.value.set(E.planet.c2); } else u.ps.value = 0;
  hemi.color.set(E.hemi[0]); hemi.groundColor.set(E.hemi[1]); hemi.intensity = E.hemi[2];
  sun.color.set(E.sun.c); sun.intensity = E.sun.i;
  const b = map.meta.bounds, cx = (b[0] + b[2]) / 2, cz = (b[1] + b[3]) / 2, R = Math.hypot(b[2] - b[0], b[3] - b[1]) / 2 + 12;
  sun.target.position.set(cx, 0, cz); sun.position.set(cx, 0, cz).addScaledVector(tmp.fromArray(E.sun.dir).normalize(), 260);
  Object.assign(sun.shadow.camera, { left: -R, right: R, top: R, bottom: -R, near: 20, far: 520 }); sun.shadow.camera.updateProjectionMatrix();
  uniforms.uGain.value = E.gain ?? 1; uniforms.uSky.value = E.indoorSky ?? 0.1;
  renderer.toneMappingExposure = E.exposure ?? 1; bloom.strength = E.bloom ?? 0.35;
  uniforms.uCutC.value.set(map.meta.colors.cut || '#17181a');
  scene.fog.color.set(E.fog.c); scene.fog.density = E.fog.d;
  document.documentElement.style.setProperty('--paint', map.meta.colors.main); document.documentElement.style.setProperty('--on', map.meta.onMain || '#191b1d');
  mark('maps', i);
  $('desc').textContent = map.meta.desc;
  const bb = map.meta.size, n = map.rooms.filter((r) => !r.aux).length;
  $('stats').innerHTML = [['Здание, studs', bb.join('×')], ['Помещений', n], ['Деталей', map.parts.length], ['Игроков', map.meta.players]].map(([a, v]) => `<div><dt>${a}</dt><dd>${v}</dd></div>`).join('');
  const lv = map.meta.levels;
  $('views').innerHTML = `<button data-v="menu">Меню</button><button data-v="out">Снаружи</button>` + lv.map((l, k) => `<button data-v="f${k}">${l.name}</button>`).join('') + `<button data-v="walk">Прогулка</button>`;
  $('shots').innerHTML = map.shots.map((s, k) => `<button data-s="${k}">${s.name}</button>`).join('');
  $('labels').innerHTML = ''; labels = map.rooms.filter((r) => !r.aux).map((r) => { const e = document.createElement('span'); e.textContent = r.name; $('labels').append(e); return { r, e }; });
  Q.skip = 40; Q.n = Q.sum = 0; setView('out', true);
}
let labels = [];
const mark = (id, i) => [...$(id).children].forEach((b, k) => b.setAttribute('aria-pressed', k === i));

function goCam(eye, look, fov, now) {
  const to = { e: new THREE.Vector3(...eye), l: new THREE.Vector3(...look), f: fov };
  if (now || calm) { camera.position.copy(to.e); orbit.target.copy(to.l); camera.fov = fov; camera.updateProjectionMatrix(); orbit.update(); fly = null; return; }
  fly = { t: 0, e0: camera.position.clone(), l0: orbit.target.clone(), f0: camera.fov, ...to };
}
function setCut(y, now) { cutTo = y; if (now || calm) cutY = y; }
function setView(v, now) {
  if (v === 'menu') return openMenu();
  if (S.walk && v !== 'walk') stopWalk();
  S.view = v; S.built.far.visible = v[0] !== 'f'; const m = S.map.meta; document.body.classList.toggle('plan', v[0] === 'f');
  [...$('views').children].forEach((b) => b.setAttribute('aria-pressed', b.dataset.v === v)); mark('shots', -1);
  if (v === 'walk') return startWalk();
  const asp = innerWidth / innerHeight, k = Math.max(1, (v[0] === 'f' ? 1.3 : 0.95) / asp);
  S.k = k; const push = (eye, look) => eye.map((q, i) => look[i] + (q - look[i]) * k);
  if (v === 'out') { setCut(999, now); goCam(push(m.view.eye, m.view.look), m.view.look, 42, now); }
  else { const L = m.levels[+v[1]]; setCut(L.cut, now); const [a, b, c, d] = m.bounds, X = L.center || m.planCenter || [(a + c) / 2, (b + d) / 2]; const look = [X[0], L.cut - 10, X[1]]; goCam(push([X[0] + (m.planTilt?.[0] ?? 0), L.cut + (L.h || m.planH || 190), X[1] + (L.tilt ?? m.planTilt?.[1] ?? 95)], look), look, 42, now); }
}
function setShot(k, now) {
  if (S.walk) stopWalk(); const s = S.map.shots[k]; if (!s) return; S.view = 'shot'; S.built.far.visible = true; document.body.classList.remove('plan');
  [...$('views').children].forEach((b) => b.setAttribute('aria-pressed', false)); mark('shots', k);
  setCut(s.cut ?? 999, true); goCam(s.eye, s.look, s.fov, now || true);
}

// ── прогулка ──
const keys = new Set(); let hop = 0, touchMove = { x: 0, y: 0 };
function startWalk(resume) {
  const keep = resume === true && S.walker; closeMenu(); S.built.far.visible = true; document.body.classList.remove('plan'); S.walk = true; S.view = 'walk'; document.body.classList.add('walk'); orbit.enabled = false; fly = null; setCut(999, true);
  if (!S.walker) S.walker = new Walker(S.map.parts);
  const sp = S.map.meta.walk || S.map.markers.find((m) => m.type === 'spawn') || { p: [0, 2, 0], yaw: 0 };
  if (!keep) { S.walker.pos.set(sp.p[0], sp.p[1] + 1, sp.p[2]); S.yaw = sp.yaw * Math.PI / 180; S.pitch = 0; } S.walker.vel.set(0, 0, 0); S.walker.fly = false; S.room = null;
  camera.fov = 75; camera.updateProjectionMatrix();
  $('help').textContent = coarse ? 'Круг слева — идти, палец по экрану — смотреть' : 'WASD — идти, мышь — смотреть, Shift — бег, пробел — прыжок';
  $('help').hidden = false; clearTimeout(S.helpT); S.helpT = setTimeout(() => { $('help').hidden = true; }, 7000);
  if (!coarse && !S.noLock) try { renderer.domElement.requestPointerLock()?.catch?.(() => {}); } catch { /* без захвата мыши: смотреть перетаскиванием */ }
}
function stopWalk() { S.walk = false; keys.clear(); drag = null; S.locked = false; document.body.classList.remove('walk'); orbit.enabled = true; if (document.pointerLockElement) document.exitPointerLock(); const d = new THREE.Vector3(); camera.getWorldDirection(d); orbit.target.copy(camera.position).addScaledVector(d, 20); }
addEventListener('keydown', (e) => { if (!S.walk) return; if (e.code === 'Escape') { openMenu(true); return; } keys.add(e.code); if (e.code === 'Space' && !e.repeat) hop = 0.12; if (/Space|Arrow/.test(e.code)) e.preventDefault(); });
addEventListener('keyup', (e) => keys.delete(e.code)); addEventListener('blur', () => keys.clear());
document.addEventListener('pointerlockchange', () => { if (!document.pointerLockElement && S.walk && S.locked) openMenu(true); S.locked = !!document.pointerLockElement; });
let drag = null;
renderer.domElement.addEventListener('pointerdown', (e) => { if (S.walk) { drag = [e.clientX, e.clientY, e.pointerId]; if (!coarse && !document.pointerLockElement) try { renderer.domElement.requestPointerLock()?.catch?.(() => {}); } catch { /* нет захвата */ } } });
addEventListener('pointermove', (e) => { if (!S.walk) return; let dx = 0, dy = 0; if (document.pointerLockElement) { dx = e.movementX; dy = e.movementY; } else if (drag && e.pointerId === drag[2]) { dx = (e.clientX - drag[0]) * 1.6; dy = (e.clientY - drag[1]) * 1.6; drag[0] = e.clientX; drag[1] = e.clientY; } S.yaw -= dx * 0.0024; S.pitch = Math.max(-1.45, Math.min(1.45, S.pitch - dy * 0.0024)); });
addEventListener('pointerup', (e) => { if (drag?.[2] === e.pointerId) drag = null; });
const st = $('stick'), knob = st.firstElementChild;
const stm = (e) => { const r = st.getBoundingClientRect(); let x = (e.clientX - r.left - 60) / 50, y = (e.clientY - r.top - 60) / 50; const l = Math.max(1, Math.hypot(x, y)); x /= l; y /= l; touchMove = { x, y }; knob.style.transform = `translate(${x * 40}px,${y * 40}px)`; };
st.addEventListener('pointerdown', (e) => { st.setPointerCapture(e.pointerId); stm(e); }); st.addEventListener('pointermove', (e) => { if (st.hasPointerCapture(e.pointerId)) stm(e); });
st.addEventListener('pointerup', () => { touchMove = { x: 0, y: 0 }; knob.style.transform = ''; });

// ── меню ──
function openMenu(paused) {
  if (S.walk) stopWalk(); document.body.classList.add('menu'); document.body.classList.remove('plan'); $('resume').hidden = !paused;
  setView('out', true); orbit.autoRotate = !calm; orbit.autoRotateSpeed = 0.35; orbit.enabled = false; $('menu').scrollTop = 0; (paused ? $('resume') : $('cards').children[S.i])?.focus({ preventScroll: true });
}
function closeMenu() { document.body.classList.remove('menu'); orbit.autoRotate = false; orbit.enabled = true; }
function enter(i) { if (i !== S.i) setMap(i); S.quiet = '#' + MAPS[i].id; if (location.hash !== S.quiet) history.replaceState(null, '', S.quiet); setView('walk'); }
$('cards').innerHTML = MAPS.map((m, i) => `<button data-m="${i}" style="--c:${m.color};--o:${m.on}"><img src="./img/${m.id}.jpg" alt="" width="960" height="600"><span><b>${m.name}</b>${m.about}</span></button>`).join('');
$('cards').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { b.blur(); enter(+b.dataset.m); } });
$('resume').addEventListener('click', (e) => { e.currentTarget.blur(); startWalk(true); });
$('look').addEventListener('click', () => { closeMenu(); setView('out', true); });
$('quit').addEventListener('click', () => openMenu(true));
$('jump').addEventListener('pointerdown', (e) => { e.preventDefault(); hop = 0.12; });
if (coarse) $('keys').textContent = 'Круг слева — идти, палец по экрану — смотреть';

$('maps').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) location.hash = MAPS[+b.dataset.m].id; });
$('views').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { b.blur(); setView(b.dataset.v); } });
$('shots').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) setShot(+b.dataset.s); });
addEventListener('hashchange', () => { const i = MAPS.findIndex((m) => '#' + m.id === location.hash); setMap(i < 0 ? 0 : i); });

// ── кадр ──
function drawLabels() {
  const on = /^f\d/.test(S.view) && !fly; $('labels').style.display = on ? '' : 'none'; if (!on) return;
  const L = S.map.meta.levels[+S.view[1]], w = innerWidth, h = innerHeight, used = [];
  for (const { r, e } of labels) {
    const vis = r.y < L.cut && r.y + r.h > L.cut - 1 || (r.y <= L.y + 0.1 && r.y + r.h > L.y + 1);
    tmp.set((r.r[0] + r.r[2]) / 2 + (r.lab?.[0] || 0), Math.max(r.y, L.y) + 1, (r.r[1] + r.r[3]) / 2 + (r.lab?.[1] || 0)).project(camera);
    if (!vis || tmp.z > 1) { e.style.visibility = 'hidden'; continue; }
    const W = e.offsetWidth, x = (tmp.x * 0.5 + 0.5) * w - W / 2, y = (-tmp.y * 0.5 + 0.5) * h - 10;
    const hit = used.some((u) => x < u[0] + u[2] && x + W > u[0] && Math.abs(y - u[1]) < 20);
    e.style.visibility = hit ? 'hidden' : ''; if (!hit) { used.push([x, y, W]); e.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; }
  }
}
const SMALL_FAR = coarse ? 80 : 130; // дальше этого мелочь не рисуется
const timer = new THREE.Timer(); timer.connect(document);
const wish = new THREE.Vector3(); let shadowKey = '';
function frame() {
  timer.update(); const raw = Math.max(timer.getDelta(), 0), dt = Math.min(raw, 0.05);
  if (!S.map) return; if (!S.still) watchSpeed(raw);
  if (S.walk) {
    const f = (keys.has('KeyW') || keys.has('ArrowUp') ? 1 : 0) - (keys.has('KeyS') || keys.has('ArrowDown') ? 1 : 0) - touchMove.y, r = (keys.has('KeyD') || keys.has('ArrowRight') ? 1 : 0) - (keys.has('KeyA') || keys.has('ArrowLeft') ? 1 : 0) + touchMove.x;
    wish.set(-Math.sin(S.yaw) * f + Math.cos(S.yaw) * r, 0, -Math.cos(S.yaw) * f - Math.sin(S.yaw) * r); if (wish.lengthSq() > 1) wish.normalize(); wish.multiplyScalar(keys.has('ShiftLeft') ? BODY.run : BODY.speed);
    S.walker.step(dt, wish, keys.has('Space') || hop > 0); hop -= dt; if (S.walker.pos.y < -60) startWalk(false);
    camera.position.copy(S.walker.pos); camera.position.y += BODY.eye; camera.rotation.set(S.pitch, S.yaw, 0, 'YXZ');
  } else {
    if (fly) { fly.t = Math.min(1, fly.t + dt / 0.9); const k = 1 - Math.pow(1 - fly.t, 3); camera.position.lerpVectors(fly.e0, fly.e, k); orbit.target.lerpVectors(fly.l0, fly.l, k); camera.fov = fly.f0 + (fly.f - fly.f0) * k; camera.updateProjectionMatrix(); if (fly.t >= 1) fly = null; }
    orbit.update(dt);
  }
  // срез
  if (cutY !== cutTo) { if (cutTo > 500) { cutY = cutY > 60 ? cutTo : cutY + dt * 60; } else { if (cutY > 60) cutY = 60; const d = cutTo - cutY; cutY = Math.abs(d) < 0.05 ? cutTo : cutY + d * Math.min(1, dt * 9); } }
  plane.constant = uniforms.uCut.value = cutY; uniforms.uGain.value = (S.map.meta.env.gain ?? 1) * (cutY < 500 ? 0.62 : 1); // в разрезе комнаты дополнительно освещает солнце
  // комната камеры: дымка её цвета
  const q = S.map.rooms.find((r) => camera.position.x > r.r[0] && camera.position.x < r.r[2] && camera.position.z > r.r[1] && camera.position.z < r.r[3] && camera.position.y > (r.volY ?? r.y) && camera.position.y < r.y + r.h && cutY > r.y + r.h);
  const E = S.map.meta.env, far = !S.walk && S.view !== 'shot';
  lerpC.set(q?.light?.haze || E.fog.c); const fd = q ? (q.light?.hd ?? 0.004) : far ? E.fog.d * 0.45 / (S.k || 1) : E.fog.d, kf = S.still ? 1 : Math.min(1, dt * 5);
  scene.fog.color.lerp(lerpC, kf); scene.fog.density += (fd - scene.fog.density) * kf;
  if (S.walk) { const n = q ? q.name : 'Двор'; if (n !== S.room) { S.room = n; $('room').textContent = n; } }
  const near = S.walk ? 0.35 : 2; if (camera.near !== near) { camera.near = near; camera.updateProjectionMatrix(); } // чем дальше ближняя граница, тем точнее глубина и тем меньше мигают тонкие накладки
  sky.position.copy(camera.position);
  for (const m of S.built.small) m.visible = !S.walk || m.boundingSphere.center.distanceTo(camera.position) - m.boundingSphere.radius < SMALL_FAR;
  const key = S.i + ':' + cutY.toFixed(2); if (key !== shadowKey) { renderer.shadowMap.needsUpdate = true; shadowKey = key; }
  composer.render(dt); drawLabels();
}

$('maps').innerHTML = MAPS.map((m, i) => `<button data-m="${i}" style="--c:${m.color}"><i></i>${m.name}</button>`).join('');
Object.assign(window, { renderer, scene, camera, api: { S, setMap, setView, setShot, goCam, setCut, MAPS, walkTo: (p, yaw = 0, pitch = 0) => { S.noLock = true; startWalk(); S.walker.fly = true; S.walker.pos.set(...p); S.yaw = yaw * Math.PI / 180; S.pitch = pitch * Math.PI / 180; } } });
(async () => {
  try { await Promise.race([Promise.all([document.fonts.load('700 40px "Roboto Mono"', '0123АЯ'), document.fonts.load('400 40px Michroma', 'ABC')]), new Promise((r) => setTimeout(r, 2500))]); } catch { /* запасной шрифт */ }
  resize(); const i = MAPS.findIndex((m) => '#' + m.id === location.hash); setMap(i < 0 ? 0 : i); openMenu();
  renderer.setAnimationLoop(frame); requestAnimationFrame(() => requestAnimationFrame(() => { $('load').classList.add('off'); window.ready = true; }));
})();
