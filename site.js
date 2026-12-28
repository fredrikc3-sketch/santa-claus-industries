/* Santa Claus Industries: shared shell and night-sky engine. Vanilla JS, no network, works from file://.
   Pages that read the storyline also load story.js (window.SCI_STORY) and site-pages.js. */
(() => {
'use strict';
const root = document.documentElement;
root.classList.add('js');
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const rand = (a, b) => a + Math.random() * (b - a);
const pick = a => a[(Math.random() * a.length) | 0];
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const NS = 'http://www.w3.org/2000/svg';
const svgEl = (tag, attrs = {}, parent) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; };
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const mqNarrow = matchMedia('(max-width: 900px)');
const page = document.body.dataset.page || 'legacy';
/* animation plays unless the visitor has pressed pause */
const MOTION_KEY = 'sci-motion';
const motionPaused = (() => { try { return localStorage.getItem(MOTION_KEY) === 'off'; } catch (e) { return false; } })();
const S = { motion: !motionPaused, sound: false, w: innerWidth, h: innerHeight, dpr: 1, px: 0, py: 0, tx: 0, ty: 0, mx: -999, my: -999, q: 1, scrollY: 0, heroVisible: true, hdr: 64 };
const hooks = [], resizeHooks = [], motionOffHooks = [];

let live = $('#announce');
function announce(msg) { if (!live) return; live.textContent = ''; setTimeout(() => { live.textContent = msg; }, 40); }
const centerOf = el => { const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, r }; };

/* ================================================================ shell: header, footer, backgrounds */
const NAV = [
  { href: 'story.html', label: 'Story', also: ['chapter.html'] },
  { href: 'capabilities.html', label: 'Capabilities' },
  { href: 'videos.html', label: 'Videos' },
  { href: 'presentation.html', label: 'Presentation' },
  { href: 'character.html', label: 'Crew' },
  { href: 'products.html', label: 'Products' },
  { href: 'whats-new.html', label: "What's new" },
  { group: 'Behind the scenes', items: [
    { href: 'processes.html', label: 'Processes', note: 'How the work connects' },
    { href: 'roadmap.html', label: 'Roadmap', note: 'The build, phase by phase' },
    { href: 'architecture.html', label: 'Architecture', note: 'The shape of the solution' },
    { href: 'baseline.html', label: 'Environment baseline', note: 'Where the build starts' },
    { href: 'day-zero-baseline.html', label: 'Day Zero', note: 'The first assessment' },
    { href: 'implementation.html', label: 'Implementation', note: 'Progress and evidence' },
    { href: 'finance-foundation.html', label: 'Finance foundation', note: 'Ledger, accounts and dimensions' },
    { href: 'organization-and-products.html', label: 'Organization and products', note: 'Crew, tax, items and sites' },
    { href: 'stock-and-production.html', label: 'Stock and production', note: 'Partners, stock and recipes' },
    { href: 'production-and-sales.html', label: 'Production and sales', note: 'Orders, invoices and cash' },
    { href: 'quality.html', label: 'Quality', note: 'Tests, holds and release' },
    { href: 'warehouse.html', label: 'Warehouse', note: 'Put-away, picking and loading' },
    { href: 'planning.html', label: 'Planning', note: 'Forecast and master plan' },
    { href: 'close.html', label: 'Period close', note: 'Inventory close setup and run' },
    { href: 'projects.html', label: 'Projects', note: 'Project Christmas and consulting' },
    { href: 'assets.html', label: 'Sleigh and assets', note: 'Depreciation and maintenance' },
    { href: 'transportation.html', label: 'Transportation', note: 'Carrier for sleigh runs' },
    { href: 'shopfloor.html', label: 'Shop floor', note: 'Jobs at the workshop terminal' },
    { href: 'reconciliation.html', label: 'Reconciliation', note: 'Books checked against detail' },
    { href: 'operations-overview.html', label: 'Operations overview', note: 'Toys, truffles, wrapping and sleigh' },
    { href: 'lean-and-capacity.html', label: 'Lean and capacity', note: 'Kanban, levelling and benches' },
    { href: 'sourcing.html', label: 'Sourcing and agents', note: 'Suppliers, quotes and email agent' },
    { href: 'security.html', label: 'Security and users', note: 'Roles, duties and approvals' },
    { href: 'acquisition.html', label: 'Acquisition', note: 'Fjøsnissen AS and the group' },
    { href: 'platform.html', label: 'Data and platform', note: 'Data management and tools' },
    { href: 'films.html', label: 'The films', note: 'Deep episodes and openers' },
    { href: 'finance-build-log.html', label: 'Build log', note: 'Step by step, repeatable' },
    { href: 'opening-data.html', label: 'Opening data', note: 'The connected opening plan' }
  ] }
];
const here = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
const isHere = it => it.href.toLowerCase() === here || (it.also || []).includes(here);

