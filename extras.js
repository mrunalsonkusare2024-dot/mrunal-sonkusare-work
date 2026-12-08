/* Street extras for Mrunal's planet: work on the shopfronts, the cinema show, things you can tap,
   emotes, seasonal decorations and a synthesized soundscape. Talks to world.js through window.__planet. */
(() => {
'use strict';
const P = window.__planet; if (!P) return;
const T = THREE, V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), $ = s => document.querySelector(s);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const pick = a => a[Math.floor(Math.random() * a.length)];
const store = P.store = {
  get(k, d) { try { const v = localStorage.getItem('mp_' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('mp_' + k, JSON.stringify(v)); } catch (e) {} }
};
let tt; const toast = P.toast = t => { const el = $('#toast'); if (!el) return; el.textContent = t; el.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => el.classList.remove('on'), 4200); };
const stopById = id => P.STOPS.find(s => s.id === id);

/* ========================= sound: all synthesized, nothing to download ========================= */
const Snd = P.snd = (() => {
  let ac = null, out = null, noise = null, amb = null, on = store.get('sound', true);
  const ready = () => !!ac && ac.state === 'running';
  function init() {
    if (ac) { if (ac.state === 'suspended') ac.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    try { ac = new AC(); } catch (e) { return; }
    out = ac.createGain(); out.gain.value = on ? 0.7 : 0; out.connect(ac.destination);
    noise = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate);
    const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const bed = (type, f, q) => { const s = ac.createBufferSource(); s.buffer = noise; s.loop = true; const fl = ac.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; const g = ac.createGain(); g.gain.value = 0; s.connect(fl).connect(g).connect(out); s.start(); return g; };
    amb = { town: bed('lowpass', 360, 0.7), rain: bed('bandpass', 2600, 0.5), wind: bed('lowpass', 900, 0.3) };
    // crickets: a high tone chopped very fast
    const o = ac.createOscillator(), am = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain();
    o.frequency.value = 4600; am.gain.value = 0; l.frequency.value = 32; lg.gain.value = 1; l.connect(lg).connect(am.gain);
    amb.crick = ac.createGain(); amb.crick.gain.value = 0; o.connect(am).connect(amb.crick).connect(out); o.start(); l.start();
  }
  ['pointerdown', 'keydown', 'touchstart'].forEach(ev => addEventListener(ev, init, { passive: true }));
  const env = (g, t0, a, peak, d) => { g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(peak, t0 + a); g.gain.exponentialRampToValueAtTime(0.0001, t0 + a + d); };
  function tone(type, f0, f1, dur, peak = 0.2, when = 0, filt) {
    if (!ready() || !on) return;
    const t0 = ac.currentTime + when, o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.setValueAtTime(f0, t0); if (f1) o.frequency.exponentialRampToValueAtTime(f1, t0 + dur);
    let n = o; if (filt) { const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = filt; o.connect(f); n = f; }
    n.connect(g).connect(out); env(g, t0, Math.min(0.02, dur / 4), peak, dur); o.start(t0); o.stop(t0 + dur + 0.05);
  }
  function hiss(f, q, dur, peak = 0.2, when = 0, type = 'bandpass') {
    if (!ready() || !on) return;
    const t0 = ac.currentTime + when, s = ac.createBufferSource(), fl = ac.createBiquadFilter(), g = ac.createGain();
    s.buffer = noise; fl.type = type; fl.frequency.value = f; fl.Q.value = q; s.connect(fl).connect(g).connect(out);
    env(g, t0, 0.005, peak, dur); s.start(t0, Math.random()); s.stop(t0 + dur + 0.05);
  }
  const fx = {
    step: () => hiss(650 + Math.random() * 300, 1.2, 0.06, 0.07),
    chirp: () => { const b = 2600 + Math.random() * 1600, n = 2 + (Math.random() * 3 | 0); for (let i = 0; i < n; i++) tone('sine', b, b * 1.35, 0.07, 0.045, i * 0.11); },
    honk: () => { for (const w of [0, 0.26]) { tone('square', 392, 0, 0.18, 0.07, w, 1400); tone('square', 494, 0, 0.18, 0.05, w, 1400); } },
    meow: () => { tone('sawtooth', 520, 880, 0.18, 0.05, 0, 1800); tone('sawtooth', 880, 460, 0.35, 0.05, 0.18, 1600); },
    bark: () => { for (const w of [0, 0.18]) { hiss(900, 0.8, 0.09, 0.2, w); tone('square', 310, 185, 0.1, 0.07, w, 900); } },
    stamp: () => { tone('sine', 150, 60, 0.25, 0.35); hiss(2400, 0.7, 0.05, 0.12); },
    clap: () => { for (const w of [0, 0.012, 0.024]) hiss(1400, 0.9, 0.03, 0.12, w); },
    chime: () => [523, 659, 784, 1047].forEach((f, i) => tone('triangle', f, 0, 0.5, 0.09, i * 0.11)),
    click: () => tone('triangle', 1200, 900, 0.05, 0.05),
    lamp: () => { tone('sine', 880, 1320, 0.12, 0.05); hiss(5000, 0.5, 0.05, 0.03); },
    pop: () => tone('sine', 600, 1100, 0.09, 0.07),
    whoosh: () => hiss(1200, 0.4, 0.45, 0.1, 0, 'lowpass'),
    boom: () => { tone('sine', 90, 40, 0.6, 0.18); hiss(400, 0.4, 0.5, 0.1, 0, 'lowpass'); for (let i = 0; i < 7; i++) hiss(4000 + Math.random() * 3000, 1, 0.04, 0.04, 0.35 + Math.random() * 0.6); },
    tick: () => hiss(3200, 2, 0.015, 0.025),
    cheer: () => { for (let i = 0; i < 6; i++) tone('triangle', 500 + Math.random() * 500, 700 + Math.random() * 600, 0.2, 0.035, Math.random() * 0.3); }
  };
  // engines: the three nearest vehicles each get a voice (low saw + growl + tyre hiss), panned to where they are
  const ENGINE = { VEH_City_Bus: 36, VEH_Delivery_Van: 44, VEH_Taxi: 54, VEH_Car_Mint: 58, VEH_Car_Pink: 62, VEH_Scooter: 92 };
  const voices = [];
  function voice() {
    const o1 = ac.createOscillator(), o2 = ac.createOscillator(), lp = ac.createBiquadFilter(), g = ac.createGain(), pan = ac.createStereoPanner ? ac.createStereoPanner() : null;
    o1.type = 'sawtooth'; o2.type = 'square'; lp.type = 'lowpass'; lp.frequency.value = 420; lp.Q.value = 2; g.gain.value = 0;
    const am = ac.createGain(); am.gain.value = 1; const lfo = ac.createOscillator(), lg = ac.createGain(); lfo.frequency.value = 18; lg.gain.value = 0; lfo.connect(lg).connect(am.gain);
    const ns = ac.createBufferSource(); ns.buffer = noise; ns.loop = true; const nb = ac.createBiquadFilter(); nb.type = 'bandpass'; nb.frequency.value = 600; nb.Q.value = 0.6; const ng = ac.createGain(); ng.gain.value = 0.5;
    o1.connect(lp); o2.connect(lp); ns.connect(nb).connect(ng).connect(lp); lp.connect(am).connect(g);
    if (pan) g.connect(pan).connect(out); else g.connect(out);
    o1.start(); o2.start(); lfo.start(); ns.start();
    return { o1, o2, lp, g, pan, lfo, lg, car: null };
  }
  function engines(dt) {
    if (!voices.length) for (let i = 0; i < 3; i++) voices.push(voice());
    const y = P.you, cam = P.cam; if (!y || !cam) return;
    const right = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 0), t = ac.currentTime;
    const near = P.cars.filter(c => c.p).map(c => ({ c, d: c.p.distanceTo(y.p) })).filter(x => x.d < 26).sort((a, b) => a.d - b.d).slice(0, 3);
    voices.forEach((v, i) => {
      const n = near[i];
      if (!n) { v.g.gain.setTargetAtTime(0, t, 0.3); return; }
      const c = n.c, k = c.vmax ? Math.min(1, c.speed / c.vmax) : 0, base = ENGINE[c.name] || 52, scoot = c.name === 'VEH_Scooter';
      const vol = (scoot ? 0.05 : 0.075) * Math.pow(Math.max(0, 1 - n.d / 26), 2) * (0.35 + 0.65 * k) * (P.cinema && P.cinema.on ? 0.4 : 1);
      v.g.gain.setTargetAtTime(on ? vol : 0, t, 0.15);
      const f = base * (0.75 + 0.7 * k); v.o1.frequency.setTargetAtTime(f, t, 0.2); v.o2.frequency.setTargetAtTime(f * 1.5, t, 0.2);
      v.lp.frequency.setTargetAtTime(300 + 600 * k, t, 0.2); v.lfo.frequency.value = scoot ? 22 : 11; v.lg.gain.value = scoot ? 0.6 : 0.2;
      if (v.pan) v.pan.pan.setTargetAtTime(Math.max(-0.9, Math.min(0.9, c.p.clone().sub(cam.position).normalize().dot(right))), t, 0.1);
      // a little brake squeal, and now and then an impatient toot, when a car pulls up near you
      if (c.prevSpeed !== undefined && c.prevSpeed - c.speed > 0.6 * dt * 4 && c.speed < c.vmax * 0.5 && !c.braked && n.d < 14) {
        c.braked = true; tone('sine', 2300, 2100, 0.28, 0.02 * (1 - n.d / 14));
        if (Math.random() < 0.25) fx.honk();
      }
      if (c.speed > c.vmax * 0.8) c.braked = false;
    });
    for (const c of P.cars) c.prevSpeed = c.speed;
  }
  let birdT = 2, stepPhase = 0;
  function update(dt) {
    if (!ready() || !amb) return;
    const L = P.atmos || {}, n = L.night || 0, r = L.rain || 0, t = ac.currentTime;
    const set = (g, v) => g.gain.setTargetAtTime(on ? v : 0, t, 0.6);
    set(amb.town, 0.045 + 0.03 * (1 - n)); set(amb.rain, 0.2 * r); set(amb.wind, 0.015 + 0.03 * (L.cloud || 0));
    set(amb.crick, 0.01 * Math.max(0, n - 0.3) * (1 - r) * (Math.sin(t * 2.1) > 0.25 ? 1 : 0.12));
    birdT -= dt; if (birdT < 0) { birdT = 1.5 + Math.random() * 4; if (n < 0.4 && r < 0.3) fx.chirp(); }
    try { engines(dt); } catch (e) {}
    const y = P.you;                                                  // footsteps on your walk cycle
    if (y && y.av) { const ph = y.av.phase % Math.PI; if (y.av.moving > 0.25 && ph < stepPhase) fx.step(); stepPhase = ph; }
  }
  return {
    init, update, fx,
    get ctx() { return ac; }, get bus() { return out; }, get ready() { return ready(); },
    get on() { return on; },
    set on(v) { on = v; store.set('sound', v); if (out) out.gain.setTargetAtTime(v ? 0.7 : 0, ac.currentTime, 0.1); }
  };
})();
const sfx = name => { try { Snd.fx[name] && Snd.fx[name](); } catch (e) {} };

