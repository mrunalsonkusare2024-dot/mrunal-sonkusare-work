/* Street radio for Mrunal's planet: three original tracks synthesized live (nothing to download),
   a dance party button, and everyone on the street bobbing along to the beat. */
(() => {
'use strict';
const P = window.__planet; if (!P || !P.snd) return;
const $ = s => document.querySelector(s), pick = a => a[Math.floor(Math.random() * a.length)];
const store = P.store;
const mtof = m => 440 * Math.pow(2, (m - 69) / 12);

/* ---------- instruments ---------- */
let ac = null, bus = null, noise = null;
function ready() {
  P.snd.init(); ac = P.snd.ctx; if (!ac) return false;
  if (!bus) {
    bus = ac.createGain(); bus.gain.value = store.get('musicVol', 0.6);
    const comp = ac.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 4;
    bus.connect(comp).connect(P.snd.bus);
    noise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  return true;
}
function env(g, t, a, peak, d) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); }
function osc(type, f, t, dur, peak, { f1, filt, q = 0.7, attack = 0.005, vib } = {}) {
  const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t);
  if (f1) o.frequency.exponentialRampToValueAtTime(f1, t + Math.min(dur, 0.3));
  if (vib) { const l = ac.createOscillator(), lg = ac.createGain(); l.frequency.value = 5.5; lg.gain.value = vib; l.connect(lg).connect(o.frequency); l.start(t); l.stop(t + dur + 0.1); }
  let n = o; if (filt) { const fl = ac.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.value = filt; fl.Q.value = q; o.connect(fl); n = fl; }
  n.connect(g).connect(bus); env(g, t, attack, peak, dur); o.start(t); o.stop(t + attack + dur + 0.05);
}
function nz(t, dur, peak, type, f, q = 0.8) {
  const s = ac.createBufferSource(), fl = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noise;
  fl.type = type; fl.frequency.value = f; fl.Q.value = q; s.connect(fl).connect(g).connect(bus); env(g, t, 0.002, peak, dur); s.start(t, Math.random() * 0.5); s.stop(t + dur + 0.05);
}
const I = {
  kick: (t, v = 1) => { osc('sine', 150, t, 0.28, 0.9 * v, { f1: 42 }); nz(t, 0.02, 0.15 * v, 'lowpass', 900); },
  snare: (t, v = 1) => { nz(t, 0.16, 0.38 * v, 'bandpass', 1900, 0.7); osc('triangle', 210, t, 0.09, 0.25 * v, { f1: 160 }); },
  hat: (t, v = 1, open) => nz(t, open ? 0.22 : 0.035, 0.16 * v, 'highpass', 7500),
  clap: (t, v = 1) => { for (const w of [0, 0.011, 0.022]) nz(t + w, w === 0.022 ? 0.14 : 0.02, 0.3 * v, 'bandpass', 1400, 0.9); },
  dha: (t, v = 1) => { osc('sine', 120, t, 0.32, 0.9 * v, { f1: 62 }); nz(t, 0.05, 0.25 * v, 'lowpass', 500); },        // big dhol stroke
  tin: (t, v = 1) => { osc('triangle', 330, t, 0.12, 0.35 * v, { f1: 260 }); nz(t, 0.03, 0.12 * v, 'bandpass', 2500); },  // dhol rim
  tasha: (t, v = 1) => { nz(t, 0.06, 0.32 * v, 'bandpass', 3200, 1.2); osc('square', 700, t, 0.03, 0.04 * v, { filt: 2500 }); },
  bass: (t, m, dur, v = 1) => osc('sawtooth', mtof(m), t, dur, 0.32 * v, { filt: 520, q: 4 }),
  sub: (t, m, dur, v = 1) => osc('sine', mtof(m), t, dur, 0.5 * v, { attack: 0.01 }),
  lead: (t, m, dur, v = 1) => { osc('square', mtof(m), t, dur, 0.09 * v, { filt: 2600, vib: 3 }); osc('triangle', mtof(m + 12), t, dur * 0.8, 0.04 * v); },
  horn: (t, m, dur, v = 1) => { osc('sawtooth', mtof(m), t, dur, 0.1 * v, { filt: 1700, q: 2, attack: 0.03, vib: 6 }); osc('sawtooth', mtof(m) * 1.005, t, dur, 0.06 * v, { filt: 1500 }); },
  pad: (t, ms, dur, v = 1) => ms.forEach(m => osc('triangle', mtof(m), t, dur, 0.05 * v, { attack: 0.25, filt: 1800 })),
  keys: (t, ms, dur, v = 1) => ms.forEach((m, i) => { osc('sine', mtof(m), t + i * 0.012, dur, 0.09 * v, { attack: 0.01 }); osc('sine', mtof(m) * 2, t + i * 0.012, dur * 0.5, 0.025 * v); }),
  crackle: (t) => { if (Math.random() < 0.6) nz(t + Math.random() * 0.1, 0.004, 0.08, 'highpass', 3000); }
};

