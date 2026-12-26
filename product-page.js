/* Draws the product catalogue and the product pages from window.SCI_PRODUCTS (products.js). */
(() => {
  const { $, esc } = window.SCI;
  const D = window.SCI_PRODUCTS || { products: [], parts: {} };
  const art = f => `${D.art}${f}.webp`;
  const part = code => D.parts[code] || { name: code };
  const num = n => String(+Number(n).toFixed(3));
  const hours = h => (h < 1 ? `${num(h)} h (${Math.round(h * 60)} min)` : `${num(h)} h`);
  const made = D.products.filter(p => p.kind === 'made'), bought = D.products.filter(p => p.kind === 'bought');
  const toneOf = p => (p.kind === 'bought' ? 'bought' : /Confectionery/.test(p.place) ? 'sweet' : /Wrapping/.test(p.place) ? 'wrap' : 'toy');

  /* a drawn icon for every kind of step; a step photo replaces it when one is named in products.js */
  const ICONS = {
    cut: '<path d="M7 38 31 9l9 8L16 42z"/><path d="M12 31l5 5M17 24l5 5M22 17l5 5"/>',
    paint: '<path d="M38 6 21 25"/><path d="m18 22 8 8-8 3c-3 1-6 2-9 2 1-3 1-6 2-9z"/><path d="M33 36c2 2 6 2 7-1 1-2-1-4-3-6-1 2-3 4-4 7z"/>',
    assemble: '<circle cx="24" cy="24" r="7"/><path d="M24 6v6M24 36v6M6 24h6M36 24h6M11 11l4 4M33 33l4 4M37 11l-4 4M15 33l-4 4"/>',
    movement: '<path d="M18 36V12l20-4v24"/><circle cx="13" cy="36" r="5"/><circle cx="33" cy="32" r="5"/>',
    box: '<rect x="8" y="21" width="32" height="19" rx="2"/><rect x="6" y="14" width="36" height="8" rx="2"/><path d="M24 14v26"/><path d="M24 14c-3-8-13-8-11-2 1 4 8 2 11 2zM24 14c3-8 13-8 11-2-1 4-8 2-11 2z"/>',
    cook: '<path d="M9 22h30l-3 16a4 4 0 0 1-4 3H16a4 4 0 0 1-4-3z"/><path d="M5 22h38"/><path d="M16 10c0 3 3 3 3 7M24 8c0 3 3 3 3 9M32 10c0 3 3 3 3 7"/>',
    temper: '<path d="M20 28V10a4 4 0 0 1 8 0v18a8 8 0 1 1-8 0z"/><path d="M24 16v17"/><path d="M33 12h6M33 19h4"/>',
    scale: '<path d="M24 8v32M12 40h24M9 14h30"/><path d="M9 14 3 29h12zM39 14l-6 15h12z"/>',
    shells: '<path d="M9 39C7 21 19 8 40 8c0 21-12 33-31 31z"/><path d="M9 39 29 19"/>',
    rocker: '<path d="M5 29c9 11 29 11 38 0"/><path d="M13 29V15M35 29V15M13 15h22"/>',
    ruler: '<rect x="4" y="16" width="40" height="16" rx="2"/><path d="M12 16v6M20 16v9M28 16v6M36 16v9"/>',
    wrap: '<path d="M7 16 24 8l17 8v18L24 42 7 34z"/><path d="m7 16 17 8 17-8M24 24v18"/>',
    ribbon: '<path d="M24 24c-10-10-19-8-17-2s11 6 17 2zM24 24c10-10 19-8 17-2s-11 6-17 2z"/><path d="m24 26-6 14M24 26l6 14"/>',
    shelf: '<path d="M5 41h38"/><rect x="9" y="22" width="30" height="19"/><path d="M9 32h30M18 22v-7h12v7"/>'
  };
  const icon = k => `<svg class="step-ico" viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${ICONS[k] || ICONS.assemble}</svg>`;

  const pic = (file, alt, cls = '', lazy = true) => `<span class="pimg ${cls}"><img src="${art(file)}" alt="${esc(alt)}" decoding="async"${lazy ? ' loading="lazy"' : ''}></span>`;
  const qtyHtml = (q, u, lead = '') => `${lead}<b>${num(q)}</b> <small>${esc(u)}</small>`;
  const sourceLine = c => { const p = part(c); return p.made ? 'Made in the workshop' : p.from ? `From ${esc(p.from)}${p.alt ? `, also ${esc(p.alt)}` : ''}` : ''; };

  const partRow = l => {
    const p = part(l.item), from = sourceLine(l.item);
    return `<li class="part"><div class="part-name"><strong>${esc(p.name)}</strong><span class="code">${esc(l.item)}</span></div><div class="qty">${qtyHtml(l.qty, l.unit)}</div>`
      + (p.note || from ? `<p class="from">${p.note ? esc(p.note) + (from ? '. ' : '') : ''}${from}</p>` : '')
      + (l.sub ? `<div class="subparts"><p class="sub-title">${esc(p.name)}: ${esc(l.sub.title)}</p><ul class="parts">${l.sub.lines.map(partRow).join('')}</ul></div>` : '') + '</li>';
  };

  const card = p => `<a class="cat-card" data-tone="${toneOf(p)}" href="#${p.id}">${pic(p.hero, p.heroAlt, 'cat-photo', false)}<span class="cat-body"><span class="tag">${esc(p.tag)}</span><span class="cat-name">${esc(p.name)}</span><span class="cat-short">${esc(p.short)}</span><span class="cat-go">${p.kind === 'made' ? 'See what is inside and how it is made' : 'See where it comes from'} &rarr;</span></span></a>`;

  const insideHtml = p => {
    const i = p.inside; if (!i) return '';
    const extras = (i.also || []).map(a => `<div class="extra">${pic(a.image, a.alt, 'extra-pic')}<div><span class="kicker">${esc(a.label)}</span><p><strong>${esc(part(a.item).name)}</strong> ${qtyHtml(a.qty, a.unit)} <span class="muted">${esc(a.per)}</span></p><p class="from">${esc(a.text)}</p></div></div>`).join('')
      + (i.result ? `<div class="extra result">${pic(i.result.image, i.result.alt, 'extra-pic wideish')}<div><span class="kicker">${esc(i.result.label)}</span><p>${esc(i.result.text)}</p></div></div>` : '');
    return `<section class="blk inside" aria-labelledby="${p.id}-in"><h3 id="${p.id}-in">What's inside</h3>
      <div class="inside-grid"><figure class="parts-pic ${i.style === 'scene' ? 'scene' : 'cut'}">${pic(i.image, i.alt, 'parts-img')}</figure>
      <div class="parts-col"><p class="list-head"><strong>${esc(i.title)}</strong> <span>${esc(i.per)}</span></p><ul class="parts">${i.lines.map(partRow).join('')}</ul>${extras}${i.note ? `<p class="note">${esc(i.note)}</p>` : ''}</div></div></section>`;
  };

  const routeHtml = p => {
    const r = p.route; if (!r) return '';
    const total = r.ops.reduce((s, o) => s + o.hours, 0);
    return `<section class="blk route" aria-labelledby="${p.id}-rt"><h3 id="${p.id}-rt">Route in Dynamics 365</h3>
      <p class="muted">Route ${esc(r.id)}, version ${esc(r.version)}, approved and active at the ${esc(r.site)}. The operations, resources and run times below are the ones set up in Dynamics 365.</p>
      <div class="route-wrap"><table class="route-table"><thead><tr><th scope="col">Step</th><th scope="col">Operation</th><th scope="col">Resource</th><th scope="col">Run time ${esc(r.per)}</th></tr></thead><tbody>
      ${r.ops.map(o => `<tr><td data-l="Step"><span class="opno">${o.no}</span></td><td data-l="Operation"><strong>${esc(o.name)}</strong><span class="code">${esc(o.op)}</span></td><td data-l="Resource"><strong>${esc(o.resName)}</strong><span class="code">${esc(o.res)}</span></td><td data-l="Run time" class="rt">${hours(o.hours)}</td></tr>`).join('')}
      </tbody><tfoot><tr><th scope="row" colspan="3">All steps together</th><td class="rt">${hours(total)}</td></tr></tfoot></table></div></section>`;
  };

  const usesOf = (p, u) => {
    if (typeof u === 'string') { const l = (p.inside.lines || []).find(x => x.item === u); return { item: u, qty: l.qty, unit: l.unit }; }
    return u;
  };
  const stepHtml = (p, s, n) => {
    const g = p.guide, file = s.art || (g.art || {})[s.icon] || (D.stepArt || {})[s.icon];
    const op = s.route && p.route ? p.route.ops.find(o => o.no === s.route) : null;
    const uses = (s.uses || []).map(u => usesOf(p, u)).map(u => `<li><span>${esc(part(u.item).name)}</span> ${qtyHtml(u.qty, u.unit, u.made ? 'gives ' : '')}</li>`).join('');
    return `<li class="step" data-tone="${(n - 1) % 5}"><div class="step-vis"><span class="step-no" aria-hidden="true">${n}</span>${file ? pic(file, s.title, 'step-photo') : icon(s.icon)}</div>
      <div class="step-body"><h4><span class="sr-only">Step ${n}: </span>${esc(s.title)}</h4><p>${esc(s.text)}</p>${uses ? `<ul class="uses" aria-label="Parts for this step">${uses}</ul>` : ''}
      ${op ? `<p class="step-time"><span>Route step ${op.no}</span> ${esc(op.resName)}, ${hours(op.hours)} ${esc(p.route.per)}</p>` : ''}</div></li>`;
  };

  const guideHtml = p => {
    const g = p.guide; if (!g) return '';
    return `<section class="blk guide" id="${p.id}-guide" aria-labelledby="${p.id}-gd"><div class="guide-head"><div><p class="kicker">The workshop's guide</p><h3 id="${p.id}-gd">How to put it together</h3><p>${esc(g.intro)}</p>
      <p class="muted">Written for the bench. The quantities match the parts list${p.route ? ' and the times match the route' : ''} above.</p></div>
      <aside class="crew-tip">${g.aside.img ? `<img src="${esc(g.aside.img)}" alt="${esc(g.aside.alt)}" loading="lazy" decoding="async">` : ''}<div><strong>${esc(g.aside.who)}</strong><p>${esc(g.aside.tip)}</p></div></aside></div>
      <ol class="steps" style="--cols:${g.steps.length <= 5 ? g.steps.length : 3}">${g.steps.map((s, i) => stepHtml(p, s, i + 1)).join('')}</ol></section>`;
  };

  const supplyHtml = p => {
    const s = p.supply; if (!s) return '';
    return `<section class="blk supply" aria-labelledby="${p.id}-sp"><h3 id="${p.id}-sp">Where it comes from</h3>
      <ol class="flow"><li><span class="kicker">Supplier</span><strong>${esc(s.from)}</strong></li><li><span class="kicker">Arrives at</span><strong>${esc(s.where)}</strong></li><li><span class="kicker">Ready for</span><strong>${esc(s.use)}</strong></li></ol><p>${esc(s.text)}</p></section>`;
  };

  const factsHtml = p => `<dl class="facts">${p.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`;

  const productHtml = p => `<article class="prod paper" id="${p.id}" data-tone="${toneOf(p)}">
    <div class="prod-head">${pic(p.hero, p.heroAlt, 'hero-photo', false)}
      <div class="prod-intro"><span class="tag">${esc(p.tag)}</span><h2>${esc(p.name)}</h2><p class="about">${esc(p.about)}</p>${factsHtml(p)}
        <div class="actions no-print">${p.guide ? `<button class="btn btn-gold" type="button" data-print="${p.id}"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 9V3h10v6M7 17H4v-7h16v7h-3M7 14h10v7H7z"/></svg>Print instructions</button><a class="btn btn-ghost-paper" href="#${p.id}-guide">Jump to the guide</a>` : ''}<a class="btn btn-ghost-paper" href="#catalogue">All products</a></div></div></div>
    ${insideHtml(p)}${routeHtml(p)}${guideHtml(p)}${supplyHtml(p)}
    <p class="prod-links no-print">${p.links.map(([t, h]) => `<a class="text-link-paper" href="${esc(h)}">${esc(t)} &rarr;</a>`).join('')}</p>
    <p class="print-foot">Santa Claus Industries. ${esc(p.name)}, item ${esc(p.code)}.</p></article>`;

  $('#catalogue-made').innerHTML = made.map(card).join('');
  $('#catalogue-bought').innerHTML = bought.map(card).join('');
  $('#product-list').innerHTML = D.products.map(productHtml).join('');

  /* a picture that fails to load stays quiet: no broken-image icon, the warm panel behind it remains */
  document.addEventListener('error', e => { const w = e.target.tagName === 'IMG' && e.target.closest('.pimg'); if (w) w.classList.add('img-missing'); }, true);
  document.querySelectorAll('.pimg img').forEach(im => { if (im.complete && im.naturalWidth === 0) im.closest('.pimg').classList.add('img-missing'); });

  /* print one product: everything else is hidden by products.css while the class is set */
  const done = () => { document.body.classList.remove('print-one'); document.querySelectorAll('.print-this').forEach(a => a.classList.remove('print-this')); };
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-print]'); if (!b) return;
    const a = document.getElementById(b.dataset.print); if (!a) return;
    document.body.classList.add('print-one'); a.classList.add('print-this');
    window.print();
  });
  addEventListener('afterprint', done);

  if (location.hash.length > 1) { const t = document.getElementById(decodeURIComponent(location.hash.slice(1))); if (t) requestAnimationFrame(() => t.scrollIntoView()); }
})();
