Components.PortfolioCard = i => `
<figure class="card">
  <div class="ph" style="min-height:${Number(i.height) || 200}px">
    <img src="${esc(i.image)}" alt="${esc(i.caption)}" loading="lazy" data-remove>
  </div>
  <p>${esc(i.caption)}</p>
</figure>`;

Components.Portfolio = site => `
<section id="portfolio">
  <h3>Portfolio</h3>
  <div class="grid">${site.portfolio.map(Components.PortfolioCard).join('')}</div>
</section>`;
