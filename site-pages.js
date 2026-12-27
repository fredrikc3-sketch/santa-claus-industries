/* Santa Claus Industries: storyline pages. Everything here is built from window.SCI_STORY (website\story.js). */
(() => {
'use strict';
const { $, $$, esc, S, fx, music, announce, hooks, centerOf } = window.SCI;
const D = window.SCI_STORY || null;
const page = document.body.dataset.page || '';
const q = new URLSearchParams(location.search);

/* ---------------------------------------------------------------- helpers */
const list = v => (Array.isArray(v) ? v : []);
const crew = D ? list(D.crew) : [], acts = D ? list(D.acts) : [], chapters = D ? list(D.chapters) : [];
const art = p => { if (!p) return ''; const m = /^art\/((?:cast|santa|scene)-[a-z-]+|village-[a-z-]+)\.png$/.exec(p); return m ? `art/web/${m[1]}.webp` : p; };
const isImg = s => typeof s === 'string' && /\.(png|webp|jpe?g|gif|svg)$/i.test(s);
const lower = s => String(s == null ? '' : s).toLowerCase();
const crewBy = k => crew.find(c => c.id === k || lower(c.name) === lower(k) || lower(c.id) === lower(k));
const actOf = ch => acts.find(a => a.id === ch.act || String(a.number) === String(ch.act) || lower(a.title) === lower(ch.act));
const chapterBy = id => chapters.find(c => c.id === id || String(c.number) === String(id));
const href = id => `chapter.html?c=${encodeURIComponent(id)}`;
const STATUS = { planned: 'Coming soon', 'in-production': 'In production', ready: 'Ready to watch' };
const statusOf = v => (STATUS[v && v.status] ? v.status : 'planned');
const firstSentence = s => { const t = String(s || '').trim(); const m = /^(.+?[.!?])(\s|$)/.exec(t); return (m ? m[1] : t).slice(0, 170); };
const img = (src, alt, cls, extra = '') => (src ? `<img class="${cls}" src="${esc(art(src))}" alt="${esc(alt || '')}" loading="lazy" decoding="async" ${extra}>` : '');
const allVideos = () => chapters.flatMap(ch => list(ch.videos).map(v => ({ v, ch })));
const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l13-7.5z" fill="currentColor"/></svg>';
const ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h13m-5-6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const palette = n => ['#6fb6ff', '#47d79a', '#ffd25a', '#ff9bd0', '#a98bff', '#ff8a5b', '#5fe3e0'][((+n || 1) - 1) % 7];
const missing = (host, msg) => { host.innerHTML = `<div class="panel empty"><h2 class="h3">${esc(msg || 'The storyline is being written.')}</h2><p class="muted">Check back soon. New chapters and videos appear here as soon as they are ready.</p></div>`; };

/* a varied thumbnail per episode: the chapter scene softly behind, the host in front */
const SANTA_POSES = ['art/santa-presenting.png', 'art/santa-walking.png', 'art/santa-reading.png', 'art/santa-laughing.png'];
const THUMBS = [
  { host: 'r', hs: 94, scene: 'l', sw: 66, flip: 0 },
  { host: 'l', hs: 90, scene: 'r', sw: 70, flip: 1 },
  { host: 'c', hs: 88, scene: 'c', sw: 94, flip: 0 },
  { host: 'r', hs: 100, scene: 'c', sw: 80, flip: 1 },
  { host: 'l', hs: 96, scene: 'l', sw: 60, flip: 0 }
];
function thumbOf(v, ch) {
  const idx = Math.max(0, list(ch && ch.videos).indexOf(v)), n = (ch && +ch.number) || 0, t = THUMBS[(idx + n) % THUMBS.length];
  const host = crewBy(v.host || (ch && ch.host));
  let hero = (host && host.art) || (ch && ch.art) || v.poster || '';
  if (host && host.id === 'santa') hero = SANTA_POSES[(idx + n) % SANTA_POSES.length];
  return { t, hero, scene: ch && isImg(ch.scene) ? ch.scene : '', ac: palette(n + idx) + '66' };
}

/* one video slot: a player when ready, an inviting frame otherwise */
function slot(v, ch) {
  const st = statusOf(v), src = v.src, poster = v.poster || (ch && ch.art);
  if (st === 'ready' && src) return `<div class="slot" data-video="${esc(v.id)}"><video controls preload="none" playsinline ${poster ? `poster="${esc(art(poster))}"` : ''} src="${esc(src)}" aria-label="${esc(v.title)}"></video></div>`;
  const k = thumbOf(v, ch);
  return `<div class="slot is-placeholder thumb h-${k.t.host} s-${k.t.scene}" style="--hs:${k.t.hs}%;--sw:${k.t.sw}%;--sf:${k.t.flip ? -1 : 1};--ac:${k.ac}" data-video="${esc(v.id)}" role="img" aria-label="${esc(v.title)}: ${STATUS[st]}">${k.scene ? img(k.scene, '', 'slot-scene' + (/scene-/.test(k.scene) ? ' soft' : '')) : ''}<span class="slot-frame"></span>${k.hero ? img(k.hero, '', 'slot-host') : ''}<span class="badge ${st} slot-badge">${STATUS[st]}</span><span class="slot-play" aria-hidden="true">${PLAY}</span></div>`;
}
function episode(v, ch, withChapter = true) {
  const host = v.host && (crewBy(v.host) || { name: v.host });
  const meta = [v.format, v.minutes ? `${v.minutes} min` : '', host ? `Host: ${host.name}` : ''].filter(Boolean).map(esc).join(' · ');
  return `<article class="ep reveal" id="v-${esc(v.id)}">${slot(v, ch)}<div><h3>${esc(v.title)}</h3><div class="ep-meta"><span>${meta}</span></div></div><p>${esc(v.synopsis || '')}</p>${withChapter && ch ? `<a class="text-link" href="${href(ch.id)}">Chapter ${esc(ch.number)}: ${esc(ch.title)} ${'&rarr;'}</a>` : ''}</article>`;
}
/* a missing video file falls back to the same frame instead of a broken player */
document.addEventListener('error', e => {
  const v = e.target; if (!v || v.tagName !== 'VIDEO') return;
  const s = v.closest('.slot'); if (!s) return;
  s.classList.add('is-placeholder'); s.innerHTML = '<span class="slot-frame"></span><span class="badge in-production slot-badge">File not found</span><span class="slot-title">This video file is not in the videos folder yet.</span>';
}, true);

/* ---------------------------------------------------------------- home */
function renderHome() {
  const world = $('#home-world'), journeyHost = $('#home-journey'), story = $('#home-story'), vids = $('#home-videos'), crewHost = $('#home-crew'), stats = $('#home-stats');
  if (!D) { [world, journeyHost, story, vids].forEach(h => h && (h.closest('section').hidden = true)); }
  if (D && stats) {
    const n = allVideos().length, caps = list(D.capabilities).length;
    stats.innerHTML = [[acts.length, 'acts'], [chapters.length, 'chapters'], [n, 'episodes'], [caps, 'capability areas']].filter(x => x[0]).map(x => `<li><b>${x[0]}</b><span>${x[1]}</span></li>`).join('');
  }
  if (D && world) {
    const w = D.world || {}, lines = list(w.businessLines), regions = list(w.regions);
    world.innerHTML = `<div class="sec-head reveal"><p class="eyebrow">The business</p><h2>One family business, a whole world of customers</h2>${w.summary ? `<p class="lead">${esc(w.summary)}</p>` : ''}</div>
      <div class="lines grid auto">${lines.map(l => `<a class="line-card reveal" href="${list(l.chapters)[0] ? href(list(l.chapters)[0]) : 'story.html'}"><span class="lc-art">${l.art ? img(l.art, '', 'lc-img') : ''}</span><span class="lc-body"><b>${esc(l.name)}</b><span>${esc(l.summary || '')}</span></span></a>`).join('')}</div>
      ${regions.length ? `<ul class="regions reveal" aria-label="Regions">${regions.map(r => `<li><b>${esc(r.name)}</b><span>${esc(r.role || '')}</span></li>`).join('')}</ul>` : ''}`;
  }
  if (D && journeyHost) renderJourney(journeyHost);
  if (D && story) {
    story.innerHTML = `<div class="sec-head reveal"><p class="eyebrow">The storyline</p><h2>${esc(D.title || 'The full journey')}</h2><p class="lead">${esc(D.tagline || D.premise || '')}</p></div>
      <ol class="act-strip">${acts.map(a => { const n = chapters.filter(c => actOf(c) === a).length; return `<li class="reveal" style="--c:${palette(a.number)}"><a href="story.html#act-${esc(a.id)}"><span class="as-num">${esc(a.number)}</span><b>${esc(a.title)}</b><span>${esc(a.season || '')}${a.season ? ' · ' : ''}${n} ${n === 1 ? 'chapter' : 'chapters'}</span></a></li>`; }).join('')}</ol>
      <div class="actions reveal"><a class="btn btn-red" href="story.html">${ARROW}<span>Explore the story</span></a>${chapters[0] ? `<a class="btn btn-ghost" href="${href(chapters[0].id)}"><span>Start at chapter ${esc(chapters[0].number)}</span></a>` : ''}</div>`;
  }
  if (D && vids) {
    const all = allVideos(), pickN = [...all.filter(x => statusOf(x.v) === 'ready'), ...all.filter(x => statusOf(x.v) === 'in-production'), ...all.filter(x => statusOf(x.v) === 'planned')].slice(0, 3);
    vids.innerHTML = `<div class="sec-head reveal"><p class="eyebrow">Videos</p><h2>Watch how it all fits together</h2><p class="lead">${esc(D.howVideosArrive || 'Every chapter has short episodes. Each one appears here the moment it is ready.')}</p></div>
      <div class="grid g3">${pickN.map(x => episode(x.v, x.ch)).join('')}</div>
      <div class="actions reveal" style="margin-top:28px"><a class="btn btn-gold" href="videos.html">${ARROW}<span>Open the video library</span></a><a class="btn btn-ghost" href="presentation.html"><span>Start the presentation</span></a></div>`;
  }
  if (crewHost) {
    if (crew.length) { crewHost.style.setProperty('--n', crew.length); crewHost.innerHTML = crew.map(figHtml).join(''); window.SCI.initCrew(crewHost); window.SCI.buildSwags(); window.SCI.startReveal(); }
    else crewHost.closest('section').hidden = true;
  }
  startReveal();
}
/* ---------------------------------------------------------------- how the workshop works */
const JOURNEY = [
  { name: 'Plan', chapter: 'winter-in-june', hero: 'art/santa-reading.png', bld: 'art/village-post-office.png', side: 'l', bw: 74, copy: 'Wish letters arrive in June, and Santa reads December in them. Forecasts and capacity plans turn wishes into a calendar everyone can follow.' },
  { name: 'Source', chapter: 'friends-at-the-gate', hero: 'art/cast-consultant.png', bld: 'art/village-pine-cluster.png', side: 'r', bw: 78, copy: 'Cedar, cocoa and cream powder come from trusted suppliers on agreed terms, so every gift starts with good ingredients.' },
  { name: 'Make', chapter: 'three-kinds-of-busy', hero: 'art/cast-elf-maker.png', bld: 'art/village-toy-workshop.png', side: 'l', bw: 78, copy: 'Toys, sweets and packaging each use the building style that suits them, from rocking horses to Midnight Truffles.' },
  { name: 'Store', chapter: 'cream-that-did-not-pass', hero: 'art/cast-operations-manager.png', bld: 'art/village-wrapping-depot.png', side: 'r', bw: 82, copy: 'Every batch gets a shelf, a label and a story, so a truffle can always say where its cream powder came from.' },
  { name: 'Move', chapter: 'sleighs-and-runners', hero: 'art/cast-reindeer-operations.png', bld: 'art/village-reindeer-stable.png', side: 'l', bw: 86, copy: 'Loads, routes and carriers are planned early, and Nia keeps the sleigh runners and the reindeer ready.' },
  { name: 'Deliver', chapter: 'christmas-eve', hero: 'art/santa-walking.png', bld: 'art/village-christmas-tree.png', side: 'r', bw: 62, copy: 'On Christmas Eve everything meets in one long, bright night, and each gift reaches its doorstep.' }
];
function renderJourney(host) {
  const steps = JOURNEY.filter(s => chapterBy(s.chapter));
  if (!steps.length) { host.closest('section').hidden = true; return; }
  host.innerHTML = `<div class="sec-head reveal"><p class="eyebrow">How the workshop works</p><h2 id="journey-title">From a wish to a doorstep</h2><p class="lead">Six steps carry every gift from the first wish to the front door. Choose a step to read its chapter.</p></div>
    <div class="journey-wrap" id="journey"><svg class="jtrail" aria-hidden="true" focusable="false"></svg><ol class="journey">${steps.map((s, i) => { const ch = chapterBy(s.chapter); return `<li class="jstep ${s.side} reveal" style="--c:${palette(i + 1)};--bw:${s.bw}%;--i:${i}"><a class="jlink" href="${href(ch.id)}"><span class="jstage"><span class="jglow"></span><span class="jbase"></span>${img(s.bld, '', 'jbld')}${img(s.hero, '', 'jhero')}<span class="jpad"></span></span><span class="jtext"><span class="jhead"><span class="jnum">${i + 1}</span><b>${esc(s.name)}</b></span><span class="jcopy">${esc(s.copy)}</span><span class="jgo">Chapter ${esc(ch.number)}: ${esc(ch.title)} ${ARROW}</span></span></a></li>`; }).join('')}</ol></div>`;
  const wrap = $('#journey', host), svg = $('.jtrail', wrap), lis = $$('.jstep', wrap), SPEED = 150, HOLD = .7;
  let segs = [], pts = [], tl = [], total = 1, ti = 0, vis = false, star = null, halo = null;
  const lightAll = () => lis.forEach(l => l.classList.add('lit'));
  function layout() {
    const wr = wrap.getBoundingClientRect(); segs = []; tl = [];
    if (!wr.width || getComputedStyle(svg).display === 'none') { lightAll(); return; }
    svg.setAttribute('viewBox', `0 0 ${wr.width} ${wr.height}`); svg.setAttribute('width', wr.width); svg.setAttribute('height', wr.height); svg.textContent = '';
    pts = lis.map(li => { const r = $('.jpad', li).getBoundingClientRect(); return { x: r.left - wr.left, y: r.top - wr.top }; });
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      if (Math.abs(a.y - b.y) > 140 || Math.abs(a.x - b.x) < 40) { segs.push(null); continue; }
      const m = (b.x - a.x) * .45, d = `M${a.x} ${a.y} C${a.x + m} ${a.y + 34} ${b.x - m} ${b.y - 34} ${b.x} ${b.y}`;
      window.SCI.svgEl('path', { d, fill: 'none', stroke: 'rgba(255,210,90,.12)', 'stroke-width': 26, 'stroke-linecap': 'round' }, svg);
      const p = window.SCI.svgEl('path', { d, fill: 'none', stroke: 'rgba(255,226,140,.85)', 'stroke-width': 3.5, 'stroke-linecap': 'round', 'stroke-dasharray': '1 14' }, svg);
      segs.push({ p, len: p.getTotalLength() });
    }
    halo = window.SCI.svgEl('circle', { r: 15, fill: 'rgba(255,214,110,.3)', opacity: 0 }, svg); star = window.SCI.svgEl('circle', { r: 6, fill: '#ffe08a', opacity: 0 }, svg);
    let t = 0;
    for (let i = 0; i < pts.length; i++) {
      tl.push({ t0: t, t1: t + HOLD, k: 'hold', i }); t += HOLD;
      if (i < pts.length - 1) { const s = segs[i], dur = s ? s.len / SPEED : .5; tl.push({ t0: t, t1: t + dur, k: s ? 'move' : 'jump', i }); t += dur; }
    }
    total = t + 2.6;
    if (!S.motion) lightAll();
  }
  const put = (p, o) => { [star, halo].forEach(c => { if (!c) return; if (p) { c.setAttribute('cx', p.x.toFixed(1)); c.setAttribute('cy', p.y.toFixed(1)); } c.setAttribute('opacity', o); }); };
  window.SCI.hooks.push((t, dt) => {
    if (!vis || !tl.length || !S.motion) return;
    ti += dt; if (ti >= total) { ti = 0; lis.forEach(l => l.classList.remove('lit')); }
    const e = tl.find(x => ti >= x.t0 && ti < x.t1);
    if (!e) { put(pts[pts.length - 1], 1); return; }
    if (e.k === 'hold') { lis[e.i].classList.add('lit'); put(pts[e.i], 1); }
    else if (e.k === 'move') { const u = (ti - e.t0) / (e.t1 - e.t0), s = segs[e.i]; put(s.p.getPointAtLength(s.len * u * u * (3 - 2 * u)), 1); }
    else put(null, 0);
  });
  window.SCI.motionOffHooks.push(() => { lightAll(); put(null, 0); });
  if ('ResizeObserver' in window) { let q = 0; new ResizeObserver(() => { cancelAnimationFrame(q); q = requestAnimationFrame(layout); }).observe(wrap); }
  if ('IntersectionObserver' in window) new IntersectionObserver(es => { vis = es[0].isIntersecting; }, { threshold: .15 }).observe(wrap); else vis = true;
  addEventListener('load', layout); layout();
}
const FXMAP = { santa: 'star,heart', pip: 'star,gear', nia: 'star,heart', agnes: 'check,star', tomas: 'snow,star' };
function figHtml(c) {
  const say = firstSentence(c.about);
  return `<li class="fig reveal" data-name="${esc(c.id)}" data-fx="${FXMAP[c.id] || 'star'}"><div class="fig-bubble" aria-hidden="true"><span>${esc(say)}</span></div><button class="fig-btn" type="button" aria-label="Say hello to ${esc(c.name)}, ${esc(c.role)}" data-say="${esc(say)}"><span class="fig-glow" aria-hidden="true"></span><span class="fig-ground" aria-hidden="true"></span>${img(c.art, `${c.name}, ${c.role}`, 'fig-img')}${c.id === 'nia' ? '<span class="nose" aria-hidden="true"></span>' : ''}</button><div class="fig-name"><h3>${esc(c.name)}</h3><p>${esc(c.role)}</p></div></li>`;
}
function startReveal() { window.SCI.startReveal(); }

/* ---------------------------------------------------------------- story: acts and a beautiful timeline */
function renderStory() {
  const host = $('#story-root'); if (!D) return missing(host);
  const head = $('#story-head');
  head.innerHTML = `<p class="eyebrow">The storyline</p><h1>${esc(D.title || 'The story')}</h1>${D.tagline ? `<p class="lead">${esc(D.tagline)}</p>` : ''}${D.premise ? `<p class="muted premise">${esc(D.premise)}</p>` : ''}`;
  const how = $('#story-how'); if (how) how.innerHTML = D.howVideosArrive ? `<p class="eyebrow">How the videos arrive</p><p>${esc(D.howVideosArrive)}</p><a class="text-link" href="videos.html">See the video library ${'&rarr;'}</a>` : '';
  const nav = $('#story-acts'); nav.innerHTML = acts.map(a => `<a class="chip" style="--c:${palette(a.number)}" href="#act-${esc(a.id)}"><span class="dotc"></span>Act ${esc(a.number)}: ${esc(a.title)}</a>`).join('');
  host.innerHTML = acts.map(a => {
    const chs = chapters.filter(c => actOf(c) === a);
    return `<section class="act" id="act-${esc(a.id)}" style="--c:${palette(a.number)}"><header class="act-head reveal"><span class="act-num">${esc(a.number)}</span><div><p class="eyebrow">Act ${esc(a.number)}${a.season ? ' · ' + esc(a.season) : ''}</p><h2>${esc(a.title)}</h2>${a.summary ? `<p class="lead">${esc(a.summary)}</p>` : ''}</div></header>
      <ol class="tl">${chs.map((c, i) => tlItem(c, i)).join('') || '<li class="tl-empty muted">Chapters for this act are on their way.</li>'}</ol></section>`;
  }).join('');
  startReveal();
}
function tlItem(c) {
  const vids = list(c.videos), ready = vids.filter(v => statusOf(v) === 'ready').length;
  const host = c.host && crewBy(c.host);
  return `<li class="tl-item reveal"><span class="tl-node" aria-hidden="true">${esc(c.number)}</span><a class="tl-card" href="${href(c.id)}">${c.art ? `<span class="tl-art">${img(c.art, '', 'tl-img')}</span>` : ''}<span class="tl-body"><span class="tl-meta">${c.season ? esc(c.season) : ''}${host ? (c.season ? ' · ' : '') + 'Hosted by ' + esc(host.name) : ''}</span><b>${esc(c.title)}</b><span class="tl-hook">${esc(c.hook || '')}</span><span class="tl-foot">${vids.length ? `<span class="chip">${vids.length} ${vids.length === 1 ? 'episode' : 'episodes'}${ready ? ` · ${ready} ready` : ''}</span>` : ''}<span class="tl-go">Read the chapter ${ARROW}</span></span></span></a></li>`;
}

/* ---------------------------------------------------------------- one chapter */
function renderChapter() {
  const host = $('#chapter-root'); if (!D) return missing(host);
  const id = q.get('c') || (location.hash || '').slice(1), c = chapterBy(id);
  if (!c) { host.innerHTML = `<div class="panel empty"><h2 class="h3">We could not find that chapter.</h2><p><a class="text-link" href="story.html">Back to the whole story</a></p>${chapters.length ? `<div class="chips" style="justify-content:center;margin-top:16px">${chapters.map(x => `<a class="chip" href="${href(x.id)}">${esc(x.number)}. ${esc(x.title)}</a>`).join('')}</div>` : ''}</div>`; return; }
  document.title = `${c.title} | Santa Claus Industries`;
  const act = actOf(c), idx = chapters.indexOf(c), prev = chapters[idx - 1], next = chapters[idx + 1];
  const hostC = c.host && crewBy(c.host), cast = list(c.cast).map(k => crewBy(k) || { name: k, role: '', id: k });
  const people = [hostC && { ...hostC, host: true }, ...cast.filter(p => !hostC || p.id !== hostC.id)].filter(Boolean);
  const scene = c.scene ? (isImg(c.scene) ? `<figure class="scene-fig">${img(c.scene, 'Scene from this chapter', 'scene-img')}</figure>` : `<p class="scene-line"><b>The scene.</b> ${esc(c.scene)}</p>`) : '';
  const phases = list(c.phases);
  host.innerHTML = `<header class="ch-hero" style="--c:${palette(act ? act.number : 1)}">
      <div class="ch-copy"><ol class="crumbs"><li><a href="story.html">Story</a></li>${act ? `<li><a href="story.html#act-${esc(act.id)}">Act ${esc(act.number)}: ${esc(act.title)}</a></li>` : ''}<li aria-current="page">Chapter ${esc(c.number)}</li></ol>
        <p class="eyebrow">Chapter ${esc(c.number)}${c.season ? ' · ' + esc(c.season) : ''}</p><h1>${esc(c.title)}</h1>${c.hook ? `<p class="lead">${esc(c.hook)}</p>` : ''}
        <div class="actions">${list(c.videos).length ? `<a class="btn btn-gold" href="#episodes">${PLAY}<span>Watch the episodes</span></a>` : ''}<a class="btn btn-ghost" href="presentation.html#${esc(c.id)}"><span>See it in the presentation</span></a></div></div>
      <div class="ch-art">${c.art ? img(c.art, '', 'ch-img', 'loading="eager"') : ''}</div></header>
    <div class="ch-main"><article class="paper story-text"><p class="eyebrow">The story</p>${list(c.story).map(p => `<p>${esc(p)}</p>`).join('') || '<p>This chapter is still being written.</p>'}${scene}</article>
      <aside class="ch-side">${people.length ? `<section class="panel"><h2 class="h3">Who you will meet</h2><ul class="people">${people.map(p => `<li>${p.art ? img(p.art, '', 'pp-img') : '<span class="pp-img"></span>'}<span><b>${esc(p.name)}</b><span class="muted">${p.host ? 'Host' + (p.role ? ' · ' + esc(p.role) : '') : esc(p.role || '')}</span></span></li>`).join('')}</ul></section>` : ''}
        ${phases.length ? `<section class="panel"><h2 class="h3">Roadmap phases</h2><p class="muted" style="font-size:.92rem">The build phases that feed this chapter.</p><div class="chips">${phases.map(n => `<a class="chip" href="roadmap.html#phase-${esc(n)}">Phase ${esc(n)}</a>`).join('')}</div></section>` : ''}</aside></div>
    ${list(c.processes).length ? `<section class="sec tight"><div class="sec-head reveal"><p class="eyebrow">Processes</p><h2>What the business does here</h2></div><div class="grid auto">${list(c.processes).map(p => `<div class="card proc reveal"><h3>${esc(p.name)}</h3><p>${esc(p.detail || '')}</p></div>`).join('')}</div></section>` : ''}
    ${list(c.outcomes).length ? `<section class="sec tight"><div class="sec-head reveal"><p class="eyebrow">Outcomes</p><h2>What the business gets</h2></div><ul class="outcomes grid g2">${list(c.outcomes).map(o => `<li class="reveal"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg><span>${esc(o)}</span></li>`).join('')}</ul></section>` : ''}
    <section class="sec tight" id="episodes"><div class="sec-head reveal"><p class="eyebrow">Video episodes</p><h2>Watch this chapter</h2></div>${list(c.videos).length ? `<div class="grid g2">${list(c.videos).map(v => episode(v, c, false)).join('')}</div>` : '<div class="panel empty"><p class="muted">Episodes for this chapter will appear here.</p></div>'}</section>
    <nav class="pn" aria-label="Chapters">${prev ? `<a class="card pn-prev" href="${href(prev.id)}"><small>Previous chapter</small><b>${esc(prev.number)}. ${esc(prev.title)}</b></a>` : '<span></span>'}${next ? `<a class="card pn-next" href="${href(next.id)}"><small>Next chapter</small><b>${esc(next.number)}. ${esc(next.title)}</b></a>` : `<a class="card pn-next" href="story.html"><small>That is the last chapter</small><b>Back to the whole story</b></a>`}</nav>`;
  startReveal();
}

/* ---------------------------------------------------------------- video library */
function renderVideos() {
  const host = $('#videos-root'); if (!D) return missing(host);
  const all = allVideos(); let fAct = q.get('act') || 'all', fSt = q.get('status') || 'all';
  const intro = $('#videos-intro'); if (intro) intro.textContent = D.howVideosArrive || 'Every chapter has short episodes. Each one appears here the moment it is ready.';
  const counts = { all: all.length, ready: 0, 'in-production': 0, planned: 0 }; all.forEach(x => { counts[statusOf(x.v)]++; });
  host.innerHTML = `<div class="filters" role="group" aria-label="Filters"><div class="chips" data-f="act" aria-label="Filter by act"><button class="chip" type="button" data-v="all" aria-pressed="true">All acts</button>${acts.map(a => `<button class="chip" type="button" data-v="${esc(a.id)}" aria-pressed="false">Act ${esc(a.number)}: ${esc(a.title)}</button>`).join('')}</div>
      <div class="chips" data-f="status" aria-label="Filter by status"><button class="chip" type="button" data-v="all" aria-pressed="true">All (${counts.all})</button><button class="chip" type="button" data-v="ready" aria-pressed="false">Ready (${counts.ready})</button><button class="chip" type="button" data-v="in-production" aria-pressed="false">In production (${counts['in-production']})</button><button class="chip" type="button" data-v="planned" aria-pressed="false">Coming soon (${counts.planned})</button></div></div>
    <p class="muted result" id="vid-count" aria-live="polite"></p><div class="grid g3" id="vid-grid"></div>`;
  const grid = $('#vid-grid'), cnt = $('#vid-count');
  const draw = () => {
    const rows = all.filter(x => (fAct === 'all' || (actOf(x.ch) && actOf(x.ch).id === fAct)) && (fSt === 'all' || statusOf(x.v) === fSt));
    grid.innerHTML = rows.length ? rows.map(x => episode(x.v, x.ch)).join('') : '<div class="panel empty" style="grid-column:1/-1"><p class="muted">No episodes match those filters yet.</p></div>';
    cnt.textContent = `${rows.length} ${rows.length === 1 ? 'episode' : 'episodes'}`;
    $$('[data-f="act"] .chip').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === fAct))); $$('[data-f="status"] .chip').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === fSt)));
    startReveal();
    const hash = location.hash.slice(1); if (hash) { const t = document.getElementById(hash); if (t) { t.classList.add('flash'); } }
  };
  host.addEventListener('click', e => { const b = e.target.closest('.chip[data-v]'); if (!b) return; const k = b.parentElement.dataset.f; if (k === 'act') fAct = b.dataset.v; else fSt = b.dataset.v; draw(); });
  draw();
}