/* ---------- three original tracks (16 steps to a bar) ---------- */
// Chords as MIDI notes. Every melody below was written for this planet.
const TRACKS = [
  { id: 'pop', name: 'Planet Pop', vibe: 'Bright, bouncy, sing-along energy', bpm: 112, swing: 0, bars: 8,
    chords: [[60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]],
    melody: [ // [step, note, length in steps] per bar, 4 bars then repeated an octave higher
      [[0, 76, 2], [2, 79, 2], [4, 81, 3], [8, 79, 2], [10, 76, 2], [12, 74, 4]],
      [[0, 74, 2], [2, 76, 2], [4, 79, 4], [10, 74, 2], [12, 71, 4]],
      [[0, 72, 2], [2, 76, 2], [4, 81, 2], [6, 79, 2], [8, 76, 3], [12, 72, 4]],
      [[0, 77, 2], [2, 76, 2], [4, 74, 2], [6, 72, 2], [8, 74, 6]]],
    step(i, t, bar, s16, T) {
      const c = T.chords[bar % 4];
      if ([0, 8, 10].includes(s16)) I.kick(t);
      if (s16 === 4 || s16 === 12) { I.snare(t); I.clap(t, 0.6); }
      if (s16 % 2 === 0) I.hat(t, s16 % 4 === 2 ? 1 : 0.6, s16 === 14);
      if ([0, 3, 6, 8, 11, 14].includes(s16)) I.bass(t, c[0] - 24, 0.18);
      if (s16 === 0) I.pad(t, c, 2.0);
      if (bar % 8 >= 2) for (const [st, m, len] of T.melody[bar % 4]) if (st === s16) I.lead(t, m + (bar % 8 >= 6 ? 12 : 0), len * T.sd * 0.9);
    } },
  { id: 'dhol', name: 'Dhol Tasha Dance', vibe: 'Wedding-procession energy: dhol, tasha and claps', bpm: 132, swing: 0, bars: 8,
    riff: [[0, 74, 2], [2, 76, 1], [3, 78, 1], [4, 81, 2], [6, 78, 2], [8, 79, 1], [9, 78, 1], [10, 76, 2], [12, 74, 4]],
    riff2: [[0, 81, 2], [2, 83, 2], [4, 84, 2], [6, 83, 1], [7, 81, 1], [8, 79, 2], [10, 78, 2], [12, 76, 2], [14, 74, 2]],
    step(i, t, bar, s16, T) {
      const brk = bar % 8 === 7;                                     // the build-up bar: tasha roll getting louder, then everything drops back in
      if (brk) { I.tasha(t, 0.4 + s16 / 20); if (s16 === 15) I.dha(t + T.sd * 0.5, 1.2); return; }
      if ([0, 3, 6, 8, 11, 14].includes(s16)) I.dha(t, s16 === 0 ? 1.1 : 0.85);
      if ([2, 5, 10, 13].includes(s16)) I.tin(t);
      if (s16 % 2 === 1 || bar % 4 === 3) I.tasha(t, 0.55);
      if (s16 === 4 || s16 === 12) I.clap(t, 0.9);
      if (s16 === 0 || s16 === 8) I.sub(t, 38, 0.4);
      if (bar % 8 >= 1) for (const [st, m, len] of (bar % 4 >= 2 ? T.riff2 : T.riff)) if (st === s16) I.horn(t, m - 12 * (bar % 8 < 3 ? 0 : 0), len * T.sd * 0.95);
    } },
  { id: 'lofi', name: 'Moonlight Lo-fi', vibe: 'Slow and cosy, for walking at night', bpm: 80, swing: 0.16, bars: 8,
    chords: [[53, 57, 60, 64], [52, 55, 59, 62], [50, 53, 57, 60], [48, 52, 55, 59]],
    tune: [[[4, 72, 2], [8, 74, 2], [12, 76, 4]], [[2, 74, 2], [6, 71, 4]], [[0, 69, 2], [4, 72, 2], [8, 69, 2], [10, 67, 4]], [[4, 64, 2], [8, 67, 6]]],
    step(i, t, bar, s16, T) {
      const c = T.chords[bar % 4];
      if (s16 === 0 || s16 === 7 || s16 === 10) I.kick(t, 0.65);
      if (s16 === 4 || s16 === 12) I.snare(t, 0.45);
      if (s16 % 2 === 0) I.hat(t, 0.45);
      if (s16 === 0) { I.keys(t, c, 1.6, 1); I.bass(t, c[0] - 12, 1.2, 0.8); }
      if (s16 === 8) I.keys(t, c.slice(1), 1.0, 0.7);
      if (bar % 8 >= 4) for (const [st, m, len] of T.tune[bar % 4]) if (st === s16) I.keys(t, [m], len * T.sd, 0.8);
      I.crackle(t);
    } }
];

