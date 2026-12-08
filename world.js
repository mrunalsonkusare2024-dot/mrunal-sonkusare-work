/* Mrunal's planet — free walk + guided tour.
   The planet stays still; characters walk on its surface; a follow camera rides behind you. */
{
const $ = s => document.querySelector(s);
const R = 18, DEG = Math.PI / 180;          // planet radius: big enough that the street feels flat underfoot
const SPEED = 2.6;                         // m/s
const BODY_R = 0.3;                        // character collision radius
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

const MRUNAL = { gender: 'female', sel: { Hair: 'Hair_Long', Eyes: 'Eyes_Lashes', Brows: 'Brows_Arched', Mouth: 'Mouth_Smile', Legs: 'Legs_Trousers' },
  size: { Hair: 1, Eyes: 1, Brows: 1, Mouth: 1, Legs: 1 }, hair: '#2A1C17', skin: '#E0AC82', top: '#F3D27A' };

const ui = (kick, title, text, tools, year = '2026', extra) => Object.assign({ kick, title, text, tools, year }, extra || {});
// a case-study cover: the project's logo on its brand colour (the button sits bottom-left, so the logo sits a little high)
const logoCover = (bg, src, w, word, ink) => `<svg viewBox="0 0 340 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="340" height="150" fill="${bg}"/>${word
  ? `<image href="${src}" x="${170 - w / 2 - 44}" y="18" width="${w}" height="${w}" preserveAspectRatio="xMidYMid meet"/><text x="${170 - w / 2 - 44 + w + 10}" y="${18 + w / 2 + 12}" font-family="Inter, system-ui, sans-serif" font-weight="700" font-size="34" letter-spacing="-1" fill="${ink}">${word}</text>`
  : `<image href="${src}" x="${170 - w / 2}" y="${62 - w * 0.22}" width="${w}" height="${w * 0.44}" preserveAspectRatio="xMidYMid meet"/>`}</svg>`;
const STOPS = [
  { id: 'uiux', root: 'UIUX_Building', name: 'UI/UX Studio', dest: 'UI/UX Studio', short: 'UI/UX', tint: '#FFFAEB', c1: '#F3D27A', c2: '#EE8B6F',
    say: 'This is my UI/UX Studio, where research turns into apps, audits and information architecture. Want to step inside?',
    blurb: 'Research-led product design: apps, audits, information architecture and user research.',
    note: 'These are my favourite UI/UX projects.',
    projects: [
      ui('Website · case study', 'Sattva Wellness Spa', 'A calm booking website for an Ayurvedic spa: clear prices, real reviews, verified therapists and booking in a few taps.', ['Figma', 'User research', 'User flows', 'Wireframes', 'Hi-fi prototype'], '2025',
        { id: 'spa', svg: logoCover('#33402A', 'img/logo-spa.webp', 170) }),
      ui('Fintech app · UX case study', 'Numa: Where Your Salary Goes', 'A money app that tells you each morning how much you can safely spend after EMIs, card bills, SIPs and savings, and gently rewards real progress.', ['Figma', 'Surveys', 'Interviews', 'Card sorting', 'Tree testing', 'Wireframes'], '2026',
        { id: 'numa', svg: logoCover('#E6ECE9', 'img/logo-numa.png', 62, 'Numa', '#111214') }),
      ui('UX case study · research to prototype', 'Institute Admin', 'Interviewed and shadowed 5 office staff at a design institute, mapped where work gets stuck, built the IA, then designed and tested a hi-fi prototype.', ['Figma', 'FigJam', 'Interviews', 'Shadowing', 'IA', 'Hi-fi prototype'], '2026',
        { id: 'admin', svg: logoCover('#E4F59A', 'img/logo-admin.svg', 62, 'Admin', '#1B1B1B') }),
      ui('Website · case study', 'Bee & Turtle Play School', 'A joyful website for a Nagpur nursery school, with an admission flow parents can finish in four calm steps.', ['Figma', 'Visual design', 'Forms', 'Hi-fi prototype'], '2025',
        { id: 'nursery', svg: logoCover('#8C65C0', 'img/logo-nursery.png', 160) })
    ] },
  { id: 'gd', root: 'GD_Building', name: 'Graphic Design', dest: 'Graphic Design studio', short: 'Graphic', tint: '#FFF1EF', c1: '#E9A0A0', c2: '#D2493F',
    say: 'This is Graphic Design: brand identities and the visuals around them. Come and look!',
    blurb: 'Brand identities and the visuals that carry them.',
    note: 'Bold colours and a lot of type live in here.',
    projects: [
      ui('Brand identity · app UI', 'Crumbel Bakery Café', 'A complete brand guideline for a cosy bakery café: logo, colours, type, illustrations and mascots, carried into an ordering app.', ['Branding', 'Illustration', 'Figma', 'App UI'], '2025',
        { id: 'crumbel', svg: logoCover('#FBF0E3', 'img/logo-crumbel.webp', 220) }),
      ui('Brand identity · packaging', 'Angala Coffee', 'Brand guidelines for a specialty coffee roaster that honours the pickers and hills behind every bean: logo, palette, type, icons, labels, tin and box dielines.', ['Branding', 'Packaging', 'Illustrator'], '2026',
        { id: 'angala', svg: '<svg viewBox="0 0 340 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><image href="img/angala-card.webp" width="340" height="150" preserveAspectRatio="xMidYMid slice"/></svg>' })
    ] },
  { id: 'il', root: 'IL_Building', name: 'Illustration', dest: 'Illustration house', short: 'Illustration', tint: '#F1F6EC', c1: '#A9C79A', c2: '#5E8A55',
    say: 'This little wooden house is for Illustration. New pieces are on their way, so come back soon!',
    blurb: '3D illustration and worldbuilding, mostly made in Blender.',
    note: 'Still sketching. Check back soon!',
    projects: [] },
  { id: 've', root: 'VE_Building', name: 'Video Editing', dest: 'Video Editing cinema', short: 'Video', tint: '#FDF0EA', c1: '#E08A6B', c2: '#7A1F22',
    say: 'Last stop: the Video Editing cinema. The films are still in the edit, coming soon!',
    blurb: 'Short films, campaign videos and motion pieces.',
    note: 'Still in the edit. Grab some popcorn and check back soon!',
    projects: [] },
  { id: 'about', root: 'ENV_Bookshop01', name: 'Mrunal’s House', dest: 'house', short: 'About', tint: '#F5F0FF', c1: '#CDBDF2', c2: '#6E54B5', about: true,
    say: 'And this is my house, between the studios. Come in to meet me properly: how I work, my tools, my story, and a wall for your notes.',
    blurb: 'Hi, I’m Mrunal Sonkusare. I design things people enjoy using, from research to the final pixel.',
    note: 'Make yourself at home.', projects: [] }
];
const INTRO = nm => (nm ? 'Hi ' + nm + ', I’m Mrunal!' : 'Hi, I’m Mrunal!') + ' Welcome to my little planet. Every building holds a different side of my work. Take the guided tour with me, or explore on your own.';

/* ---------- the engine's public face, for extras.js (street art, passport, sound, games…) ---------- */
const P = window.__planet = { hooks: { frame: [], room: [], close: [], arrive: [], begin: [] }, dim: 0, atmos: null, room: null };

/* ---------- small sphere helpers ---------- */
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const thetaOf = p => Math.atan2(p.x, p.y);
const latOf = p => Math.asin(Math.max(-1, Math.min(1, -p.z / p.length()))) * R;   // metres north of the road centre
let profile = null;                                                                 // ground radius by latitude
function groundAt(lat) {
  if (!profile) return R;
  const i = (lat - profile.lo) / profile.step;
  if (i <= 0) return profile.h[0];
  if (i >= profile.h.length - 1) return profile.base;
  const a = Math.floor(i), t = i - a;
  return profile.h[a] * (1 - t) + profile.h[a + 1] * t;
}
function surf(theta, lat) {
  const phi = lat / R, r = groundAt(lat);
  return V(Math.cos(phi) * Math.sin(theta), Math.cos(phi) * Math.cos(theta), -Math.sin(phi)).multiplyScalar(r);
}
const snap = p => p.setLength(groundAt(latOf(p)));
const tangent = (v, up) => v.sub(up.clone().multiplyScalar(v.dot(up))).normalize();

/* ---------- renderer ---------- */
const canvas = $('#wc');
let renderer, scene, cam, world, started = false, loaded = false, loading = false;
let colliders = [], occluders = [], clouds = [], lane = null, hemi, sun, fill, sky;
function setup() {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  renderer.outputEncoding = THREE.sRGBEncoding;
  scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0xf2c9b4, 26, 62);
  cam = new THREE.PerspectiveCamera(52, 1, 0.1, 160);
  cam.position.set(0, R + 10, 14);
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.98;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  scene.fog.color.set(0xf6c8a8).convertSRGBToLinear();
  hemi = new THREE.HemisphereLight(0xffe0c0, 0x7a5f8e, 0.55); scene.add(hemi);
  sun = new THREE.DirectionalLight(0xffc690, 2.1); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.03; sun.shadow.radius = 3;
  Object.assign(sun.shadow.camera, { left: -13, right: 13, top: 13, bottom: -13, near: 1, far: 60 });
  scene.add(sun, sun.target);
  fill = new THREE.DirectionalLight(0xb9a6e0, 0.32); scene.add(fill, fill.target);
  // golden-hour sky dome: peach horizon, lilac middle, indigo top, warm glow around the sun
  sky = new THREE.Mesh(new THREE.SphereGeometry(130, 32, 16), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false, toneMapped: false,
    uniforms: { uUp: { value: V(0, 1, 0) }, uSun: { value: V(0, 1, 0) }, uTop: { value: C('#8693d6') }, uMid: { value: C('#c4a9da') }, uHor: { value: C('#ffd1a0') }, uLow: { value: C('#e6b3c9') }, uNight: { value: 0 } },
    vertexShader: 'varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `uniform vec3 uUp; uniform vec3 uSun; uniform vec3 uTop; uniform vec3 uMid; uniform vec3 uHor; uniform vec3 uLow; uniform float uNight; varying vec3 vW;
      void main(){ vec3 d = normalize(vW - cameraPosition); float t = dot(d, uUp);
        vec3 hor = uHor, mid = uMid, top = uTop, low = uLow;
        vec3 c = t < 0.0 ? mix(hor, low, smoothstep(0.0, 0.3, -t)) : mix(mix(hor, mid, smoothstep(-0.02, 0.12, t)), top, smoothstep(0.1, 0.5, t));
        float s = max(dot(d, uSun), 0.0);
        c += mix(vec3(1.0, 0.78, 0.52), vec3(0.85, 0.9, 1.0), uNight) * (pow(s, 90.0) * mix(0.55, 0.9, uNight) + pow(s, 10.0) * mix(0.16, 0.05, uNight));
        gl_FragColor = vec4(c, 1.0); }`
  }));
  sky.renderOrder = -1; sky.frustumCulled = false; scene.add(sky);
  world = new THREE.Group(); scene.add(world);
  new ResizeObserver(resize).observe(canvas);
}
function resize() {
  const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
  renderer.setSize(w, h, false); cam.aspect = w / h;
  cam.fov = w < 700 ? 62 : 52; cam.updateProjectionMatrix();
}

/* ---------- avatars ---------- */
const lin = h => new THREE.Color(h).convertSRGBToLinear();
function makeAvatar(gltf, label) {
  const root = gltf.scene.clone(true), groups = {}, mats = {};
  root.position.set(0, 0, 0); root.rotation.set(0, 0, 0); root.updateMatrixWorld(true);
  let upper;
  root.traverse(o => {
    if (o.isMesh) {
      const m = o.material.clone(); o.material = m; mats[m.name] = m; o.castShadow = true;
      m.onBeforeCompile = sh => {
        if ((m.name === 'Hair' || m.name === 'HairTone') && window.hairShade) window.hairShade(sh);
        sh.fragmentShader = sh.fragmentShader.replace('#include <dithering_fragment>',
          'float rimF = pow(1.0 - clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0), 3.0);\n gl_FragColor.rgb += vec3(1.0, 0.8, 0.62) * rimF * 0.3;\n#include <dithering_fragment>');
      };
      m.customProgramCacheKey = () => (m.name === 'Hair' || m.name === 'HairTone') ? 'rimhair' : 'rim';
    }
    if (/^(Hair|Eyes|Brows|Mouth|Legs|Body)_[A-Za-z]+$/.test(o.name)) groups[o.name] = o;
    if (o.name === 'Upper') upper = o;
  });
  for (const nm of Object.keys(mats)) root.traverse(o => { if (o.isMesh && o.material.name === nm) o.material = mats[nm]; });
  const swing = { L: [], R: [], aL: null, aR: null };
  for (const [id, g] of Object.entries(groups)) if (id.startsWith('Legs_')) {
    for (const side of ['L', 'R']) {
      const p = new THREE.Group(); g.add(p); p.updateMatrixWorld(true);
      g.children.filter(c => c !== p && c.isMesh && c.name.endsWith('_' + side)).forEach(c => p.attach(c));
      swing[side].push(p);
    }
  }
  for (const side of ['L', 'R']) {
    const p = new THREE.Group(); p.position.set(side === 'L' ? -0.25 : 0.25, 0.76, 0); upper.add(p); p.updateMatrixWorld(true);
    upper.children.filter(c => c.isMesh && (c.name === 'Body_Arm_' + side || c.name === 'Body_Hand_' + side)).forEach(c => p.attach(c));
    swing['a' + side] = p;
  }
  const hold = new THREE.Group(), body = new THREE.Group();
  hold.add(body); body.add(root); body.scale.setScalar(0.9);
  const shadow = new THREE.Mesh(new THREE.CircleGeometry(0.4, 24), new THREE.MeshBasicMaterial({ color: 0x3a2030, transparent: true, opacity: 0.12, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = 0.015; hold.add(shadow);
  scene.add(hold);
  const tag = document.createElement('div'); tag.className = 'tag3'; tag.textContent = label; $('#tagw').appendChild(tag);
  return { root, groups, mats, upper, swing, hold, body, tag, phase: 0, moving: 0 };
}
function applyLook(av, look) {
  const { PARTS, ORDER } = window.AV;
  for (const k of ORDER) {
    const s = PARTS[k].sizes[(look.size && look.size[k] !== undefined) ? look.size[k] : 1];
    for (const [id] of PARTS[k].items) {
      const g = av.groups[id]; if (!g) continue;
      g.visible = look.sel[k] === id;
      if (k === 'Legs') { g.scale.set(1, s, 1); g.position.y = 0.38 * s; } else g.scale.setScalar(s);
    }
    if (k === 'Legs') av.upper.position.y = 0.38 * (s - 1);
  }
  if (av.groups.Body_Female) { av.groups.Body_Female.visible = look.gender !== 'male'; av.groups.Body_Male.visible = look.gender === 'male'; }
  av.mats.Hair && av.mats.Hair.color.copy(lin(look.hair));
  av.mats.Brow && av.mats.Brow.color.copy(lin(look.hair)).multiplyScalar(0.45);
  av.mats.Skin && av.mats.Skin.color.copy(lin(look.skin));
  av.mats.Shirt && av.mats.Shirt.color.copy(lin(look.top));
  window.tintLook && window.tintLook(av.mats, look);
}

/* ---------- characters (position + heading on the sphere) ---------- */
function makeChar(av, theta, lat) {
  const p = surf(theta, lat), up = p.clone().normalize();
  const f = tangent(V(Math.cos(theta), -Math.sin(theta), 0), up);       // facing along the street
  return { av, p, f, moving: 0, lastP: p.clone() };
}
const mtx = new THREE.Matrix4();
function pose(ch, dt) {
  const up = ch.p.clone().normalize(); tangent(ch.f, up);
  const x = V().crossVectors(up, ch.f);
  mtx.makeBasis(x, up, ch.f); ch.av.hold.quaternion.setFromRotationMatrix(mtx);
  ch.av.hold.position.copy(ch.p);
  const av = ch.av;
  if (ch.lastP) { const step = ch.p.distanceTo(ch.lastP); ch.moving = Math.min(ch.moving, step / Math.max(dt, 1e-4) / SPEED * 1.15); ch.vth = step > 1e-4 ? Math.sign(wrapA(thetaOf(ch.p) - thetaOf(ch.lastP))) : 0; ch.lastP.copy(ch.p); }
  av.moving += (Math.min(1, ch.moving) - av.moving) * Math.min(1, dt * 10);
  av.phase += dt * 10 * av.moving;
  const sw = Math.sin(av.phase) * 0.6 * av.moving;
  av.swing.L.forEach(p => p.rotation.x = sw);
  av.swing.R.forEach(p => p.rotation.x = -sw);
  if (av.swing.aL) { av.swing.aL.rotation.x = -sw * 0.9; av.swing.aR.rotation.x = sw * 0.9; }
  av.root.position.y = Math.abs(Math.sin(av.phase)) * 0.06 * av.moving;
  av.root.rotation.x = 0.08 * av.moving;                                 // lean into the walk
  av.root.rotation.z = Math.sin(av.phase) * 0.03 * av.moving;
  av.root.rotation.y = 0; av.root.position.x = 0;
  if (av.swing.aL) { av.swing.aL.rotation.z = 0; av.swing.aR.rotation.z = 0; }
  const e = ch.emote;
  if (e) {
    e.t += dt; const k = e.t, a = av.swing;
    if (e.type === 'wave') { if (a.aR) a.aR.rotation.x = -2.6 + Math.sin(k * 12) * 0.35; if (k > 1.8) ch.emote = null; }
    else if (e.type === 'jump') { av.root.position.y = Math.max(0, Math.sin(k * Math.PI / 0.55)) * 0.42; if (a.aL) { a.aL.rotation.x = -2.2; a.aR.rotation.x = -2.2; } if (k > 1.1) ch.emote = null; }
    else if (e.type === 'dance') {
      av.root.rotation.y = Math.sin(k * 5.5) * 0.55; av.root.position.y = Math.abs(Math.sin(k * 11)) * 0.08; av.root.rotation.z = Math.sin(k * 5.5) * 0.08;
      if (a.aL) { a.aL.rotation.x = -2.4 + Math.sin(k * 11) * 0.6; a.aR.rotation.x = -2.4 - Math.sin(k * 11) * 0.6; }
      a.L.forEach(p => p.rotation.x = Math.max(0, Math.sin(k * 11)) * 0.5); a.R.forEach(p => p.rotation.x = Math.max(0, -Math.sin(k * 11)) * 0.5);
      if (k > 3.2) ch.emote = null;
    } else moveFrame(e.type, k, av, a, ch);
  }
}
// the rest of the moves: arms swing on x (forward/back) and z (left arm out is negative, right arm out positive), legs on x
const MOVE_LEN = { spin: 1.3, clap: 2.4, robot: 3, handsup: 3, shuffle: 3, bow: 1.8, bhangra: 3.2, cheer: 1.6, twist: 3 };
function moveFrame(type, k, av, a, ch) {
  const r = av.root, arms = !!a.aL, sq = x => (Math.sin(x) > 0 ? 1 : -1);
  if (type === 'spin') { r.rotation.y = Math.min(1, k / 1.1) * Math.PI * 2; if (arms) { a.aL.rotation.z = -1.25; a.aR.rotation.z = 1.25; } r.position.y = Math.sin(Math.min(1, k / 1.1) * Math.PI) * 0.12; }
  else if (type === 'clap') { const c = Math.abs(Math.sin(k * 9)); if (arms) { a.aL.rotation.x = -1.35; a.aR.rotation.x = -1.35; a.aL.rotation.z = 0.32 - 0.5 * (1 - c); a.aR.rotation.z = -0.32 + 0.5 * (1 - c); } r.position.y = c * 0.04; }
  else if (type === 'robot') {
    const q = Math.floor(k / 0.32) % 4;
    r.rotation.y = [0.45, 0, -0.45, 0][q];
    if (arms) { a.aL.rotation.x = [-1.57, -0.2, 0, -1.57][q]; a.aR.rotation.x = [0, -1.57, -1.57, -0.2][q]; a.aL.rotation.z = q % 2 ? 0 : -0.3; a.aR.rotation.z = q % 2 ? 0.3 : 0; }
    r.position.y = q % 2 ? 0.03 : 0;
  }
  else if (type === 'handsup') { if (arms) { a.aL.rotation.x = -2.9 + Math.sin(k * 8) * 0.25; a.aR.rotation.x = -2.9 - Math.sin(k * 8) * 0.25; } r.position.y = Math.abs(Math.sin(k * 8)) * 0.14; r.rotation.z = Math.sin(k * 4) * 0.1; }
  else if (type === 'shuffle') {
    a.L.forEach(p => p.rotation.x = Math.sin(k * 12) * 0.7); a.R.forEach(p => p.rotation.x = -Math.sin(k * 12) * 0.7);
    r.position.x = Math.sin(k * 6) * 0.14; r.position.y = Math.abs(Math.sin(k * 12)) * 0.06;
    if (arms) { a.aL.rotation.x = -0.6 + Math.sin(k * 12) * 0.4; a.aR.rotation.x = -0.6 - Math.sin(k * 12) * 0.4; }
  }
  else if (type === 'bow') { const b = Math.sin(Math.min(1, k / 1.8) * Math.PI); r.rotation.x = 0.7 * b; if (arms) { a.aL.rotation.x = 0.5 * b; a.aR.rotation.x = -1.2 * b; a.aR.rotation.z = -0.5 * b; } }
  else if (type === 'bhangra') {
    const s = Math.sin(k * 9);
    if (arms) { a.aL.rotation.x = -2.7 + s * 0.45; a.aR.rotation.x = -2.7 - s * 0.45; a.aL.rotation.z = -0.35; a.aR.rotation.z = 0.35; }
    a.L.forEach(p => p.rotation.x = Math.max(0, s) * 0.9); a.R.forEach(p => p.rotation.x = Math.max(0, -s) * 0.9);
    r.position.y = Math.abs(s) * 0.12; r.rotation.y = Math.sin(k * 4.5) * 0.35;
  }
  else if (type === 'cheer') { r.position.y = Math.max(0, Math.sin(k * Math.PI / 0.5)) * 0.35; if (arms) { a.aL.rotation.x = -2.9; a.aR.rotation.x = -2.9; a.aL.rotation.z = -0.4 - Math.sin(k * 20) * 0.15; a.aR.rotation.z = 0.4 + Math.sin(k * 20) * 0.15; } }
  else if (type === 'twist') {
    r.rotation.y = Math.sin(k * 10) * 0.6; r.position.y = 0.02 + Math.abs(Math.sin(k * 10)) * 0.04;
    a.L.forEach(p => p.rotation.x = 0.35); a.R.forEach(p => p.rotation.x = 0.35);
    if (arms) { a.aL.rotation.x = -1.0; a.aR.rotation.x = -1.0; a.aL.rotation.z = 0.6 * sq(k * 10); a.aR.rotation.z = 0.6 * sq(k * 10); }
  }
  if (k > (MOVE_LEN[type] || 2)) ch.emote = null;
}
function collide(p) {
  for (let pass = 0; pass < 2; pass++) for (const c of colliders) {
    const l = p.clone().applyMatrix4(c.inv), b = c.box;
    if (l.y > b.max.y || l.y < b.min.y - 1.2) continue;
    const x0 = b.min.x - BODY_R, x1 = b.max.x + BODY_R, z0 = b.min.z - BODY_R, z1 = b.max.z + BODY_R;
    if (l.x <= x0 || l.x >= x1 || l.z <= z0 || l.z >= z1) continue;
    const d = [l.x - x0, x1 - l.x, l.z - z0, z1 - l.z], m = Math.min(...d);
    if (m === d[0]) l.x = x0; else if (m === d[1]) l.x = x1; else if (m === d[2]) l.z = z0; else l.z = z1;
    p.copy(l.applyMatrix4(c.m));
  }
  return snap(p);
}
const blocked = p => colliders.some(c => {
  const l = p.clone().applyMatrix4(c.inv), b = c.box;
  return l.y <= b.max.y && l.y >= b.min.y - 1.2 && l.x > b.min.x - BODY_R - 0.1 && l.x < b.max.x + BODY_R + 0.1 && l.z > b.min.z - BODY_R - 0.1 && l.z < b.max.z + BODY_R + 0.1;
});
function steer(ch, target, speed, dt, face = true) {
  const up = ch.p.clone().normalize();
  const d = tangent(target.clone().sub(ch.p), up), dist = ch.p.distanceTo(target);
  const before = ch.p.clone();
  if (dist > 0.03) {
    ch.p.add(d.clone().multiplyScalar(Math.min(dist, speed * dt)));
    collide(ch.p);
    if (face) ch.f.lerp(d, Math.min(1, dt * 9));
  }
  ch.moving = before.distanceTo(ch.p) / Math.max(dt, 1e-4) / SPEED;
  return dist;
}
function faceTo(ch, point, dt) {
  const up = ch.p.clone().normalize(), d = tangent(point.clone().sub(ch.p), up);
  if (d.lengthSq() > 0.5) ch.f.lerp(d, Math.min(1, dt * 6));
}

/* ---------- loading the planet ---------- */
function load() {
  if (loading) return; loading = true;
  window.loadModel('planet.json', g => {
    const sc = g.scene; world.add(sc); sc.updateMatrixWorld(true);
    buildProfile(sc);
    buildColliders(sc);
    drape(sc);
    const keep = new Set([...occluders.map(o => o.o), ...clouds]);
    mergeStatic(sc, keep);
    const pmats = new Set();
    sc.traverse(o => {
      if (!o.isMesh) return;
      o.castShadow = !/^(Planet|Road|Pavement|Curb|Dash|Zebra|Cloud)/.test(topName(o, sc));
      o.receiveShadow = true;
      if (o.material.userData && o.material.userData.pat) pmats.add(o.material);
    });
    for (const c of clouds) c.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
    pmats.forEach(patternMaterial);
    sc.traverse(o => { if (o.isMesh && o.material.emissive && o.material.emissive.r + o.material.emissive.g + o.material.emissive.b > 0.05) o.material.emissiveIntensity = 1.4; });
    collectLights(sc); makeSkyExtras();
    for (const s of STOPS) setupStop(s);
    buildLane();
    try { plantNature(); } catch (e) {}
    window.loadModel('dog.json', dg => { if (window.AV && window.AV.gltf) spawnFolk(window.AV.gltf, dg); }, () => {}, () => { if (window.AV && window.AV.gltf) spawnFolk(window.AV.gltf, null); });
    window.loadModel('vehicles.json', spawnCars, () => {}, () => {});
    fetchWeather(); refreshTimeUI();
    loaded = true; $('#wload').hidden = true;
    if (started) begin();
  }, p => {
    $('#wbytes').textContent = (p.loaded / 1048576).toFixed(1) + ' MB';
    if (p.total) $('#wbar').style.width = (100 * p.loaded / p.total) + '%';
  }, () => { $('#wload').firstElementChild.textContent = 'The planet didn’t load. Try refreshing the page.'; });
}

const topName = (o, root) => { let p = o; while (p.parent && p.parent !== root) p = p.parent; return p.name || ''; };
// Bend every placed asset onto the sphere around its own base point, so bases, bumpers and wheels
// follow the curve of the street instead of floating off it (keeps object-space coords for patterns).
function drape(sc) {
  const w = V(), up = V(), hor = V(), seen = new Map();
  for (const root of sc.children) {
    const isAsset = /_ROOT$/.test(root.name);
    const b = root.getWorldPosition(V()), rb = b.length(); up.copy(b).normalize();
    root.traverse(m => {
      if (!m.isMesh) return;
      const g = m.geometry.clone(), pos = g.attributes.position;
      g.setAttribute('objp', pos.clone());
      if (isAsset) {
        const M = m.matrixWorld, Mi = M.clone().invert();
        for (let i = 0; i < pos.count; i++) {
          w.fromBufferAttribute(pos, i).applyMatrix4(M);
          const d = w.sub(b), h = d.dot(up);
          hor.copy(d).addScaledVector(up, -h);
          w.copy(b).add(hor).normalize().multiplyScalar(rb + h).applyMatrix4(Mi);
          pos.setXYZ(i, w.x, w.y, w.z);
        }
        pos.needsUpdate = true; g.computeBoundingBox(); g.computeBoundingSphere();
      }
      m.geometry = g;
    });
  }
}
// Redraw the Blender procedural patterns (Brick texture, stripes, grass noise) from the values saved in the export.
const PATTERN_GLSL = `
varying vec3 vObjP;
uniform int pType; uniform vec3 pA; uniform vec3 pB; uniform vec3 pC; uniform vec4 pP; uniform vec4 pQ;
uniform vec4 pS0; uniform vec4 pS1; uniform vec4 pS2;
float ph(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float ph3(vec3 p){ return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
float vnoise(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
  return mix(mix(mix(ph3(i), ph3(i+vec3(1,0,0)), f.x), mix(ph3(i+vec3(0,1,0)), ph3(i+vec3(1,1,0)), f.x), f.y),
             mix(mix(ph3(i+vec3(0,0,1)), ph3(i+vec3(1,0,1)), f.x), mix(ph3(i+vec3(0,1,1)), ph3(i+vec3(1,1,1)), f.x), f.y), f.z); }
vec3 patternColor(vec3 base){
  vec3 bp = vec3(vObjP.x, -vObjP.z, vObjP.y);
  if (pType == 1) {                                   // stripes: pP.x = axis, pP.y = frequency
    float c = pP.x < 0.5 ? bp.x : (pP.x < 1.5 ? bp.y : bp.z);
    return fract(c * pP.y) > 0.5 ? pB : pA;
  }
  if (pType == 2) {                                   // Blender Brick: pP = scale, mortar, bias, wall; pQ = bw, rh, offset, freq
    vec2 uv = (pP.w > 0.5 ? vec2(bp.x + bp.y, bp.z) : bp.xy) * pP.x;
    float row = floor(uv.y / pQ.y);
    float off = mod(row, pQ.w) < 0.5 ? pQ.x * pQ.z : 0.0;
    float bn = floor((uv.x + off) / pQ.x);
    float x = (uv.x + off) - pQ.x * bn, y = uv.y - pQ.y * row;
    float tint = clamp(ph(vec2(row, bn)) + pP.z, 0.0, 1.0);
    vec3 col = mix(pA, pB, tint);
    float md = min(min(x, y), min(pQ.x - x, pQ.y - y));
    return md < pP.y ? pC : col;
  }
  if (pType == 3) {                                   // noise into a colour ramp (grass)
    vec3 q = bp * pP.x;
    float n = vnoise(q) * 0.5 + vnoise(q * 2.03) * 0.3 + vnoise(q * 4.1) * 0.2;
    vec3 c = mix(pS0.yzw, pS1.yzw, smoothstep(pS0.x, pS1.x, n));
    if (pP.y > 2.5) c = mix(c, pS2.yzw, smoothstep(pS1.x, pS2.x, n));
    return c;
  }
  return base;
}`;
function patternMaterial(m) {
  let p; try { p = JSON.parse(m.userData.pat); } catch (e) { return; }
  const v3 = a => V(a[0], a[1], a[2]), u = {
    pType: { value: { stripes: 1, brick: 2, noise: 3 }[p.type] || 0 },
    pA: { value: V() }, pB: { value: V() }, pC: { value: V() }, pP: { value: new THREE.Vector4() }, pQ: { value: new THREE.Vector4() },
    pS0: { value: new THREE.Vector4() }, pS1: { value: new THREE.Vector4() }, pS2: { value: new THREE.Vector4() } };
  if (p.type === 'stripes') { u.pA.value = v3(p.a); u.pB.value = v3(p.b); u.pP.value.set(p.axis, p.freq, 0, 0); }
  if (p.type === 'brick') { u.pA.value = v3(p.c1); u.pB.value = v3(p.c2); u.pC.value = v3(p.mortar);
    u.pP.value.set(p.scale, p.msize, p.bias, p.map === 'wall' ? 1 : 0); u.pQ.value.set(p.bw, p.rh, p.offset, p.ofreq || 2); }
  if (p.type === 'noise') { const st = p.stops.slice(0, 3); while (st.length < 3) st.push(st[st.length - 1]);
    [u.pS0, u.pS1, u.pS2].forEach((k, i) => k.value.set(...st[i])); u.pP.value.set(p.scale * 0.5, p.stops.length, 0, 0); }
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, u);
    sh.vertexShader = 'attribute vec3 objp;\nvarying vec3 vObjP;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vObjP = objp;');
    sh.fragmentShader = PATTERN_GLSL + '\n' + sh.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n diffuseColor.rgb = patternColor(diffuseColor.rgb);');
  };
  m.customProgramCacheKey = () => 'pat' + u.pType.value;
  m.needsUpdate = true;
}

function buildProfile(sc) {
  // ground height across the street (road, curbs, pavements), measured once by casting rays at the street rings
  const rings = sc.children.filter(o => /^(Road|Pavement|Curb|Planet)/.test(o.name));
  const rc = new THREE.Raycaster(), lo = -8, step = 0.1, h = [];
  for (let lat = lo; lat <= 8; lat += step) {
    const phi = lat / R, dir = V(0, Math.cos(phi), -Math.sin(phi));
    rc.set(dir.clone().multiplyScalar(R + 4), dir.clone().negate());
    const hit = rc.intersectObjects(rings, true)[0];
    h.push(hit ? hit.point.length() : R);
  }
  profile = { lo, step, h, base: h[h.length - 1] };
  profile.base = Math.min(h[0], h[h.length - 1]);
}
function buildColliders(sc) {
  const skip = /Cloud|Dash|Zebra|Road|Pavement|Curb|^Planet|Bunting|Cam_/;
  const inv = new THREE.Matrix4();
  for (const o of sc.children) {
    if (/^Cloud/.test(o.name)) { clouds.push(o); continue; }
    if (skip.test(o.name) || !/_ROOT$/.test(o.name)) continue;
    inv.copy(o.matrixWorld).invert();
    const box = new THREE.Box3(), tmp = new THREE.Box3();
    o.traverse(m => {
      if (!m.isMesh) return;
      if (!m.geometry.boundingBox) m.geometry.computeBoundingBox();
      tmp.copy(m.geometry.boundingBox).applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, m.matrixWorld));
      box.union(tmp);
    });
    if (box.isEmpty()) continue;
    const thin = /Tree|Lamp|Traffic_Light|Hydrant|Post_Box|Bike_Rack|Bicycle/.test(o.name);
    const fullR = Math.max(box.max.x - box.min.x, box.max.z - box.min.z) / 2 + 0.4, fullC = box.getCenter(V()).applyMatrix4(o.matrixWorld);
    if (thin) {                                   // trunks and poles: collide with the base, not the canopy
      const c = box.getCenter(V()), sx = /Tree/.test(o.name) ? 0.28 : 0.22;
      box.min.x = c.x - sx; box.max.x = c.x + sx; box.min.z = c.z - sx; box.max.z = c.z + sx;
    }
    const big = box.max.y - box.min.y > 2.4 && !thin;
    colliders.push({ name: o.name, root: o, m: o.matrixWorld.clone(), inv: inv.clone(), box, big });
    if (!big) occluders.push({ o, center: fullC, r: fullR });
  }
}
function mergeStatic(root, keep) {
  if (!THREE.BufferGeometryUtils) return;
  root.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(root.matrixWorld).invert(), buckets = new Map(), done = [];
  root.traverse(o => {
    if (!o.isMesh) return;
    for (let p = o; p && p !== root; p = p.parent) if (keep.has(p)) return;
    const g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
    for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal' && k !== 'objp') g.deleteAttribute(k);
    if (!g.attributes.normal) g.computeVertexNormals();
    if (!g.attributes.objp) g.setAttribute('objp', g.attributes.position.clone());
    g.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld));
    const b = buckets.get(o.material.uuid) || { m: o.material, gs: [] };
    b.gs.push(g); buckets.set(o.material.uuid, b); done.push(o);
  });
  const merged = [];
  for (const { m, gs } of buckets.values()) {
    const geo = THREE.BufferGeometryUtils.mergeBufferGeometries(gs);
    if (geo) { const mm = new THREE.Mesh(geo, m); mm.name = 'merged'; merged.push(mm); } else return;
  }
  done.forEach(o => o.parent && o.parent.remove(o));
  for (const c of [...root.children]) { let has = false; c.traverse(o => { if (o.isMesh) has = true; }); if (!has) root.remove(c); }
  merged.forEach(m => root.add(m));
}
function setupStop(s) {
  const c = colliders.find(c => c.name.startsWith(s.root));
  if (!c) return;
  // door = middle of the building face closest to the road, one step out
  const b = c.box, cx = (b.min.x + b.max.x) / 2, cz = (b.min.z + b.max.z) / 2;
  const faces = [V(b.min.x - 0.55, 0, cz), V(b.max.x + 0.55, 0, cz), V(cx, 0, b.min.z - 0.55), V(cx, 0, b.max.z + 0.55)]
    .map(v => v.applyMatrix4(c.m));
  faces.sort((a, b2) => Math.abs(latOf(a)) - Math.abs(latOf(b2)));
  s.door = snap(faces[0]);
  s.th = thetaOf(s.door);
  s.sign = c.root.position.clone().setLength(c.root.position.length() + (b.max.y - b.min.y) + 0.8);
}
// A walking line round the planet: the middle of the pavement where it is clear, swinging out towards the kerb
// a metre before any lamp, bin or bike rack and back again after it. Every sample is checked to be walkable.
function clearLine(pref) {
  const lo = -180, hi = 180, step = 0.5, sg = Math.sign(pref) || 1, a = Math.abs(pref), raw = [];
  for (let t = lo; t <= hi + 1e-6; t += step) {
    let best = null;
    for (let k = 0; k <= 30 && best === null; k++)
      for (const l of [a + k * 0.05, a - k * 0.05]) if (l >= PASS_MIN() && l < 3.6 && !blocked(surf(t * DEG, sg * l))) { best = l; break; }
    raw.push(best === null ? PASS_MIN() : best);
  }
  const n = raw.length, at = i => raw[(i + n) % n];
  const er = raw.map((_, i) => { let m = 9; for (let j = -6; j <= 6; j++) m = Math.min(m, at(i + j)); return m; });   // swing out early
  const sm = er.map((_, i) => { let s2 = 0; for (let j = -3; j <= 3; j++) s2 += er[(i + j + n) % n]; return s2 / 7; });
  return { lo, step, lats: sm.map(v => sg * Math.max(PASS_MIN(), v)) };
}
function buildLane() {
  const pv = pavementLats(), doorSide = STOPS[0].door ? Math.sign(latOf(STOPS[0].door)) : 1;
  lane = clearLine(doorSide > 0 ? pv[1] : pv[0]);
}
const laneAt = theta => {
  if (!lane) return 3.4;
  const i = Math.max(0, Math.min(lane.lats.length - 1, (theta / DEG - lane.lo) / lane.step));
  const a = Math.floor(i), t = i - a;
  return lane.lats[a] * (1 - t) + (lane.lats[Math.min(a + 1, lane.lats.length - 1)]) * t;
};
const lanePoint = theta => surf(theta, laneAt(theta));


/* ===================== time of day (IST) + weather ===================== */
const TZ = 'Asia/Kolkata', WEATHER_AT = { name: 'New Delhi', lat: 28.61, lon: 77.21 };
const C = h => new THREE.Color(h);
// keyframes across the Indian day: sky top / mid / horizon / below-horizon, sun, ambient, haze and how lit the town is
const KEYS = [
  { h: 0,    top: '#070b24', mid: '#121a45', hor: '#2c2a5a', low: '#1a1638', sun: '#8fa6ff', si: 0.28, hs: '#2a3368', hg: '#0e0c1e', hi: 0.42, fog: '#1a1a40', ex: 1.05, night: 1 },
  { h: 5,    top: '#0b1030', mid: '#1b2353', hor: '#3a3366', low: '#1f1a40', sun: '#9fb0ff', si: 0.3,  hs: '#2f3870', hg: '#12101f', hi: 0.45, fog: '#22224a', ex: 1.05, night: 1 },
  { h: 6.1,  top: '#46508f', mid: '#b08cb8', hor: '#ffb48a', low: '#d590a5', sun: '#ffab78', si: 1.1,  hs: '#f4c3b0', hg: '#6a557e', hi: 0.55, fog: '#e7a99e', ex: 1.0,  night: 0.35 },
  { h: 7.5,  top: '#5f96e0', mid: '#a6c6ee', hor: '#fbd9b8', low: '#e6c6cf', sun: '#ffdcae', si: 1.9,  hs: '#e8f0ff', hg: '#8a8a7a', hi: 0.66, fog: '#e6d6cc', ex: 0.98, night: 0 },
  { h: 12,   top: '#3f86e0', mid: '#86b8ee', hor: '#d3e6f8', low: '#c4d6e6', sun: '#fff4e2', si: 2.3,  hs: '#e2eeff', hg: '#8f9480', hi: 0.7,  fog: '#c9dcef', ex: 0.95, night: 0 },
  { h: 16,   top: '#4f8ddc', mid: '#9fc0ea', hor: '#f3dcc2', low: '#dcc8cf', sun: '#ffe0b0', si: 2.1,  hs: '#f2ead8', hg: '#8a7f78', hi: 0.64, fog: '#e2d4c6', ex: 0.97, night: 0 },
  { h: 17.6, top: '#8693d6', mid: '#c4a9da', hor: '#ffd1a0', low: '#e6b3c9', sun: '#ffc690', si: 2.1,  hs: '#ffe0c0', hg: '#7a5f8e', hi: 0.55, fog: '#f6c8a8', ex: 0.98, night: 0.15 },
  { h: 18.6, top: '#3e4590', mid: '#8a6aa8', hor: '#ff9e7a', low: '#b47896', sun: '#ff9466', si: 1.1,  hs: '#c89ab8', hg: '#4a3a62', hi: 0.5,  fog: '#c98a94', ex: 1.02, night: 0.6 },
  { h: 19.6, top: '#101640', mid: '#262d62', hor: '#4a3c70', low: '#241c44', sun: '#a6b4ff', si: 0.32, hs: '#3a4380', hg: '#14112a', hi: 0.45, fog: '#2a2850', ex: 1.05, night: 1 },
  { h: 24,   top: '#070b24', mid: '#121a45', hor: '#2c2a5a', low: '#1a1638', sun: '#8fa6ff', si: 0.28, hs: '#2a3368', hg: '#0e0c1e', hi: 0.42, fog: '#1a1a40', ex: 1.05, night: 1 }
];
const PRESET_H = { morning: 8, day: 13, evening: 17.7, night: 22 };
const tod = { mode: 'live', weather: 'auto', live: 'clear', liveSrc: '', hour: 12, cur: null };
function istNow() {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: TZ, hour: '2-digit', minute: '2-digit', month: 'numeric', hourCycle: 'h23' })
    .formatToParts(new Date()).map(x => [x.type, x.value]));
  return { h: +p.hour + (+p.minute) / 60, month: +p.month, label: new Intl.DateTimeFormat('en-IN', { timeZone: TZ, hour: 'numeric', minute: '2-digit' }).format(new Date()) };
}
function sampleKeys(h) {
  let a = KEYS[0], b = KEYS[1];
  for (let i = 0; i < KEYS.length - 1; i++) if (h >= KEYS[i].h && h <= KEYS[i + 1].h) { a = KEYS[i]; b = KEYS[i + 1]; break; }
  const t = (h - a.h) / Math.max(1e-6, b.h - a.h), o = {};
  for (const k of Object.keys(a)) o[k] = typeof a[k] === 'string' ? C(a[k]).lerp(C(b[k]), t) : a[k] + (b[k] - a[k]) * t;
  return o;
}
function seasonalWeather(month) {                          // India: monsoon peaks Jul-Aug, edges Jun & Sep
  if (month === 7 || month === 8) return 'rain';
  if (month === 6 || month === 9) return 'cloudy';
  return 'clear';
}
function fetchWeather() {
  const m = istNow().month; tod.live = seasonalWeather(m); tod.liveSrc = 'typical for this month in India';
  const ctl = new AbortController(); setTimeout(() => ctl.abort(), 4000);
  fetch(`https://api.open-meteo.com/v1/forecast?latitude=${WEATHER_AT.lat}&longitude=${WEATHER_AT.lon}&current=weather_code,cloud_cover`, { signal: ctl.signal })
    .then(r => r.json()).then(j => {
      const c = j && j.current && j.current.weather_code; if (c === undefined) return;
      tod.live = c >= 51 ? 'rain' : (c >= 2 || (j.current.cloud_cover || 0) > 60) ? 'cloudy' : 'clear';
      tod.liveSrc = 'live in ' + WEATHER_AT.name; refreshTimeUI();
    }).catch(() => {});                                       // blocked or offline: keep the seasonal guess
}
const weatherNow = () => tod.weather === 'auto' ? tod.live : tod.weather;
function targetLook() {
  const now = istNow();
  const h = tod.mode === 'live' ? now.h : PRESET_H[tod.mode];
  const k = sampleKeys(h), w = weatherNow();
  const grey = w === 'rain' ? 0.55 : w === 'cloudy' ? 0.32 : 0;
  if (grey) {
    const g = C(k.night > 0.6 ? '#2a2c3c' : '#a9adbb');
    for (const key of ['top', 'mid', 'hor', 'low', 'fog', 'hs']) k[key].lerp(g, grey);
    k.si *= 1 - grey * 0.85; k.hi *= 1 + grey * 0.25;
  }
  k.rain = w === 'rain' ? 1 : 0; k.cloud = w === 'clear' ? 0.35 : 1; k.hour = h;
  return k;
}
function blendLook(dt) {
  const t = targetLook();
  if (!tod.cur) { tod.cur = t; return t; }
  const a = Math.min(1, dt * 1.5), c = tod.cur;
  for (const k of Object.keys(t)) if (t[k] && t[k].isColor) c[k].lerp(t[k], a); else c[k] += (t[k] - c[k]) * a;
  return c;
}
// HUD: clock + weather pill with a small menu
function refreshTimeUI() {
  const n = istNow(), w = weatherNow();
  const phase = (tod.mode === 'live' ? n.h : PRESET_H[tod.mode]);
  const name = phase < 5 || phase >= 19.6 ? 'Night' : phase < 7 ? 'Dawn' : phase < 16 ? (phase < 11.5 ? 'Morning' : 'Day') : phase < 18.6 ? 'Evening' : 'Dusk';
  $('#tclock').textContent = (tod.mode === 'live' ? n.label + ' IST' : name) ;
  $('#tweather').textContent = { clear: 'Clear', cloudy: 'Cloudy', rain: 'Rain' }[w];
  $('#tsrc').textContent = tod.weather === 'auto' ? 'Weather: ' + tod.liveSrc + '.' : 'Weather set by you.';
  for (const b of document.querySelectorAll('[data-time]')) b.setAttribute('aria-pressed', String(b.dataset.time === tod.mode));
  for (const b of document.querySelectorAll('[data-wx]')) b.setAttribute('aria-pressed', String(b.dataset.wx === tod.weather));
  window.dispatchEvent(new CustomEvent('planetsky', { detail: { h: phase, w, src: tod.weather === 'auto' ? tod.liveSrc : 'set by you', live: tod.mode === 'live' } }));
}
document.querySelectorAll('[data-time]').forEach(b => b.addEventListener('click', () => { tod.mode = b.dataset.time; refreshTimeUI(); }));
document.querySelectorAll('[data-wx]').forEach(b => b.addEventListener('click', () => { tod.weather = b.dataset.wx; refreshTimeUI(); }));
$('#tpill').addEventListener('click', () => { const m = $('#tmenu'); m.hidden = !m.hidden; $('#tpill').setAttribute('aria-expanded', String(!m.hidden)); });
setInterval(() => { if (!$('#world').hidden) refreshTimeUI(); }, 30000);

/* ===================== night lights: lamp bulbs, light pools, windows ===================== */
let bulbs = [], halos = null, pools = [], glowMats = [], lampMats = [], cloudMats = [], stars = null, rainFx = null, flies = null, birds = [];
function glowTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d');
  const g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,236,190,1)'); g.addColorStop(0.25, 'rgba(255,200,120,.55)'); g.addColorStop(1, 'rgba(255,170,80,0)');
  x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c);
}
function collectLights(sc) {
  sc.updateMatrixWorld(true);
  const box = new THREE.Box3();
  sc.traverse(o => {
    if (!o.isMesh || !o.material) return;
    const n = o.material.name || '';
    if (/LampGlow|VE_Bulb/.test(n)) {
      o.geometry.computeBoundingBox(); box.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld);
      bulbs.push(box.getCenter(V()));
      if (!lampMats.includes(o.material)) lampMats.push(o.material);
    } else if (/Glow|Poster|Screen|Marquee|VendGlass|TL\d|TailLight|CatEye/.test(n) && o.material.emissive) {
      if (!glowMats.includes(o.material)) glowMats.push(o.material);
    } else if (/Cloud/.test(n)) { if (!cloudMats.includes(o.material)) cloudMats.push(o.material); }
  });
  for (const m of [...lampMats, ...glowMats, ...cloudMats]) m.userData.e0 = m.emissiveIntensity || 1;
  const tex = glowTexture();
  const geo = new THREE.BufferGeometry().setFromPoints(bulbs);
  halos = new THREE.Points(geo, new THREE.PointsMaterial({ size: 1.6, map: tex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true, opacity: 0, fog: false }));
  halos.renderOrder = 2; scene.add(halos);
  for (let i = 0; i < 4; i++) { const l = new THREE.PointLight(0xffb866, 0, 7.5, 2); scene.add(l); pools.push(l); }
}
function makeSkyExtras() {
  // stars on the dome
  const pts = [];
  for (let i = 0; i < 700; i++) { const v = V(Math.random() * 2 - 1, Math.random() * 2 - 1, Math.random() * 2 - 1).normalize().multiplyScalar(125); pts.push(v); }
  stars = new THREE.Points(new THREE.BufferGeometry().setFromPoints(pts), new THREE.PointsMaterial({ color: 0xffffff, size: 0.8, transparent: true, opacity: 0, depthWrite: false, fog: false, sizeAttenuation: true }));
  stars.renderOrder = -0.5; scene.add(stars);
  // rain: short streaks in a box around the camera, falling along the local "down"
  const N = 1400, pos = new Float32Array(N * 6);
  rainFx = new THREE.LineSegments(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0xe6ecf8, transparent: true, opacity: 0, depthWrite: false }));
  rainFx.geometry.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  rainFx.userData.seed = Array.from({ length: N }, () => [Math.random() * 2 - 1, Math.random() * 2 - 1, Math.random()]);
  rainFx.frustumCulled = false; scene.add(rainFx);
  // fireflies at night, near you
  const F = 36; flies = new THREE.Points(new THREE.BufferGeometry().setFromPoints(Array.from({ length: F }, () => V())), new THREE.PointsMaterial({ size: 0.28, map: glowTexture(), color: 0xfff2a0, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
  flies.userData.seed = Array.from({ length: F }, () => [Math.random() * 6.28, Math.random() * 6.28, 1.5 + Math.random() * 4, 0.3 + Math.random() * 1.6]);
  flies.frustumCulled = false; scene.add(flies);
  // birds by day: little V shapes circling the town
  const wingGeo = new THREE.PlaneGeometry(0.34, 0.1); wingGeo.translate(0.17, 0, 0);
  const bm = new THREE.MeshBasicMaterial({ color: 0x3a3045, side: THREE.DoubleSide, transparent: true, opacity: 0.85 });
  for (let i = 0; i < 6; i++) {
    const g = new THREE.Group(), l = new THREE.Mesh(wingGeo, bm), r = new THREE.Mesh(wingGeo, bm); r.scale.x = -1; g.add(l, r);
    g.userData = { l, r, a: Math.random() * 6.28, sp: 0.18 + Math.random() * 0.1, alt: 4.5 + Math.random() * 2, rad: 3 + Math.random() * 4, ph: Math.random() * 6 };
    scene.add(g); birds.push(g);
  }
}
const tmpM = new THREE.Matrix4();
function updateAtmos(L, dt, t, up, camF, camRt) {
  // sky, haze, sun, ambient, exposure
  const u = sky.material.uniforms;
  u.uTop.value.copy(L.top); u.uMid.value.copy(L.mid); u.uHor.value.copy(L.hor); u.uLow.value.copy(L.low); u.uNight.value = L.night;
  scene.fog.color.copy(L.fog).convertSRGBToLinear();
  sun.color.copy(L.sun).convertSRGBToLinear(); sun.intensity = L.si * (1 - 0.75 * (P.dim || 0));
  hemi.color.copy(L.hs).convertSRGBToLinear(); hemi.groundColor.copy(L.hg).convertSRGBToLinear(); hemi.intensity = L.hi * (1 - 0.55 * (P.dim || 0));
  fill.intensity = 0.32 * (1 - L.night * 0.6);
  const dim = P.dim || 0;                                                // the cinema dims the street while a film plays
  renderer.toneMappingExposure = L.ex * (1 - 0.3 * dim);
  P.atmos = L;
  // town lights
  const n = L.night;
  for (const m of lampMats) m.emissiveIntensity = m.userData.e0 * (0.4 + 3.2 * n) * (1 - 0.85 * dim);
  for (const m of glowMats) m.emissiveIntensity = m.userData.e0 * (0.45 + 2.0 * n) * (1 - 0.6 * dim);
  for (const m of cloudMats) m.emissiveIntensity = m.userData.e0 * (1 - n * 0.9);
  if (halos) halos.material.opacity = Math.max(0, n - 0.15) * 0.95 * (1 - 0.9 * dim);
  // nearest four lamps cast warm pools of light around you
  if (bulbs.length && n > 0.2) {
    if (!st.poolT || t - st.poolT > 0.4) {
      st.poolT = t; const sorted = bulbs.slice().sort((a, b) => a.distanceToSquared(you.p) - b.distanceToSquared(you.p));
      pools.forEach((l, i) => { if (sorted[i]) l.position.copy(sorted[i]); });
    }
    pools.forEach(l => l.intensity = 1.8 * (n - 0.2) * (1 - 0.9 * dim));
  } else pools.forEach(l => l.intensity = 0);
  if (stars) { stars.position.copy(cam.position); stars.material.opacity = Math.max(0, n - 0.3) * (1 - L.rain) * 0.9; }
  // clouds thicker in bad weather
  for (const c of clouds) c.traverse(o => { if (o.isMesh) { o.material.transparent = true; o.material.opacity = 0.55 + 0.45 * L.cloud; } });
  // rain
  if (rainFx) {
    rainFx.material.opacity = 0.8 * L.rain;
    if (L.rain > 0.02) {
      const pos = rainFx.geometry.attributes.position, side = V().crossVectors(up, camF), base = cam.position;
      rainFx.userData.seed.forEach((s, i) => {
        const y = ((s[2] - t * 1.6) % 1 + 1) % 1;
        const p = base.clone().addScaledVector(camRt, s[0] * 9).addScaledVector(camF, 2 + (s[1] + 1) * 7).addScaledVector(up, -3 + y * 9);
        pos.setXYZ(i * 2, p.x, p.y, p.z);
        const q = p.addScaledVector(up, -0.7).addScaledVector(side, 0.08);
        pos.setXYZ(i * 2 + 1, q.x, q.y, q.z);
      });
      pos.needsUpdate = true;
    }
  }
  // fireflies at night, birds by day
  if (flies) {
    flies.material.opacity = Math.max(0, n - 0.4) * (1 - L.rain);
    if (flies.material.opacity > 0) {
      const pos = flies.geometry.attributes.position, side = V().crossVectors(up, you.f).normalize(), fw = you.f;
      flies.userData.seed.forEach((s, i) => {
        const p = you.p.clone().addScaledVector(side, Math.cos(s[0] + t * 0.3) * s[2]).addScaledVector(fw, Math.sin(s[1] + t * 0.25) * s[2]).addScaledVector(up, s[3] + Math.sin(t * 1.3 + i) * 0.25);
        pos.setXYZ(i, p.x, p.y, p.z);
      });
      pos.needsUpdate = true;
    }
  }
  const day = 1 - n;
  birds.forEach(g => {
    const d = g.userData; g.visible = day > 0.4 && L.rain < 0.5;
    if (!g.visible) return;
    d.a += d.sp * dt;
    const center = you.p.clone().addScaledVector(camF, 6);
    const p = center.clone().addScaledVector(camRt, Math.cos(d.a) * d.rad).addScaledVector(camF, Math.sin(d.a) * d.rad).addScaledVector(up, d.alt);
    const dir = camRt.clone().multiplyScalar(-Math.sin(d.a)).addScaledVector(camF, Math.cos(d.a)).normalize();
    g.position.copy(p);
    tmpM.makeBasis(V().crossVectors(up, dir).normalize(), up, dir); g.quaternion.setFromRotationMatrix(tmpM);
    const flap = Math.sin(t * 9 + d.ph) * 0.6; d.l.rotation.z = flap; d.r.rotation.z = -flap;
  });
}

/* ===================== nature details: grass tufts and flowers on the green ===================== */
function plantNature() {
  const tuft = new THREE.ConeGeometry(0.035, 0.22, 4, 1); tuft.translate(0, 0.11, 0);
  const t2 = tuft.clone().rotateZ(0.35).translate(0.03, 0, 0), t3 = tuft.clone().rotateZ(-0.3).translate(-0.03, 0, 0.02);
  const tuftGeo = THREE.BufferGeometryUtils.mergeBufferGeometries([tuft, t2, t3]);
  const grass = new THREE.InstancedMesh(tuftGeo, new THREE.MeshStandardMaterial({ color: 0x7fa35a, roughness: 0.9 }), 2800);
  const stem = new THREE.CylinderGeometry(0.008, 0.008, 0.2, 4); stem.translate(0, 0.1, 0);
  const head = new THREE.IcosahedronGeometry(0.045, 0); head.translate(0, 0.21, 0);
  const flowerHeads = new THREE.InstancedMesh(head, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.6 }), 640);
  const flowerStems = new THREE.InstancedMesh(stem, new THREE.MeshStandardMaterial({ color: 0x5f8a45 }), 640);
  const petals = ['#F28AB0', '#FFFFFF', '#F3D27A', '#C4A9DA', '#EE8B6F'].map(h => C(h).convertSRGBToLinear());
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = V(), Y = V(0, 1, 0);
  let gi = 0, fi = 0, tries = 0;
  while ((gi < 2800 || fi < 640) && tries++ < 90000) {
    const th = (Math.random() * 2 - 1) * Math.PI, lat = (Math.random() < 0.5 ? -1 : 1) * (4.9 + Math.random() * 20);
    const p = surf(th, lat); if (blocked(p)) continue;
    const upv = p.clone().normalize();
    q.setFromUnitVectors(Y, upv).multiply(new THREE.Quaternion().setFromAxisAngle(Y, Math.random() * 6.28));
    if (gi < 2800) { const s = 0.7 + Math.random() * 0.8; m.compose(p, q, sc.set(s, s * (0.7 + Math.random() * 0.6), s)); grass.setMatrixAt(gi, m); grass.setColorAt(gi, C(0x7fa35a).offsetHSL(0, 0, (Math.random() - 0.5) * 0.12)); gi++; }
    else if (fi < 640) { const s = 0.8 + Math.random() * 0.6; m.compose(p, q, sc.set(s, s, s)); flowerHeads.setMatrixAt(fi, m); flowerStems.setMatrixAt(fi, m); flowerHeads.setColorAt(fi, petals[fi % petals.length]); fi++; }
  }
  for (const im of [grass, flowerHeads, flowerStems]) { im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true; im.receiveShadow = true; scene.add(im); }
}

