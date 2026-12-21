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
  ${site.portfolioPdf ? `
    <p>
      <a class="btn" href="${esc(site.portfolioPdf)}" target="_blank" rel="noopener">Open in new tab</a>
      <a class="btn" href="${esc(site.portfolioPdf)}" download>Download PDF</a>
    </p>
    <div style="position:relative;width:100%;height:0;padding-bottom:130%">
      <embed src="${esc(site.portfolioPdf)}#page=1" type="application/pdf"
        style="position:absolute;top:0;left:0;width:100%;height:100%;border:none">
    </div>
    <p style="font-size:.85rem;color:#6b7280">If the preview doesn't load (common on phones), use the buttons above.</p>`
  : site.portfolio.length
    ? `<div class="grid">${site.portfolio.map(Components.PortfolioCard).join('')}</div>`
    : '<p>Portfolio coming soon.</p>'}
</section>`;