/* ========================= helpers: building faces, bent panels, glow sprites ========================= */
// the face of a building that looks at the road, as a little frame in the building's own space
function facade(rootName) {
  const c = P.colliders.find(c => c.name.startsWith(rootName)); if (!c) return null;
  const b = c.box, cx = (b.min.x + b.max.x) / 2, cz = (b.min.z + b.max.z) / 2;
  const faces = [
    { p: V(b.min.x, 0, cz), n: V(-1, 0, 0), len: b.max.z - b.min.z }, { p: V(b.max.x, 0, cz), n: V(1, 0, 0), len: b.max.z - b.min.z },
    { p: V(cx, 0, b.min.z), n: V(0, 0, -1), len: b.max.x - b.min.x }, { p: V(cx, 0, b.max.z), n: V(0, 0, 1), len: b.max.x - b.min.x }];
  for (const f of faces) { f.lat = Math.abs(P.latOf(f.p.clone().addScaledVector(f.n, 0.55).applyMatrix4(c.m))); f.right = V().crossVectors(f.n.clone().negate(), V(0, 1, 0)); }
  faces.sort((a, b2) => a.lat - b2.lat);
  return { c, f: faces[0], y0: b.min.y, y1: b.max.y, base: V().setFromMatrixPosition(c.m) };
}
// a point on that face (u metres to the right of centre, y above the ground line, out metres in front), bent onto the planet like the buildings
function facePoint(fc, u, y, out = 0) {
  const { c, f } = fc, b = fc.base, rb = b.length(), bu = b.clone().normalize();
  const lp = f.p.clone().addScaledVector(f.right, u).addScaledVector(f.n, out); lp.y = fc.y0 + y;
  const wp = lp.applyMatrix4(c.m), d = wp.clone().sub(b), h = d.dot(bu), hor = d.addScaledVector(bu, -h);
  return b.clone().add(hor).normalize().multiplyScalar(rb + h);
}
function facePanel(fc, u, y, w, h, out = 0.03, seg = 6) {
  const g = new T.PlaneGeometry(w, h, seg, seg), pos = g.attributes.position;
  for (let i = 0; i < pos.count; i++) { const p = facePoint(fc, u + pos.getX(i), y + pos.getY(i), out); pos.setXYZ(i, p.x, p.y, p.z); }
  g.computeVertexNormals(); g.computeBoundingSphere(); g.computeBoundingBox(); return g;
}
// a flat disc lying on the ground at (theta, lat)
function groundDecal(theta, lat, r, mat, lift = 0.012) {
  const p = P.surf(theta, lat), up = p.clone().normalize(), g = new T.CircleGeometry(r, 28), m = new T.Mesh(g, mat);
  p.setLength(P.groundAt(lat) + lift); m.position.copy(p); m.quaternion.setFromUnitVectors(V(0, 0, 1), up); m.rotateZ(Math.random() * 6.28);
  return m;
}
let glowTex = null;
function glow() {
  if (glowTex) return glowTex;
  const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.25, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, 64, 64); glowTex = new T.CanvasTexture(c); return glowTex;
}
function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); draw(x, w, h, 0);
  const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = 4; t.userData = { c, x, draw }; return t;
}
const rr = (x, X, Y, W, H, r) => { x.beginPath(); x.moveTo(X + r, Y); x.arcTo(X + W, Y, X + W, Y + H, r); x.arcTo(X + W, Y + H, X, Y + H, r); x.arcTo(X, Y + H, X, Y, r); x.arcTo(X, Y, X + W, Y, r); x.closePath(); };
const FONT = (w, s) => `${w} ${s}px Inter, system-ui, sans-serif`;
// floating words (Woof!, Beep beep!) above something in the world
function popText(p, text) {
  const v = p.clone().project(P.cam), r = P.canvas.getBoundingClientRect(); if (v.z > 1) return;
  const el = document.createElement('div'); el.className = 'pop3'; el.textContent = text;
  el.style.left = ((v.x + 1) / 2 * r.width) + 'px'; el.style.top = ((1 - v.y) / 2 * r.height) + 'px';
  $('#tagw').appendChild(el); setTimeout(() => el.remove(), 1500);
}

