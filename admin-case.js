/* Institute Admin case study: Mrunal's two Figma files (Final Flow 1 and Final Flow 2), shown as exact exported sections.
   Every section keeps her composition, colours and type. Tap a section to open it full size and zoom.
   FigJam boards and prototypes open from link buttons. */
(() => {
'use strict';
const P = window.__planet; if (!P) return;
const E = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const S = {
  a01: [1500, 650, "UX research cover"],
  a02: [1500, 576, "Research process"],
  a03: [1500, 490, "Who we spoke to"],
  a04: [1500, 3580, "Keywords and assumptions"],
  a05: [1500, 1566, "Interview guides"],
  a06: [1500, 969, "Interview 01"],
  a07: [1500, 1196, "Interview 02, Coordinator"],
  a08: [1500, 950, "Interview 03, Office Superintendent"],
  a09: [1500, 1319, "Interview 04, Admission Coordinator"],
  a10: [1500, 1271, "Interview 05, Workshop Instructor"],
  a11: [1500, 1402, "Findings"],
  a12: [1500, 789, "Shadowing"],
  a13: [1500, 1442, "Shadowing log A, Accounts"],
  a14: [1500, 1892, "Shadowing log B, Coordinator"],
  a15: [1500, 1105, "Shadowing log C, admin office staff"],
  a16: [1500, 2148, "Statements"],
  a17: [1500, 874, "Core Problem"],
  a18: [1500, 1523, "Insights"],
  a19: [1500, 2598, "Contradictions"],
  a20: [1500, 3146, "Stakeholder map"],
  b01: [1500, 1985, "Case study cover and index"],
  b02: [1500, 2673, "Empathy maps: Accounts and Workshop Instructor"],
  b03: [1500, 3337, "Empathy maps: Admission Coordinator, Coordinator, Office Superintendent"],
  b04: [1500, 3133, "Dependency web: jury, exams, workshop and admissions"],
  b05: [1500, 1901, "Dependency web: Vertical Design Studio"],
  b06: [1500, 7742, "Storyboards"],
  b07: [1500, 1810, "Disaster cards"],
  b08: [1500, 3977, "User flow"],
  b09: [1500, 2211, "Journey: find a record someone asks for"],
  b10: [1500, 2010, "Journey: schedule admission interviews"],
  b11: [1500, 2047, "Journey: follow up on eligibility documents"],
  b12: [1500, 1932, "Journey: find a record across hard and soft copies"],
  b13: [1500, 2022, "Journey: let a student group use the workshop safely"],
  b14: [1500, 1954, "Journey: verify a vendor invoice"],
  b15: [1500, 1992, "Journey: arrange extra VDS material"],
  b16: [1500, 3995, "Journeys: jury handover and jury follow-up"],
  b17: [1500, 2013, "Journey: allot a workshop locker"],
  c01: [1500, 3062, "Personas"],
  c02: [1500, 5221, "Task harvest, goals 1 to 3"],
  c03: [1500, 3322, "Task harvest, goals 4 to 6"],
  c04: [1500, 5080, "Task harvest, goals 7 to 9"],
  c05: [1500, 1691, "Task harvest, goal 10"],
  d01: [1500, 4477, "Content inventory, goals 1 to 3"],
  d02: [1500, 4609, "Content inventory, goals 4 to 8"],
  d03: [1500, 3062, "Content inventory, goals 9 and 10"],
  d04: [1500, 3310, "Group, label, order: groups"],
  d05: [1500, 2664, "Group, label, order: labels and order"],
  d06: [1500, 1117, "Sitemap"],
  d07: [1500, 3941, "Who sees what"],
  d08: [1500, 3515, "Sitemap testing"],
  d09: [1500, 1229, "Fix it, then explain it"],
  d10: [1500, 3560, "Revised sitemap"],
  d11: [1500, 988, "Images while testing"],
  e01: [1500, 1013, "Assignment 3 cover"],
  e02: [1500, 1681, "Index and information architecture"],
  e03: [1500, 1738, "Screen ledger: home and utility"],
  e04: [1500, 4970, "Screen ledger: Admissions"],
  e05: [1500, 5872, "Screen ledger: Workshop and VDS"],
  e06: [1500, 2233, "Research notes and who sees what"],
  e07: [1500, 3115, "Low-fi and mid-fi wireframes: batches"],
  e08: [1500, 4367, "Wireframes: faculty, slots, invitations, rescheduling"],
  e09: [1500, 3868, "Wireframes: outcomes, eligibility, reminders"],
  e10: [1500, 4655, "Wireframes: in the workshop"],
  e11: [1500, 2712, "Wireframes: materials"],
  e12: [1500, 3375, "Wireframes: vendors and lockers"],
  e13: [1500, 3862, "Wireframes: VDS"],
  e14: [1500, 3358, "Wireframe traceability"],
  f01: [1500, 1753, "Assignment 4 cover and index"],
  f02: [1500, 794, "Context"],
  f03: [1500, 4183, "UI theme"],
  f04: [1500, 1922, "Design kit: tokens, icons, components"],
  f05: [1500, 3901, "Dashboard planning"],
  f06: [1500, 3006, "Hi-fi prototype: how the click-through works"],
  f07: [1500, 2185, "Information architecture rebuilt after the hi-fi"],
  f08: [1500, 2922, "After wireframes: planned versus built"],
  f09: [1500, 3857, "Walk the real clicks and reconcile the map"],
  f10: [1500, 1964, "What I learned"],
  f11: [1500, 692, "Thank you"]
};
const L = {
  dep: ['Dependency web', 'FigJam', 'https://www.figma.com/board/4xPPlj22yQHhIPCIDvhxy2/after-changes-dependency-web?t=UQiLkHTqj90s5EEk-1'],
  flow: ['User flow', 'FigJam', 'https://www.figma.com/board/SwDPWoOZqC2znhUHJcrKbU/USER-FLOW---FINAL?node-id=70-1200&t=MhtlZ1r6Vl0n4q9V-1'],
  map: ['Sitemap', 'FigJam', 'https://www.figma.com/board/gMV39izTiy01ks169Rw23d/sitemap?node-id=0-1&t=jhAGgY2FpB82VEPx-1'],
  map2: ['Revised sitemap', 'FigJam', 'https://www.figma.com/board/8TkTtd6f8vlzE7guPcY3Js/Tested-Sitemap?node-id=5-296&t=MkKkJVWSUz15dPnV-1'],
  a3: ['Assignment 3', 'Prototype', 'https://www.figma.com/proto/zc5KUsTRpYTYgOPIJ0afPl/MRUNAL---From-Research-to-Structure--Information-Architecture---Wireframes---ASSIGNMENT-3?node-id=1-3&t=2BdDOZF2OOcm7MKv-1&scaling=scale-down-width&content-scaling=fixed&page-id=0%3A1'],
  ia: ['Information architecture', 'FigJam', 'https://www.figma.com/board/JF646pOX6R587KF1jeDElT/INFORMATION-ARCHITECTURE?node-id=0-1&t=WxQtO5FNTKSg3VCm-1'],
  a4: ['Assignment 4', 'Prototype', 'https://www.figma.com/proto/aMkQI57GUIwtkGm0Ys8K8h/MRUNAL-S.----From-Design-Foundations-to-Interactive-Experience----ASSIGNMENT-4?node-id=4-6&t=tmRYS9cNuuRYLzL6-1&scaling=scale-down-width&content-scaling=fixed&page-id=0%3A1'],
  adm: ['Admission flow', 'Prototype', 'https://www.figma.com/proto/G19FlEwGyogMKHhzV6FBQ6/Admission-flow?node-id=2-2924&t=yNxew1GZvLL8vBtT-1&scaling=scale-down-width&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=2%3A2924&show-proto-sidebar=1'],
  ws: ['Workshop & VDS flow', 'Prototype', 'https://www.figma.com/proto/5sLNhMQGGsXNuFkd9Z79yE/workshop---VDS-Flow?node-id=4-2455&t=K47s0Fc1wMQJezd8-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=4%3A2455&show-proto-sidebar=1'],
  ia2: ['IA after the hi-fi', 'FigJam', 'https://www.figma.com/board/aQZ1yHbOodBI8qt3HN0RvM/INFORMATION-ARCHITECTURE-2?node-id=0-1&t=BU7G3YuroK2qFGJ1-1']
};
/* chapters in the order of the two Figma files; a slide entry is a key or [key, linkKeys] */
const CH = [
  { n: '01', t: 'UX research', s: 'Interviews, shadowing, statements and insights', slides: ['a01','a02','a03','a04','a05','a06','a07','a08','a09','a10','a11','a12','a13','a14','a15','a16','a17','a18','a19','a20'] },
  { n: '02', t: 'Part A · The structural base', s: 'Empathy maps, dependency web, storyboards, disaster cards', slides: ['b01','b02','b03',['b04',['dep']],'b05','b06','b07'] },
  { n: '03', t: 'Part B · Flow and journey', s: 'User flow and ten user journeys', slides: [['b08',['flow']],'b09','b10','b11','b12','b13','b14','b15','b16','b17'] },
  { n: '04', t: 'Part C · The persona and her tasks', s: 'Personas and the task harvest', slides: ['c01','c02','c03','c04','c05'] },
  { n: '05', t: 'Part D · The structure', s: 'Content inventory, sitemap, who sees what, sitemap testing', slides: ['d01','d02','d03','d04','d05',['d06',['map']],'d07','d08','d09',['d10',['map2']],'d11'] },
  { n: '06', t: 'Flow 2 · Research to structure', s: 'Assignment 3: screen ledger, IA and wireframes', slides: [['e01',['a3']],['e02',['ia']],'e03','e04','e05','e06','e07','e08','e09','e10','e11','e12','e13','e14'] },
  { n: '07', t: 'Flow 2 · Design foundations to prototype', s: 'Assignment 4: UI theme, design kit, dashboards and hi-fi prototype', slides: [['f01',['a4']],'f02','f03','f04','f05',['f06',['adm','ws']],['f07',['ia2']],'f08','f09','f10','f11'] }
];
const ARROW = '<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M4 10 10 4M5 4h5v5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const link = k => { const [t, kind, u] = L[k]; return `<a class="ad-link" href="${E(u)}" target="_blank" rel="noopener"><span>${E(kind)}</span>${E(t)}${ARROW}</a>`; };
const slide = item => {
  const [k, ls] = Array.isArray(item) ? item : [item, null]; const [w, hh, alt] = S[k];
  return `<figure class="ad-fig"><button type="button" class="ad-slide" data-k="${k}" aria-label="Open full size: ${E(alt)}"><img src="img/admin-${k}.webp" width="${w}" height="${hh}" alt="${E(alt)}" loading="lazy" decoding="async"></button>${ls ? `<figcaption class="ad-links">${ls.map(link).join('')}</figcaption>` : ''}</figure>`;
};

/* full-size viewer: fit to width, or actual size to read small text; arrows move between sections */
const ORDER = CH.flatMap(c => c.slides.map(s => Array.isArray(s) ? s[0] : s));
function viewer(k) {
  let i = ORDER.indexOf(k), big = false;
  const v = document.createElement('div'); v.className = 'ad-view';
  v.innerHTML = `<div class="ad-vbar" role="toolbar" aria-label="Viewer"><span class="ad-vt" aria-live="polite"></span>
    <button type="button" data-a="prev" aria-label="Previous section">‹</button><button type="button" data-a="next" aria-label="Next section">›</button>
    <button type="button" data-a="zoom" aria-pressed="false">Actual size</button><button type="button" data-a="close" aria-label="Close viewer">✕</button></div>
    <div class="ad-vscroll" tabindex="0"><img alt=""></div>`;
  v.setAttribute('role', 'dialog'); v.setAttribute('aria-modal', 'true'); v.setAttribute('aria-label', 'Section viewer');
  const img = v.querySelector('img'), sc = v.querySelector('.ad-vscroll'), zb = v.querySelector('[data-a=zoom]'), vt = v.querySelector('.ad-vt');
  const show = () => { const key = ORDER[i], [w, hh, alt] = S[key]; img.src = `img/admin-${key}.webp`; img.width = w; img.height = hh; img.alt = alt; vt.textContent = `${alt} · ${i + 1} of ${ORDER.length}`; sc.scrollTo(0, 0); };
  const zoom = (on, cx, cy) => {
    const r = img.getBoundingClientRect(), fx = cx == null ? .5 : (cx - r.left) / r.width, fy = cy == null ? 0 : (cy - r.top) / r.height;
    big = on; v.classList.toggle('big', big); zb.setAttribute('aria-pressed', big); zb.textContent = big ? 'Fit to screen' : 'Actual size';
    requestAnimationFrame(() => { sc.scrollLeft = fx * img.offsetWidth - sc.clientWidth / 2; sc.scrollTop = fy * img.offsetHeight - (cy == null ? 0 : sc.clientHeight / 2); });
  };
  const prev = document.activeElement;
  const close = () => { removeEventListener('keydown', key, true); v.remove(); if (prev && prev.focus) prev.focus(); };
  const key = e => {
    if (e.key === 'Escape') { e.stopPropagation(); close(); }
    else if (e.key === 'ArrowRight' && !big) { i = Math.min(ORDER.length - 1, i + 1); show(); }
    else if (e.key === 'ArrowLeft' && !big) { i = Math.max(0, i - 1); show(); }
  };
  v.addEventListener('click', e => {
    const a = e.target.closest('[data-a]'); if (!a) return;
    if (a.dataset.a === 'close') close();
    if (a.dataset.a === 'prev') { i = Math.max(0, i - 1); show(); }
    if (a.dataset.a === 'next') { i = Math.min(ORDER.length - 1, i + 1); show(); }
    if (a.dataset.a === 'zoom') zoom(!big);
  });
  img.addEventListener('click', e => zoom(!big, e.clientX, e.clientY));
  addEventListener('keydown', key, true);
  document.body.appendChild(v); show(); zb.focus();
}

function render(p) {
  const d = document.createElement('div'); d.className = 'ad';
  d.innerHTML = `<header class="ad-cover">
      <img class="ad-mark" src="img/logo-admin.svg" alt="" aria-hidden="true">
      <p class="ad-kick">UX case study · two Figma files, one project</p>
      <h3 class="ad-title">Institute Admin<span>From UX research to an interactive prototype</span></h3>
      <p class="ad-sub">A design institute’s offices pass every request, approval and record along by email, phone, WhatsApp and paper. I interviewed and shadowed the staff, mapped where work gets stuck, built the information architecture, then designed and tested the screens.</p>
      <div class="ad-meta"><span><b>Role</b>Solo UX designer</span><span><b>Methods</b>Interviews, shadowing, journeys, card sort, tree test</span><span><b>Output</b>IA, wireframes, design kit, hi-fi prototype</span><span><b>Tools</b>Figma, FigJam</span></div>
      <div class="ad-links ad-top">${link('a4')}${link('adm')}${link('ws')}</div>
      <p class="ad-tip">Each section below is the original slide from Figma. Tap any section to open it full size and read the small text.</p>
    </header>
    <nav class="ad-toc" aria-label="Chapters">${CH.map(c => `<button type="button" data-go="ad-ch${c.n}"><b>${c.n}</b><span>${E(c.t)}<small>${E(c.s)}</small></span></button>`).join('')}</nav>
    ${CH.map(c => `<section class="ad-ch" id="ad-ch${c.n}" aria-labelledby="ad-h${c.n}"><div class="ad-chhead"><span>${c.n}</span><h3 id="ad-h${c.n}">${E(c.t)}</h3><p>${E(c.s)}</p></div>${c.slides.map(slide).join('')}</section>`).join('')}
    <footer class="ad-end"><p>Thank you for reading.<span>${E(p.title)} · Mrunal Sonkusare</span></p><button type="button" class="ad-totop">Back to chapters ↑</button></footer>`;
  const go = id => { const el = d.querySelector('#' + id); if (el) el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); };
  d.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => go(b.dataset.go)));
  d.querySelector('.ad-totop').addEventListener('click', () => { const t = d.querySelector('.ad-toc'); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
  d.querySelectorAll('.ad-slide').forEach(b => b.addEventListener('click', () => viewer(b.dataset.k)));
  return d;
}
P.adminDeck = { render };
})();