/* ===================== townsfolk + a dog on a walk ===================== */
const FOLK = [
  { name: 'Ravi', role: 'out walking Mochi', gender: 'male', sel: { Hair: 'Hair_Crop', Eyes: 'Eyes_Bead', Brows: 'Brows_Thick', Mouth: 'Mouth_Smile', Legs: 'Legs_Jeans' }, hair: '#151112', skin: '#C68A5E', top: '#7FA7C9', bottom: '#2E4466', dog: true },
  { name: 'Meera', role: 'the florist', gender: 'female', sel: { Hair: 'Hair_Ponytail', Eyes: 'Eyes_Lashes', Brows: 'Brows_Dash', Mouth: 'Mouth_Smile', Legs: 'Legs_Skirt' }, hair: '#7A4A2A', skin: '#F2C9A5', top: '#8FC1A9' },
  { name: 'Kabir', role: 'a design student', gender: 'male', sel: { Hair: 'Hair_Curly', Eyes: 'Eyes_Happy', Brows: 'Brows_Arched', Mouth: 'Mouth_Smile', Legs: 'Legs_Shorts' }, hair: '#3B2A22', skin: '#8E5B3A', top: '#F3D27A' },
  { name: 'Zoya', role: 'the baker', gender: 'female', sel: { Hair: 'Hair_Buns', Eyes: 'Eyes_Bead', Brows: 'Brows_Arched', Mouth: 'Mouth_Cat', Legs: 'Legs_Jeans' }, hair: '#151112', skin: '#E0AC82', top: '#C4A9DA', bottom: '#9CB9D9' }
];
let folk = [], dog = null, leash = null, lanes = {};
let KERB = 2.62;                            // metres from the road centre to the kerb (measured on load)
function pavementLats() {
  // the kerb is the first step up from the road; people walk down the middle of the 0.8 m pavement behind it
  const h0 = groundAt(0), out = [];
  for (const sgn of [-1, 1]) {
    let a = null;
    for (let l = 0.5; l < 6; l += 0.05) if (groundAt(sgn * l) - h0 > 0.04) { a = l; break; }
    if (a !== null) KERB = a;
    out.push(sgn * (a !== null ? a + 0.4 : 3.05));
  }
  return out;
}
const wrapA = a => Math.atan2(Math.sin(a), Math.cos(a));
const PASS_MIN = () => KERB - 0.55;         // the furthest anyone steps into the road (cars stay inside ±1.9 m)
let passAhead = 0;                          // distance to whoever passLat last found in the way
// Where to walk to get past whoever is standing or walking in your line, or null if there is no way round.
function passLat(ch, dirSign, base, others, look = 2.8) {
  const th = thetaOf(ch.p), sg = Math.sign(base) || 1;
  let near = null;
  for (const o of others) {
    const ahead = wrapA(thetaOf(o) - th) * R * dirSign;
    if (ahead < -0.25 || ahead > look) continue;
    const ol = latOf(o);
    if (Math.abs(ol - base) > 0.5) continue;
    if (!near || ahead < near.ahead) near = { ahead, ol };
  }
  if (!near) return base;
  passAhead = near.ahead;
  const at = th + dirSign * Math.max(0.5, near.ahead) / R;
  // any free line across the pavement (or the edge of the road) a shoulder's width from them
  let best = null;
  for (let a = PASS_MIN(); a <= 3.6; a += 0.05) {
    const l = sg * a;
    if (Math.abs(l - near.ol) < 0.55 || blocked(surf(at, l))) continue;
    if (best === null || Math.abs(l - base) < Math.abs(best - base)) best = l;
  }
  return best;
}
// Walk along the street towards theta tth, keeping to the lane but stepping round anyone in the way.
function walkLine(ch, dirSign, tth, others, speed, dt, base = laneAt(tth), look = 2.8) {
  const want = passLat(ch, dirSign, base, others, look);
  if (ch.pl === undefined) ch.pl = latOf(ch.p);
  ch.pl += ((want === null ? ch.pl : want) - ch.pl) * Math.min(1, dt * 4);
  if (want === null) {               // no room to pass yet: ease up to them, and only stop when close
    if (passAhead < 1.1) { ch.moving = 0; return { want, d: 0 }; }
    return { want, d: steer(ch, surf(tth, ch.pl), speed * 0.45, dt) };
  }
  return { want, d: steer(ch, surf(tth, ch.pl), speed, dt) };
}
const laneFor = pref => clearLine(pref);
const laneLat = (ln, theta) => { const i = Math.max(0, Math.min(ln.lats.length - 1, (theta / DEG - ln.lo) / ln.step)), a = Math.floor(i), t = i - a; return ln.lats[a] * (1 - t) + ln.lats[Math.min(a + 1, ln.lats.length - 1)] * t; };
function spawnFolk(gltf, dogGltf) {
  const [pS, pN] = pavementLats();
  lanes.n = laneFor(pN); lanes.s = laneFor(pS);
  FOLK.forEach((look, i) => {
    const ln = i % 2 ? lanes.n : lanes.s, th = (-60 + i * 40) * DEG;
    const ch = makeChar(makeAvatar(gltf, ''), th, laneLat(ln, th));
    ch.av.tag.textContent = look.name; ch.av.tag.classList.add('folk'); applyLook(ch.av, look);
    ch.say = document.createElement('div'); ch.say.className = 'npcsay'; $('#tagw').appendChild(ch.say);
    ch.ln = ln; ch.th = th; ch.dir = i % 2 ? -1 : 1; ch.speed = 0.95 + (i % 3) * 0.12; ch.wait = 0; ch.look = look;
    folk.push(ch);
  });
  if (dogGltf) {
    const owner = folk.find(f => f.look.dog);
    const root = dogGltf.scene; root.traverse(o => { if (o.isMesh) { o.castShadow = true; o.material = o.material.clone(); } });
    const hold = new THREE.Group(); hold.add(root); root.scale.setScalar(0.95); scene.add(hold);
    const legs = ['FL', 'FR', 'BL', 'BR'].map(k => root.getObjectByName('Dog_Leg_' + k));
    const bodyNode = root.getObjectByName('Dog_Body');
    dog = { hold, root, legs, body: bodyNode, bodyY: bodyNode ? bodyNode.position.y : 0, head: root.getObjectByName('Dog_Head'), tail: root.getObjectByName('Dog_Tail'),
            p: owner.p.clone(), f: owner.f.clone(), owner, phase: 0, moving: 0 };
    leash = new THREE.Line(new THREE.BufferGeometry().setFromPoints(Array.from({ length: 10 }, () => V())), new THREE.LineBasicMaterial({ color: 0xb8322a }));
    leash.frustumCulled = false; scene.add(leash);
  }
}
const pushApart = (a, b, r) => { const d = a.clone().sub(b), l = d.length(); if (l < r && l > 1e-4) { a.addScaledVector(d, (r - l) / l); snap(a); return true; } return false; };
function updateFolk(dt, t) {
  for (const ch of folk) {
    ch.th = thetaOf(ch.p);
    if (ch.th > 176 * DEG && ch.dir > 0) ch.dir = -1; else if (ch.th < -176 * DEG && ch.dir < 0) ch.dir = 1;
    const others = [you.p, mru.p];
    for (const g of folk) if (g !== ch) others.push(g.p);
    if (dog && dog.owner !== ch) others.push(dog.p);
    const tth = ch.th + ch.dir * 1.2 / R, base = laneLat(ch.ln, tth);
    // is you or Mrunal walking down this line towards me, or catching me up from behind?
    let comer = null;
    for (const q of [you, mru]) {
      if (q.moving < 0.25 || !q.vth) continue;
      const rel = wrapA(thetaOf(q.p) - ch.th) * R * ch.dir, ql = latOf(q.p);
      if (Math.abs(ql - base) > 0.7 && Math.abs(ql - latOf(ch.p)) > 0.7) continue;
      if ((rel > -0.4 && rel < 5.5 && q.vth === -ch.dir) || (rel < 0.4 && rel > -3.5 && q.vth === ch.dir)) if (!comer || Math.abs(rel) < Math.abs(comer.rel)) comer = { q, rel, ql };
    }
    let aside = null;
    if (comer) {
      for (let a = PASS_MIN(); a <= 3.6; a += 0.05) {
        const l = Math.sign(base) * a;
        if (Math.abs(l - comer.ql) < 0.6 || blocked(surf(ch.th, l))) continue;
        if (aside === null || Math.abs(l - latOf(ch.p)) < Math.abs(aside - latOf(ch.p))) aside = l;
      }
      if (aside === null && comer.rel > 0 && comer.rel < 2.4) { ch.dir *= -1; comer = null; }     // no room here: turn back
    }
    const hold = ch === talking || (ch.waveT || 0) > 0 || aside !== null;
    if (aside !== null) {
      ch.pl = ch.pl ?? latOf(ch.p); ch.pl += (aside - ch.pl) * Math.min(1, dt * 5);
      steer(ch, surf(ch.th, ch.pl), ch.speed * 1.6, dt, false); faceTo(ch, comer.q.p, dt);
    } else if (hold) {
      // stand aside out of everyone's way while saying hello
      const want = passLat(ch, ch.dir, base, others, 4.2);
      ch.pl = ch.pl ?? latOf(ch.p); ch.pl += ((want === null ? ch.pl : want) - ch.pl) * Math.min(1, dt * 3.5);
      steer(ch, surf(ch.th, ch.pl), ch.speed, dt, false); faceTo(ch, you.p, dt);
    } else {
      const r = walkLine(ch, ch.dir, tth, others, ch.speed, dt, base, 4.2);
      if (r.want === null) { ch.moving = 0; faceTo(ch, you.p, dt); }      // someone in the way and no room yet: wait
    }
    pose(ch, dt);
    if ((ch.waveT || 0) > 0 && ch.av.swing.aR && !ch.emote) ch.av.swing.aR.rotation.x = -2.5 + Math.sin(t * 12) * 0.35;   // wave hello
  }
  if (dog) {
    const o = dog.owner, up = o.p.clone().normalize(), side = V().crossVectors(up, o.f).normalize();
    dog.callT = Math.max(0, (dog.callT || 0) - dt);
    const toYou = you.p.clone().sub(o.p), reach = Math.min(2.8, Math.max(0, toYou.length() - 0.75));
    const goal = dog.callT > 0 ? snap(o.p.clone().addScaledVector(toYou.normalize(), reach)) : (o === talking) ? snap(o.p.clone().addScaledVector(you.p.clone().sub(o.p).normalize(), 0.9).addScaledVector(side, 0.5)) : (o.moving < 0.15 ? surf(thetaOf(o.p) - o.dir * 0.75 / R, latOf(o.p)) : surf(thetaOf(o.p) + o.dir * 1.0 / R, latOf(o.p)));
    const d0 = dog.p.clone(), dist = dog.p.distanceTo(goal);
    if (dist > 0.05) { const dir = tangent(goal.clone().sub(dog.p), dog.p.clone().normalize()); dog.p.addScaledVector(dir, Math.min(dist, (dog.callT > 0 ? 4.2 : 2.4) * dt * Math.min(1.6, dist * 2))); collide(dog.p); dog.f.lerp(dir, Math.min(1, dt * 8)); }
    pushApart(dog.p, o.p, 0.7); pushApart(dog.p, you.p, 0.6); pushApart(dog.p, mru.p, 0.6);
    for (const f of folk) if (f !== o) pushApart(dog.p, f.p, 0.6);
    dog.moving += (Math.min(1, d0.distanceTo(dog.p) / dt / 1.2) - dog.moving) * Math.min(1, dt * 8);
    const du = dog.p.clone().normalize(); tangent(dog.f, du);
    tmpM.makeBasis(V().crossVectors(du, dog.f), du, dog.f); dog.hold.quaternion.setFromRotationMatrix(tmpM); dog.hold.position.copy(dog.p);
    dog.phase += dt * 14 * dog.moving;
    const s = Math.sin(dog.phase) * 0.55 * dog.moving;
    if (dog.legs[0]) { dog.legs[0].rotation.x = s; dog.legs[3].rotation.x = s; dog.legs[1].rotation.x = -s; dog.legs[2].rotation.x = -s; }
    if (dog.body) dog.body.position.y = dog.bodyY + Math.abs(Math.sin(dog.phase)) * 0.025 * dog.moving;
    dog.happy = Math.max(0, (dog.happy || 0) - dt);
    if (dog.tail) dog.tail.rotation.z = Math.sin(t * (dog.happy ? 22 : 9)) * (dog.happy ? 0.5 : 0.25);
    if (dog.happy) dog.hold.position.addScaledVector(dog.p.clone().normalize(), Math.abs(Math.sin(t * 9)) * 0.08);
    if (dog.head) dog.head.rotation.x = Math.sin(dog.phase * 0.5) * 0.06 * dog.moving;
    // leash: from the owner's hand to the collar, sagging a little
    const hand = o.av.swing.aR ? o.av.swing.aR.localToWorld(V(0.11, -0.33, -0.02)) : o.p.clone().addScaledVector(up, 0.4);
    const collar = dog.root.localToWorld(V(0, 0.54, 0.24));
    const pos = leash.geometry.attributes.position;
    for (let i = 0; i < 10; i++) { const k = i / 9, p = hand.clone().lerp(collar, k).addScaledVector(up, -Math.sin(k * Math.PI) * 0.18); pos.setXYZ(i, p.x, p.y, p.z); }
    pos.needsUpdate = true;
  }
}
const lanePointOn = (ln, theta) => surf(theta, laneLat(ln, theta));