function buildShell() {
  document.body.classList.toggle('calm', page !== 'home');
  if (!$('.sky-bg')) { const d = document.createElement('div'); d.className = 'sky-bg'; d.setAttribute('aria-hidden', 'true'); document.body.prepend(d); }
  ['aurora', 'sky'].forEach(id => { if (!$('#' + id)) { const c = document.createElement('canvas'); c.id = id; c.setAttribute('aria-hidden', 'true'); document.body.insertBefore(c, $('.sky-bg').nextSibling); } });
  if (!$('#fore')) { const c = document.createElement('canvas'); c.id = 'fore'; c.setAttribute('aria-hidden', 'true'); document.body.appendChild(c); }
  if (!$('#announce')) { const d = document.createElement('div'); d.id = 'announce'; d.className = 'sr-only'; d.setAttribute('aria-live', 'polite'); document.body.appendChild(d); }
  live = $('#announce');
  const main = $('main'); if (main && !main.id) main.id = 'main';
  if (!$('.skip')) { const a = document.createElement('a'); a.className = 'skip'; a.href = '#main'; a.textContent = 'Skip to content'; document.body.prepend(a); }

  let hdr = $('[data-site-header]');
  if (!hdr) { hdr = document.createElement('header'); hdr.className = 'site-header'; hdr.setAttribute('data-site-header', ''); document.body.insertBefore(hdr, $('.skip').nextSibling); }
  hdr.classList.add('site-header'); hdr.id = 'site-header';
  const link = it => `<a href="${it.href}"${isHere(it) ? ' aria-current="page"' : ''}>${it.label}</a>`;
  const navHtml = NAV.map(n => n.group
    ? `<div class="grp${n.items.some(isHere) ? ' cur' : ''}"><button type="button" aria-expanded="false" aria-haspopup="true">${n.group}</button><div class="sub">${n.items.map(it => `<a href="${it.href}"${isHere(it) ? ' aria-current="page"' : ''}>${it.label}${it.note ? `<small>${it.note}</small>` : ''}</a>`).join('')}</div></div>`
    : link(n)).join('');
  hdr.innerHTML = `<div class="hdr-in"><a class="brand" href="index.html" aria-label="Santa Claus Industries, home"><svg viewBox="0 0 40 40" aria-hidden="true"><g fill="none" stroke="#ffe08a" stroke-width="2.6" stroke-linecap="round"><path d="M20 4v32M6.1 12l27.8 16M6.1 28l27.8-16"/><path d="M15 7l5 4 5-4M15 33l5-4 5 4M4 17.5l6.4 1.6-1.6 6.4M36 22.5l-6.4-1.6 1.6-6.4M4 22.5l6.4-1.6-1.6-6.4M36 17.5l-6.4 1.6 1.6 6.4"/></g></svg><span>Santa Claus Industries</span></a>
    <nav id="nav" class="nav" aria-label="Main navigation">${navHtml}</nav>
    <div class="tools"><div class="music" id="music"><button id="btn-music" class="tool snd" type="button" aria-pressed="false" aria-label="Play music" title="Play music"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V6l10-2v12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="6.5" cy="18" r="2.6" fill="currentColor"/><circle cx="16.5" cy="16" r="2.6" fill="currentColor"/></svg></button><button id="btn-music-more" class="tool more" type="button" aria-expanded="false" aria-controls="music-pop" aria-label="Music options" title="Music options"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button><div id="music-pop" class="music-pop" hidden><p class="mp-title">Santa’s Supply Chain, instrumental</p><div class="mp-tracks" role="radiogroup" aria-label="Track"><label><input type="radio" name="mtrack" value="instrumental"> Instrumental</label><label><input type="radio" name="mtrack" value="song"> The song</label></div><label class="mp-vol">Volume<input type="range" id="mp-vol" min="0" max="1" step=".01" value=".5" aria-label="Music volume"></label><button class="mp-mute" type="button" aria-pressed="false">Mute</button><p class="mp-note">Music plays while you explore. It pauses while a video or Santa speaks.</p></div></div><button id="btn-motion" class="tool mot" type="button" aria-pressed="false" aria-label="Pause motion" title="Pause motion"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="ico-pause" d="M8 5v14M16 5v14" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path class="ico-play" d="M8 5l11 7-11 7z" fill="currentColor"/></svg></button></div>
    <button class="menu-btn" id="menu-btn" type="button" aria-expanded="false" aria-controls="nav" aria-label="Menu"><span class="menu-ico" aria-hidden="true"></span></button></div>`;

  const nav = $('#nav'), mb = $('#menu-btn');
  mb.addEventListener('click', () => { const o = nav.classList.toggle('open'); mb.setAttribute('aria-expanded', String(o)); });
  $$('.grp > button', nav).forEach(b => b.addEventListener('click', e => { e.stopPropagation(); const g = b.parentElement, o = !g.classList.contains('open'); $$('.grp', nav).forEach(x => { x.classList.remove('open'); $('button', x).setAttribute('aria-expanded', 'false'); }); g.classList.toggle('open', o); b.setAttribute('aria-expanded', String(o)); }));
  document.addEventListener('click', e => { if (!e.target.closest('.grp')) $$('.grp', nav).forEach(x => { x.classList.remove('open'); $('button', x).setAttribute('aria-expanded', 'false'); }); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { nav.classList.remove('open'); mb.setAttribute('aria-expanded', 'false'); $$('.grp', nav).forEach(x => x.classList.remove('open')); hideTip(); } });
  nav.addEventListener('click', e => { if (e.target.closest('a')) { nav.classList.remove('open'); mb.setAttribute('aria-expanded', 'false'); } });

  if (!$('.site-footer')) {
    const f = document.createElement('footer'); f.className = 'site-footer'; f.setAttribute('data-site-footer', '');
    const links = NAV.filter(n => !n.group).map(n => `<li><a href="${n.href}">${n.label}</a></li>`).join('');
    const back = NAV.find(n => n.group).items.map(n => `<li><a href="${n.href}">${n.label}</a></li>`).join('');
    f.innerHTML = `<div class="wrap"><div class="foot-grid"><div><div class="foot-brand">Santa Claus Industries</div><p class="foot-note">A story world for exploring Dynamics 365 Finance and Operations through one worldwide business. The pages under Behind the scenes record how it is being built.</p></div><div><h4>Explore</h4><ul>${links}<li><a href="index.html">Home</a></li></ul></div><div><h4>Behind the scenes</h4><ul class="foot-cols">${back}</ul></div></div><p class="foot-bottom">Santa Claus Industries. Made with wonder.</p></div>`;
    document.body.appendChild(f);
  }
  const bar = hdr; const onS = () => { S.scrollY = scrollY; bar.classList.toggle('solid', scrollY > 24); };
  addEventListener('scroll', onS, { passive: true }); onS();
}

/* ================================================================ sprites, canvases, particles */
const spr = {};
function makeSprite(size, draw) { const c = document.createElement('canvas'); c.width = c.height = size; draw(c.getContext('2d'), size); return c; }
function buildSprites() {
  const glow = (r, g, b) => makeSprite(32, (x, s) => { const gr = x.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2); gr.addColorStop(0, `rgba(${r},${g},${b},1)`); gr.addColorStop(.35, `rgba(${r},${g},${b},.5)`); gr.addColorStop(1, `rgba(${r},${g},${b},0)`); x.fillStyle = gr; x.fillRect(0, 0, s, s); });
  spr.dot = glow(255, 255, 255); spr.gold = glow(255, 214, 110); spr.pink = glow(255, 140, 200); spr.red = glow(255, 80, 90);
  spr.flake = makeSprite(24, (x, s) => { const gr = x.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.55, 'rgba(255,255,255,.85)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, s, s); });
  spr.blur = makeSprite(64, (x, s) => { const gr = x.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2); gr.addColorStop(0, 'rgba(255,255,255,.95)'); gr.addColorStop(.4, 'rgba(235,242,255,.55)'); gr.addColorStop(1, 'rgba(235,242,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, s, s); });
  const star = color => makeSprite(48, (x, s) => { x.translate(s / 2, s / 2); x.fillStyle = color; x.shadowColor = color; x.shadowBlur = 7; x.beginPath(); const R = s * .42, r = s * .1; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 - Math.PI / 2, rad = i % 2 ? r : R; x.lineTo(Math.cos(a) * rad, Math.sin(a) * rad); } x.closePath(); x.fill(); });
  spr.starGold = star('#ffe08a'); spr.starWhite = star('#ffffff'); spr.starPink = star('#ff9bd0');
  spr.heart = makeSprite(48, (x, s) => { x.translate(s / 2, s / 2 + 3); x.fillStyle = '#ff5a78'; x.beginPath(); x.moveTo(0, s * .26); x.bezierCurveTo(-s * .52, -s * .02, -s * .3, -s * .4, 0, -s * .14); x.bezierCurveTo(s * .3, -s * .4, s * .52, -s * .02, 0, s * .26); x.fill(); });
  spr.check = makeSprite(48, (x, s) => { x.translate(s / 2, s / 2); x.strokeStyle = '#6dffb0'; x.lineWidth = s * .16; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); x.moveTo(-s * .28, 0); x.lineTo(-s * .08, s * .22); x.lineTo(s * .3, -s * .24); x.stroke(); });
  spr.snowflake = makeSprite(48, (x, s) => { x.translate(s / 2, s / 2); x.strokeStyle = '#eaf4ff'; x.lineWidth = 2.4; x.lineCap = 'round'; for (let i = 0; i < 3; i++) { x.rotate(Math.PI / 3); x.beginPath(); x.moveTo(0, -s * .4); x.lineTo(0, s * .4); x.moveTo(-s * .1, -s * .26); x.lineTo(0, -s * .16); x.lineTo(s * .1, -s * .26); x.moveTo(-s * .1, s * .26); x.lineTo(0, s * .16); x.lineTo(s * .1, s * .26); x.stroke(); } });
  spr.gear = makeSprite(48, (x, s) => { x.translate(s / 2, s / 2); x.fillStyle = '#ffd25a'; x.beginPath(); for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, r = i % 2 ? s * .3 : s * .42; x.lineTo(Math.cos(a) * r, Math.sin(a) * r); } x.closePath(); x.fill(); x.fillStyle = '#1b1f4d'; x.beginPath(); x.arc(0, 0, s * .12, 0, 6.3); x.fill(); });
}

let cvS, cvF, cvA, ctxS, ctxF, ctxA;
let stars = [], shooting = [], snow = { far: [], mid: [], near: [] };
const parts = [];
const maxParts = () => Math.round(300 * S.q);
const calmK = () => (document.body.classList.contains('calm') ? .55 : 1);

