/* Mrunal's house: the About room as one continuous, chaptered page.
   Hello → My desk → My journey → How I design (+ a day in the studio) → Toolkit → This or that → Ask me → Notes wall.
   Everything here comes from her résumé and her case studies. Edit the data blocks at the top to change the words. */
(() => {
'use strict';
const P = window.__planet; if (!P) return;

/* ---------- data: edit freely ---------- */
// "Currently" strip. Update these whenever they change.
const CURRENTLY = [
  ['Designing', 'This planet portfolio, and Institute Admin’s hi-fi prototype', '#E98BB2'],
  ['Learning', 'Graphic Design Masterclass, basics to advanced', '#F2B25A'],
  ['Reading', 'Other designers’ case studies, one a week', '#A9C79A']
];
const TOOLS = [['figma', 'Figma', 'Screens, prototypes, design systems'], ['illustrator', 'Illustrator', 'Logos, icons, illustration'], ['photoshop', 'Photoshop', 'Photo editing, mock-ups'], ['indesign', 'InDesign', 'Decks, brand books, print'], ['aftereffects', 'After Effects', 'Motion and animation'], ['canva', 'Canva', 'Quick social and marketing posts']];
const AI = [['chatgpt', 'ChatGPT', 'Brainstorming and first drafts'], ['claude', 'Claude', 'Research synthesis and writing'], ['perplexity', 'Perplexity', 'Quick research with sources'], ['gemini', 'Gemini', 'Ideas and visual references']];
// the desk: [key, title, text, optional button [label, studio, card index]]
const DESK = {
  window: ['Home: Nagpur', 'I’m from Nagpur, Maharashtra, and I study Communication Design at Symbiosis Institute of Design.'],
  laptop: ['My laptop lives in Figma', 'Most days it’s open on a case study. The two newest are Numa and Institute Admin.', ['Open Numa', 'uiux', 1]],
  sketch: ['Paper first', 'Before Figma, I sketch. My Institute Admin wireframes started as pencil drawings on paper.', ['See the wireframes', 'uiux', 2]],
  phones: ['Music on', 'Music is one of my favourite things, and it’s usually playing while I design.'],
  yarn: ['Crochet', 'Away from the screen, I crochet. One loop at a time, a bit like pushing pixels.'],
  books: ['Reading', 'Reading is how I slow down after a long design day.'],
  cert: ['Certificates', 'Complete Graphic Design Masterclass, Jitendra Pathak (2026), and Adobe Illustrator, Daniel Walter Scott (2025).'],
  globe: ['This little planet', 'I modelled this whole street in Blender, then wrapped it round a sphere. You’re standing on it.'],
  weights: ['Gym', 'The gym is part of my week. It keeps my head clear for the next design problem.']
};
// "This or that", each pick backed by a lesson from her own case studies
const TOT = [
  ['How should a menu item be named?', ['In the words users already say', 'With a clever brand name'], 0, 'In Institute Admin every label came from what staff said in interviews, so people find things without learning new words.'],
  ['You have a new sitemap. When do you test it?', ['With 3 people this week', 'With 20 people next month'], 0, 'Three testers were enough to show that one task failed for everyone, and I fixed it before drawing screens.'],
  ['What should a dashboard open on?', ['Today’s problems first', 'Every number we have'], 0, 'Office staff don’t need more data; they need to know what to act on right now.'],
  ['Styling a set of screens?', ['One theme, one component kit', 'Style each screen on its own'], 0, 'One theme and one set of components kept two flows consistent and saved a lot of rework.'],
  ['Short on time. What do you build first?', ['The tasks people do daily', 'Every feature, a little'], 0, 'I built the daily tasks first and left rare ones, like certificates, for later.']
];

// the "day in the studio" loop
// [when, title, caption, sky]: one day, as it really goes in her process
const DAY = [
  ['Morning', 'Stand-up meeting with myself', 'Three must-dos go on one sticky note. If a task doesn’t fit on the sticky note, it was never one task.', '#FFE1C9'],
  ['Late morning', 'Ask “why?” one more time', 'Interviews and shadowing. The best insight always shows up right after “okay, one last question”.', '#F1ECFF'],
  ['Noon', 'Ten bad sketches, on purpose', 'Paper is the cheapest place to be wrong. Version seven is usually where the good idea is hiding.', '#FFF4D6'],
  ['Afternoon', 'Figma, with named layers', 'Auto layout on, every layer named, nothing called “Frame 482”. Future me sends her thanks.', '#E7DCFF'],
  ['Evening', 'Watch someone get lost', 'I hand the prototype to someone new and sit on my hands. If they get lost, the design got lost first, so I fix it.', '#FBE3EE'],
  ['Night', 'From grey cube to tiny planet', 'Screens done, Blender open. Every world I build starts as Blender’s default grey cube, this planet included.', '#2A2350']
];

/* ---------- illustrations (original, house colours) ---------- */
const INK = '#16130F', S = `stroke="${INK}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"`;
const JOURNEY_ART = {
  home: `<rect x="0" y="104" width="200" height="36" fill="#E3D8FF"/><path d="M20 104V62l22-16 22 16v42M86 104V40h36v64M140 104V70l20-14 20 14v34" fill="#fff" ${S}/><path d="M98 52h12M98 64h12M98 76h12M36 80h12v24H36M154 82h12v12h-12z" ${S} fill="none"/><circle cx="160" cy="26" r="15" fill="#F7A33C" ${S}/><path d="M160 11c3-7 10-7 12-4-4 3-8 4-12 4z" fill="#5E8A55" stroke="${INK}" stroke-width="2"/>`,
  school: `<rect x="0" y="110" width="200" height="30" fill="#E3D8FF"/><path d="M40 110V64h120v46" fill="#fff" ${S}/><path d="M30 64 100 34l70 30z" fill="#CDBDF2" ${S}/><path d="M60 72v38M84 72v38M116 72v38M140 72v38" ${S}/><path d="M70 20 100 8l30 12-30 12z" fill="${INK}"/><path d="M118 24v12" ${S}/><circle cx="118" cy="38" r="3" fill="#F2B25A"/>`,
  studio: `<rect x="0" y="110" width="200" height="30" fill="#E3D8FF"/><rect x="38" y="30" width="124" height="78" rx="8" fill="#fff" ${S}/><path d="M26 110h148" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><rect x="52" y="42" width="40" height="54" rx="4" fill="#E98BB2"/><circle cx="72" cy="60" r="9" fill="#FFF8EC"/><path d="M58 86h28" stroke="#FFF8EC" stroke-width="3"/><path d="M104 46h44M104 58h34M104 70h40" ${S}/><rect x="104" y="82" width="26" height="12" rx="6" fill="#F2B25A"/>`,
  brand: `<rect x="0" y="110" width="200" height="30" fill="#E3D8FF"/><rect x="26" y="30" width="62" height="78" rx="6" fill="${INK}"/><circle cx="57" cy="62" r="16" fill="none" stroke="#F2B25A" stroke-width="3"/><path d="M50 64h14" stroke="#F2B25A" stroke-width="3"/><path d="M40 94h34" stroke="#FFF8EC" stroke-width="2.4"/><g stroke="${INK}" stroke-width="2.2"><rect x="104" y="36" width="28" height="28" rx="6" fill="#E98BB2"/><rect x="138" y="36" width="28" height="28" rx="6" fill="#F2B25A"/><rect x="104" y="70" width="28" height="28" rx="6" fill="#CDBDF2"/><rect x="138" y="70" width="28" height="28" rx="6" fill="#FFF8EC"/></g>`,
  research: `<rect x="0" y="110" width="200" height="30" fill="#E3D8FF"/><path d="M22 30h70a8 8 0 0 1 8 8v28a8 8 0 0 1-8 8H48l-14 12V74H22a8 8 0 0 1-8-8V38a8 8 0 0 1 8-8z" fill="#fff" ${S}/><path d="M28 46h50M28 58h34" ${S}/><g stroke="${INK}" stroke-width="2.2"><rect x="112" y="24" width="30" height="30" fill="#FFE58F" transform="rotate(-6 127 39)"/><rect x="150" y="30" width="30" height="30" fill="#FFC6DD" transform="rotate(5 165 45)"/><rect x="130" y="66" width="30" height="30" fill="#DCCFFF" transform="rotate(-3 145 81)"/></g>`,
  certs: `<rect x="0" y="110" width="200" height="30" fill="#E3D8FF"/><rect x="34" y="28" width="92" height="66" rx="4" fill="#fff" ${S}/><path d="M48 46h64M48 58h46M48 70h54" ${S}/><circle cx="140" cy="84" r="20" fill="#F2B25A" ${S}/><path d="M130 100l-6 22 16-8 16 8-6-22" fill="#E98BB2" ${S}/><path d="M133 84l5 5 9-10" fill="none" ${S}/>`,
  planet: `<rect x="0" y="0" width="200" height="140" fill="#2A2350"/><circle cx="34" cy="26" r="2" fill="#FFF8EC"/><circle cx="168" cy="20" r="2.5" fill="#FFF8EC"/><circle cx="150" cy="120" r="2" fill="#FFF8EC"/><circle cx="100" cy="82" r="44" fill="#A9C79A" ${S}/><path d="M80 40l8-14 8 14zM120 44h14v-12h-14zM58 74h12v-12H58zM132 92h14v12h-14z" fill="#F2B25A" stroke="${INK}" stroke-width="2"/><path d="M64 96c22 10 50 10 72 0" fill="none" stroke="#5E8A55" stroke-width="3"/><circle cx="104" cy="70" r="5" fill="#E98BB2" stroke="${INK}" stroke-width="2"/>`
};
// off-screen life: detailed illustrations + a line each (keys match RESUME.interests)
const OFF = {
  Crochet: ['The only grid system that also keeps me warm. Granny squares taught me spacing before Figma did.', `<rect width="240" height="160" fill="#FBE3EE"/><path d="M28 150h184" stroke="${INK}" stroke-width="2.4"/><path d="M40 150l8-46h88l8 46z" fill="#E9C9A0" ${S}/><path d="M50 116h84M46 132h92" stroke="#B98E5E" stroke-width="2"/><circle cx="72" cy="96" r="20" fill="#E98BB2" ${S}/><path d="M56 88c10 2 22 12 28 24M60 106c6-12 16-20 28-22" stroke="${INK}" stroke-width="1.6" fill="none"/><circle cx="110" cy="98" r="16" fill="#CDBDF2" ${S}/><path d="M98 92c8 2 16 10 20 18" stroke="${INK}" stroke-width="1.6" fill="none"/><g transform="rotate(-6 176 88)"><rect x="146" y="58" width="60" height="60" rx="4" fill="#FFE58F" ${S}/><rect x="158" y="70" width="36" height="36" fill="#E98BB2" ${S}/><rect x="168" y="80" width="16" height="16" fill="#6E54B5" ${S}/></g><path d="M150 132l52-40" stroke="#F2B25A" stroke-width="4" stroke-linecap="round"/><path d="M202 92c4-4 8-2 6 2" stroke="${INK}" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M92 98c30 30 40 40 58 34" stroke="#E98BB2" stroke-width="2" fill="none" stroke-dasharray="4 3"/>`],
  Reading: ['Good books, better words. Reading quietly makes my UX copy shorter and kinder.', `<rect width="240" height="160" fill="#FFF4D6"/><path d="M20 150h200" stroke="${INK}" stroke-width="2.4"/><rect x="34" y="128" width="76" height="22" fill="#6E54B5" ${S}/><rect x="40" y="108" width="68" height="20" fill="#E98BB2" ${S}/><rect x="30" y="88" width="80" height="20" fill="#A9C79A" ${S}/><path d="M46 96h40M52 116h30M48 138h40" stroke="#FFF8EC" stroke-width="2.4"/><path d="M120 146c20-10 40-10 50-2 10-8 30-8 50 2V86c-20-10-40-10-50-2-10-8-30-8-50 2z" fill="#fff" ${S}/><path d="M170 84v60" ${S}/><path d="M130 98c10-4 22-4 32 0M130 110c10-4 22-4 32 0M130 122c10-4 22-4 32 0M178 98c10-4 22-4 32 0M178 110c10-4 22-4 32 0" stroke="#B9AEC9" stroke-width="2"/><path d="M196 84v22l6-5 6 5V84" fill="#F2B25A" ${S}/><path d="M60 88V44M60 44c-14 0-24 10-24 24h48c0-14-10-24-24-24z" fill="#FFE58F" ${S}/><path d="M52 68l-8 14M68 68l8 14" stroke="#F2B25A" stroke-width="2" stroke-dasharray="3 3"/>`],
  Gym: ['Progressive overload for muscles, progressive disclosure for interfaces. Same idea, different weights.', `<rect width="240" height="160" fill="#E2F3E6"/><path d="M20 150h200" stroke="${INK}" stroke-width="2.4"/><rect x="26" y="136" width="120" height="14" rx="7" fill="#CDBDF2" ${S}/><path d="M56 104h70" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><rect x="38" y="86" width="16" height="36" rx="4" fill="#6E54B5" ${S}/><rect x="128" y="86" width="16" height="36" rx="4" fill="#6E54B5" ${S}/><rect x="30" y="92" width="10" height="24" rx="3" fill="#E98BB2" ${S}/><rect x="142" y="92" width="10" height="24" rx="3" fill="#E98BB2" ${S}/><rect x="170" y="70" width="30" height="78" rx="10" fill="#9FE7E6" ${S}/><rect x="176" y="58" width="18" height="14" rx="3" fill="#16130F"/><path d="M170 96h30" stroke="${INK}" stroke-width="2"/><path d="M90 40l6 12 13 2-10 9 3 13-12-7-12 7 3-13-10-9 13-2z" fill="#F2B25A" ${S}/><path d="M206 128c8-2 14 4 12 12" stroke="#5E8A55" stroke-width="2.4" fill="none" stroke-linecap="round"/>`],
  Music: ['Every project gets its own playlist. Research gets the calm one, deadlines get the fast one.', `<rect width="240" height="160" fill="#F1ECFF"/><circle cx="84" cy="88" r="50" fill="#16130F"/><circle cx="84" cy="88" r="38" fill="none" stroke="#4A4458" stroke-width="2"/><circle cx="84" cy="88" r="26" fill="none" stroke="#4A4458" stroke-width="2"/><circle cx="84" cy="88" r="14" fill="#E98BB2"/><circle cx="84" cy="88" r="3" fill="#FFF8EC"/><path d="M140 40l20 62" stroke="#B9AEC9" stroke-width="4" stroke-linecap="round"/><circle cx="140" cy="40" r="6" fill="#B9AEC9" ${S}/><path d="M156 128c0-40 60-40 60 0" fill="none" stroke="${INK}" stroke-width="6"/><rect x="146" y="118" width="20" height="30" rx="8" fill="#F2B25A" ${S}/><rect x="206" y="118" width="20" height="30" rx="8" fill="#F2B25A" ${S}/><path d="M176 40v28M176 40l16-4v26" ${S} fill="none"/><circle cx="172" cy="70" r="5" fill="${INK}"/><circle cx="188" cy="64" r="5" fill="${INK}"/><path d="M208 30v20" ${S}/><circle cx="204" cy="52" r="5" fill="${INK}"/>`],
  Designing: ['Yes, even off screen. Menus, posters and shop signboards get quietly redesigned in my head.', `<rect width="240" height="160" fill="#FFE1C9"/><path d="M20 150h200" stroke="${INK}" stroke-width="2.4"/><rect x="30" y="40" width="100" height="108" rx="6" fill="#fff" ${S}/><rect x="42" y="52" width="76" height="40" rx="4" fill="#E3D8FF"/><path d="M42 104h60M42 116h44M42 128h52" stroke="#B9AEC9" stroke-width="3" stroke-linecap="round"/><path d="M58 64l14 14 20-20" stroke="#6E54B5" stroke-width="3" fill="none" stroke-linecap="round"/><g ${S}><rect x="146" y="44" width="30" height="40" rx="4" fill="#E98BB2"/><rect x="170" y="52" width="30" height="40" rx="4" fill="#F2B25A" transform="rotate(8 185 72)"/><rect x="190" y="62" width="30" height="40" rx="4" fill="#A9C79A" transform="rotate(16 205 82)"/></g><path d="M150 140l50-34 8 10-50 34z" fill="#6E54B5" ${S}/><path d="M150 140l-6 10 12-2" fill="#FFF8EC" ${S}/><text x="146" y="30" font-family="Caveat,cursive" font-weight="700" font-size="20" fill="#C2457E">kerning?!</text>`]
};
const hs = (k, label, body, cx, cy) => `<g class="hs" data-k="${k}" tabindex="0" role="button" aria-label="${label}">${body}<circle class="hs-dot" cx="${cx}" cy="${cy}" r="9"/></g>`;
const DESK_SVG = `<svg class="dk-svg" viewBox="0 0 800 440" aria-label="Mrunal’s desk. Tap an object to learn about her.">
<defs><linearGradient id="dkSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFC9A8"/><stop offset="1" stop-color="#FBE3EE"/></linearGradient></defs>
<rect width="800" height="440" fill="#F5F0FF"/><rect y="360" width="800" height="80" fill="#E3D8FF"/>
${hs('window', 'Window: home', `<rect x="56" y="36" width="200" height="150" rx="10" fill="url(#dkSky)" ${S}/><circle cx="196" cy="140" r="26" fill="#F7A33C"/><path d="M56 150c40-18 80-10 118 0s60 6 82-4v40H56z" fill="#E98BB2" opacity=".55"/><path d="M156 36v150M56 111h200" ${S}/>`, 76, 56)}
<path d="M470 168h290" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
${hs('books', 'Books: reading', `<rect x="486" y="104" width="22" height="64" fill="#CDBDF2" ${S}/><rect x="508" y="96" width="18" height="72" fill="#E98BB2" ${S}/><rect x="526" y="110" width="24" height="58" fill="#F2B25A" ${S}/><path d="M552 168l18-58 18 6-18 52z" fill="#A9C79A" ${S}/>`, 516, 88)}
${hs('cert', 'Certificate frame', `<rect x="610" y="58" width="70" height="56" rx="4" fill="#fff" ${S}/><path d="M622 74h46M622 86h30" ${S}/><circle cx="664" cy="100" r="8" fill="#F2B25A" ${S}/>`, 645, 46)}
${hs('globe', 'Little planet', `<circle cx="722" cy="134" r="28" fill="#A9C79A" ${S}/><path d="M708 112l6-10 6 10zM728 106h10v10h-10zM700 136h8v8h-8z" fill="#F2B25A" stroke="${INK}" stroke-width="1.8"/><path d="M698 146c14 8 34 8 48 0" fill="none" stroke="#5E8A55" stroke-width="2.4"/>`, 748, 104)}
<path d="M40 300h720" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M60 300v120M740 300v120" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
${hs('sketch', 'Sketchbook', `<path d="M96 292l12-46 120 10-10 46z" fill="#FFF8EC" ${S}/><path d="M118 262l86 7M114 274l60 5M112 286l70 6" stroke="#B9AEC9" stroke-width="2"/><path d="M200 246l40-20 6 8-40 22z" fill="#F2B25A" ${S}/>`, 112, 238)}
${hs('laptop', 'Laptop', `<rect x="300" y="168" width="200" height="128" rx="10" fill="#2A2350" ${S}/><rect x="312" y="180" width="176" height="104" rx="4" fill="#FFFCF6"/><rect x="322" y="190" width="44" height="84" rx="4" fill="#E3D8FF"/><rect x="374" y="190" width="44" height="84" rx="4" fill="#FBE3EE"/><rect x="426" y="190" width="52" height="40" rx="4" fill="#FFE1C9"/><path d="M432 244h40M432 256h28" stroke="#CDBDF2" stroke-width="5" stroke-linecap="round"/><path d="M280 298h240l-14-6H294z" fill="#CDBDF2" ${S}/>`, 400, 156)}
${hs('phones', 'Headphones', `<path d="M548 284c0-34 60-34 60 0" fill="none" stroke="${INK}" stroke-width="5"/><rect x="540" y="276" width="16" height="22" rx="6" fill="#E98BB2" ${S}/><rect x="600" y="276" width="16" height="22" rx="6" fill="#E98BB2" ${S}/>`, 578, 244)}
${hs('yarn', 'Yarn and crochet hook', `<circle cx="680" cy="276" r="22" fill="#E98BB2" ${S}/><path d="M662 266c12 4 24 16 30 28M666 288c8-14 20-24 30-26" stroke="${INK}" stroke-width="1.8" fill="none"/><path d="M700 292l44-56" stroke="#F2B25A" stroke-width="4" stroke-linecap="round"/><path d="M744 236l4-6" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`, 712, 246)}
${hs('weights', 'Dumbbells', `<path d="M150 396h60" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><rect x="136" y="382" width="18" height="28" rx="4" fill="#6E54B5" ${S}/><rect x="206" y="382" width="18" height="28" rx="4" fill="#6E54B5" ${S}/>`, 180, 370)}
</svg>`;
const DAY_SVG = `<svg class="day-svg" viewBox="0 0 640 300" role="img" aria-label="An illustrated loop of a working day">
<rect class="day-sky" width="640" height="300"/>
<g class="day-sun"><circle cx="540" cy="70" r="30" fill="#F7A33C"/></g><g class="day-moon"><circle cx="540" cy="70" r="26" fill="#FFF8EC"/><circle cx="552" cy="62" r="24" fill="#2A2350"/><circle cx="120" cy="50" r="2.5" fill="#FFF8EC"/><circle cx="300" cy="34" r="2" fill="#FFF8EC"/><circle cx="420" cy="90" r="2" fill="#FFF8EC"/></g>
<path d="M-20 300c80-60 600-60 680 0z" fill="#A9C79A" stroke="${INK}" stroke-width="2.4"/>
<g class="sc" data-i="0"><rect x="150" y="190" width="340" height="14" rx="4" fill="#E9C9A0" ${S}/><g class="bob"><rect x="218" y="66" width="214" height="156" fill="#FFE58F" transform="rotate(-3 320 145)" ${S}/><text x="238" y="100" font-size="24" font-family="Caveat,cursive" font-weight="700" fill="#16130F" transform="rotate(-3 320 145)">Today’s 3:</text><g transform="rotate(-3 320 145)" font-size="19"><rect x="238" y="120" width="14" height="14" rx="3" fill="#fff" ${S}/><path d="M241 127l3 3 6-7" stroke="#2F9E5B" stroke-width="3" fill="none" stroke-linecap="round"/><text x="260" y="134" font-size="19" font-family="Caveat,cursive" font-weight="700" fill="#16130F">interview 2 people</text><rect x="238" y="148" width="14" height="14" rx="3" fill="#fff" ${S}/><text x="260" y="162" font-size="19" font-family="Caveat,cursive" font-weight="700" fill="#16130F">sketch the flow</text><rect x="238" y="176" width="14" height="14" rx="3" fill="#fff" ${S}/><text x="260" y="190" font-size="19" font-family="Caveat,cursive" font-weight="700" fill="#16130F">test with 3</text></g></g><path d="M480 190c-4-30 6-48 22-58M490 160c-14-6-22-18-22-30 14 4 22 14 22 30zM496 146c10-12 22-16 34-12-6 12-18 16-34 12z" fill="#A9C79A" ${S}/><rect x="470" y="186" width="40" height="22" rx="4" fill="#E98BB2" ${S}/></g>
<g class="sc" data-i="1"><path d="M92 84h180a14 14 0 0 1 14 14v40a14 14 0 0 1-14 14h-106l-26 22v-22h-48a14 14 0 0 1-14-14V98a14 14 0 0 1 14-14z" fill="#fff" ${S}/><text x="108" y="128" font-size="30" font-family="Caveat,cursive" font-weight="700" fill="#6E54B5">But… why?</text><path d="M570 66H316a14 14 0 0 0-14 14v58a14 14 0 0 0 14 14h130l28 22v-22h96a14 14 0 0 0 14-14V80a14 14 0 0 0-14-14z" fill="#FFE58F" ${S}/><text x="320" y="102" font-size="20" font-family="Caveat,cursive" font-weight="700" fill="#16130F">Because the files are</text><text x="320" y="130" font-size="20" font-family="Caveat,cursive" font-weight="700" fill="#16130F">on paper, in 3 rooms!</text><g class="bob"><rect x="250" y="176" width="140" height="70" rx="6" fill="#FFFCF6" ${S}/><path d="M268 196h80M268 212h60M268 228h90" stroke="#B9AEC9" stroke-width="3" stroke-linecap="round"/><text x="356" y="216" font-size="30" font-family="Caveat,cursive" font-weight="700" fill="#D2493F">!</text></g></g>
<g class="sc" data-i="2"><path d="M180 240l14-150 260 18-14 150z" fill="#FFFCF6" ${S}/><g fill="none" stroke="#B9AEC9" stroke-width="2.4" stroke-linejoin="round"><path d="M212 120l60 4-4 50-60-4z"/><path d="M290 126l60 4-4 50-60-4z"/></g><path class="draw" d="M220 196l66 4-4 34-66-4zM304 202l120 8-3 30-120-8z" fill="none" stroke="#6E54B5" stroke-width="3" stroke-dasharray="400" stroke-linejoin="round"/><text x="370" y="128" font-size="24" font-family="Caveat,cursive" font-weight="700" fill="#C2457E">v7 ✓</text><path d="M122 230l6-18 14-4 12 8 8-6 6 14-6 14-14 4-10-6-12 2z" fill="#fff" ${S}/><path d="M132 216l8 10 10-6M128 236l12-6 8 8" stroke="#B9AEC9" stroke-width="1.6" fill="none"/><path d="M494 238l4-14 12-4 8 6 8-2 2 12-8 10-12 2-8-6z" fill="#fff" ${S}/><path d="M502 228l8 8 8-6" stroke="#B9AEC9" stroke-width="1.6" fill="none"/><text x="60" y="70" font-size="20" font-family="Caveat,cursive" font-weight="700" fill="#5C5466">v1 to v6: thank you for your service</text><g class="pencil"><path d="M426 236l56-46 12 12-56 46z" fill="#F2B25A" ${S}/><path d="M426 236l-8 18 18-8" fill="#FFF8EC" ${S}/></g></g>
<g class="sc" data-i="3"><rect x="150" y="70" width="340" height="180" rx="12" fill="#2A2350" ${S}/><rect x="164" y="84" width="312" height="152" rx="4" fill="#FFFCF6"/><rect x="164" y="84" width="84" height="152" fill="#F1ECFF"/><g font-family="Inter,sans-serif" font-size="9" fill="#16130F"><text x="172" y="102">▾ Dashboard</text><text x="180" y="120">▸ Alert banner</text><text x="180" y="136">▸ Number cards</text><text x="180" y="152">▸ Slot grid</text><text x="180" y="168">▸ Follow-up table</text></g><rect class="pop p1" x="262" y="98" width="62" height="124" rx="6" fill="#E3D8FF"/><rect class="pop p2" x="334" y="98" width="62" height="124" rx="6" fill="#FBE3EE"/><rect class="pop p3" x="406" y="98" width="58" height="60" rx="6" fill="#FFE1C9"/><g class="pop p3"><rect x="406" y="166" width="58" height="22" rx="11" fill="#16130F"/><text x="414" y="181" font-family="Inter,sans-serif" font-size="9" fill="#fff">Auto layout ✓</text></g><path d="M130 254h380l-18-6H148z" fill="#CDBDF2" ${S}/></g>
<g class="sc" data-i="4"><rect x="170" y="80" width="250" height="160" rx="12" fill="#fff" ${S}/><rect x="186" y="96" width="70" height="128" rx="6" fill="#F1ECFF"/><rect x="268" y="96" width="136" height="30" rx="6" fill="#E3D8FF"/><rect x="268" y="134" width="136" height="90" rx="6" fill="#FBE3EE"/><path class="cursor" d="M380 190l0 30 8-8 6 14 6-3-6-13h12z" fill="#16130F"/><g class="bob"><rect x="438" y="88" width="120" height="96" fill="#FFC6DD" transform="rotate(4 498 136)" ${S}/><text x="450" y="118" font-size="20" font-family="Caveat,cursive" font-weight="700" fill="#16130F" transform="rotate(4 498 136)">got lost here</text><text x="450" y="146" font-size="20" font-family="Caveat,cursive" font-weight="700" fill="#16130F" transform="rotate(4 498 136)">→ rename it!</text></g><circle cx="120" cy="150" r="30" fill="#fff" ${S}/><path d="M120 132v18l12 8M112 112h16M120 112v8" ${S} fill="none"/></g>
<g class="sc" data-i="5"><rect x="170" y="70" width="300" height="180" rx="12" fill="#14102C" stroke="#FFF8EC" stroke-width="2.4"/><g class="cube"><path d="M250 150l40-20 40 20-40 20z" fill="#BDBDBD" stroke="#FFF8EC" stroke-width="2"/><path d="M250 150v44l40 20v-44z" fill="#8E8E8E" stroke="#FFF8EC" stroke-width="2"/><path d="M330 150v44l-40 20v-44z" fill="#A6A6A6" stroke="#FFF8EC" stroke-width="2"/></g><text x="342" y="168" font-size="30" font-family="Caveat,cursive" font-weight="700" fill="#F2B25A">→</text><g class="spin"><circle cx="410" cy="164" r="40" fill="#A9C79A" stroke="#FFF8EC" stroke-width="2.4"/><path d="M394 130l6-10 6 10zM418 126h10v10h-10zM380 160h8v8h-8z" fill="#F2B25A"/><path d="M378 176c18 10 44 10 62 0" fill="none" stroke="#5E8A55" stroke-width="3"/></g><path d="M150 254h340l-18-6H168z" fill="#CDBDF2" stroke="#FFF8EC" stroke-width="2.4"/></g>
</svg>`;

/* ---------- helpers ---------- */
const E = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ic = d => `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const head = (n, id, k, t, lead) => `<header class="ab-sh"><span class="ab-n" aria-hidden="true">${n}</span><div><p class="ab-k">${E(k)}</p><h3 id="${id}-h">${E(t)}</h3>${lead ? `<p class="ab-lead">${E(lead)}</p>` : ''}</div></header>`;
const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const CHAPTERS = [['ab-hello', 'Hello'], ['ab-desk', 'My desk'], ['ab-journey', 'Journey'], ['ab-how', 'How I design'], ['ab-tools', 'Toolkit'], ['ab-tot', 'This or that'], ['ab-ask', 'Ask me'], ['ab-wall', 'Notes']];

function build(x) {
  const { RESUME: R, CONTACT: C, DPROC: D } = x;
  const exp = R.experience, edu = R.education[0];
  const journey = [
    ['home', 'Where I’m from', 'Nagpur, Maharashtra', 'Home base. I speak English, Hindi and Marathi.'],
    ['school', edu[2], 'Design school', `${edu[0]}, at ${edu[1]}.`],
    ['studio', exp[1][2], `${exp[1][0]} · ${exp[1][1].split(' · ')[0]}`, exp[1][3]],
    ['certs', '2025 – 2026', 'Two certificates', R.certs.map(c => `${c[0]} (${c[1]}, ${c[2]})`).join(' · ')],
    ['brand', exp[0][2], `${exp[0][0]} · ${exp[0][1].split(' · ')[0]}`, exp[0][3]],
    ['research', '2026', 'Research to prototype', 'UX case studies with interviews, shadowing, information architecture, testing and hi-fi prototypes.', [['Read Numa', 1], ['Read Institute Admin', 2]]],
    ['planet', 'Now', 'This little planet', 'Built in Blender and code. Every building is one side of my work.']
  ];
  const el = document.createElement('div'); el.className = 'ab';
  el.innerHTML = `
  <nav class="ab-nav" aria-label="About chapters">${CHAPTERS.map(([id, t]) => `<a href="#${id}" data-id="${id}">${E(t)}</a>`).join('')}</nav>
  <div class="ab-page">
  <section class="ab-s ab-hello" id="ab-hello" aria-label="Hello">
    <div class="hl-photo"><svg class="hl-ring" viewBox="0 0 220 220" aria-hidden="true"><defs><path id="abRing" d="M110 110m-96 0a96 96 0 1 1 192 0a96 96 0 1 1-192 0"/></defs><text><textPath href="#abRing">UI/UX DESIGN · BRANDING · MOTION · 3D · RESEARCH · </textPath></text></svg>
      <img src="img/mrunal.webp" width="480" height="480" alt="Mrunal Sonkusare, smiling, on a terrace at night with city lights behind her"><span class="hl-hi" aria-hidden="true">Hi!</span></div>
    <div class="hl-txt">
      <p class="ab-k">Welcome to my house</p>
      <h3 class="hl-name">I’m Mrunal Sonkusare.</h3>
      <p class="hl-role">${E(R.role)} · ${E(R.place)}</p>
      <p class="hl-bio"></p>
      <div class="hl-cta"><button class="xpri" data-cv>Download CV (PDF)</button><button class="xsec" data-all>See all my work</button><button class="xsec" data-read hidden>Read it to me</button></div>
      <ul class="hl-contact"><li><a href="mailto:${E(C.email)}">${ic('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>')}${E(C.email)}</a></li><li><a href="tel:${E(C.phone.replace(/\s/g, ''))}">${ic('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>')}${E(C.phone)}</a></li></ul>
    </div>
    <div class="hl-now"><p class="hl-nowk"><span class="live" aria-hidden="true"></span>Currently</p>${CURRENTLY.map(([k, v, c]) => `<div style="--c:${c}"><b>${E(k)}</b><span>${E(v)}</span></div>`).join('')}</div>
  </section>

  <section class="ab-s" id="ab-desk" aria-labelledby="ab-desk-h">
    ${head('01', 'ab-desk', 'My desk', 'Tap around my desk', 'Every object here says something about me. Tap one, or use Tab and Enter.')}
    <div class="dk"><div class="dk-art">${DESK_SVG}</div><div class="dk-card" aria-live="polite"><p class="dk-k">Pick something on the desk</p><h4>Hello there</h4><p>Start with the laptop, or the yarn if you want to know what I do when I’m not designing.</p><div class="dk-go"></div></div></div>
  </section>

  <section class="ab-s" id="ab-journey" aria-labelledby="ab-journey-h">
    ${head('02', 'ab-journey', 'My journey', 'From Nagpur to this little planet', 'My education and work so far, in order.')}
    <ol class="jr">${journey.map(([art, when, t, d, go], i) => `<li class="jr-i"><div class="jr-art"><svg viewBox="0 0 200 140" aria-hidden="true"><rect width="200" height="140" fill="#F5F0FF"/>${JOURNEY_ART[art]}</svg></div><div class="jr-txt"><span class="jr-when">${E(when)}</span><b>${E(t)}</b><p>${E(d)}</p>${go ? `<div class="jr-go">${go.map(([l, c]) => `<button class="xsec" data-case="${c}">${E(l)} →</button>`).join('')}</div>` : ''}</div><span class="jr-dot" aria-hidden="true">${i + 1}</span></li>`).join('')}</ol>
  </section>

  <section class="ab-s" id="ab-how" aria-labelledby="ab-how-h">
    ${head('03', 'ab-how', 'How I design', D.head, D.lede)}
    <ol class="dp-steps">${D.stages.map(([n, t, d, ex, icn], i) => `<li data-i="${i}"><div class="dp-top"><span class="dp-ic">${ic(icn)}</span><span class="dp-n">0${i + 1}</span></div><b>${E(n)}</b><em>${E(t)}</em><p>${E(d)}</p><p class="dp-ex"><span>In practice</span>${E(ex)}</p></li>`).join('')}</ol>
    <div class="day"><div class="day-head"><div><p class="ab-k">A day in the studio</p><h4>One real day, start to finish</h4></div><button class="xsec day-play" aria-pressed="true">Pause</button></div>
      <div class="day-stage">${DAY_SVG}</div><p class="day-cap" aria-live="polite"></p>
      <ol class="day-steps">${DAY.map(([w, t], i) => `<li><button type="button" data-i="${i}"><span>${E(w)}</span>${E(t)}</button></li>`).join('')}</ol></div>
    <div class="dp-bring">${D.bring.map(([t, d]) => `<div><b>${E(t)}</b><span>${E(d)}</span></div>`).join('')}</div>
  </section>

  <section class="ab-s" id="ab-tools" aria-labelledby="ab-tools-h">
    ${head('04', 'ab-tools', 'Toolkit', 'The tools I reach for', 'Design tools for making, AI tools for thinking faster.')}
    <h4 class="tk-h">Design tools</h4><ul class="tk">${TOOLS.map(([k, n, d]) => `<li><img src="img/tool-${k}.png" width="160" height="160" alt=""><b>${E(n)}</b><span>${E(d)}</span></li>`).join('')}</ul>
    <h4 class="tk-h">AI tools I use</h4><ul class="tk tk-ai">${AI.map(([k, n, d]) => `<li><img src="img/tool-${k}.png" width="160" height="160" alt=""><b>${E(n)}</b><span>${E(d)}</span></li>`).join('')}</ul>
    <h4 class="tk-h tk-gap">Off screen</h4><ul class="os">${R.interests.filter(t => OFF[t]).map(t => `<li><svg viewBox="0 0 240 160" aria-hidden="true">${OFF[t][1]}</svg><div><b>${E(t)}</b><p>${E(OFF[t][0])}</p></div></li>`).join('')}</ul>
    <div class="tk-more"><div><h4 class="tk-h">Languages</h4><ul class="chips">${R.languages.map(t => `<li>${E(t)}</li>`).join('')}</ul></div></div>
  </section>

  <section class="ab-s" id="ab-tot" aria-labelledby="ab-tot-h">
    ${head('05', 'ab-tot', 'This or that', 'Would you design it like me?', 'Five quick design choices. Pick one, then see which I’d pick and why.')}
    <div class="tot" aria-live="polite"></div>
  </section>

  <section class="ab-s" id="ab-ask" aria-labelledby="ab-ask-h">
    ${head('06', 'ab-ask', 'Ask me', 'Ask my avatar anything', 'My avatar answers from my résumé and case studies. If it doesn’t know, it will say so.')}
    <div class="ask"><div class="ask-log" aria-live="polite"><div class="msg me"><p>Hi! Ask me about my work, my tools or how I design.</p></div></div>
      <div class="ask-sug">${['What tools do you use?', 'Tell me about Numa', 'How do you start a project?', 'What did you do at Madhuram?'].map(q => `<button type="button">${E(q)}</button>`).join('')}</div>
      <form class="ask-f"><label class="sr" for="ask-in">Your question</label><input id="ask-in" maxlength="200" autocomplete="off" placeholder="Type a question…"><button class="xpri" type="submit">Ask</button></form></div>
  </section>

  <section class="ab-s ab-wall" id="ab-wall" aria-labelledby="ab-wall-h">
    ${head('07', 'ab-wall', 'Notes wall', 'Leave me a note', 'Say hi, suggest something I could do better, or ask me anything. Your note gets pinned here and on the board outside the café.')}
    <div class="wall-grid">
      <form class="wall-form" style="--nc:${x.NOTE_KINDS[0][2]}">
        <fieldset><legend>What kind of note?</legend>${x.NOTE_KINDS.map(([k, l, c], i) => `<label class="wk"><input type="radio" name="k" value="${k}"${i ? '' : ' checked'}><span>${E(l)}</span></label>`).join('')}</fieldset>
        <label class="wf-t"><span>Your note</span><textarea name="t" maxlength="120" rows="4" required placeholder="Write something kind, curious or honest…"></textarea></label>
        <label class="wf-n"><span>Your name <i>(optional)</i></span><input name="n" maxlength="40" autocomplete="name"></label>
        <div class="wf-foot"><span class="wf-c">0/120</span><button class="xpri" type="submit">Pin it to the wall</button></div><p class="wf-msg" role="status"></p>
      </form>
      <div class="wall-notes"></div>
    </div>
    <div class="ab-pass2"><div><b>Your passport</b><span>${x.stamps.size} of ${x.STUDIOS.length} studios visited</span></div><div class="pstamps big">${x.STUDIOS.map(s => x.stampSVG(s, x.stamps.has(s.id), true)).join('')}</div></div>
    <button class="xsec" data-wall hidden>Leave me a note</button>
  </section>
  </div>`;

  /* hello */
  const intro = R.bio + ' This little planet is my portfolio: every building is one side of my work.';
  el.querySelector('.hl-bio').textContent = intro;
  el.querySelector('[data-cv]').addEventListener('click', x.downloadCV);
  el.querySelector('[data-all]').addEventListener('click', x.openAllWork);
  const read = el.querySelector('[data-read]'); let tts = null;
  x.capUse('tts').then(t => { tts = t; if (t) read.hidden = false; });
  read.addEventListener('click', async () => {
    if (!tts) return; if (read.dataset.on) { tts.stop(); return; }
    read.dataset.on = '1'; read.textContent = 'Stop reading';
    try { await tts.speak(intro + ' ' + D.head + ' ' + D.lede, { voice: 'airy' }); } catch (e) {}
    delete read.dataset.on; read.textContent = 'Read it to me';
  });
  const openCase = i => P.openCase && P.openCase('uiux', i);
  el.querySelectorAll('[data-case]').forEach(b => b.addEventListener('click', () => openCase(+b.dataset.case)));

  /* chapter nav: smooth scroll inside the room and highlight the chapter in view */
  const room = document.getElementById('room');
  el.querySelectorAll('.ab-nav a').forEach(a => a.addEventListener('click', e => { e.preventDefault(); const t = el.querySelector('#' + a.dataset.id); if (t) t.scrollIntoView({ behavior: reduce() ? 'auto' : 'smooth', block: 'start' }); }));
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) el.querySelectorAll('.ab-nav a').forEach(a => a.classList.toggle('on', a.dataset.id === en.target.id)); }), { root: room, rootMargin: '-30% 0px -60% 0px' });
    el.querySelectorAll('.ab-s').forEach(s => io.observe(s));
  }

  /* desk */
  const card = el.querySelector('.dk-card');
  const pick = g => {
    const k = g.dataset.k, [t, d, go] = DESK[k];
    el.querySelectorAll('.hs').forEach(h => h.classList.toggle('on', h === g)); g.classList.add('seen');
    card.querySelector('.dk-k').textContent = `${el.querySelectorAll('.hs.seen').length} of ${Object.keys(DESK).length} found`;
    card.querySelector('h4').textContent = t; card.querySelector('p:not(.dk-k)').textContent = d;
    const gb = card.querySelector('.dk-go'); gb.innerHTML = '';
    if (go) { const b = document.createElement('button'); b.className = 'xsec'; b.textContent = go[0] + ' →'; b.addEventListener('click', () => openCase(go[2])); gb.appendChild(b); }
    x.sfx('click');
  };
  el.querySelectorAll('.hs').forEach(g => {
    g.addEventListener('click', () => pick(g));
    g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(g); } });
  });

  /* a day in the studio */
  const day = el.querySelector('.day'), play = day.querySelector('.day-play'); let di = 0, timer = null;
  const showDay = i => { di = i; day.querySelector('.day-cap').textContent = DAY[i][2]; day.style.setProperty('--sky', DAY[i][3]); day.classList.toggle('night', i === DAY.length - 1);
    day.querySelectorAll('.sc').forEach(s => s.classList.toggle('on', +s.dataset.i === i));
    day.querySelectorAll('.day-steps button').forEach(b => b.setAttribute('aria-current', +b.dataset.i === i ? 'step' : 'false')); };
  const run = on => { clearInterval(timer); timer = null; play.setAttribute('aria-pressed', on); play.textContent = on ? 'Pause' : 'Play';
    if (on) timer = setInterval(() => { if (!el.isConnected) return clearInterval(timer); showDay((di + 1) % DAY.length); }, 5200); };
  play.addEventListener('click', () => run(!timer));
  day.querySelectorAll('.day-steps button').forEach(b => b.addEventListener('click', () => { run(false); showDay(+b.dataset.i); }));
  showDay(0); run(!reduce());

  /* this or that */
  const tot = el.querySelector('.tot'); let ti = 0, score = 0;
  const round = () => {
    if (ti >= TOT.length) {
      tot.innerHTML = `<div class="tot-end"><p class="tot-score">${score}/${TOT.length}</p><b>${score >= 4 ? 'We’d make a great team.' : score >= 2 ? 'Not bad! We’d have good debates.' : 'Opposites attract. Tell me why on the notes wall!'}</b><button class="xsec" type="button">Play again</button></div>`;
      tot.querySelector('button').addEventListener('click', () => { ti = 0; score = 0; round(); }); return;
    }
    const [q, opts, mine, why] = TOT[ti];
    tot.innerHTML = `<div class="tot-bar"><span>Question ${ti + 1} of ${TOT.length}</span><span>${score} matched</span></div><p class="tot-q">${E(q)}</p><div class="tot-opts">${opts.map((o, i) => `<button type="button" data-i="${i}"><span>${i ? 'B' : 'A'}</span>${E(o)}</button>`).join('<em aria-hidden="true">or</em>')}</div><div class="tot-res" hidden></div>`;
    tot.querySelectorAll('.tot-opts button').forEach(b => b.addEventListener('click', () => {
      const i = +b.dataset.i, hit = i === mine; if (hit) score++;
      tot.querySelectorAll('.tot-opts button').forEach(o => { o.disabled = true; o.classList.toggle('mine', +o.dataset.i === mine); o.classList.toggle('you', o === b); });
      const r = tot.querySelector('.tot-res'); r.hidden = false;
      r.innerHTML = `<b>${hit ? 'Same as me!' : 'I’d pick the other one.'}</b><p>${E(why)}</p><button class="xpri" type="button">${ti + 1 < TOT.length ? 'Next' : 'See my score'}</button>`;
      r.querySelector('button').addEventListener('click', () => { ti++; round(); }); r.querySelector('button').focus(); x.sfx(hit ? 'chime' : 'click');
    }));
  };
  round();

  /* ask my avatar */
  const log = el.querySelector('.ask-log'), form = el.querySelector('.ask-f'), inp = form.querySelector('input'); let busy = false, sample, history = [];
  x.capUse('sample').then(s => { sample = s; });
  const FACTS = `Name: Mrunal Sonkusare. ${R.role}, from ${R.place}. Bio: ${R.bio}
Education: ${R.education.map(e => e.join(', ')).join('; ')}.
Experience: ${R.experience.map(e => e.join(', ')).join(' | ')}.
Certifications: ${R.certs.map(c => c.join(', ')).join('; ')}.
Design tools: ${TOOLS.map(t => t[1] + ' (' + t[2] + ')').join(', ')}. AI tools: ${AI.map(t => t[1] + ' (' + t[2] + ')').join(', ')}. Also Blender for 3D.
Interests: ${R.interests.join(', ')}. Languages: ${R.languages.join(', ')}. Contact: ${C.email}.
How she designs: ${D.head} ${D.lede} Stages: ${D.stages.map(s => s[0] + ': ' + s[2] + ' Example: ' + s[3]).join(' ')}
Projects (UI/UX studio): Sattva Wellness Spa (calm booking website for an Ayurvedic spa, 2025); Numa: Where Your Salary Goes (2026 fintech app that tells you each morning how much you can safely spend after EMIs, card bills, SIPs and savings; surveys, 6 interviews, personas, card sorting, tree testing with 5 people, 44 low-fi wireframes); Institute Admin (2026 UX case study: interviewed and shadowed 5 office staff at a design institute, journeys, personas, task harvest, content inventory, sitemap tested with 3 people, revised sitemap, wireframes, UI theme, design kit, dashboards and a hi-fi prototype for Admissions and Workshop & VDS); Bee & Turtle Play School (nursery school website with a four-step admission flow, 2025). Graphic Design studio: Crumbel Bakery Café (complete brand guideline: logo, colours, type, illustrations, mascots, carried into an ordering app); Angala Coffee (2026 brand guidelines in Illustrator for a specialty coffee roaster that honours the pickers and hills behind every bean: picker logo in an arch, wordmark and lockups, terracotta/espresso/cream palette, type, icon set, label system, 500 g tin wrap, tin and outer box dielines, mock-ups of three roasts). She also built this 3D planet portfolio in Blender.`;
  const SYS = `You are the friendly avatar of designer Mrunal Sonkusare on her 3D portfolio website. Answer the visitor in first person as Mrunal, warmly and briefly (2–4 sentences, plain text, no markdown). Use ONLY these facts. If the answer is not in the facts, say you don't know that yet and suggest leaving a note on the notes wall. Never invent projects, clients, dates, numbers or opinions.\nFACTS:\n${FACTS}`;
  const local = q => { const t = q.toLowerCase();
    if (/tool|software|figma|adobe|ai\b|chatgpt|claude/.test(t)) return `I design in ${TOOLS.map(x => x[1]).join(', ')}, and I use ${AI.map(x => x[1]).join(', ')} to think faster.`;
    if (/numa|finance|money/.test(t)) return 'Numa is a money app that tells you each morning how much you can safely spend after EMIs, card bills, SIPs and savings. I ran surveys and interviews, card sorting and tree testing, then drew 44 wireframes.';
    if (/admin|institute/.test(t)) return 'For Institute Admin I interviewed and shadowed five office staff, mapped where work gets stuck, rebuilt the sitemap, tested it, and designed a hi-fi prototype.';
    if (/angala|coffee/.test(t)) return 'Angala is a specialty coffee brand I made guidelines for: a coffee picker under a hill sunrise as the logo, a terracotta, espresso and cream palette, an icon set, labels, a 500 g tin wrap, dielines and three roasts. It’s in the Graphic Design studio.';
    if (/brand|graphic|crumbel|logo/.test(t)) return 'In Graphic Design you’ll find two brand guidelines: Crumbel, a cosy bakery café with its own mascots, and Angala, a specialty coffee roaster with packaging and dielines.';
    if (/start|process|approach|design/.test(t)) return D.head + ' ' + D.lede;
    if (/madhuram|bigtop|work|job|experience/.test(t)) return R.experience.map(e => `${e[0]} at ${e[1]} (${e[2]}): ${e[3]}`).join(' ');
    if (/study|college|school|education/.test(t)) return `I study ${R.education[0][0]} at ${R.education[0][1]}.`;
    if (/contact|email|reach|hire/.test(t)) return `Email me at ${C.email}, or leave a note on the notes wall below.`;
    if (/hobb|free time|crochet|fun/.test(t)) return `Off screen I enjoy ${R.interests.join(', ').toLowerCase()}.`;
    return 'I don’t know that one yet. Leave me a note on the notes wall and I’ll answer you myself!'; };
  const bubble = (who, text) => { const d = document.createElement('div'); d.className = 'msg ' + who; const p = document.createElement('p'); p.textContent = text; d.appendChild(p); log.appendChild(d); log.scrollTop = log.scrollHeight; return p; };
  const ask = async q => {
    q = q.trim().slice(0, 200); if (!q || busy) return; busy = true; form.querySelector('button').disabled = true;
    bubble('you', q); const out = bubble('me', 'Thinking…');
    history.push({ role: 'user', content: q }); history = history.slice(-6);
    let text = '';
    if (sample) {
      try { const msgs = [{ role: 'user', content: SYS }, { role: 'assistant', content: 'Understood. I will answer as Mrunal, using only those facts.' }, ...history];
        const r = await sample(msgs, { modelTier: 'quick', cache: false, onText: ({ text: t }) => { out.textContent = t; log.scrollTop = log.scrollHeight; } }); text = (r && r.text) || ''; }
      catch (e) { if (e && e.code === 'not_granted') sample = null; text = e && e.code === 'rate_limited' ? 'I’m answering a lot of questions right now. Try again in a minute!' : ''; }
    }
    if (!text) text = local(q);
    out.textContent = text; history.push({ role: 'assistant', content: text });
    busy = false; form.querySelector('button').disabled = false;
  };
  form.addEventListener('submit', e => { e.preventDefault(); const q = inp.value; inp.value = ''; ask(q); });
  el.querySelectorAll('.ask-sug button').forEach(b => b.addEventListener('click', () => ask(b.textContent)));
  return el;
}
P.aboutPage = build;
})();
