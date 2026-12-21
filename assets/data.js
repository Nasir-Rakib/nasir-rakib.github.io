/* All editable content. Components read from this; nothing else needs editing. */
const SITE = {
  name: 'Nasir Rakib',
  fullName: 'Mohammad Abu Nasir Rakib',
  role: 'Postdoctoral Research Associate',
  affiliation: 'University of Tennessee, Knoxville',
  tagline: 'Material Literacy',
  description: 'Postdoctoral Research Associate, University of Tennessee, Knoxville. Material literacy, textiles, e-textiles, HCI.',
  headshot: 'images/headshot.jpg',
  heroImage: 'images/hero.jpg',
  goatCounterCode: '', // optional free analytics, e.g. 'nasirrakib'

  nav: [
    { id: 'about', label: 'About' },
    { id: 'publications', label: 'Publications' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'news', label: 'News' }
  ],

  social: [
    { label: 'Scholar', url: 'https://scholar.google.com/' },
    { label: 'GitHub', url: 'https://github.com/nasir-rakib' },
    { label: 'Email', url: 'mailto:mrakib2@utk.edu' }
  ],

  hero: {
    title: 'Making materials<br>legible.',
    text: 'Human-centered computational approaches that connect material exploration, knowledge sharing, and skill development.',
    buttonLabel: 'View Portfolio',
    buttonTarget: '#portfolio'
  },

  about: [
    'I am a Postdoctoral Research Associate at the University of Tennessee, Knoxville. I completed my Ph.D. in Human-Computer Interaction at the University of Texas at Arlington, after training in textile engineering and computer science.',
    'My work focuses on material literacy: the ability to understand and work with materials, tools, techniques, and their relationships. I teach fabric design, textile structures, apparel manufacturing, and fashion design with CLO3D.'
  ],

  publications: [
    { title: 'Embr: [add full title]', authors: '[add authors]', venue: 'ACM CHI', year: '2022', acceptance: '', link: '', image: 'images/pubs/embr.jpg' },
    { title: 'BraidFlow: [add full title]', authors: '[add authors]', venue: 'ACM DIS', year: '2023', acceptance: '', link: '', image: 'images/pubs/braidflow.jpg' },
    { title: 'Thermoplastic Kilnforms: [add full title]', authors: '[add authors]', venue: 'ACM DIS', year: '2023', acceptance: '', link: '', image: 'images/pubs/kilnforms.jpg' }
  ],

  portfolio: [
    { image: 'images/portfolio/item1.jpg', caption: 'Placeholder: e-textile sample', height: 260 },
    { image: 'images/portfolio/item2.jpg', caption: 'Placeholder: woven structure', height: 180 },
    { image: 'images/portfolio/item3.jpg', caption: 'Placeholder: CLO3D garment', height: 220 },
    { image: 'images/portfolio/item4.jpg', caption: 'Placeholder: kilnformed thermoplastic', height: 280 }
  ],

  news: [
    { date: 'Aug 2026', text: 'Placeholder: Completed Ph.D. in Human-Computer Interaction at UT Arlington.' },
    { date: 'Sep 2026', text: 'Placeholder: Started as Postdoctoral Research Associate at UT Knoxville.' },
    { date: 'Oct 2026', text: 'Placeholder: Paper accepted at [venue].' },
    { date: 'Nov 2026', text: 'Placeholder: Invited talk on material literacy.' }
  ]
};
