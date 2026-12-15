// =============================================================================
// Centralized Frontend-Only Portfolio Data for Hemant Bhargav
// Edit your links, email, or project URLs here to update the entire site.
// =============================================================================

export const PROFILE = {
  name: 'Hemant Bhargav',
  initials: 'HB',
  avatarUrl: '', // Set to '/profile-photo.jpg' once you add that file to public/
  resumePhotoUrl: '/resume-photo.jpg',
  role: 'AI & Data Science',
  degreeLabel: 'MCA in AI & Data Science',
  headline: 'Turning complex data & AI models into intuitive digital products.',
  availability: 'Available for Internships & Entry-Level AI / Frontend Roles',
  location: 'Jaipur, Rajasthan, India',
  phone: '+91 9667371157',
  email: 'hs161626@gmail.com',
  contactFormEmail: 'hsharma9667@gmail.com',
  github: 'https://github.com/hemant-7802',
  linkedin: 'https://www.linkedin.com/in/hemant-bhargav-39b755440/',
  languages: ['English', 'Hindi'],
  bioShort:
    'MCA AI & Data Science student crafting intelligent analytics tools and modern interactive web interfaces.',
  aboutParagraphs: [
    'I am Hemant Bhargav, currently based in Jaipur and pursuing my Master of Computer Applications (MCA) at Vivekananda Global University with a focus on Artificial Intelligence & Data Science. I am a dedicated student eager to learn, grow, and gain valuable hands-on experience.',
    'Rather than letting insights stay buried inside notebooks, I enjoy building interactive interfaces that make patterns immediately understandable—whether through predictive dashboards, clean visual hierarchies, or responsive web applications.',
    'From designing the Student Performance Analyzer to building full-stack JavaScript apps with React, Node.js, and MongoDB, I care deeply about clarity, performance, and thoughtful user experience.',
  ],
};

export const HERO_STATS = [
  { label: 'Focus Area', value: 'AI & Data Science', detail: 'Pursuing MCA' },
  { label: 'Flagship Build', value: 'SPA Analytics', detail: 'Student Performance' },
  { label: 'Core Craft', value: 'ML + React UI', detail: 'Data to Interface' },
  { label: 'Design Standard', value: '3D Glass UI', detail: 'Responsive & Accessible' },
];

export const STUDENT_PERFORMANCE_ANALYZER = {
  id: 'student-performance-analyzer',
  title: 'Student Performance Analyzer',
  tagline: 'Flagship Academic Analytics & Predictive Insights Project',
  category: 'AI & Data Science',
  status: 'Featured Project',
  description:
    'An interactive analytics platform designed to evaluate student attendance, study habits, and assessment scores to surface early performance trends and actionable academic recommendations.',
  highlights: [
    'Multi-factor score trend breakdown across attendance, internal assessments, and study consistency',
    'Risk-tier classification to spot students needing early academic support',
    'Clean visual summary cards built for educators and learners',
    'Instant access via direct web link or scannable QR code',
  ],
  techStack: [
    'Data Analytics',
    'Predictive Modeling',
    'Interactive Charts',
    'Responsive UI',
  ],
  liveUrl: 'https://student-performance-analyzer-5tmbyjahpqrjwnki9wca5c.streamlit.app/',
  repoUrl: 'https://github.com/hemant-7802/student-performance-analyzer',
  metrics: [
    { label: 'Factors Analyzed', value: '12+' },
    { label: 'Insight Views', value: 'Real-Time' },
    { label: 'Access Modes', value: 'Link & QR' },
  ],
};

export const ABOUT_PILLARS = [
  {
    id: 'ai-ml',
    title: 'AI & Predictive Modeling',
    description:
      'Exploring supervised learning, feature engineering, and model evaluation to uncover meaningful academic and behavioral patterns.',
    icon: 'BrainCircuit',
    accent: 'primary',
  },
  {
    id: 'data-viz',
    title: 'Data Storytelling & Analytics',
    description:
      'Translating multi-dimensional datasets into structured dashboards, clear KPIs, and scannable visual narratives.',
    icon: 'BarChart3',
    accent: 'secondary',
  },
  {
    id: 'frontend',
    title: 'Modern React & SCSS Craft',
    description:
      'Building modular, component-driven interfaces with React, SCSS architecture, Framer Motion, and accessible theming.',
    icon: 'Code2',
    accent: 'tertiary',
  },
  {
    id: 'product',
    title: 'User-First Problem Solving',
    description:
      'Bridging technical capability with thoughtful UX so non-technical users can act on data with confidence.',
    icon: 'Sparkles',
    accent: 'primary',
  },
];

export const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Explore & Clean Data',
    detail: 'Inspect distributions, handle edge cases, and identify key signals.',
  },
  {
    step: '02',
    title: 'Model & Validate',
    detail: 'Test hypotheses, tune features, and verify reliable metrics.',
  },
  {
    step: '03',
    title: 'Design & Ship UI',
    detail: 'Wrap insights in responsive, interactive React experiences.',
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'ai-ds',
    label: 'AI & Data Science',
    status: 'Currently Learning',
    description: 'Core analytical, statistical, and machine learning foundations I am actively learning and exploring through projects.',
    skills: [
      { name: 'Machine Learning', status: 'Currently Learning', tag: 'Supervised & Classification' },
      { name: 'Data Analysis & EDA', status: 'Currently Learning', tag: 'Feature Engineering' },
      { name: 'Statistical Modeling', status: 'Currently Learning', tag: 'Regression & Evaluation' },
      { name: 'Data Visualization', status: 'Currently Learning', tag: 'KPIs & Trend Design' },
    ],
  },
  {
    id: 'frontend',
    label: 'Web & Backend',
    description: 'Modern UI architecture and JavaScript stack for building responsive applications.',
    skills: [
      { name: 'Front-end Developer (React)', level: 88, tag: 'Hooks, Context, Router' },
      { name: 'JavaScript (ES6+)', level: 87, tag: 'Async, DOM, Modular JS' },
      { name: 'SCSS / CSS3', level: 90, tag: 'Design Tokens & Glass UI' },
      { name: 'Node.js & MongoDB', level: 80, tag: 'APIs & NoSQL Databases' },
    ],
  },
  {
    id: 'tools',
    label: 'Tools & Platforms',
    description: 'Version control, community platforms, and collaborative development workflows.',
    skills: [
      { name: 'Git & GitHub', level: 92, tag: 'Repositories & Collaboration' },
      { name: 'Framer Motion', level: 84, tag: '3D & Micro-Interactions' },
      { name: 'Jupyter & Notebooks', level: 86, tag: 'Experimentation' },
      { name: 'Reddit & Tech Communities', level: 90, tag: 'Research & Discussions' },
    ],
  },
];