/* ===================== townsfolk talk: greetings, compliments, little conversations ===================== */
const pick = a => a[Math.floor(Math.random() * a.length)];
function visitorBits() {
  const S = window.AV.getState(), P = window.AV.PARTS, N = window.AV.names || {};
  const hair = (P.Hair.items.find(i => i[0] === S.sel.Hair) || [, 'hair'])[1].toLowerCase().replace(' & bow', '');
  const top = ((N.top || []).find(c => c[0] === S.top) || [, ''])[1].toLowerCase();
  const hc = ((N.hair || []).find(c => c[0] === S.hair) || [, ''])[1].toLowerCase();
  return { name: (S.name || '').trim(), hair, top, hc };
}
function compliment() {
  const v = visitorBits();
  return pick([
    `Love the ${v.hair}!`,
    v.top ? `That ${v.top} top really suits you.` : 'Great outfit!',
    v.hc ? `Your ${v.hc} hair looks amazing in this light.` : 'Your hair looks amazing in this light.',
    'You have great taste, by the way.',
    `Nice ${v.hair}. Very you.`
  ]);
}
function greeting() {
  const v = visitorBits(), hi = pick(['Hi', 'Hello', 'Hey', 'Namaste']);
  return `${hi}${v.name ? ' ' + v.name : ''}! ${compliment()}`;
}
const TALK = {
  Ravi: { open: v => `Hi${v.name ? ' ' + v.name : ''}! I’m Ravi, and this is Mochi. She says hello.`,
    opts: [['Can I pet Mochi?', 'pet'], ['Does Mochi have a favourite?', { text: 'Mrunal’s house! She thinks Mochi’s photo belongs on the notes wall.', go: ['about', -1] }], ['Bye, Ravi!', 'bye']] },
  Meera: { open: v => `Hello${v.name ? ' ' + v.name : ''}! I’m Meera, I run the flower cottage by the cinema. ${compliment()}`,
    opts: [['Your flowers are lovely', 'Thank you! The blossom trees here bloom all year. Perks of a tiny planet.'], ['Which studio should I visit first?', { text: 'Start at the UI/UX Studio. Numa is my favourite: a money app that tells you each morning how much you can safely spend.', go: ['uiux', 1] }], ['See you, Meera!', 'bye']] },
  Kabir: { open: v => `Hey${v.name ? ' ' + v.name : ''}! Kabir, design student. Are you here for the portfolio tour too?`,
    opts: [['Yes! Any tips?', 'Go inside every studio. Each room is painted in its building’s colour, such a nice touch.'], ['What should I look at?', { text: 'The Institute Admin case study. She shadowed real office staff, rebuilt the whole sitemap and tested it with people. Very nerdy, very good.', go: ['uiux', 2] }], ['Catch you later!', 'bye']] },
  Zoya: { open: v => `Hi${v.name ? ' ' + v.name : ''}! Zoya, from the bakery. ${compliment()}`,
    opts: [['Seen any good posters?', { text: 'The Crumbel bakery café brand in Graphic Design! Those little mascots belong on my bakery shelf.', go: ['gd', 0] }], ['Tell me about Mrunal', { text: 'Mrunal designed this whole street! Pop into her house for the full story.', go: ['about', -1] }], ['Bye, Zoya!', 'bye']] }
};
let talking = null, lastSay = '', replyT = 0;
// a conversation happens in speech bubbles over the two of you; the side panel only holds what you can say
const sr = t => { const el = $('#srsay'); if (el) el.textContent = t; };                  // screen readers still hear every line
function npcSays(f, text, delay = 650) {
  clearTimeout(replyT);
  f.say.textContent = '…'; f.sayT = 99;
  replyT = setTimeout(() => { f.say.textContent = text; sr(f.look.name + ' says: ' + text); P.sfx && P.sfx('pop'); }, delay);
}
function youSay(text) { if (!you.say) return; you.say.textContent = text; you.sayT = 2.8; sr('You: ' + text); }
function startTalk(f) {
  if (!f || talking) return;
  talking = f; lastSay = $('#say').textContent;
  $('#who').textContent = f.look.name + ' · ' + f.look.role;
  $('#say').textContent = 'Chatting with ' + f.look.name + '. What do you want to say?';
  npcSays(f, TALK[f.look.name].open(visitorBits()), 250);
  renderOpts();
}
function renderOpts() {
  const T = TALK[talking.look.name], box = $('#choices');
  box.innerHTML = '';
  for (const [label, reply] of T.opts) {
    const b = document.createElement('button'); b.className = 'sec'; b.textContent = label;
    b.addEventListener('click', () => {
      const f = talking; if (!f) return;
      youSay(label);
      if (reply === 'bye') return endTalk(pick(['Bye! Enjoy the planet.', 'See you around!', 'Have fun exploring!']));
      if (reply === 'pet') { petDog(); npcSays(f, 'Aww, Mochi loves you already!'); return; }
      if (typeof reply === 'object') {
        npcSays(f, reply.text);
        box.querySelector('.golink')?.remove();
        const [sid, card] = reply.go, s2 = STOPS.find(x => x.id === sid);
        const g = document.createElement('button'); g.className = 'pri golink';
        g.textContent = card >= 0 ? 'See ' + s2.projects[card].title + ' →' : 'Visit her house →';
        g.addEventListener('click', () => { endTalk('Enjoy!'); openRoomAt(sid, card); });
        box.prepend(g); g.focus();
        return;
      }
      npcSays(f, reply);
    });
    box.appendChild(b);
  }
  box.hidden = false; $('#goIn').hidden = true; $('#nextStop').hidden = true; $('#talkBtn').hidden = true;
}
function endTalk(line) {
  const f = talking; if (!f) return;
  clearTimeout(replyT);
  talking = null; f.greetT = performance.now() / 1000;
  setTimeout(() => { f.say.textContent = line; f.sayT = 2.6; sr(f.look.name + ' says: ' + line); }, 450);
  $('#choices').hidden = true; $('#nextStop').hidden = false;
  $('#who').textContent = 'Mrunal'; $('#say').textContent = lastSay; refresh();
}
function petDog() {
  if (!dog) return; dog.happy = 2.5;
  for (let i = 0; i < 5; i++) {
    const h = document.createElement('div'); h.className = 'heart';
    h.innerHTML = '<svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 17s-7-4.4-7-9.2A3.8 3.8 0 0 1 10 5a3.8 3.8 0 0 1 7 2.8C17 12.6 10 17 10 17z" fill="#EE6B8B"/></svg>';
    h.style.setProperty('--dx', (Math.random() * 60 - 30) + 'px'); h.style.animationDelay = (i * 0.12) + 's';
    $('#tagw').appendChild(h); setTimeout(() => h.remove(), 1900);
  }
}
const nearFolk = () => folk.reduce((b, f) => { const d = f.p.distanceTo(you.p); return d < 2.8 && (!b || d < b.d) ? { f, d } : b; }, null);
function updateTalk(t, dt) {
  if (you.say) you.sayT = Math.max(0, (you.sayT || 0) - dt);
  // passers-by wave and say hello, with a compliment, once in a while
  for (const f of folk) {
    const d = f.p.distanceTo(you.p);
    if (!talking && d < 3.2 && (!f.greetT || t - f.greetT > 35)) { f.greetT = t; f.sayT = 3.6; f.waveT = 1.6; f.say.textContent = greeting(); }
    f.sayT = Math.max(0, (f.sayT || 0) - dt); f.waveT = Math.max(0, (f.waveT || 0) - dt);
  }
  const nf = nearFolk(), tb = $('#talkBtn');
  if (!talking && nf) { tb.hidden = false; tb.textContent = 'Talk to ' + nf.f.look.name; tb.onclick = () => startTalk(nf.f); }
  else tb.hidden = true;
  if (talking && talking.p.distanceTo(you.p) > 5) endTalk('Oh, bye then!');
}


