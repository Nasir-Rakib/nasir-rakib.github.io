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
    <iframe src="${esc(site.portfolioPdf)}#view=FitH" title="Portfolio PDF" loading="lazy"
      style="width:100%;height:80vh;border:1px solid #e3e7ee;border-radius:10px"></iframe>
    <p style="font-size:.85rem;color:#6b7280">If the preview doesn't load (common on phones), use the buttons above.</p>`
  : site.portfolio.length
    ? `<div class="grid">${site.portfolio.map(Components.PortfolioCard).join('')}</div>`
    : '<p>Portfolio coming soon.</p>'}
</section>`;
