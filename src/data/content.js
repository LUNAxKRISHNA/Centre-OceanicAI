// All page copy, condensed from COAI_Website_Content_v2.docx (see docs/design-prd.md §5).

export const hero = {
  eyebrow: 'Centre for Oceanic AI · Chinmaya Vishwa Vidyapeeth',
  title: 'Intelligence from the Deep',
  tagline: 'Artificial intelligence, robotics and ocean science for healthy seas and resilient coasts.',
}

export const about = {
  intro:
    'The Centre for Oceanic AI applies artificial intelligence, ocean robotics and satellite data to the study and protection of our seas. From the coral reefs of Lakshadweep and the Gulf of Mannar to the fjords of the Arctic, we build tools that help scientists, fishers, coastal managers and students understand the ocean and act in time.',
  stats: [
    { value: 1, suffix: '', label: 'Granted Indian patent', icon: 'patent' },
    { value: 4, suffix: '', label: 'AI platforms', icon: 'cpu' },
    { value: 3, suffix: '', label: 'In-house ocean vehicles' },
    { value: 6, suffix: '+', label: 'Ongoing research projects', icon: 'flask' },
    { value: 2, suffix: '+', label: 'Funded projects', icon: 'award' },
    { value: 35, suffix: '+', label: 'Events, talks & workshops', icon: 'calendar' },
  ],
  vision:
    'To become a pioneering research centre in oceanic AI and marine informatics, creating real-world impact for the ocean and the communities that depend on it.',
  mission: [
    'Develop AI-powered solutions for monitoring, forecasting and managing ocean and coastal systems.',
    'Promote research, innovation and entrepreneurship in applied AI for the blue economy.',
    'Foster indigenous marine technology, from smart sensors to autonomous vehicles.',
    'Create experiential learning through deep-tech research, IP generation and startup incubation.',
  ],
  timeline: [
    { year: '2023–24', text: 'Arctic campaigns at Himadri, the Indian research station in Ny-Ålesund, Svalbard.' },
    { year: '2024', text: 'MoU with Shree Govindram Seksaria Charity Trust sets up IBIC. Zooplankton device patent filed.' },
    { year: '2025', text: 'Oceanic AI Lab constituted under the AI Research and Innovation Centre. Work begins 1 September.' },
    { year: '2026', text: 'Selected for SAUVC 2026 in Singapore. OCEANAI Best Oral Presentation, two Arctic papers and ESTIC 2026.' },
    { year: '2027', text: 'Dhruva and Pragna shortlisted among 35 teams nationwide for NIOT SAVe 2.0 (2027).' },
  ],
  message: {
    quote:
      'What makes me proudest is our students. They design and build underwater vehicles from scratch, train AI models on real ocean data and present their work alongside the best institutions in the country.',
    name: 'Dr. Anupama Jims',
    role: 'Head, Centre for Oceanic AI',
  },
}