/* ========================= 1. real work on the shopfronts ========================= */
// To show real artwork instead of the drawn versions, put an image URL here (same origin, or an https link that allows it).
const ART = P.ART = { uiux: '', gd: '', il: '', ve: '' };
const PIECES = [
];
const pieceMeshes = [];
// final check with straight rays from the street: if any part of the building still sits in front of the panel, bring the panel forward
function proud(fc, u, y, w, h, wo) {
  if (!wallMeshes) localWall(fc);
  const rc = new T.Raycaster(); let push = 0;
  for (const [du, dy] of [[0, 0], [-0.4, -0.4], [0.4, -0.4], [-0.4, 0.4], [0.4, 0.4]]) {
    const at = facePoint(fc, u + du * w, y + dy * h, wo), out = facePoint(fc, u + du * w, y + dy * h, wo + 1).sub(at).normalize();
    rc.set(at.clone().addScaledVector(out, 4), out.clone().negate()); rc.far = 4;
    const hit = rc.intersectObjects(wallMeshes, false)[0];
    if (hit) push = Math.max(push, 4 - hit.distance + 0.04);
  }
  return Math.min(push, 1.2);
}
let wallMeshes = null;
// just the triangles around one building, so the wall search is quick (the merged town meshes are huge)
function localWall(fc) {
  if (fc.c._wall) return fc.c._wall;
  if (!wallMeshes) { wallMeshes = []; P.scene.traverse(o => { if (o.isMesh && o.name === 'merged') wallMeshes.push(o); }); }
  const grp = new T.Group();
  for (const m of wallMeshes) {
    m.updateMatrixWorld(); const inv = m.matrixWorld.clone().invert(), c = fc.base.clone().applyMatrix4(inv), r2 = 81;
    const g = m.geometry, a = g.attributes.position, idx = g.index, n = idx ? idx.count : a.count, out = [];
    const near = j => { const dx = a.getX(j) - c.x, dy = a.getY(j) - c.y, dz = a.getZ(j) - c.z; return dx * dx + dy * dy + dz * dz < r2; };
    for (let i = 0; i < n; i += 3) {
      const j0 = idx ? idx.getX(i) : i, j1 = idx ? idx.getX(i + 1) : i + 1, j2 = idx ? idx.getX(i + 2) : i + 2;
      if (!near(j0) && !near(j1) && !near(j2)) continue;                    // keep big wall triangles that only reach in from one corner
      for (let k = 0; k < 3; k++) { const j = idx ? idx.getX(i + k) : i + k; out.push(a.getX(j), a.getY(j), a.getZ(j)); }
    }
    if (!out.length) continue;
    const lg = new T.BufferGeometry(); lg.setAttribute('position', new T.Float32BufferAttribute(out, 3));
    const lm = new T.Mesh(lg, new T.MeshBasicMaterial({ side: T.DoubleSide })); lm.matrixAutoUpdate = false; lm.matrix.copy(m.matrixWorld); lm.updateMatrixWorld(true); grp.add(lm);
  }
  return fc.c._wall = grp.children;
}
function wallDepths(fc, u, y, w, h, exact) {
  const meshes = exact ? (localWall(fc), wallMeshes) : localWall(fc), rc = new T.Raycaster(), outs = [];   // exact: test the real town meshes (slow, used once)
  for (const du of [-0.42, 0, 0.42]) for (const dy of [-0.4, 0, 0.4]) {
    const uu = u + du * w, yy = y + dy * h, o = facePoint(fc, uu, yy, 1.6), d = facePoint(fc, uu, yy, -3).sub(o), len = d.length();
    rc.set(o, d.normalize()); rc.far = len;
    const hit = rc.intersectObjects(meshes, false)[0];
    outs.push(hit ? 1.6 - hit.distance : null);
  }
  return outs;
}
// find a flat piece of real wall for a panel: near the preferred spot, clear of the door, every corner on the wall
function wallSpot(fc, uPref, y, w, h, high) {
  if (high) {                                   // mounted up on the facade: centred, standing just proud of whatever sticks out most
    const outs = wallDepths(fc, uPref, y, w, h, true).filter(o => o !== null);
    return { u: uPref, wo: outs.length ? Math.max(...outs) + 0.05 : 0 };
  }
  const half = fc.f.len / 2, cands = [];
  for (let u = -half + w / 2; u <= half - w / 2 + 1e-6; u += 0.15) if (high || Math.abs(u) > 0.45 + w / 2) cands.push(u);   // up high there's no door to dodge
  cands.sort((a, b) => Math.abs(a - uPref) - Math.abs(b - uPref));
  // street furniture standing in front of the wall (lamps, carts, benches), in this face's own terms
  const inv = fc.c.inv, props = P.colliders.filter(c => !c.big && c !== fc.c).map(c => {
    const l = V().setFromMatrixPosition(c.m).applyMatrix4(inv).sub(fc.f.p); return { u: l.dot(fc.f.right), out: l.dot(fc.f.n), top: c.box.max.y - c.box.min.y };
  }).filter(p => p.out > -1.6 && p.out < 2.4 && p.top > y - h / 2);          // only things tall enough to block it
  const clearOf = u => props.every(p => Math.abs(p.u - u) > w / 2 + 0.45);
  for (const u of cands) {
    if (!clearOf(u)) continue;
    const outs = wallDepths(fc, u, y, w, h); if (outs.some(o => o === null)) continue;
    const lo = Math.min(...outs), hi = Math.max(...outs); if (hi - lo > 0.18) continue;
    return { u, wo: hi };
  }
  const outs = wallDepths(fc, uPref, y, w, h).filter(o => o !== null).sort((a, b) => a - b);
  return { u: uPref, wo: outs.length ? outs[outs.length >> 1] : 0 };
}
function wallOut(fc, u, y, w, h) { const outs = wallDepths(fc, u, y, w, h).filter(o => o !== null).sort((a, b) => a - b); return outs.length ? outs[outs.length >> 1] : 0; }
function buildPieces(only) {
  for (const pc of (only ? [only] : PIECES)) {
    const s = stopById(pc.stop), fc = s && facade(s.root); if (!fc) continue;
    const spot = wallSpot(fc, pc.u * fc.f.len, pc.y + pc.h / 2, pc.w, pc.h, pc.high), u = spot.u;
    const wo = spot.wo + proud(fc, u, pc.y + pc.h / 2, pc.w, pc.h, spot.wo);
    const frame = new T.Mesh(facePanel(fc, u, pc.y + pc.h / 2, pc.w + 0.08, pc.h + 0.08, wo + 0.02), new T.MeshStandardMaterial({ color: 0x2a2420, roughness: 0.7 }));
    const tex = canvasTex(pc.cw, pc.ch, pc.draw);
    if (ART[pc.stop]) new T.TextureLoader().load(ART[pc.stop], t2 => { t2.encoding = T.sRGBEncoding; art.material.map = t2; art.material.emissiveMap = t2; art.material.needsUpdate = true; pc.live = false; });
    const art = new T.Mesh(facePanel(fc, u, pc.y + pc.h / 2, pc.w, pc.h, wo + 0.035),
      new T.MeshStandardMaterial({ map: tex, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: pc.live ? 0.85 : 0.28, roughness: 0.55, side: T.DoubleSide }));
    art.userData = { kind: pc.live ? 'screen' : 'piece', ref: pc }; frame.castShadow = false; art.receiveShadow = true;
    pc.mesh = art; pc.tex = tex; pc.center = facePoint(fc, u, pc.y + pc.h / 2, wo + 0.6); pc.fc = fc;
    P.scene.add(frame, art); pieceMeshes.push(art);
  }
}