/* ===================== traffic: cars drive round the planet and stop for people ===================== */
let cars = [];
const CAR_SPEC = { VEH_Taxi: 4.6, VEH_Car_Mint: 4.0, VEH_Car_Pink: 4.2, VEH_Delivery_Van: 3.6, VEH_City_Bus: 2.9, VEH_Scooter: 5.0 };
function spawnCars(g) {
  const roots = g.scene.children.filter(o => /^VEH_/.test(o.name));
  roots.forEach((r, i) => {
    r.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(r), size = box.getSize(V()), ctr = box.getCenter(V());
    const alongX = size.x >= size.z;
    // the front is the end away from the tail lights
    let tail = 0;
    r.traverse(o => { if (o.isMesh && /TailLight/.test(o.material.name)) { const c = new THREE.Box3().setFromObject(o).getCenter(V()); tail += alongX ? c.x - ctr.x : c.z - ctr.z; } });
    const fwd = tail > 0 ? -1 : 1;                       // +1: front points along +axis
    r.position.set(-ctr.x, -box.min.y + 0.01, -ctr.z);
    const inner = new THREE.Group(); inner.add(r);
    // turn the model so its front faces local +Z (the direction of travel)
    inner.rotation.y = alongX ? (fwd > 0 ? -Math.PI / 2 : Math.PI / 2) : (fwd > 0 ? 0 : Math.PI);
    r.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
    const hold = new THREE.Group(); hold.add(inner); scene.add(hold);
    const dir = i % 2 ? -1 : 1;
    cars.push({ name: r.name, hold, dir, lat: dir > 0 ? -1.3 : 1.3, th: (i * 60 + 15) * DEG, speed: 0, vmax: CAR_SPEC[r.name] || 4,
                len: Math.max(size.x, size.z), wid: Math.min(size.x, size.z) });
  });
}
function carPose(c) {
  const p = surf(c.th, c.lat), up = p.clone().normalize();
  const f = tangent(V(Math.cos(c.th), -Math.sin(c.th), 0).multiplyScalar(c.dir), up);
  tmpM.makeBasis(V().crossVectors(up, f), up, f); c.hold.quaternion.setFromRotationMatrix(tmpM); c.hold.position.copy(p);
  c.p = p; c.f = f;
}
function updateCars(dt) {
  if (!cars.length) return;
  const people = [you, mru, ...folk].map(ch => ch.p); if (dog) people.push(dog.p);
  for (const c of cars) {
    if (!c.p) carPose(c);
    const up = c.p.clone().normalize(), side = V().crossVectors(up, c.f);
    // brake for anyone, or any car, in the lane ahead
    let clear = true;
    for (const q of people) {
      const rel = q.clone().sub(c.p), ahead = rel.dot(c.f), lat = Math.abs(rel.dot(side));
      if (ahead > 0 && ahead < c.len / 2 + 3.2 && lat < c.wid / 2 + 0.45) clear = false;
    }
    for (const o of cars) if (o !== c && o.dir === c.dir && o.p) {
      const ahead = o.p.clone().sub(c.p).dot(c.f);
      if (ahead > 0 && ahead < (c.len + o.len) / 2 + 2.2) clear = false;
    }
    c.speed += ((clear ? c.vmax : 0) - c.speed) * Math.min(1, dt * (clear ? 0.9 : 4.5));
    c.th += c.dir * c.speed / R * dt;
    if (c.th > Math.PI) c.th -= 2 * Math.PI; if (c.th < -Math.PI) c.th += 2 * Math.PI;
    carPose(c);
    // nobody gets run over or walks through a car
    const ends = [-0.38, 0, 0.38].map(k => c.p.clone().addScaledVector(c.f, k * c.len));
    for (const ch of [you, mru, ...folk]) for (const e of ends) pushApart(ch.p, e, c.wid / 2 + 0.25);
    if (dog) for (const e of ends) pushApart(dog.p, e, c.wid / 2 + 0.35);
  }
}

