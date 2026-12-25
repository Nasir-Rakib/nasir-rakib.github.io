/* All editable content. Components read from this; nothing else needs editing. */
const SITE = {
  name: 'Nasir Rakib',
  fullName: 'Mohammad Abu Nasir Rakib',
  role: 'Postdoctoral Research Associate',
  affiliation: 'University of Tennessee, Knoxville',
  tagline: 'Human-AI Interaction',
  description: 'Postdoctoral Research Associate, University of Tennessee, Knoxville. Human-AI interaction, creativity support tool, digital fabrication, e-textiles, sustainability.',
  headshot: 'images/headshot.png',
  heroImage: 'images/BG2.png',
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
    { label: 'Email', url: 'mailto:mxr0164@mavs.uta.edu' }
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
      'I bring textile and computer science training to HCI, and I build what I study: embroidered displays that change with light, and kiln-formed plastics shaped by computational design. I work with learners and educators on fabrication and hands-on materials, and I collaborate with interdisciplinary teams.'
    ],
    [
      'Published at ACM CHI, ACM DIS, and Creativity and Cognition, and in peer-reviewed textiles and materials science journals. Open to faculty, lecturer, postdoctoral, and research-scientist opportunities in the 2026–2027 cycle.'
    ]
  ],

  researchAreas: ['HCI', 'Human-AI Interaction', 'Digital Fabrication', 'e-Textiles', 'Materials and AI Literacy'],

  experience: [
    { dates: 'October 2026 – current', org: 'University of Tennessee, Knoxville', title: 'Postdoctoral Research Associate' },
    { dates: 'August 2021 – May 2026', org: 'Texas Tech University', title: 'Graduate Research Assistant' },
    { dates: 'August 2019 – July 2021', org: 'Texas Tech University', title: 'Graduate Research and Teaching Assistant' }
  ],

  education: [
    { title: 'Ph.D. in Computer Science', focus: 'Human-Computer Interaction', dates: 'August 2021 – August 2026', org: 'The University of Texas at Arlington, Texas' },
    // { title: 'Interdisciplinary Masters', focus: 'Clothing Comfort, Sustainability', dates: 'August 2019 – December 2020', org: 'Texas Tech University, Lubbock, Texas, USA' },
    // { title: 'B.Sc. in Engineering', focus: 'Fabrication', dates: '', org: 'University of Chittagong, Bangladesh' }
  ],

  awards: [
    'Dissertation Fellowship, The University of Texas at Arlington (2026)',
    'Honorable Mention (top 5% of accepted papers), ACM Creativity and Cognition (C&C) 2026, for "Beadle: Exploring, Perceiving, and Redesigning Thermoplastic Materials using Fuse Beads" (2026)',
    'Runner-up, Graduate Best Paper Award, Academy of Marketing / American Collegiate Retailing Association (ACRA/AMA) (2021)',
    'Sara Douglas Doctoral Fellowship, International Textile and Apparel Association (ITAA) (2021)',
    'Sweden-Bangladesh Sponsored Travel Grant (2021)',
    'Presidential Doctoral Excellence Research Award (Spring), Texas Tech University (2020)',
    'Oris Glisson Fellowship for Outstanding Beginning Master\'s Student, International Textile and Apparel Association (ITAA) (2020)',
    'Helen DeVitt Jones Graduate Fellowship, Graduate School, Texas Tech University (2019–2021)'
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
    { area: 'Interaction Design', tools: 'Responsive and adaptive UIs using materials such as textiles, SMA, leather, glaszs, plastics, and others' }
  ],

  publications: [
    { title: 'Proxima: Supporting Skill Development in Crochet through Repertoire Retrieval-Augmented Generation', authors: 'Rakib, M. A. N., & Torres, C.', venue: 'ACM CHI, Coming soon', year: '2027', acceptance: 'Coming soon', link: '', image: 'images/pubs/proxima.png' },
    { title: 'Beadle: Exploring, Perceiving, and Redesigning Thermoplastic Materials using Fuse Beads', authors: 'Gardner, M. J., Rakib, M. A. N., & Torres, C.', venue: 'ACM Creativity and Cognition (C&C), pp. 457–471', year: '2026', acceptance: '20%', link: 'https://dl.acm.org/doi/10.1145/3803784.3807542', image: 'images/pubs/beadle.png' },
    { title: 'TuneCatalogs: Capturing the Goldilocks Zone by Framing Opportunistic Tuning Practices', authors: 'Rakib, M. A. N., & Torres, C.', venue: 'ACM Designing Interactive Systems Conference (DIS), pp. 2585–2601', year: '2025', acceptance: '24%', link: 'https://dl.acm.org/doi/10.1145/3715336.3735827', image: 'images/pubs/tunecatalog.png' },
    { title: 'Clothing suggestions based on comfort extracted from physiological and emotional parameters', authors: 'Chang, H. J., Rakib, M. A. N., Foysal, M. K. H., & Chong, J. W.', venue: 'International Journal of Clothing Science and Technology, 36(5), 761–775', year: '2024', acceptance: '23%', link: 'https://www.emerald.com/insight/content/doi/10.1108/ijcst-10-2022-0141/full/html', image: 'images/pubs/Comfort.png' },
    { title: 'BraidFlow: A Flow-annotated Dataset of Kumihimo Braidmaking Activity', authors: 'Zaman, A., Endow, S., Rakib, M. A. N., & Torres, C.', venue: 'ACM Designing Interactive Systems Conference (DIS), pp. 839–855', year: '2023', acceptance: '21.5%', link: 'https://dl.acm.org/doi/abs/10.1145/3563657.3596026', image: 'images/pubs/Braidflow.png' },
    { title: 'Thermoplastic Kilnforms: Extending Glass Kilnforming Techniques to Thermoplastic Materials using Ontology-Driven Design', authors: 'Rakib, M. A. N., Scidmore, J., Ginsberg, J., & Torres, C.', venue: 'ACM Designing Interactive Systems Conference (DIS), pp. 263–281', year: '2023', acceptance: '21.5%', link: 'https://dl.acm.org/doi/abs/10.1145/3563657.3596027', image: 'images/pubs/kilnform.png' },
    { title: 'Embr: A Creative Framework for Hand Embroidered Liquid Crystal Textile Displays', authors: 'Endow, S., Rakib, M. A. N., Srivastava, A., Rastegarpouyani, S., & Torres, C.', venue: 'ACM CHI Conference on Human Factors in Computing Systems, pp. 1–14', year: '2022', acceptance: '24.7%', link: 'https://dl.acm.org/doi/abs/10.1145/3491102.3502117', image: 'images/pubs/Embr.png' },
    { title: 'Effective sustainability messages triggering consumer emotion and action: An application of the social cognitive theory and the dual-process model', authors: 'Rakib, M. A. N., Chang, H. J., & Jones, R. P.', venue: 'Sustainability, 14(5), 2505', year: '2022', acceptance: '29%', link: 'https://www.mdpi.com/2071-1050/14/5/2505', image: 'images/pubs/Sustainablility.png' }
  ],

  fullPublicationsUrl: 'https://scholar.google.com/citations?hl=en&user=gPfAIVQAAAAJ&view_op=list_works&sortby=pubdate',

  portfolio: [], // to be added later: { image, caption, height }s
  portfolioPdf: 'files/portfolio.pdf',

    news: [
    { date: 'Dec 2026', text: '🎉 My paper "Proxima: Supporting Skill Development in Crochet through Repertoire Retrieval-Augmented Generation" was accepted to CHI 2027. See you in Pittsburgh!' },
    { date: 'May 2026', text: 'A co-authored paper received an Honorable Mention (top 5%) at ACM Creativity and Cognition (C&C).' },
    { date: 'Apr 2026', text: 'A co-authored paper was accepted to ACM Creativity and Cognition (C&C).' },
    { date: 'Oct 2026', text: 'Started as Postdoctoral Research Associate at the University of Tennessee, Knoxville.' },
    { date: 'Aug 2026', text: '🎉 Defended and completed my Ph.D. in Human-Computer Interaction at UT Arlington.' }
  ]
};