/* ========================= 11. the cinema: press play and the street dims ========================= */
const cinema = P.cinema = { on: false, t: 0 };
function playFilm() {
  if (cinema.on) return; cinema.on = true; cinema.t = 0; sfx('whoosh');
  P.say('Lights down! This is the planet landing loop I rendered in Blender, then a bit of my campaign film.');
}
function updateCinema(dt, t) {
  const scr = PIECES.find(p => p.live && p.mesh); if (!scr) return;
  if (cinema.on) { cinema.t += dt; if (Math.random() < dt * 18) sfx('tick'); if (cinema.t > 16) { cinema.on = false; P.say('Lights up! Want to see the rest of the films inside the cinema?'); } }
  P.dim += ((cinema.on ? 1 : 0) - P.dim) * Math.min(1, dt * 1.4);
  scr.mesh.material.emissiveIntensity = 0.85 + 1.2 * P.dim;
  const near = P.you && scr.center.distanceTo(P.you.p) < 30;
  scr.acc = (scr.acc || 0) + dt;
  if (near && scr.acc > 1 / 15) { scr.acc = 0; const d = scr.tex.userData; d.draw(d.x, scr.cw, scr.ch, t, cinema.on ? cinema : null); scr.tex.needsUpdate = true; }
}

/* ========================= 13 (street half). the guestbook board on the café ========================= */
const gb = P.gb = { notes: [], dirty: true, mesh: null, center: null };
function drawBoard(x, W, H) {
  x.fillStyle = '#B98A5A'; x.fillRect(0, 0, W, H);
  for (let i = 0; i < 900; i++) { x.fillStyle = `rgba(${90 + Math.random() * 60},${60 + Math.random() * 40},30,.35)`; x.fillRect(Math.random() * W, Math.random() * H, 2, 2); }
  x.strokeStyle = '#6E4B2A'; x.lineWidth = 16; x.strokeRect(8, 8, W - 16, H - 16);
  x.fillStyle = '#FFFDF6'; rr(x, W * 0.16, 26, W * 0.68, 58, 12); x.fill();
  x.fillStyle = '#16130F'; x.font = FONT(700, 30); x.textAlign = 'center'; x.fillText('Guestbook', W / 2, 66); x.textAlign = 'left';
  const notes = gb.notes.slice(0, 4), cols = ['#FFF1A8', '#FFD3E0', '#CDEBFF', '#D9F5C9'];
  if (!notes.length) { x.fillStyle = '#FFF1A8'; rr(x, W * 0.22, 120, W * 0.56, 150, 6); x.fill(); x.fillStyle = '#16130F'; x.font = FONT(600, 24); x.textAlign = 'center'; x.fillText('Be the first', W / 2, 185); x.fillText('to sign!', W / 2, 220); x.textAlign = 'left'; }
  notes.forEach((n, i) => {
    const nx = 34 + (i % 2) * (W / 2 - 14), ny = 108 + Math.floor(i / 2) * 150, nw = W / 2 - 54, nh = 132;
    x.save(); x.translate(nx + nw / 2, ny + nh / 2); x.rotate((i % 2 ? 1 : -1) * 0.04); x.translate(-nw / 2, -nh / 2);
    x.fillStyle = cols[i % 4]; x.fillRect(0, 0, nw, nh); x.fillStyle = '#D2493F'; x.beginPath(); x.arc(nw / 2, 10, 7, 0, 7); x.fill();
    x.fillStyle = '#16130F'; x.font = FONT(600, 17);
    const words = String(n.text || '').split(/\s+/); let line = '', ly = 40;
    for (const w of words) { const tl = line ? line + ' ' + w : w; if (x.measureText(tl).width > nw - 20) { x.fillText(line, 10, ly); line = w; ly += 21; if (ly > nh - 30) { line = '…'; break; } } else line = tl; }
    if (ly <= nh - 30) x.fillText(line, 10, ly);
    x.font = FONT(700, 14); x.fillStyle = '#6B645C'; x.fillText('— ' + String(n.name || 'a visitor').slice(0, 22), 10, nh - 12);
    x.restore();
  });
}
function buildBoard() {
  const fc = facade('ENV_Cafe01'); if (!fc) return;
  const spot = wallSpot(fc, 0.3 * fc.f.len, 1.04, 0.9, 0.76), u = spot.u, wo = spot.wo, tex = canvasTex(512, 420, drawBoard);
  const frame = new T.Mesh(facePanel(fc, u, 0.62 + 0.42, 0.98, 0.84, wo + 0.02), new T.MeshStandardMaterial({ color: 0x5a3b22, roughness: 0.8 }));
  const m = new T.Mesh(facePanel(fc, u, 0.62 + 0.42, 0.9, 0.76, wo + 0.035), new T.MeshStandardMaterial({ map: tex, roughness: 0.9, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.18, side: T.DoubleSide }));
  m.userData = { kind: 'board' }; gb.mesh = m; gb.tex = tex; gb.center = facePoint(fc, u, 1.0, wo + 0.6);
  P.scene.add(frame, m); pieceMeshes.push(m);
}
function updateBoard() {
  if (!gb.mesh || !gb.dirty) return; gb.dirty = false; const d = gb.tex.userData; d.draw(d.x, 512, 420); gb.tex.needsUpdate = true;
}