/* ---------------------------------------------------------------- capabilities map */
function renderCapabilities() {
  const host = $('#cap-root'); if (!D || !list(D.capabilities).length) return missing(host, 'The capability map is being drawn.');
  const caps = list(D.capabilities), core = caps.filter(c => c.kind !== 'connected'), conn = caps.filter(c => c.kind === 'connected');
  const tile = (c, i) => `<article class="cap reveal ${c.kind === 'connected' ? 'is-conn' : ''}" id="cap-${esc(c.id)}" style="--c:${palette(i + 1)}"><header><span class="cap-dot"></span><h3>${esc(c.name)}</h3></header><p>${esc(c.summary || '')}</p><ul class="cap-items">${list(c.items).map(it => `<li>${it.chapter && chapterBy(it.chapter) ? `<a class="chip" href="${href(it.chapter)}">${esc(it.name)}</a>` : `<span class="chip">${esc(it.name)}</span>`}</li>`).join('')}</ul></article>`;
  const placeAt = (i, n, r, off = 0) => { const a = (i / n) * Math.PI * 2 - Math.PI / 2 + off; return { a, x: (50 + Math.cos(a) * r).toFixed(2), y: (50 + Math.sin(a) * r).toFixed(2) }; };
  const CORNERS = [[88, 11], [12, 89], [12, 11], [88, 89]];
  const node = (c, i, n, r, off, outer) => { const q = outer ? { x: CORNERS[i % 4][0], y: CORNERS[i % 4][1] } : placeAt(i, n, r, off); return `<a class="node${outer ? ' outer' : ''}" href="#cap-${esc(c.id)}" style="left:${q.x}%;top:${q.y}%;--c:${palette(i + (outer ? 4 : 1))}" data-cap="${esc(c.id)}"><span>${esc(c.name)}</span><small>${list(c.items).length} topics</small></a>`; };
  const spoke = (i, n, r, off, cls) => { const q = cls ? { x: CORNERS[i % 4][0], y: CORNERS[i % 4][1] } : placeAt(i, n, r, off); return `<line${cls ? ` class="${cls}"` : ''} x1="50" y1="50" x2="${q.x}" y2="${q.y}"/>`; };
  host.innerHTML = `<div class="capmap-wrap reveal"><div class="capmap" role="group" aria-label="Capability map"><span class="ring r1"></span><span class="ring r2"></span><svg class="spokes" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${core.map((c, i) => spoke(i, core.length, 34, 0, '')).join('')}${conn.map((c, i) => spoke(i, conn.length, 47, 1.05, 'dash')).join('')}</svg>
      <div class="hub"><b>Dynamics 365</b><span>Finance and Operations</span></div>${core.map((c, i) => node(c, i, core.length, 34, 0, false)).join('')}${conn.map((c, i) => node(c, i, conn.length, 47, 1.05, true)).join('')}</div>
      <p class="legend"><span><i class="lg core"></i>Inside Dynamics 365 Finance and Operations</span>${conn.length ? '<span><i class="lg conn"></i>Connected applications</span>' : ''}</p></div>
    <section class="sec tight"><div class="sec-head reveal"><p class="eyebrow">In Finance and Operations</p><h2>The breadth of the core solution</h2><p class="lead">Each area opens into the chapters that show it at work in the Santa Claus Industries business.</p></div><div class="grid auto caps">${core.map(tile).join('')}</div></section>
    ${conn.length ? `<section class="sec tight"><div class="sec-head reveal"><p class="eyebrow">Connected applications</p><h2>Around the core</h2><p class="lead">These applications connect to Finance and Operations. They are shown separately because they are not part of it.</p></div><div class="grid auto caps">${conn.map((c, i) => tile(c, i + 3)).join('')}</div></section>` : ''}`;
  host.addEventListener('click', e => { const n = e.target.closest('.node'); if (!n) return; const t = document.getElementById('cap-' + n.dataset.cap) || document.querySelector(n.getAttribute('href')); if (t) { e.preventDefault(); t.scrollIntoView({ behavior: S.motion ? 'smooth' : 'auto', block: 'center' }); t.classList.add('flash'); setTimeout(() => t.classList.remove('flash'), 1800); } });
  startReveal();
}

