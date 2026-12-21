Components.News = site => `
<aside class="news" id="news">
  <h4>News</h4>
  <ul>${site.news.map(n => `<li><time>${esc(n.date)}</time>${esc(n.text)}</li>`).join('')}</ul>
</aside>`;
