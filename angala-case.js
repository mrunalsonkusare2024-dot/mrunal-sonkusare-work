/* Angala brand guidelines: Mrunal's 16-page Illustrator deck, shown as the original slides.
   Tap a slide to open it full size; arrows move between slides. Uses the .ad viewer styles with Angala's colours. */
(() => {
'use strict';
const P = window.__planet; if (!P) return;
const E = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const W = 2400, H = 1350;
const ALT = {
  '01': 'Brand Guidelines cover with the Angala logo',
  '02': 'Coffee at the pace of the hills: positioning, audience and promise',
  '03': 'Personality: rooted, handmade, warm',
  '04': 'The main logo: the picker, and what each element means',
  '05': 'Wordmark and lockups',
  '06': 'Clear space',
  '07': 'Scalability and minimum sizes',
  '08': 'Colour palette: terracotta, espresso, cream and wordmark orange',
  '09': 'Typography',
  '10': 'Illustration style and icon set',
  '11': 'Label system',
  '12': 'Label wrap for the 500 g tin',
  '13': 'Tin and label dieline',
  '14': 'Outer box dieline and how it folds',
  '15': 'Three roasts, one system: tin mock-ups',
  '16': 'Closing slide'
};
const CH = [
  { n: '01', t: 'The brand', s: 'Positioning, audience, promise and personality', slides: ['01', '02', '03'] },
  { n: '02', t: 'The logo', s: 'The picker, wordmark, lockups, clear space and scale', slides: ['04', '05', '06', '07'] },
  { n: '03', t: 'Colour, type and illustration', s: 'Palette, type family and the icon set', slides: ['08', '09', '10'] },
  { n: '04', t: 'Packaging', s: 'Label system, tin wrap, dielines and the three roasts', slides: ['11', '12', '13', '14', '15', '16'] }
];
const ORDER = CH.flatMap(c => c.slides);
const src = k => `img/angala-${k}.webp`;
const slide = k => `<figure class="ad-fig"><button type="button" class="ad-slide" data-k="${k}" aria-label="Open full size: ${E(ALT[k])}"><img src="${src(k)}" width="${W}" height="${H}" alt="${E(ALT[k])}" loading="lazy" decoding="async"></button></figure>`;

function viewer(k) {
  let i = ORDER.indexOf(k), big = false;
  const v = document.createElement('div'); v.className = 'ad-view';
  v.innerHTML = `<div class="ad-vbar" role="toolbar" aria-label="Viewer"><span class="ad-vt" aria-live="polite"></span>
    <button type="button" data-a="prev" aria-label="Previous slide">‹</button><button type="button" data-a="next" aria-label="Next slide">›</button>
    <button type="button" data-a="zoom" aria-pressed="false">Actual size</button><button type="button" data-a="close" aria-label="Close viewer">✕</button></div>
    <div class="ad-vscroll" tabindex="0"><img alt=""></div>`;
  v.setAttribute('role', 'dialog'); v.setAttribute('aria-modal', 'true'); v.setAttribute('aria-label', 'Slide viewer');
  const img = v.querySelector('img'), sc = v.querySelector('.ad-vscroll'), zb = v.querySelector('[data-a=zoom]'), vt = v.querySelector('.ad-vt');
  const show = () => { const key = ORDER[i]; img.src = src(key); img.width = W; img.height = H; img.alt = ALT[key]; vt.textContent = `${ALT[key]} · ${i + 1} of ${ORDER.length}`; sc.scrollTo(0, 0); };
  const zoom = (on, cx, cy) => {
    const r = img.getBoundingClientRect(), fx = cx == null ? .5 : (cx - r.left) / r.width, fy = cy == null ? .5 : (cy - r.top) / r.height;
    big = on; v.classList.toggle('big', big); zb.setAttribute('aria-pressed', big); zb.textContent = big ? 'Fit to screen' : 'Actual size';
    requestAnimationFrame(() => { sc.scrollLeft = fx * img.offsetWidth - sc.clientWidth / 2; sc.scrollTop = fy * img.offsetHeight - sc.clientHeight / 2; });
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
  const d = document.createElement('div'); d.className = 'ad ag';
  d.innerHTML = `<header class="ad-cover ag-cover">
      <img class="ag-mark" src="img/angala-mark.webp" alt="" aria-hidden="true">
      <p class="ad-kick">Brand identity · packaging</p>
      <h3 class="ad-title">Angala<span>Coffee at the pace of the hills</span></h3>
      <p class="ad-sub">Brand guidelines for Angala, a specialty coffee roaster for curious drinkers who want to know where their cup comes from. The brand honours the pickers and the shade-grown hills behind every bean, and carries that story from the logo to the tin.</p>
      <div class="ad-meta"><span><b>Audience</b>Urban specialty-coffee drinkers, 25 to 40</span><span><b>Promise</b>Traceable single-estate coffee, small-batch roasted</span><span><b>Output</b>Logo, palette, type, icons, labels, dielines, mock-ups</span><span><b>Tool</b>Illustrator</span></div>
      <p class="ad-tip">Each slide below is the original page from the guidelines. Tap any slide to open it full size and read the small text.</p>
    </header>
    <nav class="ad-toc" aria-label="Chapters">${CH.map(c => `<button type="button" data-go="ag-ch${c.n}"><b>${c.n}</b><span>${E(c.t)}<small>${E(c.s)}</small></span></button>`).join('')}</nav>
    ${CH.map(c => `<section class="ad-ch" id="ag-ch${c.n}" aria-labelledby="ag-h${c.n}"><div class="ad-chhead"><span>${c.n}</span><h3 id="ag-h${c.n}">${E(c.t)}</h3><p>${E(c.s)}</p></div>${c.slides.map(slide).join('')}</section>`).join('')}
    <footer class="ad-end"><p>Thank you for reading.<span>${E(p.title)} · Mrunal Sonkusare</span></p><button type="button" class="ad-totop">Back to chapters ↑</button></footer>`;
  const go = id => { const el = d.querySelector('#' + id); if (el) el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); };
  d.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => go(b.dataset.go)));
  d.querySelector('.ad-totop').addEventListener('click', () => { const t = d.querySelector('.ad-toc'); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
  d.querySelectorAll('.ad-slide').forEach(b => b.addEventListener('click', () => viewer(b.dataset.k)));
  return d;
}
P.angalaDeck = { render };
})();