/* ========================= 3. tap things: the dog, cats, lamps, cars, people ========================= */
let cats = [];
const lampsOn = new Map();
function collectCats() {
  cats = P.occluders.filter(o => /Cat/.test(o.o.name)).map(o => ({ o: o.o, base: o.o.scale.clone(), p: o.center.clone() }));
}
const FACTS = [
  'Fun fact: I modelled this whole street in Blender, then wrapped it round a sphere.',
  'Numa’s wireframes took 44 screens to map every money task, from salary day to savings goals.',
  'Every studio room is painted in its building’s colour. Small things matter!',
  'For Institute Admin I shadowed five office staff before drawing a single screen.',
  'Crumbel’s brand has its own mascots. Find them inside Graphic Design!',
  'Angala’s logo is a coffee picker under a hill sunrise. Every element on it has a reason, see Graphic Design!'
];
const ray = new T.Raycaster(), ndc = new T.Vector2();
function pickAt(cx, cy) {
  if (!P.cam || !P.you) return null;
  const r = P.canvas.getBoundingClientRect(); ndc.set((cx - r.left) / r.width * 2 - 1, -((cy - r.top) / r.height) * 2 + 1);
  ray.setFromCamera(ndc, P.cam); const R0 = ray.ray, cands = [];
  // nothing behind a building counts
  let wall = 1e9; const lr = new T.Ray(), hit = V();
  for (const c of P.colliders) if (c.big) {
    lr.origin.copy(R0.origin).applyMatrix4(c.inv); lr.direction.copy(R0.origin.clone().add(R0.direction)).applyMatrix4(c.inv).sub(lr.origin).normalize();
    if (lr.intersectBox(c.box, hit)) wall = Math.min(wall, hit.applyMatrix4(c.m).distanceTo(R0.origin));
  }
  const sphere = (p, rad, kind, ref) => { if (R0.distanceToPoint(p) < rad) { const along = p.clone().sub(R0.origin).dot(R0.direction); if (along > 0 && along < Math.min(45, wall + 0.3)) cands.push({ along, kind, ref, p }); } };
  for (const h of ray.intersectObjects(pieceMeshes, false)) if (h.distance < wall + 0.3) cands.push({ along: h.distance, kind: h.object.userData.kind, ref: h.object.userData.ref, p: h.point });
  const upOf = p => p.clone().normalize();
  if (P.dog) sphere(P.dog.p.clone().addScaledVector(upOf(P.dog.p), 0.35), 0.55, 'dog');
  for (const f of P.folk) sphere(f.p.clone().addScaledVector(upOf(f.p), 0.75), 0.5, 'folk', f);
  sphere(P.mru.p.clone().addScaledVector(upOf(P.mru.p), 0.75), 0.5, 'mru');
  sphere(P.you.p.clone().addScaledVector(upOf(P.you.p), 0.75), 0.48, 'you');
  for (const c of P.cars) if (c.p) sphere(c.p.clone().addScaledVector(upOf(c.p), 0.5), Math.max(0.7, c.len * 0.42), 'car', c);
  for (const c of cats) sphere(c.p, 0.45, 'cat', c);
  P.bulbs.forEach((b, i) => sphere(b, 0.42, 'lamp', i));
  cands.sort((a, b) => a.along - b.along); return cands[0] || null;
}
function tap(hit) {
  const up = p => p.clone().normalize();
  switch (hit.kind) {
    case 'dog': P.dog.callT = 3.5; P.petDog(); sfx('bark'); popText(P.dog.p.clone().addScaledVector(up(P.dog.p), 0.9), 'Woof!'); break;
    case 'cat': hit.ref.t = 0; sfx('meow'); popText(hit.ref.p.clone().addScaledVector(up(hit.ref.p), 0.4), pick(['Mrrp!', 'Meow.', 'Prrr…'])); break;
    case 'lamp': toggleLamp(hit.ref); break;
    case 'car': hit.ref.speed = 0; hit.ref.honkT = 0.7; sfx('honk'); popText(hit.ref.p.clone().addScaledVector(up(hit.ref.p), 1.6), 'Beep beep!'); break;
    case 'folk': {
      const f = hit.ref;
      if (f.p.distanceTo(P.you.p) < 3 && !P.talking) P.startTalk(f);
      else { P.emote(f, 'wave'); f.waveT = 1.4; f.say.textContent = pick(['Hi there!', 'Hello!', 'Namaste!', 'Hey, enjoy the planet!']); f.sayT = 2.4; sfx('pop'); }
      break;
    }
    case 'mru': P.emote(P.mru, 'dance'); if (!P.talking) P.say(pick(FACTS)); sfx('cheer'); break;
    case 'you': P.emote(P.you, 'jump'); sfx('whoosh'); break;
    case 'piece': sfx('click'); P.openRoomAt(hit.ref.stop, hit.ref.card); break;
    case 'screen': playFilm(); break;
    case 'board': sfx('click'); P.ui && P.ui.openGuestbook(); break;
  }
}
function toggleLamp(i) {
  sfx('lamp');
  if (lampsOn.has(i)) { const o = lampsOn.get(i); P.scene.remove(o.light, o.sprite); lampsOn.delete(i); return; }
  if (lampsOn.size >= 8) { const [k] = lampsOn.keys(); toggleLamp(k); }
  const b = P.bulbs[i], light = new T.PointLight(0xffc477, 2.2, 7, 2), sprite = new T.Sprite(new T.SpriteMaterial({ map: glow(), color: 0xffd28a, blending: T.AdditiveBlending, depthWrite: false, transparent: true }));
  light.position.copy(b); sprite.position.copy(b); sprite.scale.setScalar(1.7); P.scene.add(light, sprite); lampsOn.set(i, { light, sprite, t: 0 });
}
function bindTaps() {
  const cv = P.canvas; let down = null, hoverT = 0;
  cv.addEventListener('pointerdown', e => { down = { x: e.clientX, y: e.clientY, t: performance.now() }; });
  cv.addEventListener('pointerup', e => {
    if (!down) return; const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y), quick = performance.now() - down.t < 450; down = null;
    if (moved < 8 && quick) { const h = pickAt(e.clientX, e.clientY); if (h) tap(h); }
  });
  cv.addEventListener('pointermove', e => {
    if (e.buttons || performance.now() - hoverT < 90) return; hoverT = performance.now();
    cv.style.cursor = pickAt(e.clientX, e.clientY) ? 'pointer' : '';
  });
}
function updateTaps(dt, t) {
  for (const c of cats) if (c.t !== undefined) {
    c.t += dt; const k = Math.min(1, c.t / 1.4), s = Math.sin(k * Math.PI);
    c.o.scale.set(c.base.x * (1 + 0.14 * s), c.base.y * (1 - 0.16 * s), c.base.z * (1 + 0.14 * s)); if (k >= 1) { c.t = undefined; c.o.scale.copy(c.base); }
  }
  for (const c of P.cars) if (c.honkT > 0) { c.honkT -= dt; c.hold.position.addScaledVector(c.p.clone().normalize(), Math.abs(Math.sin(c.honkT * 18)) * 0.05); }
  for (const o of lampsOn.values()) { o.t += dt; o.light.intensity = 2.2 * (o.t < 0.25 ? (Math.random() > 0.5 ? 1 : 0.2) : 1); }
}

