Components.About = site => `
<section id="about">
  <h3>About</h3>
  ${site.about.map(p => `<p>${esc(p)}</p>`).join('')}
</section>`;
