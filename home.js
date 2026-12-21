/* The single page: decides which components appear and in what order. */
const HomePage = site =>
  Components.Sidebar(site) +
  `<main class="main">
    ${Components.Hero(site)}
    ${Components.About(site)}
    ${Components.Publications(site)}
    ${Components.Portfolio(site)}
  </main>` +
  Components.News(site);