/* ========================= 4. wave, jump, dance (and everyone answers) ========================= */
const MOVES = [
  ['wave', 'Wave'], ['jump', 'Jump'], ['dance', 'Groove'], ['spin', 'Spin'], ['clap', 'Clap'], ['robot', 'Robot'],
  ['handsup', 'Hands up'], ['shuffle', 'Shuffle'], ['bhangra', 'Bhangra'], ['twist', 'Twist'], ['cheer', 'Cheer'], ['bow', 'Bow']
];
const REACT = {
  mru: { wave: ['Hi to you too!', 'Hello, hello!'], jump: ['Whoa, good jump!', 'Boing!'], bow: ['Why thank you!', 'Ha, very polite.'],
         any: ['Ha! Nice moves. I’m joining in.', 'Okay, dance break!', 'You’re good at this!', 'Teach me that one!', 'Again, again!'] },
  folk: { wave: ['Hi!', 'Hello!', 'Namaste!'], bow: ['Oh! Hello!', '*bows back*'], any: ['Love it!', 'Woo!', 'Dance party!', 'Yesss!', 'Go go go!'] }
};
const MOVE_SFX = { wave: 'pop', jump: 'whoosh', spin: 'whoosh', bow: 'pop', clap: 'clap' };
function doEmote(type) {
  const y = P.you; if (!y || !P.begun) return;
  P.emote(y, type); type === 'clap' ? clapSfx() : sfx(MOVE_SFX[type] || 'cheer');
  const line = who => pick((REACT[who][type]) || REACT[who].any);
  setTimeout(() => {
    if (P.mru.p.distanceTo(y.p) < 9) { P.emote(P.mru, type); if (!P.talking) P.say(line('mru')); }
  }, 450);
  for (const f of P.folk) {
    const d = f.p.distanceTo(y.p); if (d > 8 || f === P.talking) continue;
    setTimeout(() => { P.emote(f, type); f.waveT = type === 'wave' ? 1.4 : 3; f.say.textContent = line('folk'); f.sayT = 2.4; }, 300 + d * 120);
  }
  if (P.dog && P.dog.p.distanceTo(y.p) < 6) { P.dog.happy = 2; if (type !== 'wave' && type !== 'bow') sfx('bark'); }
}
function clapSfx() { for (let i = 0; i < 5; i++) setTimeout(() => sfx('clap'), i * 330); }
const ICON = {
  wave: '<path d="M7 11V5.5a1.3 1.3 0 0 1 2.6 0V10m0-.5V4.2a1.3 1.3 0 0 1 2.6 0V10m0-4.5a1.3 1.3 0 0 1 2.6 0V12a6 6 0 0 1-6 6 5.4 5.4 0 0 1-4.8-3L2.6 11.3a1.3 1.3 0 0 1 2.2-1.4L7 12.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',
  jump: '<path d="M10 16V4M5 9l5-5 5 5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>',
  dance: '<circle cx="11" cy="3.6" r="1.8" fill="currentColor"/><path d="M5 8.5 9 7l3 1 3.5-2.5M10.5 8 9 12.5l3 2 .5 3.5M9 12.5l-3 1.5-1.5 3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>',
  more: '<circle cx="4.5" cy="10" r="1.6" fill="currentColor"/><circle cx="10" cy="10" r="1.6" fill="currentColor"/><circle cx="15.5" cy="10" r="1.6" fill="currentColor"/>'
};
function buildEmotes() {
  const box = document.createElement('div'); box.className = 'emotes glass'; box.setAttribute('role', 'group'); box.setAttribute('aria-label', 'Moves');
  const mk = (k, label, key) => {
    const b = document.createElement('button'); b.type = 'button'; b.title = key ? `${label} (${key})` : label; b.setAttribute('aria-label', label);
    b.innerHTML = `<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">${ICON[k]}</svg>`; return b;
  };
  for (const [k, label, key] of [['wave', 'Wave', '1'], ['jump', 'Jump', '2'], ['dance', 'Groove', '3']]) { const b = mk(k, label, key); b.addEventListener('click', () => doEmote(k)); box.appendChild(b); }
  // every other move lives in a small menu
  const more = mk('more', 'More moves'); more.setAttribute('aria-expanded', 'false'); more.setAttribute('aria-controls', 'movemenu'); box.appendChild(more);
  const menu = document.createElement('div'); menu.className = 'movemenu glass'; menu.id = 'movemenu'; menu.hidden = true; menu.setAttribute('role', 'group'); menu.setAttribute('aria-label', 'More moves');
  MOVES.forEach(([k, label], i) => {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = label; if (i < 9) b.title = `${label} (${i + 1})`;
    b.addEventListener('click', () => { doEmote(k); }); menu.appendChild(b);
  });
  const toggle = open => { menu.hidden = !open; more.setAttribute('aria-expanded', String(open)); if (open) menu.querySelector('button').focus(); };
  more.addEventListener('click', () => toggle(menu.hidden));
  addEventListener('pointerdown', e => { if (!menu.hidden && !menu.contains(e.target) && !more.contains(e.target)) toggle(false); });
  menu.addEventListener('keydown', e => { if (e.key === 'Escape') { toggle(false); more.focus(); } });
  $('#world').append(box, menu);
  addEventListener('keydown', e => {
    if ($('#world').hidden || !$('#room').hidden || /INPUT|TEXTAREA|SELECT/.test((e.target || {}).tagName || '') || document.querySelector('.xdlg')) return;
    const i = '123456789'.indexOf(e.key); if (i >= 0 && MOVES[i]) doEmote(MOVES[i][0]);
  });
}

/* ========================= 12. festivals and seasons, by the date in India ========================= */
const FEST = { diwali: { 2025: '10-20', 2026: '11-08', 2027: '10-29', 2028: '10-17', 2029: '11-05', 2030: '10-26' },
               holi: { 2026: '03-04', 2027: '03-22', 2028: '03-11', 2029: '03-01', 2030: '03-20' } };