/* ---------- state ---------- */
let you, mru, mode = 'guided', camMode = 'follow';
const st = { tour: -1, carrot: null, near: null, entering: null, lastInput: 0, camDir: null, camYaw: 0, dragT: 0, zoom: 1, begun: false };

/* ---------- HUD ---------- */
const stopsEl = $('#stops');
stopsEl.innerHTML = STOPS.map((s, i) => `<button data-i="${i}">${s.short}</button>`).join('');
stopsEl.addEventListener('click', e => { const b = e.target.closest('button'); if (b) startTour(+b.dataset.i); });
const signs = STOPS.map(s => { const d = document.createElement('div'); d.className = 'tag3 sign'; d.textContent = s.name; $('#tagw').appendChild(d); return d; });
function say(t) { if (talking) { lastSay = t; return; } $('#who').textContent = 'Mrunal'; $('#say').textContent = t; }
function setMode(m) {
  mode = m;
  for (const b of document.querySelectorAll('[data-mode]')) b.setAttribute('aria-pressed', String(b.dataset.mode === m));
  if (m === 'explore') { st.tour = -1; st.carrot = null; }
  refresh();
}
document.querySelectorAll('[data-mode]').forEach(b => b.addEventListener('click', () => {
  if (b.dataset.mode === 'guided') startTour(nextIndex());
  else { setMode('explore'); say('Go wherever you like! I’ll tag along. Walk up to any studio door to go inside.'); }
}));
function setCam(m) { camMode = m; for (const b of document.querySelectorAll('[data-cam]')) b.setAttribute('aria-pressed', String(b.dataset.cam === m)); }
document.querySelectorAll('[data-cam]').forEach(b => b.addEventListener('click', () => setCam(b.dataset.cam)));
function nextIndex() {
  if (!you) return 0;
  const th = thetaOf(you.p);
  const order = STOPS.map((s, i) => i).filter(i => STOPS[i].door);
  const i = order.find(i => STOPS[i].th > th + 0.04 && STOPS[i] !== st.near);
  return i === undefined ? order[0] : i;
}
function startTour(i) {
  if (!STOPS[i] || !STOPS[i].door) return;
  setMode('guided'); st.tour = i;
  st.tdir = Math.sign(wrapA(STOPS[i].th - thetaOf(mru.p))) || 1; st.prog = { t: 0, best: 1e9 }; st.detour = 0;
  say('Follow me to the ' + STOPS[i].dest + '!');
  refresh();
}
$('#nextStop').addEventListener('click', () => startTour(nextIndex()));
$('#goIn').addEventListener('click', () => st.near && enter(st.near));
$('#editAv').addEventListener('click', leaveWorld);
function refresh() {
  if (talking) return;
  const near = st.near;
  $('#goIn').hidden = !near;
  if (near) $('#goIn').textContent = 'Go inside the ' + near.dest;
  const n = STOPS[nextIndex()];
  $('#nextStop').textContent = mode === 'guided' && st.tour >= 0 && !near ? 'Walking…' : (n ? (st.begun && (near || mode === 'guided') ? 'Next: ' : 'Tour: ') + n.short + ' →' : 'Start the tour →');
  $('#nextStop').disabled = mode === 'guided' && st.tour >= 0 && !near;
  for (const b of stopsEl.children) b.setAttribute('aria-current', String(near && STOPS[+b.dataset.i] === near));
}

