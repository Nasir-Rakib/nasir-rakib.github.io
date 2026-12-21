Components.PublicationCard = p => `
<article class="pub" data-title="${esc(p.title)}">
  <${p.link ? `a href="${esc(p.link)}" target="_blank" rel="noopener"` : 'div'} class="thumb" aria-label="${esc(p.title)}">
    ${p.image ? `<img src="${esc(p.image)}" alt="${esc(p.title)}" loading="lazy" data-remove>` : ''}
    ${p.link ? '<span class="visited-badge">✓ Visited</span>' : ''}
  </${p.link ? 'a' : 'div'}>
  <div class="body">
    <h5>${esc(p.title)}</h5>
    <p class="authors">${dash(p.authors)}</p>
    <div class="meta">
      <span class="tag">${dash(p.venue)}</span>
      <span>${dash(p.year)}</span>
      <span>Acceptance rate: ${dash(p.acceptance)}</span>
    </div>
  </div>
</article>`;

Components.Publications = site => `
<section id="publications">
  <h3>Publications</h3>
  <div class="pubs">${site.publications.map(Components.PublicationCard).join('')}</div>
  <p class="pub-note" style="margin:22px 0 0;font-size:.9rem;font-weight:700">Full details of publications can be found on my <a href="${esc(site.fullPublicationsUrl)}" target="_blank" rel="noopener" style="font-weight:700">Google Scholar</a> page.</p>
</section>`;

/* Click feedback: mark a clicked publication as visited and remember it. */
(() => {
  const KEY = 'visitedPubs';
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };
  const mark = t => {
    const card = [...document.querySelectorAll('.pub')].find(c => c.dataset.title === t);
    if (card) card.classList.add('visited');
  };
  document.addEventListener('click', e => {
    const link = e.target.closest('.pub .thumb[href]');
    if (!link) return;
    const card = link.closest('.pub');
    card.classList.add('visited');
    const list = read();
    if (!list.includes(card.dataset.title)) localStorage.setItem(KEY, JSON.stringify([...list, card.dataset.title]));
  });
  window.addEventListener('load', () => read().forEach(mark));
})();