export const research = {
  themes: [
    { icon: 'fish', title: 'Coral reefs & biodiversity', text: 'Underwater imaging and edge AI to detect bleaching and track reef health in Lakshadweep and the Gulf of Mannar.' },
    { icon: 'satellite', title: 'Algal blooms & ocean colour', text: 'OceanSAT-3, MODIS-Aqua and Sentinel-3 data with deep learning to forecast harmful blooms.' },
    { icon: 'microscope', title: 'Plankton, fisheries & aquaculture', text: 'AI zooplankton counting, fish catch forecasting and early warning for mariculture.' },
    { icon: 'snowflake', title: 'Polar & climate', text: 'Arctic temperature records and the northward spread of marine species.' },
    { icon: 'bot', title: 'Marine robotics', text: 'Autonomous underwater and surface vehicles with onboard vision and indigenous hardware.' },
    { icon: 'globe', title: 'Digital twins & informatics', text: 'Digital replicas of coastal ecosystems and generative AI for marine knowledge.' },
  ],
  platforms: [
    {
      id: 'coralsense', name: 'CoralSense AI', tag: 'Autonomous reef health monitor',
      summary: 'A low-cost imaging float that uses edge AI to tell healthy, bleached and dead coral apart.',
      points: ['On-board YOLO detection for bleaching severity', 'Depth profiling from surface to ~15 m', 'Real-time link to a cloud dashboard', 'Planned for Gulf of Mannar & Lakshadweep'],
    },
    {
      id: 'bloommind', name: 'BloomMind AI', tag: 'Harmful algal bloom forecasting',
      summary: 'Forecasts harmful blooms three to five days ahead from satellite, weather and ocean data.',
      points: ['Fuses OceanSAT-3, MODIS-Aqua and Sentinel-3', 'CNN-LSTM model separates bloom types', 'Hazard maps and alerts for coastal users'],
    },
    {
      id: 'oceantwin', name: 'Ocean Twin AI', tag: 'Digital twin of the coast',
      summary: 'A living virtual copy of a coastal ecosystem. Map, Monitor, Model, Manage.',
      points: ['Layers for water quality, habitats, pollution', 'Change detection, risk and restoration models', 'Interactive maps on open GIS tools'],
    },
    {
      id: 'oceangpt', name: 'OceanGPT', tag: 'Marine intelligence assistant',
      summary: 'A RAG assistant answering marine science questions from trusted sources, with citations.',
      points: ['Curated FAO, CMFRI, INCOIS, MoEFCC library', 'Upload your own documents', 'Generates summaries, checklists and tables'],
    },
    {
      id: 'mariculturai', name: 'MariculturAI', tag: 'Smart monitoring for sea farms',
      summary: 'Solar sensor nodes and AI that predict oxygen stress events hours to days ahead.',
      points: ['Oxygen, pH, temperature, salinity, chlorophyll', 'Plankton data as a model input', 'Phone alerts in local languages'],
    },
    {
      id: 'zooplankton', name: 'AI Zooplankton Monitor', tag: 'Patented device',
      summary: 'Images, counts and classifies zooplankton automatically. Protected by a granted Indian patent.',
      points: ['Low-cost benchtop version in development', 'Deep learning species identification', 'For Indian waters and polar research'],
    },
  ],
}

export const projects = [
  { title: 'Ocean–Atmosphere Dynamics & Zooplankton in the Arctic', partner: 'NCPOR, MoES', text: 'How ocean and weather shape zooplankton in Svalbard fjords, using AI image analysis.' },
  { title: 'Mesophotic Reef Fish of Lakshadweep', partner: 'Zoological Survey of India', text: 'AI partner building image tools to identify and count fish on deeper reefs.' },
  { title: 'AI Zooplankton Monitor', partner: 'Industry partner', text: 'Development and field testing of the patented counting device.' },
  { title: 'AI Fish Catch Forecasting', partner: 'COAI', text: 'Neural network models on fish landing centre data.' },
  { title: 'Arctic Climate & Marine Life', partner: 'JAIN University, NCPOR', text: 'Svalbard temperature change and AI tracking of Atlantic cod.' },
  { title: 'Four AI Platforms', partner: 'COAI', text: 'Student projects building CoralSense, BloomMind, Ocean Twin and OceanGPT.' },
  { title: 'Dhruva & Pragna AUVs', partner: 'NIOT, MoES', text: 'Student vehicles for NSCOT 2026–27.' },
]

