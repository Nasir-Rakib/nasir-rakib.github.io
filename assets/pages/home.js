/* The single page: decides which components appear and in what order. */
const render = (name, site) =>
  typeof Components[name] === 'function' ? Components[name](site) : (console.warn(`Missing component: ${name}`), '');

const HomePage = site =>
  render('Sidebar', site) +
  `<main class="main">
    ${['Hero', 'About', 'Publications', 'Portfolio'].map(n => render(n, site)).join('')}
  </main>` +
  render('News', site);