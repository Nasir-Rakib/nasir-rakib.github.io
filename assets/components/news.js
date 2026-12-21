Components.Hero = site => `
<section id="home" class="hero" style="background-image:linear-gradient(90deg,rgba(255,255,255,.88) 0%,rgba(255,255,255,.55) 45%,rgba(255,255,255,0) 75%),url('${esc(site.heroImage)}')">
  <div class="hero-text">
    <h2>${site.hero.title}</h2>
    <p>${esc(site.hero.text)}</p>
    <a class="btn" href="${esc(site.hero.buttonTarget)}">${esc(site.hero.buttonLabel)}</a>
  </div>
</section>`;
