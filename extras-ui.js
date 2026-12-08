/* HUD and room extras for Mrunal's planet: the studio passport, "all work" for people in a hurry, the CV,
   the guestbook, Mrunal's house, behind-the-scenes sliders and the little studio games. */
(() => {
'use strict';
const P = window.__planet; if (!P) return;
const $ = s => document.querySelector(s), esc = P.esc, store = P.store || { get: (k, d) => d, set() {} };
const sfx = n => P.sfx && P.sfx(n), toast = t => P.toast && P.toast(t);
const STUDIOS = P.STOPS.filter(s => !s.about);
const ABOUT = P.STOPS.find(s => s.about);
const capUse = name => (window.claude && typeof window.claude.use === 'function') ? window.claude.use(name).catch(() => null) : Promise.resolve(null);

// ← Mrunal's contact details. Anything left empty is simply not shown.
const CONTACT = P.CONTACT = { email: 'mrunal.sonkusare0408@gmail.com', phone: '+91 93223 66211', linkedin: '', behance: '', instagram: '' };
// ← from Mrunal's résumé
const RESUME = P.RESUME = {
  role: 'Communication Design student · aspiring UI/UX designer',
  place: 'Nagpur, Maharashtra',
  bio: 'I’m Mrunal Sonkusare, a Communication Design student specialising in UX and an aspiring UI/UX designer from Nagpur. I also love graphic design, motion graphics and animation. I’m curious, always eager to learn, and I like to experiment.',
  experience: [
    ['Visual Designer', 'Madhuram Hospitality · Bengaluru (remote)', 'Apr 2026 – Jul 2026', 'Designed brand identities, marketing collateral, event branding, investor pitch decks, media kits and business templates. Built Agon’s visual identity from the ground up.'],
    ['Junior Designer', 'Bigtop · Nagpur (hybrid)', 'Sep 2025 – Nov 2025', 'Created marketing visuals, banners, posters and digital content for real client projects.']
  ],
  education: [['Communication Design, specialising in UI/UX', 'Symbiosis Institute of Design', '2024 – now']],
  certs: [['Complete Graphic Design Masterclass (Basics to Advanced)', 'Jitendra Pathak', '2026'], ['Adobe Illustrator', 'Daniel Walter Scott', '2025']],
  software: ['Figma', 'Illustrator', 'Photoshop', 'InDesign', 'After Effects', 'Canva'],
  languages: ['English', 'Hindi', 'Marathi'],
  interests: ['Crochet', 'Reading', 'Gym', 'Music', 'Designing']
};
const contactLinks = () => [
  CONTACT.email && { label: 'Email me', href: 'mailto:' + CONTACT.email },
  CONTACT.phone && { label: 'Call ' + CONTACT.phone, href: 'tel:' + CONTACT.phone.replace(/\s/g, '') },
  CONTACT.linkedin && { label: 'LinkedIn', href: CONTACT.linkedin },
  CONTACT.behance && { label: 'Behance', href: CONTACT.behance },
  CONTACT.instagram && { label: 'Instagram', href: CONTACT.instagram }
].filter(l => l && /^(https:\/\/|mailto:|tel:)/.test(l.href));

/* ========================= a small, accessible dialog ========================= */
function dialog(title, body, cls = '') {
  const back = document.createElement('div'); back.className = 'xdlg ' + cls;
  back.innerHTML = `<div class="xbox" role="dialog" aria-modal="true" aria-labelledby="xdt"><div class="xhead"><h2 id="xdt"></h2><button class="xclose" aria-label="Close"><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M4 4l10 10M14 4 4 14" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button></div><div class="xbody"></div></div>`;
  back.querySelector('#xdt').textContent = title;
  back.querySelector('.xbody').appendChild(body);
  const prev = document.activeElement;
  const close = () => { back.classList.remove('on'); setTimeout(() => back.remove(), 220); removeEventListener('keydown', key, true); if (prev && prev.focus) prev.focus(); };
  const key = e => { if (e.key === 'Escape' && !document.querySelector('.ad-view')) { e.stopPropagation(); close(); } };
  back.addEventListener('pointerdown', e => { if (e.target === back) close(); });
  back.querySelector('.xclose').addEventListener('click', close);
  addEventListener('keydown', key, true);
  document.body.appendChild(back); requestAnimationFrame(() => back.classList.add('on'));
  back.querySelector('.xclose').focus();
  return { el: back, close };
}
const h = (html) => { const d = document.createElement('div'); d.innerHTML = html; return d; };

/* ========================= 15. the CV as a real PDF, built right here ========================= */
function cvPDF() {
  const W = 595, H = 842, M = 48, pages = []; let ops = [], y = H - M;
  const enc = s => { let o = ''; for (const ch of String(s)) {
    const m = { '’': "'", '‘': "'", '“': '"', '”': '"', '–': '-', '—': '-', '·': '\\267', '•': '\\225', '…': '...', '→': '->' }[ch];
    if (m) { o += m; continue; } const c = ch.charCodeAt(0);
    if (c === 40 || c === 41 || c === 92) o += '\\' + ch; else if (c >= 32 && c < 127) o += ch; else if (c >= 160 && c < 256) o += '\\' + c.toString(8).padStart(3, '0'); else o += '?'; } return o; };
  const col = (hex) => { const n = parseInt(hex.slice(1), 16); return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255].map(v => v.toFixed(3)).join(' '); };
  const newPage = () => { if (ops.length) pages.push(ops); ops = []; y = H - M; };
  const need = hgt => { if (y - hgt < M) newPage(); };
  const text = (s, size, x, bold, color = '#16130F') => { ops.push(`BT /${bold ? 'F2' : 'F1'} ${size} Tf ${col(color)} rg ${x} ${y.toFixed(1)} Td (${enc(s)}) Tj ET`); };
  const wrap = (s, size, maxW) => { const per = Math.floor(maxW / (size * 0.5)), words = String(s).split(' '), lines = []; let l = '';
    for (const w of words) { if ((l + ' ' + w).trim().length > per) { lines.push(l.trim()); l = w; } else l += ' ' + w; } if (l.trim()) lines.push(l.trim()); return lines; };
  const para = (s, size, x = M, color = '#3D3731', lead = 1.45) => { for (const ln of wrap(s, size, W - x - M)) { need(size * lead); y -= size * lead; text(ln, size, x, false, color); } };
  // header band
  ops.push(`${col('#F5F0FF')} rg 0 ${H - 128} ${W} 128 re f`);
  y = H - 70; text('Mrunal Sonkusare', 28, M, true);
  y -= 24; text(RESUME.role, 12, M, false, '#6E54B5');
  y -= 18; text([CONTACT.email, CONTACT.phone, RESUME.place].filter(Boolean).join('  ·  '), 9.5, M, false, '#6B645C');
  y = H - 128 - 22;
  const section = (t) => { need(40); y -= 26; text(t.toUpperCase(), 10, M, true, '#6E54B5'); y -= 6; ops.push(`${col('#E4E0DA')} RG 0.8 w ${M} ${y.toFixed(1)} m ${W - M} ${y.toFixed(1)} l S`); };
  section('About'); para(RESUME.bio, 10.5);
  const entry = (t, sub, when, desc) => { need(34); y -= 17; text(t, 10.5, M + 10, true); text(when, 8.5, W - M - when.length * 4.6, false, '#6B645C'); need(13); y -= 13; text(sub, 9, M + 10, false, '#6E54B5'); if (desc) para(desc, 9.5, M + 10); };
  section('Experience'); RESUME.experience.forEach(e => entry(...e));
  section('Education'); RESUME.education.forEach(e => entry(...e));
  section('Certifications'); RESUME.certs.forEach(e => entry(...e));
  section('Software'); para(RESUME.software.join(' · '), 10);
  section('Languages'); para(RESUME.languages.join(' · '), 10);
  section('Interests'); para(RESUME.interests.join(' · '), 10);
  section('Selected work');
  for (const s of STUDIOS) {
    need(30); y -= 20; text(s.name, 12, M, true, '#16130F');
    for (const p of s.projects) {
      need(48); y -= 17; text(p.title, 10.5, M + 10, true); text(p.kick + ' · ' + p.year, 8.5, M + 10 + Math.min(260, p.title.length * 5.6 + 12), false, '#6B645C');
      para(p.text, 9.5, M + 10);
      need(14); y -= 13; text('Tools & methods: ' + p.tools.join(', '), 8.5, M + 10, false, '#6B645C');
    }
  }
  section('Tools & methods');
  para([...new Set(STUDIOS.flatMap(s => s.projects.flatMap(p => p.tools)))].join(' · '), 10);
  need(30); y -= 30; text('Made from Mrunal’s planet portfolio.', 8.5, M, false, '#6B645C');
  pages.push(ops);
  // assemble
  const objs = []; const add = s => { objs.push(s); return objs.length; };
  const cat = add('<< /Type /Catalog /Pages 2 0 R >>'); add('PAGES');
  const f1 = add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
  const f2 = add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');
  const kids = [];
  for (const pg of pages) {
    const body = pg.join('\n'), c = add(`<< /Length ${body.length} >>\nstream\n${body}\nendstream`);
    kids.push(add(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /Font << /F1 ${f1} 0 R /F2 ${f2} 0 R >> >> /Contents ${c} 0 R >>`));
  }
  objs[1] = `<< /Type /Pages /Kids [${kids.map(k => k + ' 0 R').join(' ')}] /Count ${kids.length} >>`;
  let out = '%PDF-1.4\n', offs = [];
  objs.forEach((o, i) => { offs.push(out.length); out += `${i + 1} 0 obj\n${o}\nendobj\n`; });
  const x = out.length; out += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n` + offs.map(o => String(o).padStart(10, '0') + ' 00000 n \n').join('');
  out += `trailer\n<< /Size ${objs.length + 1} /Root ${cat} 0 R >>\nstartxref\n${x}\n%%EOF`;
  return new TextEncoder().encode(out);
}
async function saveFile(filename, data) {
  const dl = await capUse('downloads');
  if (dl) { try { await dl.save({ filename, data }); toast('Saved ' + filename); return; } catch (e) { if (e && e.code === 'declined') return; } }
  try { const url = URL.createObjectURL(new Blob([data])); const a = document.createElement('a'); a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000); }
  catch (e) { toast('Your browser blocked the download here.'); }
}
const downloadCV = () => { sfx('click'); saveFile('Mrunal-Sonkusare-CV.pdf', cvPDF()); };
function contactBlock() {
  const links = contactLinks();
  const d = h(`<div class="xact"><button class="xpri" data-cv>Download CV (PDF)</button>${links.map(l => `<a class="xsec" href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join('')}</div>${links.length ? '' : '<p class="xnote">Contact details are on their way. For now, sign the guestbook and Mrunal will see it.</p>'}`);
  d.querySelector('[data-cv]').addEventListener('click', downloadCV);
  return d;
}

/* ========================= 15. "All work" for people in a hurry ========================= */
function openAllWork() {
  sfx('click');
  const body = h(`<p class="xlede">Every project on the planet in one place. Tap one to open it.</p>
    <div class="awtop"><div class="awchips" role="group" aria-label="Filter by studio"></div></div><div class="awgrid"></div>`);
  body.querySelector('.xlede').after(contactBlock());
  const chips = body.querySelector('.awchips'), grid = body.querySelector('.awgrid');
  const render = f => {
    grid.innerHTML = '';
    for (const s of STUDIOS) if (f === 'all' || f === s.id) s.projects.forEach((p, i) => {
      const b = document.createElement('button'); b.className = 'awcard';
      b.innerHTML = `<span class="awcov">${P.cover(s, i)}</span><span class="awtxt"><span class="kick">${esc(s.short)} · ${esc(p.kick)}</span><b>${esc(p.title)}</b><span>${esc(p.text)}</span></span>`;
      b.addEventListener('click', () => { dlg.close(); setTimeout(() => P.openRoomAt(s.id, i), 230); });
      grid.appendChild(b);
    });
  };
  for (const [id, label] of [['all', 'All'], ...STUDIOS.map(s => [s.id, s.short])]) {
    const b = document.createElement('button'); b.textContent = label; b.setAttribute('aria-pressed', String(id === 'all'));
    b.addEventListener('click', () => { for (const x of chips.children) x.setAttribute('aria-pressed', String(x === b)); render(id); });
    chips.appendChild(b);
  }
  render('all');
  const dlg = dialog('All work', body, 'wide');
}

/* ========================= 2. the studio passport ========================= */
let stamps = new Set(store.get('stamps', []).filter(id => STUDIOS.some(s => s.id === id)));
let finalePending = false;
// hand-drawn passport badges: props modelled and rendered in Blender with toon colour and wobbly pencil lines
const BADGE = {"uiux": "data:image/webp;base64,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", "gd": "data:image/webp;base64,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", "il": "data:image/webp;base64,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", "ve": "data:image/webp;base64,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"};
// a sketchy, slightly uneven ring drawn twice like a quick pen circle
function sketchRing(c, r, seed) {
  let rnd = seed * 9301 % 233280; const n = () => (rnd = (rnd * 9301 + 49297) % 233280) / 233280 - 0.5;
  const loop = (k, start) => { let d = ''; for (let i = 0; i <= 28; i++) { const a = start + i / 28 * Math.PI * 2.08, rr = r * (1 + n() * 0.05) + k; d += (i ? 'L' : 'M') + (c + Math.cos(a) * rr).toFixed(1) + ' ' + (c + Math.sin(a) * rr).toFixed(1); } return d; };
  return [loop(0, n()), loop(-r * 0.05, 1.7 + n())];
}
const stampSVG = (s, on, big) => {
  const sz = big ? 68 : 32, c = sz / 2, r = sz / 2 - 3, seed = s.id.length * 7 + s.short.charCodeAt(0), [a, b] = sketchRing(c, r, seed);
  const img = BADGE[s.id] ? `<img src="${BADGE[s.id]}" alt="" width="${Math.round(sz * 0.78)}" height="${Math.round(sz * 0.78)}">` : '';
  return on
    ? `<span class="stamp on" style="--sz:${sz}px"><svg width="${sz}" height="${sz}" viewBox="0 0 ${sz} ${sz}" aria-hidden="true"><path d="${a}Z" fill="${s.c1}" fill-opacity=".55" stroke="#2B2622" stroke-width="${big ? 1.8 : 1.3}" stroke-linecap="round" stroke-linejoin="round"/><path d="${b}" fill="none" stroke="#2B2622" stroke-width="${big ? 1 : 0.8}" stroke-opacity=".55" stroke-linecap="round"/></svg>${img}</span>`
    : `<span class="stamp" style="--sz:${sz}px"><svg width="${sz}" height="${sz}" viewBox="0 0 ${sz} ${sz}" aria-hidden="true"><path d="${a}" fill="none" stroke="#B8B1A8" stroke-width="1.3" stroke-dasharray="3 4" stroke-linecap="round"/></svg>${img}</span>`;
};
function renderPassport(newId) {
  const el = $('#passport'); if (!el) return;
  el.querySelector('.pstamps').innerHTML = STUDIOS.map(s => `<span class="${s.id === newId ? 'pnew' : ''}">${stampSVG(s, stamps.has(s.id))}</span>`).join('');
  el.querySelector('.pcount').textContent = stamps.size + '/' + STUDIOS.length;
  el.setAttribute('aria-label', `Studio passport: ${stamps.size} of ${STUDIOS.length} studios visited`);
}
function buildPassport() {
  const b = document.createElement('button'); b.id = 'passport'; b.className = 'passport glass';
  b.innerHTML = '<span class="plabel">Passport</span><span class="pstamps"></span><span class="pcount"></span>';
  b.addEventListener('click', openPassport); $('#world').appendChild(b); renderPassport();
}
function openPassport() {
  sfx('click');
  const done = stamps.size === STUDIOS.length;
  const body = h(`<p class="xlede">${done ? 'All four stamps collected. Thank you for walking the whole street!' : 'Visit each studio to collect its stamp. Collect all four for a little thank-you from Mrunal.'}</p><div class="pgrid"></div>`);
  const grid = body.querySelector('.pgrid');
  STUDIOS.forEach(s => {
    const has = stamps.has(s.id), row = h(`<div class="prow">${stampSVG(s, has, true)}<div><b>${esc(s.name)}</b><span>${has ? 'Stamped' : 'Not visited yet'}</span></div><button class="xsec">${has ? 'Go again' : 'Take me there'}</button></div>`).firstElementChild;
    row.querySelector('button').addEventListener('click', () => { dlg.close(); P.startTour(P.STOPS.indexOf(s)); });
    grid.appendChild(row);
  });
  if (done) body.appendChild(contactBlock());
  const dlg = dialog('Studio passport', body);
}
function stamp(s) {
  if (!s || s.about || stamps.has(s.id)) return;
  stamps.add(s.id); store.set('stamps', [...stamps]); renderPassport(s.id);
  setTimeout(() => sfx('stamp'), 350);
  const left = STUDIOS.length - stamps.size;
  toast(left ? `Stamped: ${s.name}. ${left} to go!` : 'All four studios stamped!');
  if (!left && !store.get('finale', false)) finalePending = true;
}
function confetti() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const box = document.createElement('div'); box.className = 'confetti'; box.setAttribute('aria-hidden', 'true');
  const cols = ['#F3D27A', '#EE8B6F', '#E9A0A0', '#A9C79A', '#E08A6B', '#CDBDF2'];
  for (let i = 0; i < 80; i++) { const p = document.createElement('i'); p.style.left = Math.random() * 100 + 'vw'; p.style.background = cols[i % cols.length]; p.style.animationDelay = Math.random() * 0.6 + 's'; p.style.setProperty('--r', (Math.random() * 720 - 360) + 'deg'); p.style.setProperty('--x', (Math.random() * 40 - 20) + 'vw'); box.appendChild(p); }
  document.body.appendChild(box); setTimeout(() => box.remove(), 3600);
}
function finale() {
  finalePending = false; store.set('finale', true); sfx('chime'); confetti();
  const nm = ((window.AV && window.AV.getState().name) || '').trim();
  P.say(`You visited every studio${nm ? ', ' + nm : ''}! Thank you so much for walking around my planet.`);
  P.emote(P.mru, 'dance');
  const body = h(`<div class="fin">${STUDIOS.map(s => stampSVG(s, true, true)).join('')}</div>
    <p class="xlede">Thank you for walking the whole street. If you’d like to work together, here’s my CV, and I’d love a note in my guestbook.</p>`);
  body.appendChild(contactBlock());
  const more = h('<div class="xact"><button class="xsec" data-gb>Sign the guestbook</button><button class="xsec" data-house>Visit my house</button></div>');
  more.querySelector('[data-gb]').addEventListener('click', () => { dlg.close(); setTimeout(openGuestbook, 230); });
  more.querySelector('[data-house]').addEventListener('click', () => { dlg.close(); P.startTour(P.STOPS.indexOf(ABOUT)); });
  body.appendChild(more);
  const dlg = dialog('You collected every stamp!', body);
}

/* ========================= 13. the guestbook (shared notes, one per visitor) ========================= */
const gbState = { db: null, uid: null, ready: false, err: '', started: false, list: null };
async function gbStart() {
  if (gbState.started) return; gbState.started = true;
  const db = await capUse('db'); if (!db) { if (SB.url && SB.key) return sbStart(); gbState.err = 'none'; gbRender(); return; }
  gbState.db = db;
  const user = await capUse('user'); try { gbState.uid = user ? await user.id() : null; } catch (e) { gbState.uid = null; }
  const timer = setTimeout(() => { if (!gbState.ready) { gbState.err = 'slow'; gbRender(); } }, 10000);
  try {
    db.collection('guestbook').orderBy('at', 'desc').limit(40).onSnapshot(snap => {
      gbState.ready = true; if (!snap.metadata.fromCache) clearTimeout(timer); gbState.err = '';
      P.gb.notes = snap.docs.map(d => { const v = d.data() || {}; return { id: d.id, name: typeof v.name === 'string' ? v.name.slice(0, 40) : '', text: typeof v.text === 'string' ? v.text.slice(0, 200) : '', at: +v.at || 0 }; }).filter(n => n.text);
      P.gb.dirty = true; gbRender();
    }, () => { clearTimeout(timer); gbState.err = 'down'; gbRender(); });
  } catch (e) { gbState.err = 'down'; gbRender(); }
}
/* Outside Claude (e.g. GitHub Pages) the notes live in a free Supabase table: anyone may read and add, nobody may edit or delete. */
const SB = { url: 'https://dnhycyvowkfswdepcifs.supabase.co', key: 'sb_publishable_DV3tWSdb5ak3UcwqUjJ7LA_BhSXMnrv' };
const sbHead = () => ({ apikey: SB.key, 'Content-Type': 'application/json' });
const sbClean = v => ({ id: String(v.id), name: typeof v.name === 'string' ? v.name.slice(0, 40) : '', text: typeof v.text === 'string' ? v.text.slice(0, 200) : '', at: +v.at || 0 });
async function sbLoad() {
  try {
    const r = await fetch(SB.url + '/rest/v1/notes?select=id,name,text,at&order=at.desc&limit=40', { headers: sbHead() });
    if (!r.ok) throw r.status;
    P.gb.notes = (await r.json()).map(sbClean).filter(n => n.text); gbState.ready = true; gbState.err = '';
  } catch (e) { if (!gbState.ready) gbState.err = 'down'; }
  P.gb.dirty = true; gbRender();
}
function sbStart() { gbState.mode = 'sb'; sbLoad(); setInterval(() => { if (!document.hidden) sbLoad(); }, 30000); }
async function gbSave(name, text) {
  if (gbState.mode === 'sb') {
    const r = await fetch(SB.url + '/rest/v1/notes', { method: 'POST', headers: { ...sbHead(), Prefer: 'return=minimal' }, body: JSON.stringify({ name, text, at: Date.now() }) });
    if (!r.ok) throw new Error('sb ' + r.status); return sbLoad();
  }
  return gbState.db.collection('guestbook').doc(gbState.uid).set({ name, text, at: Date.now() });
}
const gbCanSave = () => gbState.mode === 'sb' || (gbState.db && gbState.uid);
function gbRender() {
  wallRender();
  const list = gbState.list; if (!list || !list.isConnected) return;
  list.innerHTML = '';
  if (gbState.err === 'none') { list.appendChild(h('<p class="xnote">The guestbook needs you to be signed in to Claude to read and sign it. Everything else on the planet works without it.</p>')); return; }
  if (gbState.err === 'down') { list.appendChild(h('<p class="xnote">The guestbook can’t be reached right now. Try again in a bit.</p>')); return; }
  if (!gbState.ready) { list.appendChild(h(`<p class="xnote">${gbState.err === 'slow' ? 'Still loading the notes… they may be out of date.' : 'Loading notes…'}</p>`)); return; }
  if (!P.gb.notes.length) { list.appendChild(h('<p class="xnote">No notes yet. Be the first!</p>')); return; }
  for (const n of P.gb.notes) {
    const card = document.createElement('div'); card.className = 'gbnote';
    const t = document.createElement('p'); t.textContent = noteKind(n.text)[1]; const by = document.createElement('span');
    by.textContent = '— ' + (n.name || 'a visitor') + (n.at ? ' · ' + new Date(n.at).toLocaleDateString(undefined, { day: 'numeric', month: 'short' }) : '');
    card.append(t, by); list.appendChild(card);
  }
}

const KIND_RE = /^(Hello|Suggestion|Question): /;
function noteKind(text) { const m = KIND_RE.exec(text); return m ? [m[1], text.slice(m[0].length)] : ['', text]; }
function wallRender() {
  const box = gbState.wall; if (!box || !box.isConnected) return;
  box.innerHTML = '';
  const say = t => box.appendChild(h(`<p class="wall-empty">${t}</p>`).firstElementChild);
  if (gbState.err === 'none') return say('Sign in to Claude to read and pin notes. Everything else on the planet works without it.');
  if (gbState.err === 'down') return say('The notes wall can’t be reached right now. Try again in a bit.');
  if (!gbState.ready) return say('Fetching the notes…');
  if (!P.gb.notes.length) return say('No notes yet. Yours could be the first one on the wall!');
  P.gb.notes.slice(0, 18).forEach((n, i) => {
    const [kind, text] = noteKind(n.text), k = NOTE_KINDS.find(x => x[0] === kind);
    let hsh = 0; for (const ch of n.id || String(i)) hsh = (hsh * 31 + ch.charCodeAt(0)) | 0;
    const pal = ['#FFE58F', '#FFC6DD', '#DCCFFF', '#FFD3B0', '#CDEFD8'];
    const card = document.createElement('figure'); card.className = 'wnote';
    card.style.setProperty('--nc', k ? k[2] : pal[Math.abs(hsh) % pal.length]); card.style.setProperty('--r', ((Math.abs(hsh) % 7) - 3) + 'deg');
    const t = document.createElement('blockquote'); t.textContent = text;
    const by = document.createElement('figcaption'); by.textContent = (kind ? kind + ' · ' : '') + (n.name || 'a visitor');
    card.append(t, by); box.appendChild(card);
  });
}
function wallSetup(el) {
  gbState.wall = el.querySelector('.wall-notes'); gbStart(); wallRender();
  el.querySelector('[data-wall]').addEventListener('click', () => el.querySelector('#ab-wall').scrollIntoView({ behavior: 'smooth', block: 'start' }));
  const form = el.querySelector('.wall-form'), ta = form.t, msg = form.querySelector('.wf-msg');
  form.n.value = ((window.AV && window.AV.getState().name) || '').trim();
  form.querySelectorAll('input[name=k]').forEach(r => r.addEventListener('change', () => form.style.setProperty('--nc', NOTE_KINDS.find(x => x[0] === r.value)[2])));
  ta.addEventListener('input', () => form.querySelector('.wf-c').textContent = ta.value.length + '/120');
  form.addEventListener('submit', async e => {
    e.preventDefault(); const body = ta.value.trim().slice(0, 120), name = form.n.value.trim().slice(0, 40), kind = form.k.value;
    if (!body) { msg.textContent = 'Write a few words first.'; ta.focus(); return; }
    if (!gbCanSave()) { msg.textContent = 'Pinning a note needs you to be signed in to Claude with access to this page.'; return; }
    const btn = form.querySelector('button'); btn.disabled = true; msg.textContent = 'Pinning…';
    try { await gbSave(name, kind + ': ' + body); msg.textContent = 'Pinned! Thank you.'; sfx('chime'); ta.value = ''; form.querySelector('.wf-c').textContent = '0/120'; }
    catch (err) { msg.textContent = err && err.code === 'invalid_argument' ? 'Only invited visitors can pin notes here.' : 'That didn’t go through. Try again in a moment.'; }
    btn.disabled = false;
  });
}
function openGuestbook() {
  gbStart();
  const nm = ((window.AV && window.AV.getState().name) || '').trim();
  const body = h(`<p class="xlede">Leave Mrunal a note. It gets pinned to the board outside the café for everyone to see.</p>
    <form class="gbform"><label>Your name <span class="opt">(optional)</span><input name="n" maxlength="40" autocomplete="name"></label>
    <label>Your note<textarea name="t" maxlength="140" rows="3" required placeholder="Loved the cinema!"></textarea></label>
    <div class="gbfoot"><span class="gbcount">0/140</span><button class="xpri" type="submit">Pin my note</button></div><p class="gbmsg" role="status"></p></form>
    <h3 class="gbh">On the board</h3><div class="gblist"></div>`);
  const form = body.querySelector('form'), ta = form.t, msg = body.querySelector('.gbmsg');
  form.n.value = nm; gbState.list = body.querySelector('.gblist'); gbRender();
  ta.addEventListener('input', () => body.querySelector('.gbcount').textContent = ta.value.length + '/140');
  form.addEventListener('submit', async e => {
    e.preventDefault(); const text = ta.value.trim().slice(0, 140), name = form.n.value.trim().slice(0, 40);
    if (!text) { msg.textContent = 'Write a few words first.'; ta.focus(); return; }
    if (!gbCanSave()) { msg.textContent = 'Signing needs you to be signed in to Claude with access to this page.'; return; }
    const btn = form.querySelector('button'); btn.disabled = true; msg.textContent = 'Pinning…';
    try { await gbSave(name, text); msg.textContent = 'Pinned! Thank you.'; sfx('chime'); ta.value = ''; }
    catch (err) { msg.textContent = err && err.code === 'invalid_argument' ? 'Only invited visitors can sign this guestbook.' : 'That didn’t go through. Try again in a moment.'; }
    btn.disabled = false;
  });
  dialog('Guestbook', body); gbRender();
}

/* ========================= 6. Mrunal's house ========================= */
const DPROC = {
  head: 'Curious first. Empathy always. Ideas that hold up.',
  lede: 'I’m early in my design career, and I use that. I ask the questions other people stop asking, I pick up new tools fast, and I keep going back to real people until a design makes sense to them.',
  stages: [
    ['Curiosity', 'Ask before I answer', 'I start by pulling things apart: auditing existing products, comparing competitors and questioning the brief until I know what is really going on.', 'Reverse-engineered Toing’s sitemap and compared six finance apps before designing Numa.', '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 5 5M11 8.2a2.8 2.8 0 0 1 2.8 2.8"/>'],
    ['Empathy', 'Design with people, not for them', 'Surveys, interviews, shadowing and card sorts become empathy maps, personas and mental models, so the problem is theirs, not my guess.', 'Ran six interviews and a survey for Numa, and shadowed five office staff for a workflow study.', '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>'],
    ['Conceptualisation', 'One clear idea, then structure', 'I turn findings into problem statements and “how might we” questions, then shape the idea, the flows and the sitemap before any pixels.', 'Numa’s whole concept became one number: how much you can safely spend today.', '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>'],
    ['Create and test', 'Make it, test it, fix it', 'I prototype in Figma, test with people who haven’t seen the work, change what trips them up, then polish the visual design.', 'Tree testing Numa with five new people showed six problems, each fixed with a clearer name or link.', '<path d="m4 20 4-1 11-11-3-3L5 16l-1 4zM14 6l3 3"/>']
  ],
  bring: [['Learns fast', 'Two design roles and two certifications within my first two years of design school.'], ['Research to pixels', 'Comfortable going from interviews and information architecture to hi-fi screens and brand systems.'], ['Range', 'UX, branding, motion and 3D. I built this whole planet myself.']]
};
// [monogram, name, tile background, monogram colour]: coloured app tiles, not the official logos
const NOTE_KINDS = [['Hello', 'Say hi', '#FFE58F'], ['Suggestion', 'Suggest something', '#FFC6DD'], ['Question', 'Ask a question', '#DCCFFF']];
function aboutRoom() {
  if (!P.aboutPage) return;   // built by about.js
  const el = P.aboutPage({ RESUME, CONTACT, DPROC, STUDIOS, stamps, stampSVG, NOTE_KINDS, downloadCV, openAllWork, capUse, sfx });
  wallSetup(el); $('#rcards').appendChild(el); wallRender();
}

/* ========================= 7. behind the scenes: sketch → wireframe → final ========================= */
const PROCESS = {
  uiux: ['Research & audit', 'Sketch the flows', 'Wireframes', 'Prototype & test'],
  gd: ['Moodboard', 'Sketch the marks', 'Layout', 'Final artwork'],
  il: ['Thumbnail sketches', 'Blockout in Blender', 'Light & colour', 'Render'],
  ve: ['Script', 'Storyboard', 'Edit', 'Colour & sound']
};
let uid = 0;
function stage(svg, kind) {
  const id = 'st' + (++uid);
  if (kind === 'final') return svg;
  const bg = kind === 'sketch' ? '#FBF7EE' : '#F6F6F4';
  let s = svg.replace(/<rect width="340" height="150" fill="[^"]*"\/>/, `<rect width="340" height="150" fill="${bg}"/>`);
  s = s.replace(/ opacity="[^"]*"/g, '');
  s = kind === 'sketch'
    ? s.replace(/fill="(?!#FBF7EE)[^"]*"/g, 'fill="none" stroke="#3A3530" stroke-width="2.2" stroke-linejoin="round"').replace(`fill="${bg}"/>`, `fill="${bg}"/><defs><filter id="${id}"><feTurbulence baseFrequency=".035" numOctaves="2" seed="${uid}"/><feDisplacementMap in="SourceGraphic" scale="5"/></filter></defs><g filter="url(#${id})">`).replace('</svg>', '</g></svg>')
    : s.replace(/fill="(?!#F6F6F4)[^"]*"/g, 'fill="#E4E0DA" stroke="#9A948C" stroke-width="1.5"');
  return s;
}
function openBTS(s, i) {
  sfx('click');
  const p = s.projects[i], svg = P.cover(s, i), steps = PROCESS[s.id] || PROCESS.uiux;
  const body = h(`<p class="xlede">${esc(p.title)}: how it came together. Drag the slider to compare the first sketch with the final piece.</p>
    <div class="ba" style="--x:50%"><div class="ba-final">${stage(svg, 'final')}</div><div class="ba-before">${stage(svg, 'sketch')}</div>
      <span class="ba-tag l">Sketch</span><span class="ba-tag r">Final</span><input type="range" min="0" max="100" value="50" aria-label="Compare the early version with the final piece"></div>
    <div class="ba-stages" role="group" aria-label="Which early version to compare"><button aria-pressed="true" data-k="sketch">Sketch</button><button aria-pressed="false" data-k="wire">Wireframe</button></div>
    <ol class="ba-steps">${steps.map((t, k) => `<li><b>${k + 1}</b>${esc(t)}</li>`).join('')}</ol>
    <p class="xnote">Tools & methods: ${esc(p.tools.join(', '))}</p>`);
  const ba = body.querySelector('.ba'), range = ba.querySelector('input');
  range.addEventListener('input', () => ba.style.setProperty('--x', range.value + '%'));
  body.querySelectorAll('[data-k]').forEach(b => b.addEventListener('click', () => {
    body.querySelectorAll('[data-k]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    ba.querySelector('.ba-before').innerHTML = stage(svg, b.dataset.k); ba.querySelector('.ba-tag.l').textContent = b.textContent;
  }));
  dialog('Behind the scenes', body, 'mid');
}

/* ========================= 8–11. little games in the studios ========================= */
function colourGame(cfg) {
  const el = h(`<article class="card game"><div class="gtext"><span class="kick">${esc(cfg.kick)}</span><h3>${esc(cfg.title)}</h3><p>${esc(cfg.text)}</p>
      <div class="pal" role="group" aria-label="Paint colours"></div><p class="gstat" role="status">Pick a colour, then tap part of the picture.</p>
      <div class="xact"><button class="xsec" data-cmp>Show Mrunal’s version</button><button class="xsec" data-clear>Start over</button>${cfg.save ? '<button class="xsec" data-save>Save my picture</button>' : ''}</div></div>
    <div class="gstage col"><div class="cpic mine">${cfg.svg}</div><div class="cpic hers" hidden>${cfg.svg}<span>Mrunal’s colours</span></div></div></article>`).firstElementChild;
  const pal = el.querySelector('.pal'), mine = el.querySelector('.mine svg'), hers = el.querySelector('.hers svg'), stat = el.querySelector('.gstat');
  let cur = cfg.palette[0], painted = 0;
  cfg.palette.forEach((c, k) => { const b = document.createElement('button'); b.style.background = c; b.setAttribute('aria-label', 'Colour ' + (k + 1)); b.setAttribute('aria-pressed', String(k === 0)); b.addEventListener('click', () => { cur = c; pal.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b))); }); pal.appendChild(b); });
  const paintAll = (svg, map) => svg.querySelectorAll('[data-r]').forEach(r => r.setAttribute('fill', map ? (map[r.dataset.r] || '#fff') : '#FFFFFF'));
  paintAll(mine, null); paintAll(hers, cfg.hers);
  mine.querySelectorAll('[data-r]').forEach(r => {
    r.setAttribute('tabindex', '0'); r.setAttribute('role', 'button'); r.setAttribute('aria-label', 'Paint the ' + r.dataset.r);
    const paint = () => { r.setAttribute('fill', cur); painted++; sfx('pop'); if (painted === 6) stat.textContent = 'Looking good! Compare it with Mrunal’s version when you’re done.'; };
    r.addEventListener('click', paint); r.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); paint(); } });
  });
  el.querySelector('[data-cmp]').addEventListener('click', e => { const hs = el.querySelector('.hers'); hs.hidden = !hs.hidden; e.target.textContent = hs.hidden ? 'Show Mrunal’s version' : 'Hide Mrunal’s version'; });
  el.querySelector('[data-clear]').addEventListener('click', () => { paintAll(mine, null); painted = 0; });
  const sv = el.querySelector('[data-save]');
  if (sv) sv.addEventListener('click', () => { const s = new XMLSerializer().serializeToString(mine); saveFile('my-fairy-house.svg', s.includes('xmlns=') ? s : s.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"')); });
  return el;
}
const POSTER = `<svg viewBox="0 0 240 320" role="img" aria-label="Angala coffee poster to colour"><g stroke="#16130F" stroke-width="2" stroke-linejoin="round">
  <rect data-r="background" x="1" y="1" width="238" height="318" rx="6"/>
  <text data-r="title" stroke-width="1" x="120" y="74" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="44">ANGALA</text>
  <ellipse data-r="saucer" cx="120" cy="246" rx="80" ry="16"/>
  <path data-r="cup" d="M64 158h112c-4 52-24 82-56 84-32-2-52-32-56-84z"/><path data-r="handle" d="M174 176c26-4 34 30 4 40l-2-10c16-6 12-22-4-20z"/>
  <path data-r="steam" d="M98 146c-14-16 10-26-2-44 16 10 12 26 8 44zM126 146c-14-18 10-28-2-48 16 12 12 30 8 48zM152 146c-12-16 8-24-2-40 14 10 10 24 8 40z"/>
  <rect data-r="tagline" x="44" y="276" width="152" height="22" rx="11"/></g></svg>`;
const HOUSE = `<svg viewBox="0 0 260 300" role="img" aria-label="Fairy mushroom house to colour"><g stroke="#16130F" stroke-width="2" stroke-linejoin="round">
  <rect data-r="sky" x="1" y="1" width="258" height="298" rx="6"/><circle data-r="moon" cx="214" cy="46" r="20"/>
  <path data-r="ground" d="M1 236c60-14 190-14 258 0v63H1z"/>
  <path data-r="cap" d="M38 132c0-62 46-96 92-96s92 34 92 96z"/>
  <circle data-r="spots" cx="92" cy="96" r="11"/><circle data-r="spots" cx="140" cy="70" r="13"/><circle data-r="spots" cx="186" cy="104" r="9"/>
  <path data-r="stem" d="M78 132h104l-8 104H86z"/>
  <path data-r="door" d="M116 236v-46a14 14 0 0 1 28 0v46z"/><rect data-r="window" x="152" y="156" width="20" height="20" rx="3"/>
  <path d="M10 262l8-16 6 16 8-14 6 14M210 262l8-16 6 16 8-14 6 14" fill="none"/></g></svg>`;


/* ========================= full case studies (projects that have one) ========================= */
const PH = (src, label) => [src, label];
/* Each case study is themed with its own brand colours (t) and opens on its logo (cover).
   Block kinds: chap (chapter divider), did/learn, p, flow, stats, goals, two, chips, list, quote, steps,
   cards, table, time, personas, bars, pairs, gallery, swatches, fonts, site, phones, img */
const CASES = {
  spa: {
    t: { bg: '#F7F5EE', ink: '#1F2619', soft: '#5C6653', acc: '#567348', c: ['#EEF1E6', '#ECE6CC', '#E1E8D8', '#F4EFE1'], cover: '#33402A', coverInk: '#F4F0DF' },
    cover: { logo: 'img/logo-spa.webp', alt: 'Sattva Wellness logo', w: 300, kick: 'UI/UX case study · Website', title: 'Ayurvedic calm, booked in a few taps.', sub: 'A spa website with clear prices, real reviews, verified therapists and live booking.' },
    meta: [['Role', 'UI/UX design · solo'], ['Tools', 'Figma'], ['Project', 'Spa booking website'], ['Year', '2025']],
    blocks: [
      { k: '01 · About', t: 'A spa website that feels like the spa', p: ['Sattva blends traditional Ayurvedic healing with a modern, clean and minimal setting. The aim is to make ancient wellness simple and relevant for today’s lifestyle: personalised consultations, natural herbal treatments and a calm atmosphere that reduces stress and restores balance.'],
        flow: ['Problem statement', 'Problem solution', 'User research', 'Visual design', 'User flow', 'Wireframes'] },
      { k: '02 · Goals', t: 'What the site had to do', cards: [['Friendly interface', 'Easy to browse on a phone, with services and booking in one place.'], ['Transparent cost', 'Prices shown up front. No hidden charges.'], ['Schedule time', 'Real-time slots, a calendar and reminders.']] },
      { k: '03 · Problem and solution', t: 'Find the pain points first, then fix them one by one', two: { problem: ['Long waiting times, unclear scheduling and no reminders.', 'Hygiene worries and inconsistent communication from staff.', 'Not mobile-friendly, hard to navigate and no reviews.', 'Booking was complicated, with unclear pricing and no live slot updates.'], solution: 'People want a spa website that is easy to navigate and transparent, with quick booking and clear prices. Most search online, compare reviews and look for genuine testimonials. A clean, friendly experience with verified therapist profiles and reminders builds confidence and loyalty.' } },
      { k: '04 · User research', t: 'What people told me', chips: ['Pay per service, not subscriptions', 'Most search for and book spas on Google', 'Most check online reviews before booking', 'Interested in seasonal packages', 'Comfortable spending ₹3,000–₹4,000 a visit', 'Strong preference for Ayurvedic, holistic spas', 'Want genuine video reviews from real visitors', 'Transparent pricing is essential', 'Verified staff and therapist profiles', 'Quick booking with a calendar and reminders'] },
      { k: '05 · User flow', t: 'From home page to “you’re booked”', steps: [['Home'], ['Select service'], ['Schedule'], ['Log in with phone', 'new visitors'], ['Verify', 'one-time code'], ['Fill form', 'saved details fill in'], ['Card details'], ['Congrats']] },
      { k: '06 · Visual design', t: 'Earthy greens and soft sand', swatches: [['#567348', 'Main'], ['#33402A', 'Main'], ['#D8D2B0', 'Auxiliary'], ['#818C7B', 'Auxiliary']],
        fonts: [['Onest', 'Headings', '"Onest", Inter, sans-serif'], ['Nunito Sans', 'Primary font', '"Nunito Sans", Inter, sans-serif'], ['Offside', 'Secondary font', '"Offside", Georgia, serif'], ['Stalysta', 'Logo', 'Georgia, serif']] },
      { k: '07 · Final screens', t: 'Hi-fi website', p: ['Low-fidelity wireframes planned the structure first, then the hi-fi designs added real colours, type and photography so the flow could be tested before development. Scroll inside each window.'],
        site: [PH('img/spa-home.webp', 'Home page'), PH('img/spa-booking.webp', 'Schedule, cart and checkout')] },
      { k: '08 · Outcome', t: 'What changed', list: ['A clean, modern site where visitors see services, prices and booking in one place.', 'Simpler navigation, made for quick browsing on the go.', 'Transparent pricing, real reviews and verified therapist profiles to build trust.', 'Fast booking with available time slots and reminders to cut waiting and scheduling problems.'] }
    ]
  },
  numa: { deck: true },   // rendered by numa-case.js, following the Figma deck
  admin: { deck: 'admin' }, // rendered by admin-case.js: exact sections from the two Figma files
  angala: { deck: 'angala' }, // rendered by angala-case.js: the 16 original guideline slides
  nursery: {
    t: { bg: '#F4FCFF', ink: '#2B2240', soft: '#5E5873', acc: '#7A50B5', c: ['#FFF6CC', '#FDE4EB', '#E7F5DE', '#E3F8FD'], cover: '#8C65C0', coverInk: '#FFFFFF' },
    cover: { logo: 'img/logo-nursery.png', alt: 'Bee and Turtle Play School logo', w: 300, kick: 'UI/UX case study · Website', title: 'Learning can be joyful, colourful and calm.', sub: 'A website for a Nagpur junior school with Nursery, LKG and UKG, and an admission flow parents can finish in four calm steps.' },
    meta: [['Role', 'UI/UX design · solo'], ['Tools', 'Figma'], ['Project', 'Nursery school website'], ['Year', '2025']],
    blocks: [
      { k: '01 · Aim', t: 'A website as warm as the school', p: ['The aim of the assignment was to take a school and design a website for it. I chose a junior school that includes Nursery, Lower Kindergarten (LKG) and Upper Kindergarten (UKG).'],
        quote: 'Bee curious. Turtle steady. Grow happy.',
        cards: [['Tone', ['Warm, playful and child-friendly', 'Trust-building and caring', 'Professional yet friendly']], ['Values', ['Safety and nurturing care', 'Holistic, creative learning', 'Joyful education experience', 'Growth, confidence and exploration']], ['For parents', ['Programmes and teachers easy to find', 'Admissions in four clear steps']]] },
      { k: '02 · Colour palette', t: 'Bright, soft and made for little ones', swatches: [['#8C65C0', 'Purple'], ['#F2DA5E', 'Sunshine'], ['#F27293', 'Pink'], ['#77BC52', 'Leaf'], ['#CFF6FF', 'Sky']] },
      { k: '03 · Typography and elements', t: 'Chunky headings, friendly body text, hand-drawn doodles', fonts: [['Bigbesty', 'Headings', '"Offside", Georgia, serif', 'img/nursery-type-head.webp'], ['Poppins', 'Sub-headings and body', 'Poppins, Inter, sans-serif']],
        gallery: [['img/nursery-elements.webp', 'Turtle mascots and crayon doodles: balloons, bunting, sun, flowers and a light bulb', 'wide contain']] },
      { k: '04 · Website UI', t: 'The home page', p: ['The home page introduces the school, its learning approaches, the Preschool, LKG and Kindergarten programmes, the educator panel, activities and parent testimonials. Bee and turtle mascots guide the eye down the page. Scroll inside the window.'],
        site: [PH('img/nursery-home.webp', 'Home page')] },
      { k: '05 · Admission flow', t: 'Four calm steps', p: ['Admission is the most important task for parents, so it gets a clear progress bar, grouped fields and plain helper text.'],
        steps: [['Information', 'child, parents, medical'], ['Documents', 'Aadhaar, birth certificate, photos'], ['Payment', '₹400 registration fee'], ['Confirmation']],
        site: [PH('img/nursery-form.webp', 'Child admission form'), PH('img/nursery-docs.webp', 'Upload documents'), PH('img/nursery-pay.webp', 'Registration fee payment')] }
    ]
  },
  crumbel: {
    t: { bg: '#FBF0E3', ink: '#500903', soft: '#7A4A3A', acc: '#8E0404', c: ['#FFF4E4', '#F7CE7D', '#F6DDC9', '#FFF7EC'], cover: '#FBF0E3', coverInk: '#500903' },
    cover: { logo: 'img/logo-crumbel.webp', alt: 'Crumbel logo: A little warmth in every bite.', w: 460, side: 'img/crumbel-seal.webp', kick: 'Brand identity · Bakery café', title: 'A little warmth in every bite.', sub: 'Brand guidelines for Crumbel, a modern bakery café built around warmth, comfort and simple indulgence, carried into an ordering app.' },
    meta: [['Role', 'Brand identity · illustration · app UI'], ['Tools', 'Figma, Illustrator'], ['Project', 'Bakery café brand guidelines'], ['Year', '2025']],
    blocks: [
      { k: '01 · About our brand', t: 'A cozy corner to slow down', p: ['At Crumbel, we celebrate the joy of fresh bakes and the beauty of everyday moments: cookies, croissants and artisanal breads, paired with freshly brewed coffee. Crumbel is more than a bakery. It’s a cozy corner where people slow down, connect and enjoy life’s little pleasures.'],
        gallery: [['img/crumbel-ph-tray.webp', 'Fresh croissants'], ['img/crumbel-ph-coffee.webp', 'Coffee and croissant'], ['img/crumbel-ph-berry.webp', 'Strawberry croissant']] },
      { k: '02 · Our mission', t: 'Small, happy escapes', quote: 'To bring warmth and joy into everyday life through freshly baked moments, creating a space where comfort feels playful and every bite sparks a small, happy escape.',
        cards: [['Emotional and storytelling', 'Turn simple everyday moments into something special, with fresh bakes, comforting flavours and a playful spirit that makes people pause, smile and feel at home.'], ['Thoughtful tone', 'Craft warm, comforting experiences where every detail is designed to delight, relax and connect people.']] },
      { k: '03 · Core values', t: 'The ingredients of the brand', cards: [['Warmth first', 'Experiences that feel welcoming and uplifting, like a fresh bake out of the oven.', '01'], ['Simple indulgence', 'Joy lives in the little things: soft bites, warm drinks, everyday treats done right.', '02'], ['Playful joy', 'Light, fun and expressive, bringing smiles through flavours and visuals.', '03'], ['Crafted with care', 'Every product is made with attention, intention and love.', '04'], ['Slow moments matter', 'We encourage people to pause, relax and turn quick stops into rituals.', '05'], ['Friendly by nature', 'From our mascot to our service, everything feels approachable and kind.', '06']] },
      { k: '04 · Target audience', t: 'Who Crumbel is for', cards: [['Gen Z and young adults (18–30)', ['Students and young professionals, active on Instagram and reels', 'Love aesthetic places and cute branding', 'Seek cozy hangouts, Instagram-worthy food and affordable indulgence']], ['Millennial working professionals', ['Office workers, freelancers and remote workers', 'Coffee lovers', 'Seek a calm café after work, quality coffee and snacks']]] },
      { k: '05 · Personality and voice', t: 'A soft, cheerful friend', list: ['Brings you snacks when you’re sad', 'Makes you smile without trying too hard', 'Feels warm, familiar and comforting'], chips: ['Soft', 'Casual', 'Friendly', 'Slightly playful'] },
      { k: '06 · Human traits', t: 'Five sides of the same friend', cards: [['The Comfort Giver', 'Always there with warmth and care.', '“Hey, I made this for you.”'], ['The Friendly Host', 'Welcoming and easy to connect with.', '“You belong here.”'], ['The Calm Soul', 'Never rushed, encourages slowing down.', '“Stay a little longer.”'], ['The Playful Companion', 'Teases you into “just one more bite”.', '“Okay… last bite. Promise.”'], ['The Thoughtful Creator', 'Pays attention to small details.', '“I noticed you like this.”']] },
      { k: '07 · Logo', t: 'Primary and secondary logos', p: ['The primary logo is used most often: website, packaging, social media and marketing. The circular secondary logo with the mascot fits spaces where the wide wordmark doesn’t.'],
        gallery: [['img/logo-crumbel.webp', 'Primary logo', 'contain'], ['img/crumbel-seal.webp', 'Secondary logo', 'contain']],
        list: ['Don’t stretch, distort or rotate the logo', 'Don’t place it on busy photos or add glow', 'Don’t fill in the outlined letters', 'Never smaller than 120 px on screen or 25 mm in print'] },
      { k: '08 · Colour palette', t: 'Waffle, syrup, honey and chocolate', swatches: [['#8E0404', 'Waffle Red'], ['#F7CE7D', 'Syrup Beige'], ['#C3731C', 'Honey Gold'], ['#500903', 'Chocolate Brown']],
        list: ['Waffle Red adds boldness and a rich, appetising feel', 'Syrup Beige brings softness, balance and a cozy tone', 'Honey Gold adds warmth and sweetness', 'Chocolate Brown adds depth and artisanal quality'] },
      { k: '09 · Typography', t: 'Bold and rounded, then clean and readable', fonts: [['Bangbang Outline', 'Display font', '"Offside", Georgia, serif', 'img/crumbel-display.webp'], ['Nunito Sans', 'Body and UI font', '"Nunito Sans", Inter, sans-serif']],
        table: { head: ['UI style', 'Size'], rows: [['Headline 1', '24 pt'], ['Headline 2', '22 pt'], ['Subtitle', '18 pt'], ['Body 1', '16 pt'], ['Body 2', '14 pt']] } },
      { k: '10 · Illustrations and imagery', t: 'Cute characters, appetising photos', p: ['Illustrations explain ideas without too much text and reinforce a fun, approachable personality. Photography should stir the appetite and feel authentic.'],
        gallery: [['img/crumbel-mascot.png', 'Sleepy cookie mascot', 'contain'], ['img/crumbel-ph-cookies.webp', 'Cookies'], ['img/crumbel-ph-merch.webp', 'Crumbel T-shirt'], ['img/crumbel-ph-bread.webp', 'Fresh breads'], ['img/crumbel-ph-cafe.webp', 'The café counter']] },
      { k: '11 · App UI', t: 'The brand inside an ordering app', stats: [['393 px', 'screen width'], ['4', 'columns'], ['16 px', 'margin and gutter']],
        p: ['Sign-up, profile, home with offers and “order again”, categories, product detail and favourites. Scroll sideways.'],
        phones: [PH('img/crumbel-ui-1.webp', 'Create account'), PH('img/crumbel-ui-2.webp', 'Complete profile'), PH('img/crumbel-ui-3.webp', 'Home'), PH('img/crumbel-ui-4.webp', 'Home, scrolled'), PH('img/crumbel-ui-5.webp', 'Categories'), PH('img/crumbel-ui-6.webp', 'Croissant detail'), PH('img/crumbel-ui-7.webp', 'Favourites')] }
    ]
  }
};
function iphone(src, label) {
  return `<figure class="iph"><div class="iph-body"><div class="iph-screen"><img src="${src}" alt="${esc(label)} screen" loading="lazy" decoding="async"></div></div><figcaption>${esc(label)}</figcaption></figure>`;
}
function browser(src, label) {
  return `<figure class="brw"><div class="brw-bar"><i></i><i></i><i></i><span>${esc(label)}</span></div><div class="brw-view" tabindex="0" aria-label="${esc(label)}, scrollable"><img src="${src}" alt="${esc(label)}" loading="lazy" decoding="async"></div></figure>`;
}
const cbody = v => Array.isArray(v) ? `<ul>${v.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : `<p>${esc(v)}</p>`;
function caseBlock(b, n) {
  if (b.chap) return `<section class="cs-chap" id="cs-ch${b.chap}"><span class="cs-chn" aria-hidden="true">${esc(b.chap)}</span><div><p class="cs-k">Chapter ${esc(b.chap)}</p><h3>${esc(b.t)}</h3><p>${esc(b.d)}</p></div></section>`;
  let x = '';
  if (b.did || b.learn) x += `<div class="cs-dl">${b.did ? `<div><b>What I did</b><p>${esc(b.did)}</p></div>` : ''}${b.learn ? `<div class="cs-learn"><b>What I learned</b><p>${esc(b.learn)}</p></div>` : ''}</div>`;
  if (b.p) x += b.p.map(t => `<p>${esc(t)}</p>`).join('');
  if (b.flow) x += `<ol class="cs-flow">${b.flow.map(t => `<li>${esc(t)}</li>`).join('')}</ol>`;
  if (b.stats) x += `<div class="cs-stats">${b.stats.map(([v, l]) => `<div><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join('')}</div>`;
  if (b.time) x += `<ol class="cs-time">${b.time.map(([w, t, d]) => `<li><span class="cs-when">${esc(w)}</span><div><b>${esc(t)}</b><p>${esc(d)}</p></div></li>`).join('')}</ol>`;
  if (b.table) x += `<div class="cs-tbl" tabindex="0" role="region" aria-label="${esc(b.t)} table"><table><thead><tr>${b.table.head.map(h => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${b.table.rows.map(r => `<tr>${r.map((c, i) => i ? `<td>${esc(c)}</td>` : `<th scope="row">${esc(c)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  if (b.steps) x += `<ol class="cs-steps">${b.steps.map(([t, s]) => `<li><span>${esc(t)}</span>${s ? `<em>${esc(s)}</em>` : ''}</li>`).join('')}</ol>`;
  if (b.cards) x += `<div class="cs-cards">${b.cards.map(([t, v, tag], i) => `<div class="cs-card" data-c="${i % 4}">${tag ? `<span class="cs-tag">${esc(tag)}</span>` : ''}<b>${esc(t)}</b>${cbody(v)}</div>`).join('')}</div>`;
  if (b.personas) x += `<div class="cs-pers">${b.personas.map((p, i) => `<article class="cs-per" data-c="${i % 4}"><header><span class="cs-av" aria-hidden="true">${esc(p.name.split(' ').map(w => w[0]).join('').slice(0, 2))}</span><div><b>${esc(p.name)}</b><span>${esc(p.who)}</span></div></header><p class="cs-pt">${esc(p.tag)}</p>${p.rows.map(([h, l]) => `<h4>${esc(h)}</h4>${cbody(l)}`).join('')}<div class="cs-helps">${p.helps.map(t => `<span>${esc(t)}</span>`).join('')}</div></article>`).join('')}</div>`;
  if (b.two) x += `<div class="cs-two"><div class="cs-prob"><b>Problem</b><ul>${b.two.problem.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div><div class="cs-sol"><b>Solution</b><p>${esc(b.two.solution)}</p></div></div>`;
  if (b.pairs) x += `<div class="cs-pairs">${b.pairs.map(([a, c, t]) => `<div><p class="cs-vs"><b>${esc(a)}</b><i>vs</i><b>${esc(c)}</b></p><p>${esc(t)}</p></div>`).join('')}</div>`;
  if (b.bars) x += `<div class="cs-bars">${b.bars.map(([l, v, d]) => `<div><span>${esc(l)}</span><i style="--v:${v}%"><s></s></i><b>${esc(d)}</b></div>`).join('')}</div>`;
  if (b.quote) x += `<blockquote class="cs-q">${esc(b.quote)}</blockquote>`;
  if (b.chips) x += `<ul class="cs-chips">${b.chips.map(t => `<li>${esc(t)}</li>`).join('')}</ul>`;
  if (b.list) x += `<ul class="cs-out">${b.list.map(t => `<li>${esc(t)}</li>`).join('')}</ul>`;
  if (b.swatches) x += `<div class="cs-sw">${b.swatches.map(([hx, l]) => `<div><i style="background:${hx}"></i><b>${esc(l)}</b><span>${hx}</span></div>`).join('')}</div>`;
  if (b.fonts) x += `<div class="cs-type">${b.fonts.map(([f, r, css, img]) => `<div>${img ? `<img src="${img}" alt="${esc(f)} specimen" loading="lazy">` : `<span class="cs-aa" style="font-family:${css.replace(/"/g, '&#39;')}">Aa</span>`}<b>${esc(f)}</b><span>${esc(r)}</span></div>`).join('')}</div>`;
  if (b.gallery) x += `<div class="cs-gal">${b.gallery.map(([s, a, c]) => `<figure class="${c || ''}"><img src="${s}" alt="${esc(a)}" loading="lazy" decoding="async"><figcaption>${esc(a)}</figcaption></figure>`).join('')}</div>`;
  if (b.img) x += `<figure class="cs-img"><img src="${b.img[0]}" alt="${esc(b.img[1])}" loading="lazy" decoding="async"></figure>`;
  if (b.site) x += `<div class="cs-site">${b.site.map(([s, l]) => browser(s, l)).join('')}</div>`;
  if (b.phones) x += `<div class="cs-phones" role="list">${b.phones.map(([s, l]) => iphone(s, l)).join('')}</div>`;
  return `<section class="cs-sec"><p class="cs-k">${esc(b.k)}</p><h3>${esc(b.t)}</h3>${x}</section>`;
}
function openCase(s, i) {
  sfx('click');
  const p = s.projects[i], c = CASES[p.id]; if (!c) return;
  if (c.deck) { const R = c.deck === 'admin' ? P.adminDeck : c.deck === 'angala' ? P.angalaDeck : P.numaDeck; if (R) dialog(p.title, R.render(p), 'wide case'); return; }
  const t = c.t, cv = c.cover;
  const vars = `--t-bg:${t.bg};--t-ink:${t.ink};--t-soft:${t.soft};--t-acc:${t.acc};--c0:${t.c[0]};--c1:${t.c[1]};--c2:${t.c[2]};--c3:${t.c[3]};--t-cover:${t.cover};--t-cover-ink:${t.coverInk}`;
  const chaps = c.blocks.filter(b => b.chap);
  const body = h(`<div class="cs" style="${vars}">
    <header class="cs-cover${cv.side ? ' has-side' : ''}">
      <div class="cs-brand"><img src="${cv.logo}" alt="${esc(cv.alt)}" style="width:min(${cv.w}px,70%)">${cv.brand ? `<span>${esc(cv.brand)}</span>` : ''}</div>
      ${cv.side ? `<img class="cs-side" src="${cv.side}" alt="" aria-hidden="true">` : ''}
      <div class="cs-ctext"><p class="cs-kick">${esc(cv.kick)}</p><p class="cs-title">${esc(cv.title)}${cv.title2 ? `<span>${esc(cv.title2)}</span>` : ''}</p><p class="cs-sub">${esc(cv.sub)}</p>
      <div class="cs-meta">${c.meta.map(([k, v]) => `<span><b>${esc(k)}</b>${esc(v)}</span>`).join('')}</div></div>
    </header>
    ${chaps.length ? `<nav class="cs-toc" aria-label="Chapters">${chaps.map(b => `<button type="button" data-go="cs-ch${b.chap}"><b>${esc(b.chap)}</b>${esc(b.t)}</button>`).join('')}</nav>` : ''}
    ${c.blocks.map(caseBlock).join('')}
    <footer class="cs-end"><img src="${cv.logo}" alt="" aria-hidden="true"><p>Thank you for reading.<span>${esc(p.title)} · Mrunal Sonkusare</span></p></footer>
  </div>`);
  body.querySelectorAll('[data-go]').forEach(btn => btn.addEventListener('click', () => { const el = body.querySelector('#' + btn.dataset.go); if (el) el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); }));
  dialog(p.title, body, 'wide case');
}
P.openCase = (sid, i) => { const s = P.STOPS.find(x => x.id === sid); if (s) openCase(s, i); };

/* ========================= room hook: stamps, games, behind-the-scenes ========================= */
P.hooks.room.push(s => {
  if (s.about) { aboutRoom(); return; }
  stamp(s);
  const cards = $('#rcards');
  cards.querySelectorAll('[data-card]').forEach(card => {
    const i = +card.dataset.card;
    if (CASES[s.projects[i].id]) {
      const r = document.createElement('button'); r.className = 'csbtn'; r.innerHTML = 'Read the case study <span aria-hidden="true">→</span>';
      r.addEventListener('click', () => openCase(s, i)); card.querySelector('.cover').appendChild(r);
      card.classList.add('hascase');
    }
  });
  let g = null;
  if (g) cards.prepend(g);
});
P.hooks.close.push(() => { if (finalePending) setTimeout(finale, 450); });

/* ========================= top bar buttons: sound and all work; a skip link on the first screen ========================= */
function buildBar() {
  const edit = $('#editAv'); if (!edit) return;
  const snd = document.createElement('button'); snd.className = 'wbtn glass xbtn'; snd.id = 'sndBtn';
  const icon = on => `<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M3 7h3l4-3v10l-4-3H3z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>${on ? '<path d="M12.5 6.5a3.5 3.5 0 0 1 0 5M14.5 4.5a6.5 6.5 0 0 1 0 9" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>' : '<path d="M12.5 7l4 4m0-4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>'}</svg>`;
  const sync = () => { const on = P.snd ? P.snd.on : false; snd.innerHTML = icon(on); snd.setAttribute('aria-pressed', String(on)); snd.setAttribute('aria-label', on ? 'Sound on. Turn sound off' : 'Sound off. Turn sound on'); snd.title = on ? 'Sound on' : 'Sound off'; };
  snd.addEventListener('click', () => { if (P.snd) { P.snd.init(); P.snd.on = !P.snd.on; } sync(); });
  const aw = document.createElement('button'); aw.className = 'wbtn glass xbtn'; aw.id = 'awBtn'; aw.title = 'All work';
  aw.innerHTML = '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><rect x="2" y="2" width="5" height="5" rx="1.2" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="9" y="2" width="5" height="5" rx="1.2" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="2" y="9" width="5" height="5" rx="1.2" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="9" y="9" width="5" height="5" rx="1.2" fill="none" stroke="currentColor" stroke-width="1.5"/></svg><span>All work</span>';
  aw.setAttribute('aria-label', 'All work'); aw.addEventListener('click', openAllWork);
  edit.before(aw, snd); sync();
  // first screen: a way straight to the work
  const top = document.querySelector('header.top');
  if (top) { const sk = document.createElement('button'); sk.className = 'skip'; sk.textContent = 'Skip to the work →'; sk.setAttribute('aria-label', 'Skip the avatar and see all of Mrunal’s work'); sk.addEventListener('click', openAllWork); top.appendChild(sk); }
}
buildBar(); buildPassport();
P.ui = { openGuestbook, openAllWork, openPassport, downloadCV, cvPDF };
setTimeout(gbStart, 1500);                       // fill the café board early
})();