export const vehicles = [
  {
    id: 'dhruva', bg: '#e8ddd7', name: 'Dhruva', type: 'Hybrid AUV / ROV', subtitle: 'Remotely Operated / Autonomous Underwater Vehicle',
    blurb: 'Named after the pole star. A vectored-thrust hybrid AUV/ROV with a tri-form frame for reef surveys, harbour inspection and debris pickup.',
    specs: ['8 thrusters · 6-DoF control', 'Rated for 300 m depth', 'YOLOv8 on OAK-D Lite', 'Raspberry Pi 5 + Pixhawk / ArduSub'],
  },
  {
    id: 'pragna', bg: '#e9e4e3', name: 'Pragna', type: 'Hybrid AUV / ROV', subtitle: 'Remotely Operated / Autonomous Underwater Vehicle',
    blurb: 'Sanskrit for wisdom. A low-cost hybrid AUV/ROV with an elliptical twin-deck frame and student-assembled thrusters.',
    specs: ['8 indigenous thrusters · 6-DoF', 'Rated for 100 m depth', 'YOLOv5 on Raspberry Pi 5 + Pixhawk', 'In-water testing underway'],
  },
  {
    id: 'agastya', bg: '#e2d5d0', name: 'Agastya', type: 'ASV', subtitle: 'Autonomous Surface Vessel',
    blurb: 'Carries water quality probes and radar for bloom sampling and coastline mapping, and relays between shore and AUVs.',
    specs: ['Water quality probes', 'Radar for coastline mapping', 'Shore ↔ AUV communication relay'],
  },
]

export const competitions = [
  'NIOT SAVe 2.0 (2027): Dhruva and Pragna among 35 teams shortlisted nationwide, alongside IITs and NITs.',
  'Selected for the Singapore AUV Challenge, SAUVC 2026 edition.',
]

export const publications = {
  papers: [
    {
      year: 2026,
      title: 'Narrowing of the Daily Temperature Distribution Biases Threshold Day Estimates in the High Arctic: Evidence From Five Svalbard Stations, 1979 to 2025',
      authors: 'Jims, A., Marjuk, M. S. & Philip, F. M.',
      venue: 'International Journal of Climatology, 46(16)',
      doi: '10.1002/joc.70643',
      finding: 'In Svalbard the coldest days warmed 5.14 °C over 1979–2025 versus 1.22 °C for the warmest, so simple estimates can overstate thaw days by up to six weeks a year.',
    },
    {
      year: 2026,
      title: 'An AI-based Atlantic cod detection in an Arctic fjord: Linking Atlantic water intrusions to the cod (Gadus morhua) incursions',
      authors: 'Prabhullachandran, L. D., Philip, F. M., Thresyamma, D. D., Jims, A., Edappazham, G., Marjuk, M. S. & Raj, A.',
      venue: 'Czech Polar Reports, 16(1), 21–41',
      doi: '10.5817/CPR2026-1-3',
      finding: 'An AI camera system showed Atlantic cod moving into Kongsfjorden as warm Atlantic water pushed in. Direct evidence of species spreading north.',
    },
    {
      year: 2024,
      title: 'Deep Learning-based marine species detection and classification framework for biomonitoring in the Arctic fjords, Svalbard',
      authors: 'Philip, F. M., Edappazham, G., Jims, A. & Prabhullachandran, L. D.',
      venue: 'Czech Polar Reports, 13(2)',
      doi: '10.5817/CPR2023-2-15',
      finding: 'A deep learning framework that detects and classifies marine species in Arctic fjord imagery for automated biomonitoring.',
    },
  ],
  patent: {
    no: 'Indian Patent No. 574041',
    title: 'AI-enabled zooplankton counting and classifying device',
    text: 'Images, counts and classifies zooplankton automatically, replacing hours of manual microscope work.',
    number: '574041',
    facts: [
      { label: 'Status', value: 'Granted' },
      { label: 'Filed', value: '2024' },
      { label: 'Inventor', value: 'Dr. Anupama Jims' },
    ],
    features: ['Automated imaging', 'AI counting', 'Species classification'],
  },
  awards: [
    { title: 'Best Oral Presentation, OCEANAI 2026', text: 'Sathyabama Institute, Chennai, with INCOIS, sponsored by the Deep Ocean Mission.', icon: 'award' },
    { title: 'NIOT SAVe 2.0 (2027) shortlist', text: 'Dhruva and Pragna among 35 teams nationwide.' },
    { title: 'SAUVC 2026', text: 'Selected for the 2026 edition of the Singapore AUV Challenge.', icon: 'trophy' },
    { title: 'GENESIS EIR-3', text: 'Proposal selected for expert evaluation, Maker Village, Kochi.', icon: 'rocket' },
    { title: 'ESTIC 2026', text: 'Bharat Mandapam, New Delhi.', icon: 'building' },
    { title: 'IEEE OES & ANRF', text: 'IEEE OES chapter and ANRF collaborator.', icon: 'users' },
  ],
}

