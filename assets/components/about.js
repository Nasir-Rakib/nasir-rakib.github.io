Components.About = site => {
  const part = x => typeof x === 'string' ? esc(x) : `<a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.text)}</a>`;
  const para = p => `<p>${[].concat(p).map(part).join('')}</p>`;
  const entry = e => `<li><strong>${esc(e.title)}</strong>${e.focus ? `<br><em>Focus:</em> ${esc(e.focus)}` : ''}
    ${e.dates ? `<br><span class="dates">${esc(e.dates)}</span>` : ''}<br>${esc(e.org)}</li>`;
  return `
<section id="about">
  <h3>About</h3>
  ${site.about.map(para).join('')}
  <p class="areas"><strong>Research areas:</strong> ${site.researchAreas.map(a => `<span class="tag">${esc(a)}</span>`).join(' ')}</p>

  <h4 class="sub">Experience</h4>
  <ul class="entries">${site.experience.map(e => `<li><strong>${esc(e.title)}</strong><br><span class="dates">${esc(e.dates)}</span><br>${esc(e.org)}</li>`).join('')}</ul>

  <h4 class="sub">Education</h4>
  <ul class="entries">${site.education.map(entry).join('')}</ul>

  <h4 class="sub">Awards</h4>
  <ul class="plain">${site.awards.map(a => `<li>${esc(a)}</li>`).join('')}</ul>

  <h4 class="sub">Organization Involvement</h4>
  <ul class="entries">${site.involvement.map(entry).join('')}</ul>

 
</section>`;
};

//  <h4 class="sub">Skills &amp; Expertise</h4>
//   <table class="skills">
//     <thead><tr><th>Areas</th><th>Tools / Technologies</th></tr></thead>
//     <tbody>${site.skills.map(s => `<tr><td>${esc(s.area)}</td><td>${esc(s.tools)}</td></tr>`).join('')}</tbody>
//   </table>