function buildStars() {
  const n = Math.round(clamp(S.w * S.h / 5600, 80, 380) * S.q);
  stars = Array.from({ length: n }, () => { const big = Math.random() < .05; return { x: Math.random() * S.w, y: Math.random() * S.h, r: big ? rand(4, 7) : rand(.6, 1.6), ph: rand(0, 6.28), sp: rand(.6, 2), big, tint: pick(['#ffffff', '#dbe6ff', '#fff3d0', '#cfe4ff']), warm: Math.random() < .4, d: rand(.2, 1) }; });
}
function buildSnow() {
  const k = clamp(S.w * S.h / (1440 * 900), .45, 1.3) * S.q * calmK();
  const mk = (n, r0, r1, v0, v1, sw) => Array.from({ length: Math.round(n * k) }, () => ({ x: rand(0, S.w), y: rand(0, S.h), r: rand(r0, r1), vy: rand(v0, v1), ph: rand(0, 6.28), sw: rand(sw * .5, sw), vx: 0 }));
  snow.far = mk(90, .9, 1.8, 14, 26, 10); snow.mid = mk(50, 1.9, 3.4, 30, 52, 16); snow.near = mk(14, 6, 10, 70, 110, 26);
}
function resize() {
  S.w = innerWidth; S.h = innerHeight; S.dpr = Math.min(devicePixelRatio || 1, 1.5);
  cvS.width = Math.round(S.w * S.dpr); cvS.height = Math.round(S.h * S.dpr); cvF.width = Math.round(S.w * S.dpr); cvF.height = Math.round(S.h * S.dpr);
  cvA.width = Math.ceil(S.w / 6); cvA.height = Math.ceil(S.h * .6 / 6);
  buildStars(); buildSnow(); resizeHooks.forEach(f => f());
  if (!S.motion) renderStatic();
}
const ribbons = [
  { c: [70, 245, 170], base: .3, h: .52, a: .6, f1: 1.3, s1: .22, f2: 2.6, s2: .35, f3: 1.7, s3: .27, f4: 5, s4: .9, p: 0 },
  { c: [60, 200, 235], base: .22, h: .46, a: .5, f1: 1.1, s1: .17, f2: 3.1, s2: .3, f3: 1.3, s3: .2, f4: 6, s4: 1.1, p: 2 },
  { c: [160, 110, 255], base: .26, h: .5, a: .5, f1: 1.6, s1: .19, f2: 2.2, s2: .4, f3: 2, s3: .24, f4: 4, s4: .8, p: 4 },
  { c: [255, 120, 190], base: .36, h: .34, a: .3, f1: 1.0, s1: .26, f2: 3.4, s2: .28, f3: 1.5, s3: .3, f4: 7, s4: 1.3, p: 1 }
];
function drawAurora(t) {
  const c = ctxA, W = cvA.width, H = cvA.height;
  c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H); c.globalCompositeOperation = 'lighter';
  const T = t * .001;
  for (const r of ribbons) {
    const [R, G, B] = r.c, gr = c.createLinearGradient(0, 0, 0, 100);
    gr.addColorStop(0, `rgba(${R},${G},${B},0)`); gr.addColorStop(.55, `rgba(${R},${G},${B},.24)`); gr.addColorStop(.9, `rgba(${R},${G},${B},.95)`); gr.addColorStop(1, `rgba(${R},${G},${B},0)`);
    c.fillStyle = gr;
    for (let x = 0; x < W; x += 1) {
      const u = x / W;
      const y0 = H * (r.base + .1 * Math.sin(u * r.f1 * 6.283 + T * r.s1 + r.p) + .05 * Math.sin(u * r.f2 * 6.283 - T * r.s2));
      const h = H * r.h * (.65 + .35 * Math.sin(u * r.f3 * 6.283 + T * r.s3 + r.p));
      c.globalAlpha = r.a * (.55 + .45 * Math.sin(u * r.f4 * 6.283 + T * r.s4));
      c.setTransform(1, 0, 0, h / 100, 0, y0 - h * .1); c.fillRect(x, 0, 1.4, 100);
    }
  }
  c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
}
function updateSnow(list, k, dt, t) {
  const wind = S.px * 36 * k;
  for (const f of list) {
    f.y += f.vy * dt; f.x += (wind + Math.sin(t * .0007 + f.ph) * f.sw * .6 + f.vx) * dt; f.vx *= 1 - 1.6 * dt;
    if (k > .5 && S.mx > -900) { const dx = f.x - S.mx, dy = f.y - S.my, d2 = dx * dx + dy * dy; if (d2 < 12100) { const d = Math.sqrt(d2) || 1, push = (1 - d / 110) * 380; f.vx += dx / d * push * dt; f.y += dy / d * push * dt * .3; } }
    if (f.y > S.h + 12) { f.y = -12; f.x = rand(0, S.w); }
    if (f.x < -20) f.x = S.w + 20; else if (f.x > S.w + 20) f.x = -20;
  }
}
const drawFlakes = (c, list, sprite, alpha) => { c.globalAlpha = alpha; for (const f of list) c.drawImage(sprite, f.x - f.r, f.y - f.r, f.r * 2, f.r * 2); };
function drawSky(t, dt, animate = true) {
  const c = ctxS; c.setTransform(S.dpr, 0, 0, S.dpr, 0, 0); c.clearRect(0, 0, S.w, S.h);
  const ox = -S.px * 7, oy = -S.py * 4;
  for (const s of stars) {
    const a = animate ? .55 + .45 * Math.sin(t * .001 * s.sp + s.ph) : .8, x = s.x + ox * s.d, y = s.y + oy * s.d;
    if (s.big) { c.globalAlpha = a * .9; const z = s.r * 1.6; c.drawImage(s.warm ? spr.starGold : spr.starWhite, x - z, y - z, z * 2, z * 2); }
    else { c.globalAlpha = a * .9; c.fillStyle = s.tint; c.fillRect(x, y, s.r * 1.4, s.r * 1.4); }
  }
  if (animate) {
    if (!shooting.length && Math.random() < dt / 14) { const fl = Math.random() < .5; shooting.push({ x: fl ? rand(0, S.w * .5) : rand(S.w * .5, S.w), y: rand(0, S.h * .3), vx: (fl ? 1 : -1) * rand(500, 800), vy: rand(220, 380), life: 1 }); }
    for (let i = shooting.length - 1; i >= 0; i--) {
      const s = shooting[i]; s.life -= dt * .9; s.x += s.vx * dt; s.y += s.vy * dt;
      if (s.life <= 0) { shooting.splice(i, 1); continue; }
      const len = 140, n = Math.hypot(s.vx, s.vy), nx = s.vx / n, ny = s.vy / n, gr = c.createLinearGradient(s.x, s.y, s.x - nx * len, s.y - ny * len);
      gr.addColorStop(0, 'rgba(255,255,255,.9)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); c.globalAlpha = Math.min(1, s.life * 2); c.strokeStyle = gr; c.lineWidth = 2; c.beginPath(); c.moveTo(s.x, s.y); c.lineTo(s.x - nx * len, s.y - ny * len); c.stroke();
    }
    updateSnow(snow.far, .4, dt, t); updateSnow(snow.mid, .8, dt, t);
  }
  drawFlakes(c, snow.far, spr.flake, .5); drawFlakes(c, snow.mid, spr.flake, .7); c.globalAlpha = 1;
}
function drawParts(c, dt) {
  let i = parts.length;
  while (i--) {
    const p = parts[i]; p.life -= dt;
    if (p.life <= 0) { parts[i] = parts[parts.length - 1]; parts.pop(); continue; }
    const dr = 1 - p.drag * dt; p.vx *= dr; p.vy = p.vy * dr + p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt;
    const k = p.life / p.max;
    c.globalAlpha = Math.min(1, k * 2.4) * (p.tw ? .6 + .4 * Math.sin(p.life * 22) : 1); c.globalCompositeOperation = p.add ? 'lighter' : 'source-over';
    if (p.col) { c.save(); c.translate(p.x, p.y); c.rotate(p.rot); c.scale(1, Math.cos(p.rot * 2.3)); c.fillStyle = p.col; c.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * .66); c.restore(); }
    else { const s = p.size * (p.shrink ? .35 + .65 * k : 1); if (p.rot) { c.save(); c.translate(p.x, p.y); c.rotate(p.rot); c.drawImage(p.spr, -s / 2, -s / 2, s, s); c.restore(); } else c.drawImage(p.spr, p.x - s / 2, p.y - s / 2, s, s); }
  }
  c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1;
}
function drawFore(t, dt, animate = true) {
  const c = ctxF; c.setTransform(S.dpr, 0, 0, S.dpr, 0, 0); c.clearRect(0, 0, S.w, S.h);
  if (animate) updateSnow(snow.near, 1.6, dt, t);
  drawFlakes(c, snow.near, spr.blur, .35); c.globalAlpha = 1;
  if (animate) drawParts(c, dt);
}
function renderStatic() { drawAurora(9000); drawSky(2000, 0, false); drawFore(2000, 0, false); }
const fx = {
  spark(x, y, vx, vy, o = {}) { if (!S.motion || parts.length > maxParts()) return; const life = o.life || 1; parts.push({ x, y, vx, vy, life, max: life, size: o.size || 12, spr: o.spr || spr.starGold, g: o.g || 0, drag: o.drag ?? .5, add: o.add !== false, rot: o.rot || 0, vr: o.vr || 0, shrink: o.shrink, tw: o.tw }); },
  burst(x, y, o = {}) { if (!S.motion) return; const n = o.n || 16, kinds = o.kinds || ['starGold', 'starWhite', 'gold']; for (let i = 0; i < n; i++) { const a = rand(0, 6.283), v = rand(o.v0 || 90, o.v1 || 300); this.spark(x, y, Math.cos(a) * v, Math.sin(a) * v - 40, { life: rand(.7, 1.4), size: rand(10, 20), spr: spr[pick(kinds)], g: 190, drag: 1.1, rot: rand(0, 6), vr: rand(-3, 3), tw: true, shrink: true }); } },
  glyphs(x, y, kind, n = 8, rise = true) { if (!S.motion) return; for (let i = 0; i < n; i++) this.spark(x + rand(-30, 30), y + rand(-10, 20), rand(-70, 70), rand(-260, -90), { life: rand(1.1, 1.8), size: rand(18, 28), spr: spr[kind], g: rise ? -40 : 120, drag: .9, rot: rand(-.5, .5), vr: rand(-1.5, 1.5), add: false }); },
  confetti(x, y, n = 50) { if (!S.motion) return; const cols = ['#ff4b5c', '#ffd25a', '#4be39b', '#5bc8ff', '#ff7ad9', '#ffffff']; for (let i = 0; i < n && parts.length < maxParts() + 60; i++) parts.push({ x: x + rand(-20, 20), y, vx: rand(-260, 260), vy: rand(-540, -180), life: rand(1.8, 3), max: 3, size: rand(7, 12), col: pick(cols), g: 540, drag: 1.3, rot: rand(0, 6.28), vr: rand(-8, 8), add: false }); },
  rain(n = 120) { if (!S.motion) return; const cols = ['#ff4b5c', '#ffd25a', '#4be39b', '#5bc8ff', '#ff7ad9', '#ffffff']; for (let i = 0; i < n; i++) parts.push({ x: rand(0, S.w), y: rand(-60, -10), vx: rand(-40, 40), vy: rand(80, 220), life: rand(3, 5), max: 5, size: rand(7, 12), col: pick(cols), g: 60, drag: .4, rot: rand(0, 6.28), vr: rand(-5, 5), add: false }); }
};