// Student teams — members filled in by the owner. Each member: { name, role, lead?, linkedin? } — linkedin is the full profile URL.
// Photos (optional): public/images/teams/<team id>/<member slug>.jpg
export const teams = [
  { id: 'chinmaya-auv', name: 'Chinmaya AUV', kind: 'Autonomous Underwater Vehicle team', blurb: '', members: [
    { name: 'Krishna K', role: 'B.Tech CSE · 4th yr', lead: true },
    { name: 'Daewik Prasheen', role: 'B.Tech AIML · 3rd yr' },
    { name: 'Titus M Sunil', role: 'B.Tech AIML · 3rd yr' },
    { name: 'Niranjana Uday', role: 'B.Tech AIML · 3rd yr' },
    { name: 'Anjana Prakash', role: 'B.Tech CSE · 3rd yr' },
    { name: 'Gokul B', role: 'B.Tech AIML · 2nd yr' },
    { name: 'Sandra S Kumar', role: 'B.Tech AIML · 2nd yr' },
    { name: 'Gouri Nandha A', role: 'B.Tech CSE · 2nd yr' },
    { name: 'Keerthana R', role: 'B.Tech CSE (DS) · 2nd yr' },
    { name: 'Krishnapriya P', role: 'B.Tech ECE · 2nd yr' },
    { name: 'Navya Prajith', role: 'B.Tech CSE · 2nd yr' },
    { name: 'Malavika S Menon', role: 'B.Tech AIML · 2nd yr' },
  ] },
  { id: 'chinmaya-asv', name: 'Chinmaya ASV', kind: 'Autonomous Surface Vehicle team', blurb: '', members: [
    { name: 'Akhilesh C Biju', role: 'B.Tech ECE · 3rd yr', lead: true },
    { name: 'MV Neelakantan', role: 'B.Tech ECE · 3rd yr' },
    { name: 'Srihari Krishnakumar', role: 'B.Tech CSE · 3rd yr' },
    { name: 'Adithyadev Saji', role: 'B.Tech CSE · 3rd yr' },
    { name: 'Aparna Tejas', role: 'B.Tech CSE · 3rd yr' },
    { name: 'PN Vishnu Narayanan', role: 'B.Tech CSE · 3rd yr' },
    { name: 'Sachin R', role: 'B.Tech Data Science · 3rd yr' },
    { name: 'Abhinav Biju', role: 'B.Tech CSE · 2nd yr' },
    { name: 'Gayatri Rajeev', role: 'B.Tech CSE · 3rd yr' },
    { name: 'Adithyan MS', role: 'B.Tech Cyber · 3rd yr' },
  ] },
]

export const people = [
  {
    id: 'anupama-jims', name: 'Dr. Anupama Jims', role: 'Head, Centre for Oceanic AI',
    // resume: PDF in public/resumes/ · linkedin: full profile URL (empty = button hidden)
    resume: 'resumes/anupama-jims.pdf', linkedin: 'https://www.linkedin.com/in/anupamajims/',
    bio: 'Assistant Professor at CVV Institute of Science and Technology and member of the Indian Arctic Expedition team selected by NCPOR. PI of the Centre’s Arctic project, inventor of its AI zooplankton device, and mentor to the student vehicle teams.',
  },
  {
    id: 'syed-marjuk', name: 'Dr. M. Syed Marjuk', role: 'Senior Research Fellow',
    resume: 'resumes/syed-marjuk.pdf', linkedin: 'https://www.linkedin.com/in/syedmarjuk/',
    bio: 'Marine biologist working across satellite remote sensing, plankton ecology and AI. PhD from Bharathidasan University (ISRO-SAC funded). Works on copepods, fisheries forecasting and Arctic studies. Winner of the OCEANAI 2026 Best Oral Presentation Award.',
  },
]