/* ---------------------------------------------------------------- processes and roadmap */
function renderProcesses() {
  const host = $('#proc-root'); if (!D) return missing(host);
  const rows = chapters.flatMap(c => list(c.processes).map(p => ({ p, c })));
  if (!rows.length) return missing(host, 'The process library is being filled.');
  host.innerHTML = `<div class="filters"><label class="search"><span class="sr-only">Search processes</span><input id="proc-q" type="search" placeholder="Search processes, for example planning or warehouse" autocomplete="off"></label><p class="muted result" id="proc-count" aria-live="polite"></p></div><div id="proc-list"></div>`;
  const out = $('#proc-list'), inp = $('#proc-q'), cnt = $('#proc-count');
  const draw = () => {
    const t = lower(inp.value.trim()), f = rows.filter(r => !t || lower(r.p.name).includes(t) || lower(r.p.detail).includes(t) || lower(r.c.title).includes(t));
    cnt.textContent = `${f.length} of ${rows.length} processes`;
    out.innerHTML = acts.map(a => { const inAct = f.filter(r => actOf(r.c) === a); if (!inAct.length) return ''; return `<section class="proc-act" style="--c:${palette(a.number)}"><h2 class="h3"><span class="act-num sm">${esc(a.number)}</span>${esc(a.title)}</h2><div class="grid auto">${inAct.map(r => `<a class="card proc" href="${href(r.c.id)}"><span class="eyebrow">Chapter ${esc(r.c.number)}</span><h3>${esc(r.p.name)}</h3><p>${esc(r.p.detail || '')}</p><span class="text-link">${esc(r.c.title)} ${'&rarr;'}</span></a>`).join('')}</div></section>`; }).join('') || '<div class="panel empty"><p class="muted">No processes match that search.</p></div>';
  };
  inp.addEventListener('input', draw); draw();
}
function renderRoadmap() {
  const host = $('#road-root'); const ph = D ? list(D.phases) : []; if (!ph.length) return missing(host, 'The roadmap is being drawn.');
  const note = $('#road-note'); if (note) note.textContent = `${ph.length} phases, from the first foundations to the finished story, each tied to the chapter it feeds.`;
  host.innerHTML = `<ol class="road">${ph.map(p => { const ch = chapterBy(p.chapter), act = ch && actOf(ch); return `<li class="road-item reveal" id="phase-${esc(p.number)}" style="--c:${palette(act ? act.number : 1)}"><span class="road-num">${esc(p.number)}</span><div class="road-card"><b>${esc(p.title)}</b>${ch ? `<a class="chip" href="${href(ch.id)}">Chapter ${esc(ch.number)}: ${esc(ch.title)}</a>` : ''}${act ? `<span class="muted">Act ${esc(act.number)}: ${esc(act.title)}</span>` : ''}</div></li>`; }).join('')}</ol>`;
  startReveal();
  if (location.hash) { const t = document.getElementById(location.hash.slice(1)); if (t) setTimeout(() => t.scrollIntoView({ block: 'center' }), 200); }
}