/* ================================================================ music and spoken clips (the site's own audio) */
const TRACKS = {
  instrumental: { title: 'Santa’s Supply Chain, instrumental', short: 'Instrumental', src: 'audio/santas-supply-chain-instrumental.mp3' },
  song: { title: 'Santa’s Supply Chain', short: 'The song', src: 'audio/santas-supply-chain.mp3' }
};
const SPOKEN = ['welcome', 'gifts', 'day'];
const MUSIC_KEY = 'sci-music-v2';
const M = {
  el: null, st: { on: true, track: 'instrumental', t: 0, vol: .5, muted: false }, others: new Set(), ducked: false, wasPlaying: false, pending: false, fade: 0, lastSave: 0,
  load() { try { const v = JSON.parse(localStorage.getItem(MUSIC_KEY) || '{}'); if (v && typeof v === 'object') { if (TRACKS[v.track]) this.st.track = v.track; this.st.on = v.on !== false; this.st.t = +v.t || 0; this.st.vol = clamp(v.vol == null ? .5 : +v.vol, 0, 1); this.st.muted = !!v.muted; } } catch (e) { /* storage unavailable */ } },
  save() { try { localStorage.setItem(MUSIC_KEY, JSON.stringify(this.st)); } catch (e) { /* storage unavailable */ } },
  ensure() {
    if (this.el) return this.el;
    const a = this.el = new Audio(); a.preload = 'none'; a.loop = true; a.src = TRACKS[this.st.track].src;
    if (this.st.t > 0) { try { a.currentTime = this.st.t; } catch (e) { /* set again once metadata loads */ } }
    a.addEventListener('timeupdate', () => { this.st.t = a.currentTime; const n = performance.now(); if (n - this.lastSave > 1500) { this.lastSave = n; this.save(); } this.progress(); });
    a.addEventListener('play', () => this.ui()); a.addEventListener('pause', () => this.ui());
    a.addEventListener('error', () => { announce('The music file could not be loaded.'); this.st.on = false; this.ui(); });
    this.applyVol(); return a;
  },
  applyVol() { if (this.el) this.el.volume = this.st.muted ? 0 : clamp(this.st.vol, 0, 1); },
  playing() { return !!(this.el && !this.el.paused && !this.el.ended); },
  async play() {
    const a = this.ensure(); this.st.on = true; this.save();
    if (this.others.size) { this.wasPlaying = true; this.ui(); return; }
    try { await a.play(); this.pending = false; } catch (e) { this.pending = true; this.armResume(); }
    this.ui(); this.meta();
  },
  pause() { this.st.on = false; this.pending = false; if (this.el) this.el.pause(); this.save(); this.ui(); },
  toggle() { if (this.st.on && (this.playing() || this.others.size)) this.pause(); else this.play(); },
  setTrack(id, fromStart) {
    if (!TRACKS[id]) return; const changed = id !== this.st.track; this.st.track = id;
    if (changed || fromStart) this.st.t = 0;
    if (this.el) { const was = this.playing(); this.el.src = TRACKS[id].src; this.el.currentTime = 0; if (was || this.st.on) { this.el.play().catch(() => { this.pending = true; this.armResume(); }); } }
    this.save(); this.ui(); this.meta();
  },
  playTrack(id) { if (this.st.track === id && this.playing()) { this.pause(); return; } this.setTrack(id, true); this.ensure(); this.st.on = true; this.play(); },
  setVol(v) { this.st.vol = clamp(v, 0, 1); if (v > 0) this.st.muted = false; this.applyVol(); this.save(); this.ui(); },
  toggleMute() { this.st.muted = !this.st.muted; this.applyVol(); this.save(); this.ui(); announce(this.st.muted ? 'Music muted' : 'Music unmuted'); return this.st.muted; },
  armResume() {
    if (this._armed) return; this._armed = true;
    /* browsers only allow sound after a gesture, and touch screens count the release rather than the press */
    const evs = ['pointerdown', 'pointerup', 'touchend', 'keydown', 'click'];
    const go = e => {
      /* taps on the music controls do their own thing */
      if (e.target && e.target.closest && e.target.closest('[data-music-play],#music')) return;
      if (!this.st.on || this.others.size) return;
      this.ensure().play().then(() => { this._armed = false; this.pending = false; evs.forEach(t => removeEventListener(t, go, true)); this.ui(); this.meta(); }).catch(() => { /* wait for the next gesture */ });
    };
    evs.forEach(t => addEventListener(t, go, { capture: true }));
  },
  /* other media (videos, spoken clips): fade out and pause the music, bring it back afterwards */
  mediaStart(el) {
    if (el === this.el) return; this.others.add(el);
    if (this.others.size === 1 && this.el && this.playing()) { this.wasPlaying = true; this.fadeTo(0, 280, () => { this.ducked = true; this.el.pause(); }); }
  },
  mediaEnd(el) {
    if (!this.others.delete(el) || this.others.size) return;
    if (this.wasPlaying && this.st.on && this.el) { this.wasPlaying = false; this.ducked = false; const target = this.st.muted ? 0 : this.st.vol; this.el.volume = 0; this.el.play().then(() => this.fadeTo(target, 700)).catch(() => { this.pending = true; this.armResume(); }); }
    else this.wasPlaying = false;
  },
  fadeTo(v, ms, done) {
    cancelAnimationFrame(this.fade); const a = this.el; if (!a) return done && done(); const from = a.volume, t0 = performance.now();
    const step = n => { const u = Math.min(1, (n - t0) / ms); a.volume = clamp(lerp(from, v, u), 0, 1); if (u < 1) this.fade = requestAnimationFrame(step); else { if (done) done(); } };
    this.fade = requestAnimationFrame(step);
  },
  progress() {
    const on = this.st.track === 'song', a = this.el, d = a && isFinite(a.duration) ? a.duration : 201.2;
    $$('[data-music-progress]').forEach(b => { b.style.width = on && a ? (a.currentTime / d * 100).toFixed(1) + '%' : '0%'; });
  },
  meta() { if ('mediaSession' in navigator && window.MediaMetadata) { try { navigator.mediaSession.metadata = new MediaMetadata({ title: TRACKS[this.st.track].title, artist: 'Santa Claus Industries' }); } catch (e) { /* ignore */ } } },
  ui() {
    const playing = this.playing(), on = this.st.on, b = $('#btn-music'); if (!b) return;
    const active = on && (playing || this.others.size > 0);
    b.setAttribute('aria-pressed', String(active)); b.classList.toggle('pending', on && this.pending && !playing);
    const label = active ? 'Pause music' : 'Play music'; b.setAttribute('aria-label', label); b.title = label;
    $$('.mp-tracks input').forEach(r => { r.checked = r.value === this.st.track; });
    const v = $('#mp-vol'); if (v && +v.value !== this.st.vol) v.value = this.st.vol;
    const mu = $('.mp-mute'); if (mu) { mu.textContent = this.st.muted ? 'Unmute' : 'Mute'; mu.setAttribute('aria-pressed', String(this.st.muted)); }
    const t = $('.mp-title'); if (t) t.textContent = TRACKS[this.st.track].title;
    b.classList.toggle('muted', this.st.muted);
    $$('[data-music-play]').forEach(el => { const mine = el.dataset.musicPlay === this.st.track && playing; el.classList.toggle('is-playing', mine); el.setAttribute('aria-pressed', String(mine)); const lbl = $('.mp-lbl', el); if (lbl) lbl.textContent = mine ? 'Pause the theme' : (el.dataset.label || 'Play our theme'); });
    this.progress();
  },
  init() {
    this.load();
    const b = $('#btn-music'), more = $('#btn-music-more'), pop = $('#music-pop'), vol = $('#mp-vol');
    if (b) b.addEventListener('click', () => this.toggle());
    if (more && pop) {
      const close = () => { pop.hidden = true; more.setAttribute('aria-expanded', 'false'); };
      more.addEventListener('click', e => { e.stopPropagation(); pop.hidden = !pop.hidden; more.setAttribute('aria-expanded', String(!pop.hidden)); });
      document.addEventListener('click', e => { if (!e.target.closest('#music')) close(); });
      document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
      $$('.mp-tracks input').forEach(r => r.addEventListener('change', () => { this.setTrack(r.value, false); if (this.st.on) this.play(); }));
      if (vol) vol.addEventListener('input', () => this.setVol(+vol.value));
      $('.mp-mute').addEventListener('click', () => this.toggleMute());
    }
    document.addEventListener('click', e => { const t = e.target.closest('[data-music-play]'); if (t) { e.preventDefault(); this.playTrack(t.dataset.musicPlay); } const s = e.target.closest('[data-speak]'); if (s) { e.preventDefault(); speak(s.dataset.speak); } });
    /* any video or audio in the page ducks the music while it plays */
    ['play', 'playing'].forEach(ev => document.addEventListener(ev, e => { if (/^(VIDEO|AUDIO)$/.test(e.target.tagName) && e.target !== this.el) this.mediaStart(e.target); }, true));
    ['pause', 'ended', 'emptied', 'abort'].forEach(ev => document.addEventListener(ev, e => { if (/^(VIDEO|AUDIO)$/.test(e.target.tagName) && e.target !== this.el) this.mediaEnd(e.target); }, true));
    addEventListener('pagehide', () => { if (this.el) this.st.t = this.el.currentTime; this.save(); });
    this.ui();
    if (this.st.on) { this.ensure(); this.el.play().then(() => { this.pending = false; this.ui(); this.meta(); }).catch(() => { this.pending = true; this.armResume(); this.ui(); }); }
  }
};
/* Santa's short spoken clips: audio/santa-welcome.mp3, santa-gifts.mp3 and santa-day.mp3 */
let spokenEl = null, spokenIdx = -1;
function speak(name) {
  if (name === 'next') { spokenIdx = (spokenIdx + 1) % SPOKEN.length; name = SPOKEN[spokenIdx]; }
  if (!SPOKEN.includes(name)) return;
  playClip(`audio/santa-${name}.mp3`, name);
}
/* each click on a crew member shows and plays their next line from quotes.js */
const spokenLine = {};
function nextQuote(who) {
  const lines = (window.SCI_QUOTES || {})[who]; if (!lines) return '';
  const i = spokenLine[who] = ((spokenLine[who] ?? -1) + 1) % lines.length;
  playClip(lines[i].audio, who); return lines[i].text;
}
function playClip(src, name) {
  if (!spokenEl) { spokenEl = new Audio(); spokenEl.preload = 'none'; spokenEl.addEventListener('play', () => M.mediaStart(spokenEl)); ['ended', 'pause', 'error'].forEach(ev => spokenEl.addEventListener(ev, () => M.mediaEnd(spokenEl))); }
  if (!spokenEl.paused) spokenEl.pause();
  spokenEl.src = src; spokenEl.volume = .95; spokenEl.currentTime = 0;
  const p = spokenEl.play(); if (p && p.catch) p.catch(() => { /* blocked or missing: stay silent */ });
  window.dispatchEvent(new CustomEvent('sci-speak', { detail: { name, el: spokenEl } }));
}
/* quiet stand-ins so older call sites stay harmless; the site no longer synthesises sound */
const A = { ho() {}, note() {}, chime() {}, toot() {}, ding() {}, warm() {}, jingle() {} };