/* ---------- the sequencer ---------- */
const M = P.music = { playing: false, track: store.get('track', 0), step: 0, next: 0, t0: 0, timer: null, party: 0 };
function schedule() {
  const T = TRACKS[M.track]; T.sd = 60 / T.bpm / 4;
  while (M.next < ac.currentTime + 0.14) {
    const s16 = M.step % 16, bar = Math.floor(M.step / 16) % T.bars;
    const t = M.next + (s16 % 2 ? T.swing * T.sd : 0);
    try { T.step(M.step, t, bar, s16, T); } catch (e) {}
    M.next += T.sd; M.step++;
  }
}
function play(i) {
  if (!ready()) return false;
  if (typeof i === 'number') { M.track = i; store.set('track', i); }
  if (ac.state === 'suspended') ac.resume();
  stop(true);
  M.playing = true; M.step = 0; M.next = ac.currentTime + 0.06; M.t0 = M.next;
  M.timer = setInterval(schedule, 25); schedule(); render();
  return true;
}
function stop(quiet) { clearInterval(M.timer); M.timer = null; M.playing = false; if (!quiet) render(); }
M.beat = () => { if (!M.playing || !ac) return null; const T = TRACKS[M.track]; return (ac.currentTime - M.t0) * T.bpm / 60; };   // beats since the song started

/* ---------- dance party: everyone nearby busts out moves for a few bars ---------- */
const PARTY_MOVES = ['dance', 'spin', 'clap', 'robot', 'handsup', 'shuffle', 'bhangra', 'twist', 'cheer'];
function party() {
  if (!M.playing) { if (TRACKS[M.track].id === 'lofi') M.track = 1; play(); }
  M.party = 12; P.say && !P.talking && P.say(pick(['Dance party! Everyone on the street, let’s go!', 'Okay, this one’s my favourite. Dance with me!']));
  if (P.doEmote) P.doEmote(pick(PARTY_MOVES));
}
P.hooks.frame.push(dt => {
  if (!P.you) return;
  const b = M.beat();
  const crowd = [P.you, P.mru, ...P.folk];
  if (M.party > 0) {
    M.party -= dt;
    for (const ch of crowd) if (!ch.emote && ch !== P.talking && (ch === P.you || ch.p.distanceTo(P.you.p) < 12)) { P.emote(ch, pick(PARTY_MOVES)); if (ch !== P.you && ch !== P.mru) ch.waveT = 3; }
    if (P.dog) P.dog.happy = 1;
  }
  // with music on, anyone standing still nods along to the beat
  if (b !== null) for (const ch of crowd) if (!ch.emote && ch.moving < 0.15 && ch.av) {
    const ph = b * Math.PI; ch.av.root.position.y += Math.abs(Math.sin(ph)) * 0.035; ch.av.root.rotation.z += Math.sin(ph) * 0.04;
  }
});