/* ---------------------------------------------------------------- crew page: Santa's poses and the people */
function renderCrewPage() {
  const host = $('#crew-big');
  if (host) {
    if (!crew.length) missing(host, 'The crew is getting ready.');
    else host.innerHTML = crew.map((c, i) => `<article class="member ${i % 2 ? 'flip' : ''}" data-name="${esc(c.id)}"><ul class="member-fig reveal"><li class="fig" data-name="${esc(c.id)}" data-fx="${FXMAP[c.id] || 'star'}"><div class="fig-bubble" aria-hidden="true"><span>${esc(firstSentence(c.about))}</span></div><button class="fig-btn" type="button" aria-label="Say hello to ${esc(c.name)}" data-say="${esc(firstSentence(c.about))}"><span class="fig-glow" aria-hidden="true"></span><span class="fig-ground" aria-hidden="true"></span>${img(c.art, `${c.name}, ${c.role}`, 'fig-img')}${c.id === 'nia' ? '<span class="nose" aria-hidden="true"></span>' : ''}</button></li></ul>
      <div class="member-copy reveal"><p class="eyebrow">${esc(c.role)}</p><h2>${esc(c.name)}</h2><p class="lead">${esc(c.about)}</p>${chapters.filter(ch => ch.host === c.id || list(ch.cast).includes(c.id)).slice(0, 4).length ? `<p class="muted">Find ${esc(c.name)} in</p><div class="chips">${chapters.filter(ch => ch.host === c.id || list(ch.cast).includes(c.id)).slice(0, 4).map(ch => `<a class="chip" href="${href(ch.id)}">${esc(ch.number)}. ${esc(ch.title)}</a>`).join('')}</div>` : ''}</div></article>`).join('');
    window.SCI.initCrew(host); startReveal();
  }
  /* Santa's poses */
  const stage = $('#santa-main'); if (!stage) return;
  const poses = $$('.pose', stage), btns = $$('.pose-btn'), bubble = $('#bubble'), btxt = $('#bubble-text');
  const DATA = {
    wave: { name: 'waving hello', line: 'Hello, and welcome! Come in, the cocoa is warm.', kinds: ['starGold', 'starWhite'], at: [.78, .26] },
    present: { name: 'showing the way', line: 'Right this way. Let me show you around the workshop.', kinds: ['starGold', 'starPink'], at: [.84, .33] },
    walk: { name: 'setting off with his sack', line: 'Off I go. The sack is packed and Teddy insists on coming along.', kinds: ['dot', 'starWhite'], at: [.5, .95] },
    read: { name: 'reading his list', line: 'Every name on this list gets a gift picked just for them.', kinds: ['starGold'], glyph: 'check', at: [.62, .5] },
    laugh: { name: 'laughing', line: 'Ho ho ho! Someone told me a very good joke about reindeer.', kinds: ['starGold', 'starPink'], glyph: 'heart', at: [.5, .28] }
  };
  const order = ['wave', 'present', 'walk', 'read', 'laugh']; let cur = 'wave', bt = 0;
  const load = i => { if (i.dataset.src && !i.getAttribute('src')) i.src = i.dataset.src; };
  const preload = () => poses.forEach(p => $$('img', p).forEach(load));
  if (document.readyState === 'complete') setTimeout(preload, 400); else addEventListener('load', () => setTimeout(preload, 600));
  const show = (id, user) => {
    const p = poses.find(x => x.dataset.pose === id); if (!p) return; $$('img', p).forEach(load); cur = id;
    poses.forEach(x => { const on = x === p; x.classList.toggle('active', on); x.setAttribute('aria-hidden', String(!on)); });
    btns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.pose === id)));
    stage.dataset.pose = id; stage.classList.remove('hop'); void stage.offsetWidth; if (S.motion) stage.classList.add('hop');
    btxt.textContent = DATA[id].line; bubble.classList.add('show'); clearTimeout(bt); bt = setTimeout(() => bubble.classList.remove('show'), 6500);
    if (!user) return;
    const r = stage.getBoundingClientRect(), x = r.left + r.width * DATA[id].at[0], y = r.top + r.height * DATA[id].at[1];
    fx.burst(x, y, { n: 18, kinds: DATA[id].kinds }); if (DATA[id].glyph) fx.glyphs(x, y, DATA[id].glyph, 6); if (id === 'laugh') fx.confetti(r.left + r.width / 2, r.top + r.height * .3, 28);
    announce(`Santa is ${DATA[id].name}. ${DATA[id].line}`);
  };
  btns.forEach(b => b.addEventListener('click', () => show(b.dataset.pose, true)));
  $('#santa-btn').addEventListener('click', () => { show(order[(order.indexOf(cur) + 1) % order.length], true); window.SCI.speak('next'); });
  setTimeout(() => { bubble.classList.add('show'); btxt.textContent = DATA.wave.line; bt = setTimeout(() => bubble.classList.remove('show'), 6500); }, 1500);
  window.SCI.motionOffHooks.push(() => bubble.classList.add('show'));
}

