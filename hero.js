Components.Hero = site => `
<section id="home" class="hero">
  <div class="hero-text">
    <h2>${site.hero.title}</h2>
    <p>${esc(site.hero.text)}</p>
    <a class="btn" href="${esc(site.hero.buttonTarget)}">${esc(site.hero.buttonLabel)}</a>
  </div>
  <div class="hero-img"><img src="${esc(site.heroImage)}" alt="Textile or e-textile work" data-remove></div>
</section>`;
