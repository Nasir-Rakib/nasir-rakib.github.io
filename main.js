/* App entry: head setup, render the page, wire up behavior. */

function setupHead() {
  document.title = SITE.fullName;
  const add = (tag, attrs) => {
    const el = document.createElement(tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    document.head.appendChild(el);
  };
  add('meta', { name: 'viewport', content: 'width=device-width, initial-scale=1' });
  add('meta', { name: 'description', content: SITE.description });
  add('link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' });
  add('link', { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;700&family=Quicksand:wght@400;500;600&display=swap' });
  const style = document.createElement('style');
  style.textContent = CSS;
  document.head.appendChild(style);
  if (SITE.goatCounterCode) {
    add('script', { 'data-goatcounter': `https://${SITE.goatCounterCode}.goatcounter.com/count`, async: '', src: '//gc.zgo.at/count.js' });
  }
}

function wireUp() {
  document.querySelectorAll('img[data-remove]').forEach(img =>
    img.addEventListener('error', () => img.remove(), { once: true }));
  document.querySelectorAll('img[data-fallback]').forEach(img =>
    img.addEventListener('error', () => { img.src = AVATAR_FALLBACK; }, { once: true }));

  // Active nav link while scrolling (News is a fixed panel, so it is excluded)
  const links = [...document.querySelectorAll('#nav a')].filter(a => a.getAttribute('href') !== '#news');
  const sections = links.map(a => document.querySelector(a.getAttribute('href')));
  const setActive = () => {
    const y = window.scrollY + 120;
    let idx = 0;
    sections.forEach((s, i) => { if (s && s.offsetTop <= y) idx = i; });
    links.forEach((a, i) => a.classList.toggle('active', i === idx));
  };
  window.addEventListener('scroll', setActive, { passive: true });
  setActive();

  // Mobile menu + news flash
  const sidebar = document.getElementById('sidebar');
  document.getElementById('menuBtn').onclick = () => sidebar.classList.toggle('open');
  document.getElementById('nav').addEventListener('click', e => {
    if (e.target.tagName !== 'A') return;
    sidebar.classList.remove('open');
    if (e.target.getAttribute('href') === '#news') {
      const n = document.getElementById('news');
      n.classList.add('flash');
      setTimeout(() => n.classList.remove('flash'), 1200);
    }
  });
}

setupHead();
document.body.innerHTML = HomePage(SITE);
wireUp();
