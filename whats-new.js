/* Renders window.SCI_NEWS (news.js) as dated groups with category filters. */
(() => {
  const { $, esc } = window.SCI;
  const news = window.SCI_NEWS || [];
  const COLOURS = { Configuration: '#6fb6ff', Testing: '#47d79a', 'Video production': '#ffb454', 'Video completion': '#ff9bd0', Website: '#a98bff' };
  const list = $('#news-list'), bar = $('#news-filter'), updated = $('#news-updated');
  const day = d => new Date(`${d}T12:00`).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
  const dates = items => [...new Set(items.map(n => n.date))].sort().reverse();
  const item = n => `<li class="panel news-item" style="--c:${COLOURS[n.category] || '#ffd25a'}"><span class="badge">${esc(n.category)}</span><h3>${esc(n.title)}</h3><p>${esc(n.text)}</p>${n.link ? `<a class="text-link" href="${esc(n.link)}">${esc(n.label || 'Read more')} &rarr;</a>` : ''}</li>`;
  const draw = category => {
    const shown = news.filter(n => category === 'All' || n.category === category);
    list.innerHTML = shown.length
      ? dates(shown).map(d => `<section class="news-day"><h2>${day(d)}</h2><ul class="news-list">${shown.filter(n => n.date === d).map(item).join('')}</ul></section>`).join('')
      : '<p class="muted news-day">Nothing here yet. Check back soon.</p>';
    bar.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === category)));
  };
  bar.innerHTML = ['All', ...Object.keys(COLOURS)].map(c => `<button class="chip" type="button" data-v="${c}">${c} (${news.filter(n => c === 'All' || n.category === c).length})</button>`).join('');
  bar.addEventListener('click', e => { const b = e.target.closest('button'); if (b) draw(b.dataset.v); });
  if (news.length) updated.textContent = `Last updated ${day(dates(news)[0])}.`;
  draw('All');
})();