/* input: keys, joystick, drag-to-look, wheel zoom */
const keys = {};
const MOVE = { arrowup: [0, 1], w: [0, 1], arrowdown: [0, -1], s: [0, -1], arrowleft: [-1, 0], a: [-1, 0], arrowright: [1, 0], d: [1, 0] };
addEventListener('keydown', e => {
  if ($('#world').hidden) return;
  if (!$('#room').hidden) { if (e.key === 'Escape') closeRoom(); return; }
  const k = e.key.toLowerCase();
  if (MOVE[k] && !(e.target && /INPUT|TEXTAREA/.test(e.target.tagName))) { keys[k] = 1; e.preventDefault(); }
  if ((k === 'e' || (k === 'enter' && document.activeElement.tagName !== 'BUTTON')) && st.near) enter(st.near);
  if (k === 't' && !talking) { const nf = nearFolk(); if (nf) startTalk(nf.f); }
});
addEventListener('keyup', e => { delete keys[e.key.toLowerCase()]; });
addEventListener('blur', () => { for (const k in keys) delete keys[k]; });
const joy = { x: 0, y: 0, id: null };
{
  const pad = $('#joy'), knob = $('#knob');
  const set = e => {
    const r = pad.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2, max = r.width / 2 - 18;
    let dx = e.clientX - cx, dy = e.clientY - cy; const l = Math.hypot(dx, dy);
    if (l > max) { dx *= max / l; dy *= max / l; }
    knob.style.transform = `translate(${dx}px,${dy}px)`; joy.x = dx / max; joy.y = -dy / max;
  };
  pad.addEventListener('pointerdown', e => { joy.id = e.pointerId; pad.setPointerCapture(e.pointerId); set(e); });
  pad.addEventListener('pointermove', e => { if (joy.id === e.pointerId) set(e); });
  const end = () => { joy.id = null; joy.x = joy.y = 0; knob.style.transform = ''; };
  pad.addEventListener('pointerup', end); pad.addEventListener('pointercancel', end);
}
{
  let drag = null;
  canvas.addEventListener('pointerdown', e => { drag = { x: e.clientX, id: e.pointerId }; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', e => { if (drag && drag.id === e.pointerId) { st.camYaw -= (e.clientX - drag.x) * 0.006; drag.x = e.clientX; st.dragT = 2.5; } });
  const end = () => { drag = null; };
  canvas.addEventListener('pointerup', end); canvas.addEventListener('pointercancel', end);
  canvas.addEventListener('wheel', e => { st.zoom = Math.max(0.6, Math.min(1.7, st.zoom * (1 + Math.sign(e.deltaY) * 0.08))); e.preventDefault(); }, { passive: false });
}

/* ---------- room screen ---------- */
const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function cover(s, i) {
  if (s.projects[i] && s.projects[i].svg) return s.projects[i].svg;
  const shapes = [
    `<circle cx="78%" cy="40%" r="56" fill="${s.c2}" opacity=".85"/><rect x="10%" y="52%" width="46%" height="18" rx="9" fill="#fff" opacity=".8"/><rect x="10%" y="68%" width="30%" height="12" rx="6" fill="#fff" opacity=".6"/>`,
    `<rect x="12%" y="20%" width="34%" height="64%" rx="18" fill="#fff" opacity=".85"/><rect x="54%" y="34%" width="30%" height="40%" rx="14" fill="${s.c2}" opacity=".8"/>`,
    `<path d="M0 130 Q80 60 160 110 T340 90 V200 H0Z" fill="${s.c2}" opacity=".7"/><circle cx="22%" cy="32%" r="22" fill="#fff" opacity=".85"/>`
  ];
  return `<svg viewBox="0 0 340 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="340" height="150" fill="${s.c1}"/>${shapes[i % 3]}</svg>`;
}
function enter(s) {
  if (st.entering) return;
  st.entering = { s, t: 0, from: cam.position.clone() };
  if (reduce) openRoom(s);
}
function openRoom(s) {
  st.entering = null;
  const r = $('#room');
  r.style.setProperty('--tint', s.tint);
  $('#rhere').textContent = 'You’re inside the ' + s.name;
  $('#rtitle').textContent = s.name;
  $('#rblurb').textContent = s.blurb;
  $('#rnote').textContent = s.note;
  $('#rcards').innerHTML = s.about ? '' : s.projects.map((p, i) => `<article class="card" data-card="${i}"><div class="cover">${cover(s, i)}</div><div class="cbody">
      <span class="kick">${esc(p.kick)} · ${esc(p.year)}</span><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p>
      <span class="tl">Tools &amp; methods</span><div class="chips3">${p.tools.map(t => `<span>${esc(t)}</span>`).join('')}</div></div></article>`).join('')
    + (s.about ? '' : s.projects.length ? `<div class="card soon">More projects coming soon</div>` : `<div class="card soon big"><svg viewBox="0 0 120 80" aria-hidden="true"><rect x="10" y="14" width="100" height="58" rx="10" fill="#fff" stroke="#16130F" stroke-width="2.4"/><path d="M10 30h100" stroke="#16130F" stroke-width="2.4"/><path d="M22 14l10 16M44 14l10 16M66 14l10 16M88 14l10 16" stroke="#16130F" stroke-width="2.4"/><circle cx="60" cy="52" r="10" fill="#F2B25A" stroke="#16130F" stroke-width="2.4"/></svg><b>Coming soon</b><span>Mrunal is working on this studio. New work lands here soon.</span></div>`);
  r.hidden = false; r.scrollTop = 0;
  requestAnimationFrame(() => r.classList.add('on'));
  $('#rback').focus();
  P.room = s;
  for (const h of P.hooks.room) try { h(s); } catch (e) { console.error(e); }
}
function openRoomAt(sid, card) {
  const s = STOPS.find(x => x.id === sid); if (!s) return;
  openRoom(s);
  if (card >= 0) requestAnimationFrame(() => { const el = $('#rcards').querySelector(`[data-card="${card}"]`); if (el) { el.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' }); el.classList.add('flash'); setTimeout(() => el.classList.remove('flash'), 1800); } });
}
function closeRoom() {
  const r = $('#room'); r.classList.remove('on'); P.room = null;
  for (const h of P.hooks.close) try { h(); } catch (e) { console.error(e); }
  setTimeout(() => { r.hidden = true; $('#goIn').focus(); }, reduce ? 0 : 300);
  say('Where to next? Pick a studio up top, or keep exploring.');
}
$('#rback').addEventListener('click', closeRoom);

/* ---------- enter / leave ---------- */
window.enterWorld = () => {
  if (!window.AV || !window.AV.gltf) return;
  document.body.classList.add('in-world');
  $('#world').hidden = false;
  if (!renderer) setup();
  resize();
  if (!you) {
    you = makeChar(makeAvatar(window.AV.gltf, 'You'), -127 * DEG, -1.1);
    mru = makeChar(makeAvatar(window.AV.gltf, 'Mrunal'), -125.5 * DEG, -1.3);
    applyLook(mru.av, MRUNAL);
    you.say = document.createElement('div'); you.say.className = 'npcsay me'; $('#tagw').appendChild(you.say);
  }
  applyLook(you.av, window.AV.getState());
  you.av.tag.textContent = (window.AV.getState().name || '').trim() || 'You';
  started = true;
  if (location.hash !== '#planet') history.replaceState(null, '', '#planet');
  load();
  if (loaded) begin();
  if (!running) { running = true; last = performance.now(); requestAnimationFrame(frame); }
};
function begin() {
  if (st.begun) return; st.begun = true;
  const t0 = (STOPS[0].th || 0) - 7 / R;
  for (const ch of [you, mru]) { const t = t0 + (ch === mru ? 1.4 / R : 0); ch.p.copy(surf(t, laneAt(t) - (ch === mru ? 0.25 : 0))); ch.f.copy(tangent(V(Math.cos(t), -Math.sin(t), 0), ch.p.clone().normalize())); collide(ch.p); }
  st.camDir = you.f.clone();
  setMode('guided'); st.tour = -1; say(INTRO((window.AV.getState().name || '').trim())); refresh();
  st.intro = reduce ? 0 : 3.2;
  for (const h of P.hooks.begin) try { h(); } catch (e) { console.error(e); }
}
function leaveWorld() {
  document.body.classList.remove('in-world');
  $('#world').hidden = true; $('#room').hidden = true;
  history.replaceState(null, '', location.pathname + location.search);
}

/* ---------- per frame ---------- */
let running = false, last = performance.now();
const v3 = V(), camGoal = V(), lookGoal = V(), lookNow = V(0, R, 0);
function frame(now) {
  if ($('#world').hidden) { running = false; return; }
  requestAnimationFrame(frame);
  const dt = Math.min((now - last) / 1000, 0.05); last = now;
  if (!loaded || !you || !st.begun) { renderer.render(scene, cam); return; }
  const busy = !$('#room').hidden || st.entering;
  const up = you.p.clone().normalize();

  // camera frame on the tangent plane at you (parallel-transported each frame)
  if (!st.camDir) st.camDir = you.f.clone();
  tangent(st.camDir, up);
  const yawQ = new THREE.Quaternion().setFromAxisAngle(up, st.camYaw);
  const camF = st.camDir.clone().applyQuaternion(yawQ), camRt = V().crossVectors(camF, up);

  // input
  let ix = joy.x, iy = joy.y;
  for (const k in keys) if (MOVE[k]) { ix += MOVE[k][0]; iy += MOVE[k][1]; }
  const il = Math.hypot(ix, iy); if (il > 1) { ix /= il; iy /= il; }
  if (il > 0.1 && !busy) {
    if (mode !== 'explore') { setMode('explore'); say('Exploring on your own! I’ll stay close. Walk up to any studio door to go inside.'); }
    const dir = camRt.clone().multiplyScalar(ix).add(camF.clone().multiplyScalar(iy));
    steer(you, you.p.clone().add(dir.multiplyScalar(3)), SPEED * Math.min(1, il), dt);
  } else if (mode === 'guided' && st.tour >= 0 && !busy) {
    // Mrunal leads along the clear lane to the stop; you follow a few steps behind
    const s = STOPS[st.tour], dirSign = st.tdir || 1;
    const mt = thetaOf(mru.p), goal = s.th + dirSign * 1.3 / R;
    // people standing still or walking our way are walked round; people coming towards us step aside themselves
    const still = folk.filter(f => f.moving < 0.15 || f === talking || f.dir === dirSign).map(f => f.p);   // standing, or walking our way (we overtake them)
    if (dog && dog.moving < 0.15) still.push(dog.p);
    const detour = l => { if (!st.detour) return l; const c = l - Math.sign(l) * st.detour; return Math.abs(c) >= PASS_MIN() && !blocked(surf(mt, c)) ? c : l; };
    const mLeft = wrapA(goal - mt) * R;                                   // metres still to walk (signed)
    const lagging = mru.p.distanceTo(you.p) > 3.6;                        // wait for the visitor to catch up
    const mt2 = lagging ? mt : mt + Math.max(-2.2, Math.min(2.2, mLeft)) / R;
    walkLine(mru, dirSign, mt2, still, SPEED, dt, detour(laneAt(mt2)));
    const yt = thetaOf(you.p), yLeft = wrapA(thetaOf(mru.p) - dirSign * 1.4 / R - yt) * R;
    const yt2 = yt + Math.max(-2.2, Math.min(2.2, yLeft)) / R;
    walkLine(you, dirSign, yt2, still, SPEED * 1.08, dt, detour(laneAt(yt2)));
    st.detour = Math.max(0, (st.detour || 0) - dt * 0.25);
    // arrival, with a watchdog so a blocked path can never leave the tour stuck on "Walking…"
    const dDoor = you.p.distanceTo(s.door), remaining = Math.abs(mLeft) + Math.max(0, dDoor - 2);
    if (remaining < st.prog.best - 0.2) { st.prog.best = remaining; st.prog.t = 0; } else st.prog.t += dt;
    if ((Math.abs(mLeft) < 0.7 && dDoor < 3.4) || dDoor < 1.6 || (st.prog.t > 3 && dDoor < 5)) {
      st.tour = -1; say(s.say); refresh();
      for (const h of P.hooks.arrive) try { h(s); } catch (e) { console.error(e); }
    } else if (st.prog.t > 3) { st.detour = 0.65; st.prog.t = 0; st.prog.best = remaining; }
  } else { you.moving = 0; }
  if (!(mode === 'guided' && st.tour >= 0) || busy) {
    // Mrunal keeps you company: a step behind and to your side
    const side = V().crossVectors(up, you.f).normalize();
    const spot = you.p.clone().add(you.f.clone().multiplyScalar(-1.1)).add(side.multiplyScalar(1.0));
    snap(spot);
    const far = mru.p.distanceTo(spot);
    if (far > 9) { mru.p.copy(spot); collide(mru.p); }
    else if (far > 0.6) steer(mru, spot, SPEED * Math.min(1.25, 0.6 + far / 3), dt);
    else { mru.moving = 0; faceTo(mru, you.p, dt); }
  }
  if (you.moving < 0.05 && st.near) faceTo(you, st.near.door.clone().add(st.near.door.clone().sub(you.p)), dt);

  // nearest studio door
  const near = STOPS.find(s => s.door && you.p.distanceTo(s.door) < 3.4) || null;
  if (near !== st.near) {
    st.near = near;
    if (near && !(mode === 'guided' && st.tour >= 0 && STOPS[st.tour] !== near)) say(near.say);
    refresh();
  }

  // nobody walks through anybody
  for (const f of folk) { pushApart(you.p, f.p, 0.52); pushApart(mru.p, f.p, 0.52); for (const g of folk) if (g !== f) pushApart(f.p, g.p, 0.52); }
  if (dog) pushApart(you.p, dog.p, 0.55);
  pushApart(mru.p, you.p, 0.6);
  pose(you, dt); pose(mru, dt);
  updateFolk(dt, now / 1000);
  updateCars(dt);
  updateTalk(now / 1000, dt);
  for (const h of P.hooks.frame) try { h(dt, now / 1000); } catch (e) { if (!h.err) { h.err = 1; console.error(e); } }

  // camera: behind you, looking down the street; the camera slowly swings in behind your direction of travel
  st.dragT = Math.max(0, st.dragT - dt);
  if (you.moving > 0.2 && st.dragT === 0) {
    const want = you.f.clone();
    st.camDir.lerp(want, Math.min(1, dt * 1.6)); tangent(st.camDir, up);
    st.camYaw *= 1 - Math.min(1, dt * 1.6);
  }
  const over = camMode === 'overview';
  const dist = (over ? 26 : 6.8) * st.zoom, height = (over ? 22 : 3.3) * Math.min(1.3, st.zoom);
  const head = you.p.clone().add(up.clone().multiplyScalar(1.15));
  // over-the-shoulder: the camera sits off to whichever side has more open street, so you never block the view
  const sideL = Math.abs(latOf(you.p.clone().add(camRt.clone().multiplyScalar(-1.5)))), sideR = Math.abs(latOf(you.p.clone().add(camRt.clone().multiplyScalar(1.5))));
  st.shoulder = (st.shoulder ?? 0) + ((sideR < sideL ? 0.8 : -0.8) - (st.shoulder ?? 0)) * Math.min(1, dt * 2);
  const shoulder = st.shoulder;
  camGoal.copy(you.p).add(up.clone().multiplyScalar(height)).add(camF.clone().multiplyScalar(-dist)).add(camRt.clone().multiplyScalar(over ? 0 : shoulder));
  lookGoal.copy(you.p).add(up.clone().multiplyScalar(over ? 0.5 : 0.9)).add(camF.clone().multiplyScalar(over ? 1.5 : 5.5)).add(camRt.clone().multiplyScalar(over ? 0 : shoulder * 0.4));
  if (!over) {
    // never let a building sit between the camera and you
    const ray = new THREE.Ray(), hit = V(); let best = head.distanceTo(camGoal);
    const dirC = camGoal.clone().sub(head).normalize();
    for (const c of colliders) if (c.big) {
      ray.origin.copy(head).applyMatrix4(c.inv);
      ray.direction.copy(head.clone().add(dirC)).applyMatrix4(c.inv).sub(ray.origin).normalize();
      if (ray.intersectBox(c.box, hit)) { const d = hit.applyMatrix4(c.m).distanceTo(head); if (d < best) best = Math.max(1.6, d - 0.4); }
    }
    camGoal.copy(head).add(dirC.multiplyScalar(best));
  }
  if (st.entering) {
    st.entering.t += dt / 0.8;
    const e = Math.min(1, st.entering.t), k = e * e * (3 - 2 * e), d = st.entering.s.door, dUp = d.clone().normalize();
    camGoal.lerpVectors(st.entering.from, d.clone().add(dUp.clone().multiplyScalar(1.6)).add(d.clone().sub(you.p).setLength(-1.2)), k);
    lookGoal.copy(d).add(dUp.multiplyScalar(1.3));
    if (st.entering.t >= 1) openRoom(st.entering.s);
  }
  // arrival: start high above the planet, then glide down behind you
  if (st.intro > 0) {
    st.intro -= dt; const k = Math.max(0, st.intro / 3.2), e = k * k * (3 - 2 * k);
    camGoal.lerp(you.p.clone().addScaledVector(up, 28).addScaledVector(camF, -22), e);
    lookGoal.lerp(you.p.clone(), e * 0.8);
    if (!st.camInit) { cam.position.copy(camGoal); lookNow.copy(lookGoal); st.camInit = true; }
  }
  if (!st.camInit) { cam.position.copy(camGoal); lookNow.copy(lookGoal); st.camInit = true; }
  const a = Math.min(1, dt * (over ? 3 : 6));
  cam.position.lerp(camGoal, a);
  lookNow.lerp(lookGoal, a);
  cam.up.copy(up); cam.lookAt(lookNow);
  scene.fog.far = over ? 150 : 70; scene.fog.near = over ? 60 : 28;
  const sd = st.sunDir || (st.sunDir = up.clone());
  sd.lerp(up.clone().multiplyScalar(0.62).add(camRt.clone().multiplyScalar(0.62)).add(camF.clone().multiplyScalar(0.42)).normalize(), Math.min(1, dt * 0.8)).normalize();
  sun.target.position.copy(you.p); sun.position.copy(you.p).addScaledVector(sd, 30);
  fill.target.position.copy(you.p); fill.position.copy(you.p).addScaledVector(up, 6).addScaledVector(camRt, -8).addScaledVector(camF, -4);
  hemi.position.copy(up);
  sky.position.copy(cam.position); sky.material.uniforms.uUp.value.copy(up); sky.material.uniforms.uSun.value.copy(sd);
  const LOOK = blendLook(dt);
  updateAtmos(LOOK, dt, now / 1000, up, camF, camRt);

  // hide props and clouds standing between the camera and you
  const segs = [new THREE.Line3(cam.position.clone(), head), new THREE.Line3(cam.position.clone(), mru.p.clone().addScaledVector(mru.p.clone().normalize(), 1.0))], cp = V();
  for (const it of occluders) {
    let hide = false;
    for (const sg of segs) { sg.closestPointToPoint(it.center, true, cp); if (cp.distanceTo(it.center) < it.r && it.center.distanceTo(sg.end) > 0.9) hide = true; }
    if (it.center.distanceTo(cam.position) < it.r + 1.0) hide = true;               // never fill the lens with a tree
    it.o.visible = !hide;
  }
  for (const c of clouds) { c.getWorldPosition(v3); c.visible = v3.distanceTo(cam.position) > 7; }

  // labels
  const w = canvas.clientWidth, h = canvas.clientHeight, h0 = h, camFwd = V(); cam.getWorldDirection(camFwd);
  const place = (p, el, lift = 0, maxD = 30) => {
    const rel = p.clone().sub(cam.position), dist2 = rel.length();
    v3.copy(p).project(cam);
    const show = rel.dot(camFwd) > 0 && dist2 < maxD && Math.abs(v3.x) < 1.05 && Math.abs(v3.y) < 1.05;
    el._show = show;              // final visibility is decided once, in declutter()
    el.style.left = ((v3.x + 1) / 2 * w) + 'px'; el.style.top = ((1 - v3.y) / 2 * h - lift) + 'px';
  };
  STOPS.forEach((s, i) => {
    if (!s.sign) return;
    place(s.sign, signs[i], 0, over ? 70 : 30);
    // a studio's sign only shows while the studio is on your side of the planet (no labels through the ground)
    if (s.sign.distanceTo(you.p) > (over ? 48 : 26) || s.sign.clone().normalize().dot(up) < 0.25 || (!over && hiddenBehind(s.sign, s.root))) signs[i]._show = false;
    signs[i].classList.toggle('near', s === st.near);
  });
  for (const ch of [you, mru]) place(ch.p.clone().add(ch.p.clone().normalize().multiplyScalar(1.95)), ch.av.tag, 4, 30);
  if (you.say) { place(you.p.clone().add(you.p.clone().normalize().multiplyScalar(1.95)), you.say, 30, 30); you.say._show = you.say._show && (you.sayT || 0) > 0; }
  for (const f of folk) {
    const head = f.p.clone().add(f.p.clone().normalize().multiplyScalar(1.95)), d = f.p.distanceTo(you.p);
    place(head, f.av.tag, 4, 14); if (d > 9) f.av.tag._show = false;
    place(head, f.say, 30, 18); f.say._show = f.say._show && (f === talking || ((f.sayT || 0) > 0 && !talking));
  }
  if (dog) for (const ht of document.querySelectorAll('.heart')) { v3.copy(dog.p).addScaledVector(dog.p.clone().normalize(), 0.9).project(cam); ht.style.left = ((v3.x + 1) / 2 * w) + 'px'; ht.style.top = ((1 - v3.y) / 2 * h0) + 'px'; }
  // keep the two name tags from sitting on top of each other
  const ty = parseFloat(you.av.tag.style.top), tm = parseFloat(mru.av.tag.style.top), xy = parseFloat(you.av.tag.style.left), xm = parseFloat(mru.av.tag.style.left);
  if (Math.abs(ty - tm) < 26 && Math.abs(xy - xm) < 80) { const push = (80 - Math.abs(xy - xm)) / 2, sgn = xy < xm ? -1 : 1; you.av.tag.style.left = (xy + sgn * push) + 'px'; mru.av.tag.style.left = (xm - sgn * push) + 'px'; }
  declutter();

  renderer.render(scene, cam);
}

/* labels never pile up: speech first, then the studio you're at, your names, passers-by, other studios;
   anything that would sit on a lower-priority label or under the HUD panels fades out for that frame */
function hiddenBehind(p, rootName) {
  const ray = new THREE.Ray(), hit = V(), dir = p.clone().sub(cam.position), len = dir.length(); dir.normalize();
  for (const c of colliders) {
    if (!c.big || c.name.startsWith(rootName)) continue;
    ray.origin.copy(cam.position).applyMatrix4(c.inv);
    ray.direction.copy(cam.position.clone().add(dir)).applyMatrix4(c.inv).sub(ray.origin).normalize();
    if (ray.intersectBox(c.box, hit) && hit.applyMatrix4(c.m).distanceTo(cam.position) < len - 0.5) return true;
  }
  return false;
}
const hudEls = ['.wtop .brand', '#stops', '.wtop .segw', '#tpill', '#editAv', '.bubble', '#joy', '.xbtn', '#passport', '.emotes'];
function declutter() {
  const items = [];
  const all = [...signs, you.av.tag, mru.av.tag, ...folk.flatMap(f => [f.av.tag, f.say]), ...(you.say ? [you.say] : [])];
  const add = (el, pri) => { if (el && el._show) items.push({ el, pri }); };
  for (const f of folk) add(f.say, 0);
  if (you.say) add(you.say, 0);
  signs.forEach((el, i) => add(el, STOPS[i] === st.near ? 1 : 4));
  add(you.av.tag, 2); add(mru.av.tag, 2);
  for (const f of folk) add(f.av.tag, 3);
  const rects = items.map(it => it.el.getBoundingClientRect());                    // one layout read for all labels
  const hud = []; for (const q of hudEls) for (const e of document.querySelectorAll(q)) { const r = e.getBoundingClientRect(); if (r.width) hud.push(r); }
  const hit = (a, b, pad = 4) => a.left < b.right + pad && a.right > b.left - pad && a.top < b.bottom + pad && a.bottom > b.top - pad;
  const order = items.map((it, i) => i).sort((a, b) => items[a].pri - items[b].pri), kept = [];
  for (const i of order) {
    const r = rects[i];
    if (hud.some(h => hit(r, h, 6)) || kept.some(k => hit(r, rects[k]))) items[i].el._show = false; else kept.push(i);
  }
  for (const el of all) { const o = el._show ? '1' : '0'; if (el.style.opacity !== o) el.style.opacity = o; }
}

Object.defineProperties(P, Object.getOwnPropertyDescriptors({     // getters stay live
  THREE, R, DEG, STOPS, st, surf, latOf, thetaOf, tangent, snap, collide, blocked, V, esc, groundAt,
  get scene() { return scene; }, get cam() { return cam; }, get renderer() { return renderer; }, get canvas() { return canvas; },
  get you() { return you; }, get mru() { return mru; }, get folk() { return folk; }, get dog() { return dog; }, get cars() { return cars; },
  get colliders() { return colliders; }, get occluders() { return occluders; }, get bulbs() { return bulbs; }, get talking() { return talking; },
  get mode() { return mode; }, get loaded() { return loaded; }, get begun() { return st.begun; },
  say, startTour, enter, openRoom, openRoomAt, closeRoom, petDog, startTalk, refresh, laneAt, cover,
  emote(ch, type) { if (ch) ch.emote = { type, t: 0 }; }
}));

/* deep link + warm-up */
const tryDeep = () => { if (location.hash === '#planet' && window.AV && window.AV.gltf) window.enterWorld(); else if (location.hash === '#planet') setTimeout(tryDeep, 300); };
tryDeep();
const warm = () => { if (window.AV && window.AV.gltf) { if (!renderer) setup(); load(); } else setTimeout(warm, 800); };
setTimeout(warm, 2500);
}