/* ================================================================ motion, parallax, reveal */
let btnMotion, raf = 0, last = 0, lastAurora = 0, slow = 0, parEls = [], lastTrail = 0;
function setMotion(on, silent) {
  S.motion = on; root.classList.toggle('motion-off', !on);
  if (btnMotion) { btnMotion.setAttribute('aria-pressed', String(!on)); const l = on ? 'Pause motion' : 'Play motion'; btnMotion.setAttribute('aria-label', l); btnMotion.title = l; }
  cancelAnimationFrame(raf);
  if (on) { last = performance.now(); raf = requestAnimationFrame(frame); } else { parts.length = 0; renderStatic(); resetParallax(); motionOffHooks.forEach(f => f()); }
  if (!silent) announce(on ? 'Motion on' : 'Motion paused');
}
function collectParallax() { parEls = $$('[data-depth]').map(el => ({ el, d: +el.dataset.depth })); }
function applyParallax() { if (!S.heroVisible || root.classList.contains('is-loading')) return; for (const p of parEls) p.el.style.transform = `translate3d(${(-S.px * p.d).toFixed(1)}px,${(-S.py * p.d * .5).toFixed(1)}px,0)`; }
function resetParallax() { parEls.forEach(p => { p.el.style.transform = ''; }); }
function frame(t) {
  raf = requestAnimationFrame(frame);
  let dt = (t - last) / 1000; last = t; if (dt > .25) dt = .016; dt = Math.min(dt, .1);
  const k = 1 - Math.exp(-dt * 3.5); S.px = lerp(S.px, S.tx, k); S.py = lerp(S.py, S.ty, k);
  applyParallax();
  if (t - lastAurora > 48) { lastAurora = t; drawAurora(t); }
  drawSky(t, dt); drawFore(t, dt);
  for (const h of hooks) h(t, dt);
  slow = dt > .034 ? slow + 1 : Math.max(0, slow - 1);
  if (slow > 50 && S.q > .55) { S.q = Math.max(.55, S.q - .15); slow = 0; buildStars(); buildSnow(); }
}
function startEngine() {
  cvS = $('#sky'); cvF = $('#fore'); cvA = $('#aurora'); ctxS = cvS.getContext('2d'); ctxF = cvF.getContext('2d'); ctxA = cvA.getContext('2d');
  buildSprites(); resize();
  btnMotion = $('#btn-motion'); btnMotion.addEventListener('click', () => { setMotion(!S.motion); try { localStorage.setItem(MOTION_KEY, S.motion ? 'on' : 'off'); } catch (e) { /* storage unavailable */ } });
  addEventListener('pointermove', e => { S.mx = e.clientX; S.my = e.clientY; S.tx = (e.clientX / S.w - .5) * 2; S.ty = (e.clientY / S.h - .5) * 2; }, { passive: true });
  addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') setTimeout(() => { S.mx = -999; }, 500); });
  document.addEventListener('mouseleave', () => { S.mx = -999; });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) cancelAnimationFrame(raf);
    else if (S.motion) { last = performance.now(); raf = requestAnimationFrame(frame); }
  });
  let rz = 0; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(resize, 150); });
}
function startReveal() {
  const els = $$('.reveal:not(.in)');
  if (!('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in')); return; }
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .1 });
  els.forEach(e => io.observe(e));
}

