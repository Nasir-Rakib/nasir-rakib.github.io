Components.PublicationCard = p => `
<article class="pub">
  <a class="thumb" href="${esc(p.link || '#')}" target="_blank" rel="noopener" aria-label="${esc(p.title)}">
    ${p.image ? `<img src="${esc(p.image)}" alt="${esc(p.title)}" loading="lazy" data-remove>` : ''}
  </a>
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
</section>`;