/* ---------------------------------------------------------------- presentation */
function renderPresentation() {
  const deckEl = $('#deck'); const P = D && D.presentation; if (!P || !list(P.slides).length) { missing($('#deck-fallback') || deckEl, 'The presentation is being prepared.'); document.body.classList.add('deck-empty'); return; }
  const slides = list(P.slides);
  const videoBy = id => { for (const ch of chapters) { const v = list(ch.videos).find(x => x.id === id); if (v) return { v, ch }; } return null; };
  const themeBtn = '<button class="btn btn-gold theme-btn" type="button" data-music-play="song" data-label="Play our theme" aria-pressed="false">' + PLAY + '<span class="mp-lbl">Play our theme</span></button>';
  const slideHtml = (s, i) => {
    const ch = s.chapter && chapterBy(s.chapter), a = s.art || (ch && ch.art);
    const points = list(s.points).length ? `<ul class="pts">${list(s.points).map(p => `<li>${esc(p)}</li>`).join('')}</ul>` : '';
    let body = '';
    if (s.kind === 'title') body = `<div class="sl-copy"><p class="eyebrow">Santa Claus Industries</p><h1>${esc(s.title)}</h1>${s.lead ? `<p class="lead">${esc(s.lead)}</p>` : ''}${points}<div class="actions">${themeBtn}</div></div><div class="sl-art">${a ? img(a, '', 'sl-img', 'loading="eager"') : ''}</div>`;
    else if (s.kind === 'world') { const w = D.world || {}; body = `<div class="sl-copy"><p class="eyebrow">The business</p><h2>${esc(s.title || 'A worldwide business')}</h2>${s.lead || w.summary ? `<p class="lead">${esc(s.lead || w.summary)}</p>` : ''}${points}<ul class="sl-lines">${list(w.businessLines).map(l => `<li>${l.art ? img(l.art, '', 'sl-lc') : ''}<b>${esc(l.name)}</b></li>`).join('')}</ul></div><div class="sl-art">${a ? img(a, '', 'sl-img') : ''}${list(w.regions).length ? `<ul class="regions sm">${list(w.regions).map(r => `<li><b>${esc(r.name)}</b></li>`).join('')}</ul>` : ''}</div>`; }
    else if (s.kind === 'capabilities') body = `<div class="sl-copy wide"><p class="eyebrow">Capabilities</p><h2>${esc(s.title || 'The breadth of the solution')}</h2>${s.lead ? `<p class="lead">${esc(s.lead)}</p>` : ''}${points}<p class="sl-sub">Inside Finance and Operations</p><ul class="sl-caps">${list(D.capabilities).filter(c => c.kind !== 'connected').map((c, k) => `<li style="--c:${palette(k + 1)}"><b>${esc(c.name)}</b><span>${list(c.items).length} topics</span></li>`).join('')}</ul>${list(D.capabilities).some(c => c.kind === 'connected') ? `<p class="sl-sub">Connected applications</p><ul class="sl-caps conn">${list(D.capabilities).filter(c => c.kind === 'connected').map((c, k) => `<li style="--c:${palette(k + 4)}"><b>${esc(c.name)}</b><span>${list(c.items).length} topics</span></li>`).join('')}</ul>` : ''}</div>`;
    else if (s.kind === 'video') { const found = videoBy(s.videoId); body = `<div class="sl-copy"><p class="eyebrow">Video</p><h2>${esc(s.title || (found && found.v.title) || 'Episode')}</h2>${s.lead || (found && found.v.synopsis) ? `<p class="lead">${esc(s.lead || found.v.synopsis)}</p>` : ''}${points}</div><div class="sl-video">${found ? slot(found.v, found.ch) : '<div class="slot is-placeholder"><span class="slot-frame"></span><span class="badge planned slot-badge">Coming soon</span></div>'}</div>`; }
    else if (s.kind === 'close') body = `<div class="sl-copy"><p class="eyebrow">Thank you</p><h2>${esc(s.title || 'Thank you')}</h2>${s.lead ? `<p class="lead">${esc(s.lead)}</p>` : ''}${points}<div class="actions">${themeBtn}<a class="btn btn-ghost" href="story.html"><span>Explore the story</span></a><a class="btn btn-ghost" href="capabilities.html"><span>See the capabilities</span></a></div></div><div class="sl-art">${a ? img(a, '', 'sl-img') : ''}</div>`;
    else body = `<div class="sl-copy"><p class="eyebrow">${ch ? `Chapter ${esc(ch.number)}` : ''}</p><h2>${esc(s.title || (ch && ch.title) || '')}</h2>${s.lead || (ch && ch.hook) ? `<p class="lead">${esc(s.lead || ch.hook)}</p>` : ''}${points || (ch && list(ch.outcomes).length ? `<ul class="pts">${list(ch.outcomes).slice(0, 4).map(o => `<li>${esc(o)}</li>`).join('')}</ul>` : '')}${ch ? `<a class="text-link" href="${href(ch.id)}">Open the chapter ${'&rarr;'}</a>` : ''}</div><div class="sl-art">${a ? img(a, '', 'sl-img') : ''}</div>`;
    return `<section class="slide kind-${esc(s.kind || 'chapter')}" id="${esc(s.id || 's' + (i + 1))}" data-i="${i}" aria-roledescription="slide" aria-label="Slide ${i + 1} of ${slides.length}" aria-hidden="true">${body}<aside class="notes" hidden><b>Speaker notes</b><p>${esc(s.notes || 'No notes for this slide.')}</p></aside></section>`;
  };
  deckEl.innerHTML = slides.map(slideHtml).join('');
  const els = $$('.slide', deckEl), bar = $('#deck-bar'), count = $('#deck-count'), toast = $('#deck-toast'); let cur = 0, notes = false;
  const hashIdx = () => { const h = decodeURIComponent((location.hash || '').slice(1)); if (!h) return 0; const k = slides.findIndex(s => s.id === h || s.chapter === h); return k >= 0 ? k : (/^\d+$/.test(h) ? clamp(+h - 1, 0, slides.length - 1) : 0); };
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const go = (n, quiet) => {
    n = clamp(n, 0, els.length - 1); const prev = cur; cur = n;
    els.forEach((e, k) => { e.classList.toggle('on', k === n); e.classList.toggle('before', k < n); e.setAttribute('aria-hidden', String(k !== n)); $$('video', e).forEach(v => { if (k !== n && !v.paused) v.pause(); }); });
    count.textContent = `${n + 1} / ${els.length}`; bar.style.width = ((n + 1) / els.length * 100) + '%'; $('#deck-prev').disabled = n === 0; $('#deck-next').disabled = n === els.length - 1;
    $$('.notes', deckEl).forEach(a => { a.hidden = !(notes && a.parentElement === els[n]); });
    history.replaceState(null, '', '#' + (slides[n].id || n + 1)); document.title = `${slides[n].title || P.title || 'Presentation'} | Santa Claus Industries`;
    if (!quiet && prev !== n) announce(`Slide ${n + 1} of ${els.length}: ${slides[n].title || ''}`);
  };
  const say = msg => { toast.textContent = msg; toast.classList.add('show'); clearTimeout(say.t); say.t = setTimeout(() => toast.classList.remove('show'), 1800); };
  const next = () => go(cur + 1), prev = () => go(cur - 1);
  const fs = () => { const el = document.documentElement; if (!document.fullscreenElement) (el.requestFullscreen ? el.requestFullscreen() : Promise.resolve()).catch(() => say('Fullscreen is not available here.')); else document.exitFullscreen(); };
  const toggleNotes = () => { notes = !notes; $('#deck-notes').setAttribute('aria-pressed', String(notes)); go(cur, true); say(notes ? 'Speaker notes on' : 'Speaker notes off'); };
  const mute = () => { const m = music.toggleMute(); say(m ? 'Music muted' : 'Music on'); $('#deck-mute').setAttribute('aria-pressed', String(m)); };
  $('#deck-next').addEventListener('click', next); $('#deck-prev').addEventListener('click', prev); $('#deck-fs').addEventListener('click', fs); $('#deck-notes').addEventListener('click', toggleNotes); $('#deck-mute').addEventListener('click', mute);
  document.addEventListener('keydown', e => {
    if (e.target.closest('input,textarea,select,video') || e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.key;
    if (k === 'ArrowRight' || k === 'PageDown' || (k === ' ' && !e.target.closest('button,a')) || k === 'Enter' && !e.target.closest('button,a')) { e.preventDefault(); next(); }
    else if (k === 'ArrowLeft' || k === 'PageUp' || k === 'Backspace') { e.preventDefault(); prev(); }
    else if (k === 'Home') { e.preventDefault(); go(0); } else if (k === 'End') { e.preventDefault(); go(els.length - 1); }
    else if (k === 'f' || k === 'F') fs(); else if (k === 'n' || k === 'N') toggleNotes(); else if (k === 'm' || k === 'M') mute();
  });
  deckEl.addEventListener('click', e => { if (e.target.closest('a,button,video,.slot,input,.notes')) return; const r = deckEl.getBoundingClientRect(); if (e.clientX - r.left < r.width * .22) prev(); else next(); });
  let tx = null; deckEl.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true }); deckEl.addEventListener('touchend', e => { if (tx == null) return; const dx = e.changedTouches[0].clientX - tx; tx = null; if (Math.abs(dx) > 50) (dx < 0 ? next : prev)(); }, { passive: true });
  addEventListener('hashchange', () => go(hashIdx(), true));
  let idle = 0; const hdr = $('#site-header'); const wake = () => { hdr.classList.remove('hide'); clearTimeout(idle); idle = setTimeout(() => { if (!document.querySelector('#nav.open,.grp.open,#music-pop:not([hidden])')) hdr.classList.add('hide'); }, 3500); };
  ['pointermove', 'keydown', 'touchstart'].forEach(ev => addEventListener(ev, wake, { passive: true })); wake();
  go(hashIdx(), true);
}

/* ---------------------------------------------------------------- run */
const RUN = { home: renderHome, story: renderStory, chapter: renderChapter, videos: renderVideos, capabilities: renderCapabilities, processes: renderProcesses, roadmap: renderRoadmap, crew: renderCrewPage, presentation: renderPresentation };
const run = () => { try { if (RUN[page]) RUN[page](); } catch (err) { console.error(err); } if (page === 'home') { /* hero art loads from static markup */ } };
if (window.SCI) run(); else addEventListener('sci-ready', run);
})();