/* ================================================================ tooltips: one element above everything */
let tipEl;
function ensureTip() { if (!tipEl) { tipEl = document.createElement('div'); tipEl.id = 'vtip'; tipEl.className = 'vtip'; tipEl.setAttribute('role', 'tooltip'); tipEl.hidden = true; tipEl.innerHTML = '<strong></strong><span></span>'; document.body.appendChild(tipEl); } return tipEl; }
function showTip(name, text, x, y) {
  const t = ensureTip(); $('strong', t).textContent = name; $('span', t).textContent = text; t.hidden = false;
  const w = t.offsetWidth, h = t.offsetHeight; t.style.left = clamp(x - w / 2, 10, S.w - w - 10) + 'px'; t.style.top = Math.max(10, y - h - 14) + 'px';
}
function hideTip() { if (tipEl) tipEl.hidden = true; }
addEventListener('scroll', hideTip, { passive: true });

/* ================================================================ the village, stitched from rendered cut-outs */
const VDATA = window.VILLAGE_DATA || {};
const VMETA = {
  'village-toy-workshop': { name: 'Northern Toy Workshop', inside: 'Inside, a rocking horse is getting its star painted on.', glow: [[.44, .216, .05], [.466, .448, .12], [.159, .555, .035], [.85, .36, .035], [.117, .792, .05], [.2, .792, .05], [.3, .776, .03], [.634, .776, .03], [.736, .784, .04]], smoke: [[.715, .02], [.765, .01]] },
  'village-confectionery': { name: 'Confectionery Hall', inside: 'Inside, a fresh tray of Midnight Truffles is cooling by the window.', glow: [[.547, .22, .045], [.547, .425, .09], [.217, .462, .035], [.559, .77, .17], [.252, .778, .03], [.83, .762, .03]], smoke: [] },
  'village-reindeer-stable': { name: 'Reindeer Stable', inside: 'Inside, the reindeer are dozing and one nose is glowing softly.', glow: [[.157, .695, .035], [.843, .695, .035], [.39, .659, .06], [.61, .659, .06], [.265, .622, .02], [.732, .627, .02]], smoke: [] },
  'village-post-office': { name: 'Post Office', inside: 'Inside, the sorting elves are stamping the last letters of the night.', glow: [[.443, .519, .1], [.74, .527, .035], [.18, .576, .03], [.176, .806, .06], [.712, .806, .06], [.871, .806, .03], [.443, .382, .03], [.32, .76, .02], [.555, .76, .02]], smoke: [[.259, .342], [.298, .342]] },
  'village-wrapping-depot': { name: 'Wrapping and dispatch depot', inside: 'Inside, ribbons are flying and the conveyor is carrying gifts to the right shipment.', glow: [[.306, .215, .06], [.566, .27, .06], [.809, .243, .05], [.232, .656, .06], [.544, .72, .16], [.885, .766, .04], [.238, .436, .02], [.547, .454, .02]], smoke: [[.103, .09]] },
  'village-elf-cottage': { name: 'Elf cottage', inside: 'Inside, someone has just put the kettle on.', glow: [[.47, .371, .055], [.227, .719, .06], [.737, .719, .06], [.625, .662, .03]], smoke: [] },
  'village-christmas-tree': { name: 'Town square tree', inside: 'Everyone gathers here to see the star light up.', glow: [[.5, .056, .06]], smoke: [] },
  'village-pine-cluster': { name: 'Pine woods', inside: '', glow: [], smoke: [] }
};
const VLAYOUT = {
  home: [
    { l: 'far', f: 'village-pine-cluster', x: -110, w: 200, y: 120 }, { l: 'far', f: 'village-elf-cottage', x: 150, w: 150, y: 128 }, { l: 'far', f: 'village-pine-cluster', x: 330, w: 190, y: 120 },
    { l: 'far', f: 'village-elf-cottage', x: 590, w: 140, y: 126, flip: 1 }, { l: 'far', f: 'village-pine-cluster', x: 1020, w: 220, y: 120 },
    { l: 'far', f: 'village-elf-cottage', x: 1240, w: 160, y: 126 }, { l: 'far', f: 'village-pine-cluster', x: 1470, w: 200, y: 118 }, { l: 'far', f: 'village-elf-cottage', x: 1720, w: 150, y: 126, flip: 1 },
    { l: 'mid', f: 'village-wrapping-depot', x: 215, w: 330, y: 82 }, { l: 'mid', f: 'village-reindeer-stable', x: 560, w: 280, y: 78 },
    { l: 'mid', f: 'village-post-office', x: 905, w: 340, y: 84 }, { l: 'mid', f: 'village-wrapping-depot', x: 1430, w: 300, y: 80 },
    { l: 'near', f: 'village-pine-cluster', x: -50, w: 230, y: 40 }, { l: 'near', f: 'village-pine-cluster', x: 110, w: 190, y: 44 }, { l: 'near', f: 'village-toy-workshop', x: 440, w: 340, y: 40 },
    { l: 'near', f: 'village-christmas-tree', x: 745, w: 240, y: 40 }, { l: 'near', f: 'village-confectionery', x: 1500, w: 250, y: 40 },
    { l: 'near', f: 'village-pine-cluster', x: 1330, w: 200, y: 38 }, { l: 'near', f: 'village-pine-cluster', x: 1680, w: 240, y: 40 }
  ],
  crew: [
    { l: 'far', f: 'village-pine-cluster', x: -100, w: 200, y: 120 }, { l: 'far', f: 'village-elf-cottage', x: 240, w: 150, y: 128 }, { l: 'far', f: 'village-pine-cluster', x: 640, w: 200, y: 120 }, { l: 'far', f: 'village-elf-cottage', x: 1180, w: 150, y: 126, flip: 1 }, { l: 'far', f: 'village-pine-cluster', x: 1700, w: 200, y: 120 },
    { l: 'mid', f: 'village-toy-workshop', x: 300, w: 300, y: 82 }, { l: 'mid', f: 'village-post-office', x: 1330, w: 320, y: 84 },
    { l: 'near', f: 'village-christmas-tree', x: 700, w: 230, y: 40 }, { l: 'near', f: 'village-pine-cluster', x: 1050, w: 200, y: 38 }, { l: 'near', f: 'village-confectionery', x: 80, w: 230, y: 40 }, { l: 'near', f: 'village-pine-cluster', x: -90, w: 220, y: 40 }, { l: 'near', f: 'village-pine-cluster', x: 1700, w: 230, y: 40 }
  ]
};
const VDEPTH = { far: 5, mid: 10, near: 16 };
const DRIFT = { far: ['#a9b6ef', '#8f9fe6', 150, 26], mid: ['#cfdaff', '#b0c0f6', 104, 22], near: ['#f2f6ff', '#c8d6fb', 62, 18] };
function driftPath(h, amp, seed) {
  const n = 12, pts = []; for (let i = 0; i <= n; i++) pts.push([i * 1600 / n, h - amp * (.45 + .45 * Math.sin(seed + i * 1.37) + .25 * Math.sin(seed * 2 + i * 2.9))]);
  let d = `M0 ${h + 40} L${pts[0][0]} ${pts[0][1]}`; for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], mx = (x0 + x1) / 2; d += ` C${mx} ${y0} ${mx} ${y1} ${x1} ${y1}`; } return d + ` L1600 ${h + 40} Z`;
}
function buildVillage(host) {
  const preset = host.dataset.village || 'home', items = VLAYOUT[preset]; if (!items) return;
  host.textContent = '';
  const scene = document.createElement('div'); scene.className = 'vil-scene'; host.appendChild(scene);
  const layers = {}; ['far', 'mid', 'near'].forEach(k => { const d = document.createElement('div'); d.className = 'vl vl-' + k; d.dataset.depth = VDEPTH[k]; scene.appendChild(d); layers[k] = d; });
  for (const it of items) {
    const d = VDATA[it.f], meta = VMETA[it.f]; if (!d) continue;
    const wrap = document.createElement('div'); wrap.className = 'vb' + (it.flip ? ' flip' : '') + (it.l !== 'far' && meta && meta.inside ? ' tippable' : '');
    wrap.style.cssText = `--x:${it.x};--w:${it.w};--y:${it.y};aspect-ratio:${d.w}/${d.h}`;
    const img = new Image(); img.src = `art/web/${it.f}${it.l === 'far' ? '-far' : ''}.webp`; img.alt = ''; img.decoding = 'async'; img.draggable = false; img.addEventListener('error', () => wrap.remove()); wrap.appendChild(img);
    if (it.l !== 'far' && meta) {
      (meta.glow || []).forEach(g => { const s = document.createElement('span'); s.className = 'vglow'; s.style.cssText = `left:${g[0] * 100}%;top:${g[1] * 100}%;width:${g[2] * 200}%`; wrap.appendChild(s); });
      (meta.smoke || []).forEach((m, k) => { for (let i = 0; i < 2; i++) { const s = document.createElement('span'); s.className = 'vsmoke'; s.style.cssText = `left:${m[0] * 100}%;top:${m[1] * 100}%;--d:${(i * 2.4 + k * .9).toFixed(1)}s`; wrap.appendChild(s); } });
      if (meta.inside) { wrap.dataset.name = meta.name; wrap.dataset.inside = meta.inside; }
    }
    layers[it.l].appendChild(wrap);
  }
  ['far', 'mid', 'near'].forEach((k, i) => {
    const [c0, c1, h, amp] = DRIFT[k], gid = `dr-${preset}-${k}`;
    const svg = svgEl('svg', { class: 'vdrift vdrift-' + k, viewBox: '0 0 1600 ' + h, preserveAspectRatio: 'none', 'aria-hidden': 'true', focusable: 'false' }, layers[k]);
    const defs = svgEl('defs', {}, svg), g = svgEl('linearGradient', { id: gid, x1: 0, y1: 0, x2: 0, y2: 1 }, defs); svgEl('stop', { offset: 0, 'stop-color': c0 }, g); svgEl('stop', { offset: 1, 'stop-color': c1 }, g);
    svgEl('path', { d: driftPath(h - 6, amp, i * 2.3 + 1), fill: `url(#${gid})` }, svg); svg.style.height = (h / 520 * 100) + '%';
  });
  collectParallax();
  /* hover and click tooltips on buildings */
  $$('.vb.tippable', host).forEach(el => {
    const show = e => { const r = el.getBoundingClientRect(); showTip(el.dataset.name, el.dataset.inside, e && e.clientX ? e.clientX : r.left + r.width / 2, e && e.clientY ? e.clientY - 10 : r.top); };
    el.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') show(e); }); el.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') show(e); }); el.addEventListener('pointerleave', hideTip);
    el.addEventListener('click', e => { show(e); fx.burst(e.clientX, e.clientY, { n: 10 }); A.note((Math.random() * 6) | 0); announce(`${el.dataset.name}. ${el.dataset.inside}`); setTimeout(hideTip, 3000); });
  });
  /* sideways pan: swipe on touch screens keeps buildings large */
  const hero = host.closest('.hero');
  if (hero) {
    let pan = 0, vel = 0, down = false, sx = 0, spx = 0, moved = false, auto = true; const t0 = performance.now();
    const range = () => Math.max(0, (scene.offsetWidth - host.clientWidth) / 2 + 40), apply = () => scene.style.setProperty('--pan', pan.toFixed(1) + 'px'), hint = $('#swipe-hint');
    hero.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' || e.target.closest('a,button,input')) return; down = true; moved = false; sx = e.clientX; spx = pan; vel = 0; });
    addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - sx; if (!moved && Math.abs(dx) > 10) { moved = true; auto = false; if (hint) hint.classList.add('gone'); } if (moved) { const np = clamp(spx + dx, -range(), range()); vel = np - pan; pan = np; apply(); } });
    addEventListener('pointerup', () => { down = false; }); addEventListener('pointercancel', () => { down = false; });
    hooks.push((t) => { if (!S.heroVisible) return; if (!down && Math.abs(vel) > .2) { pan = clamp(pan + vel, -range(), range()); vel *= .93; apply(); } else if (auto && mqNarrow.matches) { pan = lerp(pan, Math.sin((t - t0) * .00018) * range() * .7, .02); apply(); } });
    resizeHooks.push(() => { pan = clamp(pan, -range(), range()); apply(); }); motionOffHooks.push(() => { pan = 0; apply(); });
  }
}

