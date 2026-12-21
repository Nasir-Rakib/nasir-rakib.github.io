Components.Sidebar = site => `
<aside class="sidebar" id="sidebar">
  <img class="avatar" src="${esc(site.headshot)}" alt="Headshot of ${esc(site.name)}" data-fallback>
  <h1 class="name">${esc(site.name)}</h1>
  <p class="subtitle"><span>${esc(site.role)}</span> · ${esc(site.affiliation)}<br>${esc(site.tagline)}</p>
  <nav id="nav">
    ${site.nav.map((n, i) => `<a href="#${n.id}"${i === 0 ? ' class="active"' : ''}>${esc(n.label)}</a>`).join('')}
  </nav>
  <div class="social">
    ${site.social.map(s => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a>`).join('')}
  </div>
</aside>
<button class="menu-btn" id="menuBtn" aria-label="Menu">☰</button>`;