const SEASON_NAME = { diwali: 'Diwali', holi: 'Holi', kites: 'Kite festival', monsoon: 'Monsoon', winter: 'Winter lights', none: 'No decorations' };
const SEASON_LINE = {
  diwali: 'Happy Diwali! The street has its diyas and lights out. Come back after dark for the fireworks.',
  holi: 'Happy Holi! Watch out, everyone on the street is covered in colour.',
  kites: 'It’s kite season! Look up, the sky is full of them.',
  monsoon: 'It’s monsoon season, so mind the puddles.',
  winter: 'It’s winter, so the street has its fairy lights up. They look best at night.'
};
function autoSeason() {
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()).split('-').map(Number);
  const [y, m, d] = parts, day = Date.UTC(y, m - 1, d) / 864e5;
  const near = (tab, before, after) => { const s = tab[y]; if (!s) return false; const [mm, dd] = s.split('-').map(Number), x = Date.UTC(y, mm - 1, dd) / 864e5; return day >= x - before && day <= x + after; };
  if (near(FEST.diwali, 10, 4)) return 'diwali';
  if (near(FEST.holi, 4, 2)) return 'holi';
  if (m === 1 && d >= 8 && d <= 20) return 'kites';
  if ((m === 6 && d >= 10) || m === 7 || m === 8 || m === 9) return 'monsoon';
  if (m === 12 || (m === 1 && d < 8)) return 'winter';
  return 'none';
}
const season = P.season = { pick: 'auto', now: 'none', group: null, fx: [] };
function stringLights(colors) {
  // festoon lights strung lamp-post to lamp-post along both pavements, sagging a little between posts
  const pos = [], col = [], c = new T.Color(), lamps = P.bulbs.map(b => ({ b, th: P.thetaOf(b), la: P.latOf(b) })).filter(l => Math.abs(l.la) > 1.8 && Math.abs(l.la) < 4.2);
  for (const sg of [-1, 1]) {
    const side = lamps.filter(l => Math.sign(l.la) === sg).sort((a, b) => a.th - b.th);
    for (let i = 0; i + 1 < side.length; i++) {
      const a = side[i].b, b2 = side[i + 1].b, d = a.distanceTo(b2); if (d > 9 || d < 1) continue;
      const n = Math.max(4, Math.round(d / 0.32));
      for (let k = 1; k < n; k++) {
        const f = k / n, p = a.clone().lerp(b2, f), up = p.clone().normalize();
        p.setLength((a.length() + b2.length()) / 2 - 0.12).addScaledVector(up, -0.55 * 4 * f * (1 - f));
        pos.push(p); c.set(colors[(i * 7 + k) % colors.length]); col.push(c.r, c.g, c.b);
      }
    }
  }
  const g = new T.BufferGeometry().setFromPoints(pos); g.setAttribute('color', new T.Float32BufferAttribute(col, 3));
  const mk = sz => new T.Points(g, new T.PointsMaterial({ size: sz, map: glow(), vertexColors: true, transparent: true, depthWrite: false, blending: T.AdditiveBlending }));
  const wire = new T.LineSegments(new T.BufferGeometry().setFromPoints(pos.flatMap((p, i) => i && p.distanceTo(pos[i - 1]) < 0.6 ? [pos[i - 1], p] : [])), new T.LineBasicMaterial({ color: 0x2a2420, transparent: true, opacity: 0.55 }));
  return [mk(0.22), mk(0.12), wire];
}
function buildSeason(name) {
  if (season.group) { P.scene.remove(season.group); season.group.traverse(o => { if (o.geometry) o.geometry.dispose(); }); }
  season.now = name; season.fx = []; const G = season.group = new T.Group(); P.scene.add(G);
  if (name === 'none') return;
  const near = P.STOPS.filter(s => s.door);
  if (name === 'winter' || name === 'diwali') {
    const L = stringLights(name === 'winter' ? ['#FFE7B0', '#FFF4DA', '#FFD27A', '#FFC2C2', '#C9E4FF'] : ['#FF9F1C', '#FFD23F', '#FF5D8F', '#FFB627']);
    G.add(...L); season.fx.push((dt, t, n) => { L[0].material.opacity = (0.45 + 0.55 * n) * (0.75 + 0.25 * Math.sin(t * 3)); L[1].material.opacity = (0.5 + 0.5 * n) * (0.75 + 0.25 * Math.sin(t * 3 + 2)); });
  }
  if (name === 'diwali') {
    // diyas along the studio fronts, and a rangoli on the pavement at each door
    const diyaPts = [], clay = new T.MeshStandardMaterial({ color: 0xB4532A, roughness: 0.8 });
    for (const s of near) {
      const fc = facade(s.root); if (!fc) continue;
      for (let u = -fc.f.len / 2 + 0.25; u < fc.f.len / 2 - 0.2; u += 0.45) {
        if (Math.abs(u) < 0.5) continue;
        const p = facePoint(fc, u, 0, 0.16), up = p.clone().normalize(); p.setLength(P.groundAt(P.latOf(p)));
        const m = new T.Mesh(new T.CylinderGeometry(0.055, 0.035, 0.04, 10), clay); m.position.copy(p).addScaledVector(up, 0.02); m.quaternion.setFromUnitVectors(V(0, 1, 0), up); G.add(m);
        diyaPts.push(p.clone().addScaledVector(up, 0.08));
      }
      const tex = canvasTex(256, 256, (x, W) => {
        const cs = ['#FF5D8F', '#FFD23F', '#2EC4B6', '#FF9F1C', '#8E5BD6'];
        for (let r = 5; r > 0; r--) { x.fillStyle = cs[r % cs.length]; x.beginPath(); for (let a = 0; a <= 64; a++) { const ang = a / 64 * 6.283, rad = W / 2 * (r / 5) * (0.86 + 0.14 * Math.cos(ang * 8)); x.lineTo(W / 2 + Math.cos(ang) * rad, W / 2 + Math.sin(ang) * rad); } x.fill(); }
        x.fillStyle = '#fff'; for (let a = 0; a < 8; a++) { x.beginPath(); x.arc(W / 2 + Math.cos(a * 0.785) * W * 0.3, W / 2 + Math.sin(a * 0.785) * W * 0.3, 7, 0, 7); x.fill(); }
      });
      const door = s.door, la = P.latOf(door), th = P.thetaOf(door);
      G.add(groundDecal(th, la - Math.sign(la) * 0.2, 0.42, new T.MeshStandardMaterial({ map: tex, transparent: true, roughness: 0.9, polygonOffset: true, polygonOffsetFactor: -2 })));
    }
    const flames = new T.Points(new T.BufferGeometry().setFromPoints(diyaPts), new T.PointsMaterial({ size: 0.16, map: glow(), color: 0xffb347, transparent: true, depthWrite: false, blending: T.AdditiveBlending }));
    G.add(flames); season.fx.push((dt, t, n) => { flames.material.opacity = 0.6 + 0.4 * n; flames.material.size = 0.15 + 0.03 * Math.sin(t * 13); });
    // fireworks after dark
    const bursts = []; let next = 1;
    season.fx.push((dt, t, n) => {
      next -= dt;
      if (n > 0.5 && next < 0 && P.you) {
        next = 1.6 + Math.random() * 2.2; const up = P.you.p.clone().normalize(), side = V().crossVectors(up, P.you.f).normalize();
        const c0 = P.you.p.clone().addScaledVector(up, 9 + Math.random() * 5).addScaledVector(P.you.f, 6 + Math.random() * 6).addScaledVector(side, (Math.random() - 0.5) * 10);
        const N = 70, pos = new Float32Array(N * 3), vel = [];
        for (let i = 0; i < N; i++) { const v = V(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize().multiplyScalar(2.5 + Math.random() * 1.5); vel.push(v); pos.set([c0.x, c0.y, c0.z], i * 3); }
        const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(pos, 3));
        const pts = new T.Points(g, new T.PointsMaterial({ size: 0.35, map: glow(), color: new T.Color().setHSL(Math.random(), 0.9, 0.6), transparent: true, depthWrite: false, blending: T.AdditiveBlending }));
        pts.frustumCulled = false; G.add(pts); bursts.push({ pts, vel, t: 0, up }); sfx('boom');
      }
      for (let i = bursts.length - 1; i >= 0; i--) {
        const b = bursts[i]; b.t += dt; const a = b.pts.geometry.attributes.position;
        for (let j = 0; j < b.vel.length; j++) { b.vel[j].addScaledVector(b.up, -1.2 * dt).multiplyScalar(1 - dt * 0.8); a.setXYZ(j, a.getX(j) + b.vel[j].x * dt, a.getY(j) + b.vel[j].y * dt, a.getZ(j) + b.vel[j].z * dt); }
        a.needsUpdate = true; b.pts.material.opacity = Math.max(0, 1 - b.t / 1.8);
        if (b.t > 1.8) { G.remove(b.pts); b.pts.geometry.dispose(); bursts.splice(i, 1); }
      }
    });
  }
  if (name === 'kites') {
    const kites = [], cols = [0xFF5D8F, 0xFFD23F, 0x2EC4B6, 0xFF9F1C, 0x8E5BD6, 0xE63946, 0x06D6A0, 0x118AB2];
    for (let i = 0; i < 22; i++) {
      const th = (-175 + i * 16 + Math.random() * 8) * P.DEG, la = (i % 2 ? 1 : -1) * (3.5 + Math.random() * 5), h = 6 + Math.random() * 5;
      const g = new T.BufferGeometry().setFromPoints([V(0, 0.5, 0), V(0.36, 0, 0), V(0, -0.55, 0), V(-0.36, 0, 0)]); g.setIndex([0, 1, 2, 0, 2, 3]); g.computeVertexNormals();
      const m = new T.Mesh(g, new T.MeshStandardMaterial({ color: cols[i % cols.length], side: T.DoubleSide, roughness: 0.6, emissive: cols[i % cols.length], emissiveIntensity: 0.25 })); m.scale.setScalar(1.5);
      const anchor = P.surf(th, la), up = anchor.clone().normalize(), base = P.surf(th + 0.25, la * 1.4);
      const line = new T.Line(new T.BufferGeometry().setFromPoints([V(), V()]), new T.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.5 }));
      line.frustumCulled = false; G.add(m, line); kites.push({ m, line, anchor, up, h, ph: Math.random() * 6, base });
    }
    season.fx.push((dt, t) => {
      for (const k of kites) {
        const p = k.anchor.clone().addScaledVector(k.up, k.h + Math.sin(t * 0.8 + k.ph) * 0.6);
        const side = V().crossVectors(k.up, V(0, 0, 1)).normalize(); p.addScaledVector(side, Math.sin(t * 0.6 + k.ph) * 1.2);
        k.m.position.copy(p); k.m.quaternion.setFromUnitVectors(V(0, 1, 0), k.up); k.m.rotateY(Math.sin(t * 0.4 + k.ph) * 0.8); k.m.rotateZ(Math.sin(t * 1.3 + k.ph) * 0.25);
        k.line.geometry.setFromPoints([p, k.base]);
      }
    });
  }
  if (name === 'holi') {
    const cols = ['#FF5D8F', '#FFD23F', '#2EC4B6', '#8E5BD6', '#06D6A0', '#FF9F1C'];
    for (let i = 0; i < 70; i++) {
      const th = (Math.random() * 360 - 180) * P.DEG, la = (Math.random() > 0.5 ? 1 : -1) * (0.5 + Math.random() * 5);
      const tex = canvasTex(128, 128, (x, W) => { x.fillStyle = cols[i % cols.length]; for (let k = 0; k < 14; k++) { x.globalAlpha = 0.25 + Math.random() * 0.5; x.beginPath(); x.arc(W / 2 + (Math.random() - 0.5) * W * 0.6, W / 2 + (Math.random() - 0.5) * W * 0.6, 8 + Math.random() * 26, 0, 7); x.fill(); } });
      G.add(groundDecal(th, la, 0.3 + Math.random() * 0.4, new T.MeshStandardMaterial({ map: tex, transparent: true, roughness: 1, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 })));
    }
    const puffs = []; let next = 1;
    season.fx.push((dt) => {
      next -= dt;
      if (next < 0 && P.folk.length) {
        next = 2.5 + Math.random() * 3; const f = pick(P.folk), up = f.p.clone().normalize(), N = 40, pos = [];
        for (let i = 0; i < N; i++) pos.push(f.p.clone().addScaledVector(up, 0.8 + Math.random() * 0.6).add(V(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).multiplyScalar(0.6)));
        const pts = new T.Points(new T.BufferGeometry().setFromPoints(pos), new T.PointsMaterial({ size: 0.45, map: glow(), color: new T.Color(pick(cols)), transparent: true, depthWrite: false }));
        G.add(pts); puffs.push({ pts, t: 0 }); if (f.p.distanceTo(P.you.p) < 10) { f.say.textContent = 'Happy Holi!'; f.sayT = 2.2; }
      }
      for (let i = puffs.length - 1; i >= 0; i--) { const p = puffs[i]; p.t += dt; p.pts.scale.setScalar(1 + p.t * 0.25); p.pts.material.opacity = Math.max(0, 0.9 - p.t / 2.4); if (p.t > 2.4) { G.remove(p.pts); puffs.splice(i, 1); } }
    });
  }
  if (name === 'monsoon') {
    const mat = new T.MeshStandardMaterial({ color: 0x323a48, roughness: 0.05, metalness: 0.6, transparent: true, opacity: 0.78, polygonOffset: true, polygonOffsetFactor: -2 });
    for (let i = 0; i < 46; i++) { const th = (Math.random() * 360 - 180) * P.DEG, la = (Math.random() > 0.5 ? 1 : -1) * Math.random() * 2.3; const m = groundDecal(th, la, 0.3 + Math.random() * 0.45, mat); m.scale.y = 0.6 + Math.random() * 0.5; G.add(m); }
  }
}
function setSeason(pickName) {
  season.pick = pickName; const name = pickName === 'auto' ? autoSeason() : pickName;
  for (const b of document.querySelectorAll('[data-season]')) b.setAttribute('aria-pressed', String(b.dataset.season === pickName));
  const lab = $('#sseason'); if (lab) lab.textContent = (pickName === 'auto' ? 'Auto · ' : '') + SEASON_NAME[name];
  if (name !== season.now || !season.group) buildSeason(name);
}
function buildSeasonMenu() {
  const menu = $('#tmenu'); if (!menu) return;
  const wrap = document.createElement('div');
  wrap.innerHTML = '<p class="tl2">Season <span id="sseason" class="tl3"></span></p><div class="tseg" id="sseg"></div>';
  menu.insertBefore(wrap, $('#tsrc'));
  const seg = wrap.querySelector('#sseg');
  for (const k of ['auto', 'diwali', 'holi', 'kites', 'monsoon', 'winter', 'none']) {
    const b = document.createElement('button'); b.dataset.season = k; b.textContent = k === 'auto' ? 'Auto' : k === 'none' ? 'Off' : SEASON_NAME[k].replace(' festival', 's').replace('Winter lights', 'Winter');
    b.addEventListener('click', () => { setSeason(k); const nm = season.now; if (nm !== 'none' && k !== 'auto') toast(SEASON_LINE[nm]); });
    seg.appendChild(b);
  }
}

