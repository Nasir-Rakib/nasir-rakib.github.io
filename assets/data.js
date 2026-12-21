/* All editable content. Components read from this; nothing else needs editing. */
const SITE = {
  name: 'Nasir Rakib',
  fullName: 'Mohammad Abu Nasir Rakib',
  role: 'Postdoctoral Research Associate',
  affiliation: 'University of Tennessee, Knoxville',
  tagline: 'Material Literacy',
  description: 'Postdoctoral Research Associate, University of Tennessee, Knoxville. Digital fabrication, e-textiles, sustainability, HCI.',
  headshot: 'images/headshot.png',
  heroImage: 'images/hero-bg.png',
  goatCounterCode: '', // optional free analytics, e.g. 'nasirrakib'

  nav: [
    { id: 'about', label: 'About' },
    { id: 'publications', label: 'Publications' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'news', label: 'News' }
  ],

  social: [
    { label: 'Scholar', url: 'https://scholar.google.com/citations?hl=en&user=gPfAIVQAAAAJ' },
    { label: 'GitHub', url: 'https://github.com/nasir-rakib' },
    { label: 'Email', url: 'mailto:mrakib2@utk.edu' }
  ],

  hero: {
    title: 'Making with ordinary materials',
    text: 'Digital Fabrication & E-Textiles',
    buttonLabel: 'View Portfolio',
    buttonTarget: '#portfolio'
  },

  /* Paragraphs may contain links as { text, url } parts inside an array. */
  about: [
    [
      'PhD in human-computer interaction at the University of Texas at Arlington (August 2026), advised by ',
      { text: 'Dr. Cesar Torres', url: 'http://cearto.com/' },
      ', and Postdoctoral Research Associate at the University of Tennessee, Knoxville (through August 2027). My focus is making with ordinary materials: computational textiles, e-textiles, and digital fabrication that make smart and sustainable textile manufacturing more interactive and accessible.'
    ],
    [
      'I bring textile engineering and computer science training to HCI, and I build what I study, from hand-embroidered liquid crystal displays to thermoplastic kilnforms. I work with makers, and I am eager to collaborate with interdisciplinary teams.'
    ],
    [
      'Published at ACM CHI, ACM DIS, and Creativity and Cognition, and in peer-reviewed textiles and materials science journals. Open to faculty, lecturer, postdoctoral, and research-scientist opportunities in the 2026–2027 cycle.'
    ]
  ],

  researchAreas: ['HCI', 'Digital Fabrication', 'e-Textiles', 'Sustainability', 'Biomaterials'],

  experience: [
    { dates: '[add start] – August 2027', org: 'University of Tennessee, Knoxville', title: 'Postdoctoral Research Associate' },
    { dates: 'October 2020 – [add end date]', org: 'Texas Tech University', title: 'Graduate Research Assistant' },
    { dates: 'August 2019 – September 2020', org: 'Texas Tech University', title: 'Graduate Teaching Assistant' }
  ],

  education: [
    { title: 'Ph.D. in Computer Science', focus: 'Human-Computer Interaction', dates: 'August 2021 – August 2026', org: 'The University of Texas at Arlington, Texas' },
    { title: 'Interdisciplinary Masters', focus: 'Clothing Comfort, Sustainability', dates: 'August 2019 – December 2020', org: 'Texas Tech University, Lubbock, Texas, USA' },
    { title: 'B.Sc. in Engineering', focus: 'Fabrication', dates: '', org: 'University of Chittagong, Bangladesh' }
  ],

  awards: [
    'Runner-up graduate best paper award by ACRA/AMA (2021)',
    'Sara Douglas Doctoral Fellowship by International Textile and Apparel Association (2021)',
    'Sweden-Bangladesh Sponsored Travel Grant (2021)',
    'TTU Pres Doc Ex RA Spring (2020)',
    'ORIS GLISSON FELLOWSHIP: Outstanding Beginning Masters Student Award by International Textile and Apparel Association (2020)',
    'Helen DeVitt Jones Graduate Fellowship from Graduate School, TTU (2019–2021)',
    'Top Four Excellent Performance Award by Dansk Mode & Fashion, Sociability, and BGMEA University (2018)'
  ],

  involvement: [
    { title: 'President of Graduate Student Council (GSC)', dates: 'May 2024 – April 2025', org: 'The University of Texas at Arlington (UTA)' },
    { title: 'Chief Executive Officer, Graduate Student Council (GSC)', dates: 'August 2022 – April 2024', org: 'The University of Texas at Arlington (UTA), Arlington, USA' }
  ],

  skills: [
    { area: '3D Designing & Prototyping', tools: 'Adobe Illustrator, Adobe Premiere Pro, Adobe Lightroom, FIGMA' },
    { area: '3D Prototyping', tools: 'Fusion360, TinkerCAD, OpenSCAD, Abaqus' },
    { area: 'Programming', tools: 'Python, JavaScript, Node.js, React, HTML, CSS' },
    { area: 'AR/VR App Development', tools: 'Unity, AR.js (location-based, marker-based, and image-based AR)' },
    { area: 'Digital Fabrication', tools: 'Laser Cutting, 3D Printing, SLA Printing, Silicone, Clay Printing' },
    { area: 'Textile and Fashion', tools: 'Design Scope Victor, CLO3D' },
    { area: 'Ontology', tools: 'Protege' },
    { area: 'Biomaterials', tools: 'Scoby Kombucha' },
    { area: 'Interaction Design', tools: 'Responsive and adaptive UIs using materials such as textiles, SMA, leather, glass, plastics, and others' }
  ],

  publications: [
    { title: 'Clothing suggestions based on comfort extracted from physiological and emotional parameters', authors: 'Chang, H. J., Rakib, M. A. N., Foysal, M. K. H., & Chong, J. W.', venue: 'International Journal of Clothing Science and Technology, 36(5), 761–775', year: '2024', acceptance: '', link: 'https://www.emerald.com/insight/content/doi/10.1108/ijcst-10-2022-0141/full/html', image: 'images/pubs/clothing-comfort.jpg' },
    { title: 'BraidFlow: A Flow-annotated Dataset of Kumihimo Braidmaking Activity', authors: 'Zaman, A., Endow, S., Rakib, M. A. N., & Torres, C.', venue: 'ACM Designing Interactive Systems Conference (DIS), pp. 839–855', year: '2023', acceptance: '', link: 'https://dl.acm.org/doi/abs/10.1145/3563657.3596026', image: 'images/pubs/braidflow.png' },
    { title: 'Thermoplastic Kilnforms: Extending Glass Kilnforming Techniques to Thermoplastic Materials using Ontology-Driven Design', authors: 'Rakib, M. A. N., Scidmore, J., Ginsberg, J., & Torres, C.', venue: 'ACM Designing Interactive Systems Conference (DIS), pp. 263–281', year: '2023', acceptance: '', link: 'https://dl.acm.org/doi/abs/10.1145/3563657.3596027', image: 'images/pubs/kilnform.png' },
    { title: 'An Exploration of Transformative Learning Applied to the Triple Bottom Line of Sustainability for Fashion Consumers', authors: 'Chang, H. J., Rakib, N., & Min, J.', venue: 'Sustainability, 15(12), 9300', year: '2023', acceptance: '', link: 'https://www.mdpi.com/2071-1050/15/12/9300', image: 'images/pubs/transformative-learning.jpg' },
    { title: 'Embr: A Creative Framework for Hand Embroidered Liquid Crystal Textile Displays', authors: 'Endow, S., Rakib, M. A. N., Srivastava, A., Rastegarpouyani, S., & Torres, C.', venue: 'ACM CHI Conference on Human Factors in Computing Systems, pp. 1–14', year: '2022', acceptance: '', link: 'https://dl.acm.org/doi/abs/10.1145/3491102.3502117', image: 'images/pubs/embr.png' },
    { title: 'Effective sustainability messages triggering consumer emotion and action: An application of the social cognitive theory and the dual-process model', authors: 'Rakib, M. A. N., Chang, H. J., & Jones, R. P.', venue: 'Sustainability, 14(5), 2505', year: '2022', acceptance: '', link: 'https://www.mdpi.com/2071-1050/14/5/2505', image: 'images/pubs/sustainability-messages.jpg' },
    { title: 'A typology of online shopping consumers and its relation to online shopping perception and obsession (Conference Abstract)', authors: 'Chang, H. J., Dokko, J., Min, J., & Rakib, M. A. N.', venue: 'International Textile and Apparel Association Annual Conference Proceedings, Vol. 77, No. 1', year: '2020', acceptance: '', link: 'https://www.iastatedigitalpress.com/itaa/article/id/9484/', image: 'images/pubs/online-shopping.jpg' },
    { title: 'Mechanical Properties of Weft-Knitted Spacer Fabrics Integrated with Silica Aerogels', authors: 'Rashedul Islam, S., Weidong, Y., Jinhua, J., & Abu Nasir Rakib, M.', venue: 'Journal of Donghua University (English Edition), 36(6)', year: '2019', acceptance: '', link: 'https://www.researchgate.net/profile/Syed-Rashedul-Islam/publication/338498008_Mechanical_Properties_of_Weft-Knitted_Spacer_Fabrics_Integrated_with_Silica_Aerogels/links/6419725592cfd54f8418ac11/Mechanical-Properties-of-Weft-Knitted-Spacer-Fabrics-Integrated-with-Silica-Aerogels.pdf', image: 'images/pubs/silica-aerogels.jpg' }
  ],

  fullPublicationsUrl: 'https://scholar.google.com/citations?hl=en&user=gPfAIVQAAAAJ&view_op=list_works&sortby=pubdate',

  portfolio: [
    { image: 'images/portfolio/proxima.png', caption: 'Proxima: crochet activity steering system', height: 220 },
    { image: 'images/portfolio/display.png', caption: 'Embroidery stitch samples on liquid crystal textile', height: 260 },
    { image: 'images/portfolio/beadle.png', caption: 'Beadle: 3D-printed sensing prototypes', height: 260 },
    { image: 'images/portfolio/freestanding.png', caption: 'Freestanding thermoplastic forms (ABS and PC)', height: 180 },
    { image: 'images/portfolio/tunecatalog.png', caption: 'Tune catalog', height: 240 }
  ],

  news: [
    { date: 'Aug 2026', text: 'Placeholder: Completed Ph.D. at UT Arlington.' },
    { date: 'Sep 2026', text: 'Placeholder: Started as Postdoctoral Research Associate at UT Knoxville.' },
    { date: 'Oct 2026', text: 'Placeholder: Paper accepted at [venue].' },
    { date: 'Nov 2026', text: 'Placeholder: Invited talk.' }
  ]
};