export const partners = [
  { name: 'NCPOR', full: 'National Centre for Polar and Ocean Research', role: 'Arctic research' },
  { name: 'ZSI', full: 'Zoological Survey of India', role: 'Reef fish AI partner' },
  { name: 'NPOL', full: 'Naval Physical & Oceanographic Laboratory', role: 'IEEE OES Kerala' },
  { name: 'NIO', full: 'National Institute of Oceanography', role: 'Research exchange' },
  { name: 'NIOT', full: 'National Institute of Ocean Technology', role: 'Vehicle challenge' },
  { name: 'ANRF', full: 'Anusandhan National Research Foundation', role: 'Research collaboration' },
  { name: 'IEEE OES', full: 'IEEE Oceanic Engineering Society', role: 'Student chapter' },
  { name: 'JAIN', full: 'JAIN (Deemed-to-be University)', role: 'Arctic research' },
  { name: 'SGSCT', full: 'Shree Govindram Seksaria Charity Trust', role: 'IBIC support' },
]


export const news = [
  { date: 'Oct 2026', title: 'Student vehicles shortlisted by NIOT', text: 'Dhruva and Pragna among 35 teams nationwide for the NIOT SAVe 2.0 (2027) vehicle demonstration round.' },
  { date: 'Oct 2026', title: 'Centre at ESTIC 2026', text: 'Dr. Anupama Jims at the Emerging Science, Technology and Innovation Conclave, Bharat Mandapam, 27–29 October.' },
  { date: 'Sep 2026', title: 'Best Oral Presentation at OCEANAI 2026', text: 'Dr. M. Syed Marjuk won for neural network fish catch forecasting, co-authored with Dr. Anupama Jims.' },
  { date: 'Sep 2026', title: 'PhD defence', text: 'Dr. M. Syed Marjuk defended his thesis on remote sensing and AI for plankton at Bharathidasan University.' },
  { date: '2026', title: 'Two Arctic studies published', text: 'In the International Journal of Climatology and Czech Polar Reports.' },
]

export const joinUs = [
  { title: 'Students', text: 'Join a robotics team, internship or final-year project on a real ocean problem. Only curiosity needed.' },
  { title: 'Researchers', text: 'Research fellows, project staff and visiting scientists in marine science, AI, remote sensing and ocean engineering.' },
  { title: 'Industry & Government', text: 'Monitoring systems, robotics, data products and AI tools for ports, shipyards and fisheries.' },
  { title: 'Startups', text: 'Incubation support in marine robotics and ocean technology through IBIC.' },
]

export const contact = {
  lines: [
    'Centre for Oceanic AI',
    'AI Research and Innovation Centre, IBIC',
    'Chinmaya Vishwa Vidyapeeth (Deemed-to-be University)',
    'LP Campus, Onakkoor, Piravom',
    'Ernakulam, Kerala 682319',
  ],
  links: [
    { label: 'AI Research and Innovation Centre', href: 'https://www.cvv.ac.in/research/ai-research-and-innovation-centre/' },
    { label: 'www.cvv.ac.in', href: 'https://www.cvv.ac.in' },
  ],
  closing:
    'Research rooted in purpose, open to science and committed to the wellbeing of our oceans and the communities that depend on them.',
}

export const galleryCategories = [
  { id: 'vehicles', label: 'Vehicles' },
  { id: 'fieldwork', label: 'Field Work' },
  { id: 'events', label: 'Events' },
  { id: 'awards', label: 'Awards' },
  { id: 'lab', label: 'Lab' },
]

export const tabs = [
  { id: 'about', label: 'About' },
  { id: 'research', label: 'Research & Projects' },
  { id: 'publications', label: 'Publications & Awards' },
  { id: 'people', label: 'People' },
  { id: 'collaborations', label: 'Collaborations & Outreach' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'join', label: 'Join Us' },
]