/* ================================================================ Santa greeting and the countdown (home) */
function initHero() {
  const stage = $('.santa-stage'), btn = $('#santa-btn'), bubble = $('#bubble'), btxt = $('#bubble-text');
  if (!stage || !btn || !bubble) return;
  const today = new Date(), dec = today.getMonth() === 11 ? today.getDate() : 0;
  const greet = dec === 24 ? 'Merry Christmas Eve!' : dec > 24 ? 'Merry Christmas!' : 'Welcome to the workshop!';
  const lines = [`Ho ho ho! ${greet}`, 'Every light in the workshop is on, just for you.', 'Rudolph says hello. His nose has been glowing since lunchtime.', 'Thank you for stopping by. The cocoa is warm.'];
  let li = 0, bt = 0;
  const say = (i, hold = 4500) => { btxt.textContent = lines[i]; bubble.classList.add('show'); clearTimeout(bt); bt = setTimeout(() => bubble.classList.remove('show'), hold); };
  const wave = () => { stage.classList.add('waving', 'hop'); setTimeout(() => stage.classList.remove('waving'), 2900); setTimeout(() => stage.classList.remove('hop'), 750); };
  btn.addEventListener('click', () => { btxt.textContent = 'Santa has a few words for you.'; bubble.classList.add('show'); clearTimeout(bt); bt = setTimeout(() => bubble.classList.remove('show'), 5200); if (S.motion) wave(); const h = $('#santa-hand'); if (h) { const p = centerOf(h); fx.burst(p.x, p.y, { n: 14 }); } speak('next'); announce('Santa speaks. The music pauses while he talks.'); });
  setTimeout(() => say(0, 5200), 1800);
  motionOffHooks.push(() => { bubble.classList.add('show'); btxt.textContent = lines[0]; });
  const el = $('#countdown'); if (!el) return;
  const out = $('#cd-time'), label = $('#cd-label'), h1 = $('#hero-title'), pad = n => String(n).padStart(2, '0');
  const phaseFor = now => { const y = now.getFullYear(), start = new Date(y, 11, 24, 22), xmas = new Date(y, 11, 25), end = new Date(y, 11, 26), next = new Date(y + 1, 11, 24, 22); if (now < start) return { id: now.getMonth() === 11 && now.getDate() === 24 ? 'tonight' : 'before', target: start }; if (now < xmas) return { id: 'flying', target: xmas }; if (now < end) return { id: 'xmas', target: next }; return { id: 'next', target: next }; };
  const L = { tonight: "Tonight's big delivery starts in", before: "Christmas Eve's big delivery starts in", flying: 'Santa is out delivering. Merry Christmas arrives in', xmas: 'Merry Christmas! The next big delivery starts in', next: "The next Christmas Eve's big delivery starts in" };
  let phase = null;
  const tick = () => {
    const now = new Date(), ph = phaseFor(now); let s = Math.floor(Math.max(0, ph.target - now) / 1000);
    const d = Math.floor(s / 86400); s -= d * 86400; const hh = Math.floor(s / 3600); s -= hh * 3600; const mm = Math.floor(s / 60); s -= mm * 60;
    out.textContent = `${d ? d + ' d ' : ''}${pad(hh)} h ${pad(mm)} m ${pad(s)} s`;
    if (ph.id !== phase) { const prev = phase; phase = ph.id; label.textContent = L[ph.id]; el.setAttribute('aria-label', L[ph.id]); if (ph.id === 'xmas' && h1.dataset.xmas) h1.innerHTML = h1.dataset.xmas; if (prev && (ph.id === 'flying' || ph.id === 'xmas') && S.motion) { fx.rain(ph.id === 'xmas' ? 200 : 80); A.chime(); } }
  };
  tick(); setInterval(tick, 500);
}