/* ---------- the radio panel ---------- */
const NOTE = '<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M7 13.5V3.8l8-1.8v9.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><circle cx="5" cy="13.5" r="2" fill="currentColor"/><circle cx="13" cy="11.5" r="2" fill="currentColor"/></svg>';
let panel, btn;
function render() {
  if (!panel) return;
  btn.classList.toggle('on', M.playing);
  btn.setAttribute('aria-label', M.playing ? 'Radio: playing ' + TRACKS[M.track].name : 'Radio');
  panel.querySelectorAll('[data-tr]').forEach(b => { const i = +b.dataset.tr, on = M.playing && i === M.track; b.setAttribute('aria-pressed', String(on)); b.querySelector('.st').textContent = on ? 'Playing' : 'Play'; });
  panel.querySelector('[data-pp]').textContent = M.playing ? 'Pause' : 'Play';
}
function build() {
  const edit = $('#editAv'); if (!edit || btn) return;
  btn = document.createElement('button'); btn.className = 'wbtn glass xbtn'; btn.id = 'radioBtn'; btn.title = 'Street radio';
  btn.innerHTML = NOTE + '<span>Radio</span>'; btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-controls', 'radio');
  const snd = $('#sndBtn'); (snd || edit).before(btn);
  panel = document.createElement('div'); panel.id = 'radio'; panel.className = 'radio glass'; panel.hidden = true;
  panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'Street radio');
  panel.innerHTML = `<p class="rtl">Street radio</p><p class="rsub">Original tracks made for this planet.</p>
    <div class="rlist">${TRACKS.map((t, i) => `<button data-tr="${i}" aria-pressed="false"><span><b>${t.name}</b><i>${t.vibe}</i></span><span class="st">Play</span></button>`).join('')}</div>
    <div class="rrow"><button class="xsec" data-pp>Play</button><button class="xsec" data-nx>Next</button><label class="rvol">Volume<input type="range" min="0" max="1" step="0.05" aria-label="Music volume"></label></div>
    <button class="xpri rparty" data-party>Start a dance party</button>`;
  $('#world').appendChild(panel);
  const vol = panel.querySelector('input'); vol.value = store.get('musicVol', 0.6);
  vol.addEventListener('input', () => { store.set('musicVol', +vol.value); if (bus) bus.gain.value = +vol.value; });
  panel.querySelectorAll('[data-tr]').forEach(b => b.addEventListener('click', () => { const i = +b.dataset.tr; if (M.playing && M.track === i) stop(); else play(i); }));
  panel.querySelector('[data-pp]').addEventListener('click', () => M.playing ? stop() : play());
  panel.querySelector('[data-nx]').addEventListener('click', () => play((M.track + 1) % TRACKS.length));
  panel.querySelector('[data-party]').addEventListener('click', party);
  const toggle = open => { panel.hidden = !open; btn.setAttribute('aria-expanded', String(open)); if (open) panel.querySelector('[data-tr]').focus(); };
  btn.addEventListener('click', () => toggle(panel.hidden));
  addEventListener('pointerdown', e => { if (!panel.hidden && !panel.contains(e.target) && !btn.contains(e.target)) toggle(false); });
  panel.addEventListener('keydown', e => { if (e.key === 'Escape') { toggle(false); btn.focus(); } });
  render();
}
build();
// the music stops when you leave the planet or go inside a studio, and comes back when you return
let wasPlaying = false;
P.hooks.room.push(() => { wasPlaying = M.playing; if (M.playing) stop(); });
P.hooks.close.push(() => { if (wasPlaying) play(); wasPlaying = false; });
new MutationObserver(() => { if ($('#world').hidden && M.playing) stop(); }).observe($('#world'), { attributes: true, attributeFilter: ['hidden'] });
P.TRACKS = TRACKS; M.play = play; M.stop = stop; P.danceParty = party;
})();