export const PROJECTS = [
  STUDENT_PERFORMANCE_ANALYZER,
  {
    id: 'real-time-chat-app',
    title: 'Real-Time Chat App',
    tagline: 'Interactive Web Messaging Application',
    category: 'Full-Stack & Web',
    status: 'Live Build',
    description:
      'A live web-based chat application deployed on Render for real-time conversations with a clean, responsive messaging interface.',
    highlights: [
      'Instant messaging workflow accessible directly from desktop or mobile browsers',
      'Built with modern JavaScript, React frontend patterns, and Node.js / MongoDB stack',
      'Live deployment hosted on Render for immediate testing and demonstration',
    ],
    techStack: ['React', 'Node.js', 'MongoDB', 'Real-Time Chat'],
    liveUrl: 'https://chat-app-1hk0.onrender.com',
    repoUrl: 'https://github.com/hemant-7802',
  },
  {
    id: 'easy-events',
    title: 'EasyEvents',
    tagline: 'Event & Wedding Planning Hub (Team Project)',
    category: 'Full-Stack & Web',
    status: 'Live Build',
    description:
      'A collaborative React + Vite event and wedding organization platform featuring a hero showcase, service highlights, team carousel, interactive customer reviews, dark mode toggle, authentication pages, and location-linked contact form.',
    highlights: [
      'Full-width photo hero carousel, Why Us service cards, and Our Team member slider',
      'Interactive Customer Reviews section, Google Maps contact section, and Dark Mode toggle',
      'Login and Sign Up flows deployed live on Render',
    ],
    techStack: ['React + Vite', 'Dark Mode', 'Auth UI', 'Render'],
    liveUrl: 'https://easyevents.onrender.com/',
    repoUrl: 'https://github.com/hemant-7802',
  },
];

export const RESUME_DATA = {
  summary:
    'I am a dedicated student eager to learn and grow, committed to improving my skills and gaining valuable experience. Currently pursuing Master\'s in Computer Application (MCA) at Vivekananda Global University with a focus on AI & Data Science, front-end development, and analytical web projects like the Student Performance Analyzer.',
  education: [
    {
      period: '2026 – Pursuing',
      degree: 'Post Graduation — Master\'s in Computer Application (MCA)',
      specialization: 'Artificial Intelligence & Data Science',
      institution: 'Vivekananda Global University',
      highlights: [
        'Pursuing Master\'s in Computer Application with focus on AI, Data Science, and modern web engineering.',
        'Built and deployed the Student Performance Analyzer project.',
      ],
    },
    {
      period: '2020 – 2024',
      degree: 'Graduation — Bachelor of Science and Edu.',
      specialization: 'Science & Education',
      institution: 'Rajasthan University',
      highlights: ['Percentage: 67.16%'],
    },
    {
      period: '2018 – 2019',
      degree: 'Senior Secondary',
      specialization: 'Higher Secondary Education',
      institution: 'Board Examination',
      highlights: ['Percentage: 89.20%'],
    },
    {
      period: '2017',
      degree: 'RS-CIT',
      specialization: 'Information Technology Certification',
      institution: 'Rajasthan State Certificate in IT',
      highlights: ['Percentage: 80.00%'],
    },
    {
      period: '2016 – 2017',
      degree: 'Secondary',
      specialization: 'Secondary Education',
      institution: 'Board Examination',
      highlights: ['Percentage: 88.50%'],
    },
  ],
  experienceAndProjects: [
    {
      period: 'Featured Build',
      role: 'Creator — Student Performance Analyzer',
      org: 'Academic AI & Analytics Project',
      points: [
        'Modeled student attendance, assignment consistency, and exam metrics to highlight performance trends.',
        'Deployed live on Streamlit and linked via web URL and QR code for rapid demonstration.',
      ],
    },
    {
      period: 'Core Skills',
      role: 'Front-end Developer & Web Technologies',
      org: 'React, Node.js, MongoDB & GitHub',
      points: [
        'Front-end Developer building modular React + Vite + SCSS interfaces with smooth animations.',
        'Working knowledge of Node.js and MongoDB for backend & database foundations.',
        'Active user of GitHub and Reddit developer communities for code sharing and continuous learning.',
      ],
    },
  ],
  resumeSkills: [
    { name: 'Front-end Developer', rating: 4 },
    { name: 'Node.js, MongoDB', rating: 4 },
    { name: 'GitHub, Reddit', rating: 5 },
  ],
  languages: ['English', 'Hindi'],
  certifications: [
    'RS-CIT — Rajasthan State Certificate in Information Technology (80.00%)',
    'Student Performance Analyzer — Live Streamlit Analytics App',
    'Front-end Development with React, SCSS & Framer Motion',
    'Node.js, MongoDB & GitHub Workflow Foundations',
  ],
};