/* ========================= context action in the speech bubble (play the film, sign the guestbook) ========================= */
let ctxNow = null;
function updateCtx() {
  const btn = $('#ctxAct'); if (!btn || !P.you) return;
  let want = null;
  if (!P.talking && P.room === null) {
    const scr = PIECES.find(p => p.live && p.mesh);
    if (scr && scr.center.distanceTo(P.you.p) < 6.5 && !cinema.on) want = 'film';
    else if (gb.center && gb.center.distanceTo(P.you.p) < 3.2) want = 'gb';
  }
  if (want === ctxNow) return; ctxNow = want;
  btn.hidden = !want;
  if (want === 'film') { btn.textContent = '▶ Play the film'; btn.onclick = playFilm; }
  if (want === 'gb') { btn.textContent = 'Sign the guestbook'; btn.onclick = () => P.ui && P.ui.openGuestbook(); }
}

/* ========================= wiring ========================= */
// built a step per frame so the walk never hitches while the street is being decorated
let built = false; const queue = [];
function buildAll() {
  if (built || !P.loaded || !P.scene) return; built = true;
  queue.push(() => { collectCats(); bindTaps(); buildEmotes(); }, () => { buildSeasonMenu(); setSeason('auto'); });
  for (const pc of PIECES) queue.push(() => buildPieces(pc));
  queue.push(buildBoard);
}
function runQueue() { const job = queue.shift(); if (job) try { job(); } catch (e) { console.error(e); } }
P.hooks.begin.push(() => {
  buildAll();
  setTimeout(() => {                                   // say hello to the season once a year
    const nm = season.now, key = 'seen_' + nm + new Date().getFullYear();
    if (nm !== 'none' && !store.get(key, false)) { store.set(key, true); toast(SEASON_LINE[nm]); }
  }, 7000);
});
P.hooks.frame.push((dt, t) => {
  if (!built) buildAll();
  if (!built) return;
  runQueue();
  updateCinema(dt, t); updateBoard(); updateTaps(dt, t); updateCtx(); Snd.update(dt);
  const n = (P.atmos && P.atmos.night) || 0; for (const f of season.fx) f(dt, t, n);
});
P.playFilm = playFilm; P.doEmote = doEmote; P.setSeason = setSeason; P.sfx = sfx; P.pickAt = pickAt; P.tapHit = tap; P.PIECES = PIECES;
})();