/* ================================================================ crew figures */
function initCrew(scope = document) {
  const figs = $$('.fig', scope); if (!figs.length) return;
  const sounds = { pip: 'toot', nia: 'jingle', agnes: 'ding', tomas: 'warm' };
  $$('.fig-img', scope).forEach(img => { const mark = () => img.closest('.fig').classList.add('is-missing'); img.addEventListener('error', mark); if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) mark(); });
  figs.forEach(fig => {
    const btn = $('.fig-btn', fig); if (!btn || fig._bound) return; fig._bound = true;
    const kinds = (fig.dataset.fx || 'star').split(',');
    btn.addEventListener('click', () => {
      figs.forEach(o => { if (o !== fig) o.classList.remove('hot', 'pop'); });
      fig.classList.remove('pop'); void fig.offsetWidth; fig.classList.add('pop', 'hot'); clearTimeout(fig._t); fig._t = setTimeout(() => fig.classList.remove('hot', 'pop'), 6500);
      const r = btn.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height * .34;
      for (const k of kinds) { if (k === 'star') fx.burst(cx, cy, { n: 14, kinds: ['starGold', 'starWhite', 'starPink'] }); else if (k === 'heart') fx.glyphs(cx, cy, 'heart', 6); else if (k === 'check') fx.glyphs(cx, cy, 'check', 7); else if (k === 'snow') fx.glyphs(cx, cy - 30, 'snowflake', 8, false); else if (k === 'gear') fx.glyphs(cx, cy + 30, 'gear', 5); }
      const line = nextQuote(fig.dataset.name), bubble = $('.fig-bubble span', fig);
      if (line && bubble) bubble.textContent = line;
      announce(line || btn.dataset.say || '');
    });
  });
  if ('IntersectionObserver' in window) {
    let vis = false, idx = 0; new IntersectionObserver(es => { vis = es[0].isIntersecting; }, { threshold: .3 }).observe(figs[0].parentElement);
    setInterval(() => { if (!vis || !S.motion || document.hidden || (spokenEl && !spokenEl.paused)) return; const f = figs[idx++ % figs.length]; if (!f.matches(':hover')) { f.classList.add('hot'); setTimeout(() => f.classList.remove('hot'), 2600); } }, 7000);
  }
}
function buildSwags() {
  $$('svg[data-swag]').forEach(svg => {
    const W = svg.clientWidth || S.w, H = 96; svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('preserveAspectRatio', 'none'); svg.innerHTML = '';
    const cols = ['#ff4b5c', '#ffd25a', '#4be39b', '#5bc8ff', '#ff7ad9'], defs = svgEl('defs', {}, svg), id = 'sg' + (Math.random() * 1e6 | 0);
    cols.forEach((c, i) => { const g = svgEl('radialGradient', { id: `${id}-${i}` }, defs); svgEl('stop', { offset: 0, 'stop-color': c, 'stop-opacity': .95 }, g); svgEl('stop', { offset: 1, 'stop-color': c, 'stop-opacity': 0 }, g); });
    const n = Math.max(2, Math.round(W / 340)), span = W / n;
    for (let i = 0; i < n; i++) {
      const x0 = i * span, x1 = (i + 1) * span, sag = 22 + (i % 2) * 8, cx = (x0 + x1) / 2, cy = 4 + sag * 2;
      svgEl('path', { d: `M${x0} 4 Q${cx} ${cy} ${x1} 4`, fill: 'none', stroke: '#141a5a', 'stroke-width': 2, 'stroke-linecap': 'round', opacity: .9 }, svg);
      const cnt = Math.max(3, Math.round(span / 36));
      for (let j = 1; j < cnt; j++) { const t = j / cnt, m = 1 - t, x = m * m * x0 + 2 * m * t * cx + t * t * x1, y = m * m * 4 + 2 * m * t * cy + t * t * 4, k = (j + i) % 5; const g = svgEl('g', { class: 'bulb', style: `--d:${((j * 7 % 10) / 10 * 2.4).toFixed(2)}s` }, svg); svgEl('circle', { class: 'halo', cx: x, cy: y + 7, r: 12, fill: `url(#${id}-${k})` }, g); svgEl('circle', { class: 'core', cx: x, cy: y + 7, r: 4.4, fill: cols[k] }, g); }
    }
  });
}

/* ================================================================ boot */
window.SCI = { music: M, speak, $, $$, esc, rand, pick, clamp, lerp, S, fx, A, announce, centerOf, hooks, resizeHooks, motionOffHooks, showTip, hideTip, collectParallax, buildVillage, initCrew, buildSwags, startReveal, svgEl };
function boot() {
  buildShell(); startEngine(); M.init();
  $$('[data-village]').forEach(buildVillage); collectParallax();
  initHero(); initCrew(); buildSwags(); startReveal();
  if (S.motion) { last = performance.now(); raf = requestAnimationFrame(frame); } else setMotion(false, true);
  window.dispatchEvent(new CustomEvent('sci-ready'));
  requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.remove('is-loading')));
}
addEventListener('resize', () => { buildSwags(); });
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
