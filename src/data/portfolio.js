// ─── Projects ───────────────────────────────────────────────────────────────
export const projects = [
  {
    id: 1,
    slug: 'medimate',
    category: 'fullstack',
    featured: true,
    size: 'large',
    year: '2025',
    title: 'MediMate — Automatic Drug Dispenser',
    tagline: 'Hardware + software system for precision medication delivery',
    description:
      'An IoT-integrated automatic drug dispenser that allows patients to receive their prescribed pills at exact time intervals set by their doctor. The system dispenses pills into a sealed, confined bag for hygiene and safety, and is managed through a connected software interface.',
    problem: 'Patients forget or mistime medication doses, leading to treatment failure or overdose risks.',
    challenge: 'Synchronizing hardware dispensing mechanism with software scheduling and patient-specific prescriptions in real time.',
    outcome: 'Fully functional prototype where pills are accurately dispensed at doctor-prescribed intervals into safety-sealed bags with zero manual intervention.',
    stack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'IoT', 'Hardware Integration'],
    color: 'from-emerald/20 to-ink-800',
    accent: '#4ADE80',
    icon: '💊',
    links: { live: '#', github: '#' },
  },
  {
    id: 2,
    slug: 'blockestate',
    category: 'fullstack',
    featured: true,
    size: 'medium',
    year: '2025',
    title: 'BlockEstate — Tokenized Property Platform',
    tagline: 'Buy and own real estate through blockchain tokenization',
    description:
      'A blockchain-powered real estate platform where properties are tokenized and can be bought, sold, or fractionally owned through digital tokens. Eliminates traditional paperwork and intermediaries, making property ownership transparent and accessible.',
    problem: 'Real estate transactions are slow, opaque, and inaccessible to small investors due to high entry barriers.',
    challenge: 'Implementing smart contract logic for tokenized ownership and integrating it with a user-friendly frontend.',
    outcome: 'Transparent property transactions powered by tokenization — allowing fractional ownership with full audit trail on-chain.',
    stack: ['React', 'Node.js', 'MongoDB', 'Blockchain', 'Smart Contracts', 'Tailwind CSS'],
    color: 'from-violet/20 to-ink-800',
    accent: '#7B61FF',
    icon: '🏠',
    links: { live: '#', github: 'https://github.com/Praveen1703-debug/BlockEstate-Decentralized-House-Rental-tokenization' },
  },
  {
    id: 3,
    slug: 'futureme-ai',
    category: 'fullstack',
    featured: true,
    size: 'wide',
    year: '2025',
    title: 'FutureMe AI — Personal Routine Mentor',
    tagline: 'AI that scores your routine and guides you to your best self',
    description:
      'An AI-powered personal development app that takes user inputs about their daily habits, lifestyle, and goals, then predicts a routine score and generates detailed, personalized improvement plans — acting as an intelligent personal mentor.',
    problem: 'People lack objective feedback on their daily routines and don\'t know where to improve for long-term growth.',
    challenge: 'Building a meaningful scoring model and generating contextual, actionable improvement advice based on varied user inputs.',
    outcome: 'Users receive a personalized routine score with a full breakdown and AI-generated mentorship plan to improve each area of their life.',
    stack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'AI/ML', 'Tailwind CSS'],
    color: 'from-coral/20 to-ink-800',
    accent: '#FF6B47',
    icon: '🤖',
    links: { live: '#', github: 'https://github.com/Praveen1703-debug/FutureMe-AI' },
  },
];

// ─── Skills ──────────────────────────────────────────────────────────────────
export const skillCategories = [
  {
    id: 'frontend',
    icon: '◈',
    label: 'Frontend Development',
    description: 'Building clean, responsive, and interactive UIs with modern React and vanilla web technologies.',
    color: 'text-lime',
    barColor: 'from-lime to-violet',
    skills: [
      { name: 'React', level: 85 },
      { name: 'JavaScript', level: 88 },
      { name: 'HTML', level: 100 },
      { name: 'CSS', level: 88 },
      { name: 'Tailwind CSS', level: 82 },
    ],
  },
  {
    id: 'backend',
    icon: '⬡',
    label: 'Backend Development',
    description: 'Designing and building RESTful APIs and server-side logic with Node.js and Express.',
    color: 'text-violet',
    barColor: 'from-violet to-coral',
    skills: [
      { name: 'Node.js', level: 80 },
      { name: 'Java', level: 80 },
      { name: 'Express.js', level: 78 },
      { name: 'REST APIs', level: 82 },
      { name: 'Python', level: 75 },
    
    ],
  },
  {
    id: 'database',
    icon: '⚡',
    label: 'Databases',
    description: 'Working with both NoSQL and relational databases to store, query, and manage application data.',
    color: 'text-coral',
    barColor: 'from-coral to-lime',
    skills: [
      { name: 'MongoDB', level: 80 },
      { name: 'SQL', level: 72 },
      { name: 'Mongoose ODM', level: 78 },
      { name: 'Database Design', level: 70 },
    
    ],
  },
];

// ─── Experience ───────────────────────────────────────────────────────────────
export const experiences = [
  {
    id: 'dlk',
    company: 'DLK Technologies',
    role: 'Full Stack Developer Intern',
    period: '2025',
    type: 'Offline Internship',
    accent: '#CBFF47',
    icon: '🏢',
    points: [
      'Worked on-site at DLK Technologies, building and deploying full-stack web applications using the MERN stack.',
      'Developed RESTful APIs with Node.js and Express.js, integrated with MongoDB for data persistence.',
      'Built responsive React frontends styled with Tailwind CSS, collaborating with the team on UI/UX improvements.',
      'Gained hands-on experience with Git version control, code reviews, and professional development workflows.',
      'Delivered project modules on time, contributing to production-level codebase with clean, documented code.',
    ],
    tags: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'Git', 'REST APIs'],
  },
  {
    id: 'technohacks',
    company: 'TechnoHacks Solutions',
    role: 'Web Development Intern',
    period: '2024',
    type: 'Online Internship',
    accent: '#7B61FF',
    icon: '💻',
    points: [
      'Completed an online internship focused on frontend and backend web development using HTML, CSS, JavaScript, and React.',
      'Built and submitted multiple project assignments including interactive UIs and small full-stack applications.',
      'Learned industry practices for component-based development, API integration, and responsive design.',
      'Strengthened understanding of JavaScript fundamentals, DOM manipulation, and React hooks through real tasks.',
    ],
    tags: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'MongoDB'],
  },
];

// ─── Stats ────────────────────────────────────────────────────────────────────
export const stats = [
  { value: '2', label: 'Internships' },
  { value: 'BE', label: 'CS Student' },
  { value: '9+', label: 'Tech Skills' },
  { value: 'MERN', label: 'Stack' },
];

// ─── Tech Marquee ─────────────────────────────────────────────────────────────
export const techStack = [
  'React', 'JavaScript', 'HTML', 'CSS', 'Node.js',
  'Express.js', 'MongoDB', 'SQL', 'Tailwind CSS', 'REST APIs', 'Git', 'VS Code',
  'React', 'JavaScript', 'HTML', 'CSS', 'Node.js',
  'Express.js', 'MongoDB', 'SQL', 'Tailwind CSS', 'REST APIs', 'Git', 'VS Code',
];
