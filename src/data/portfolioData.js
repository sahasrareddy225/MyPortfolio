/**
 * Centralized portfolio content for Singireddy Sahasra Reddy.
 * Update links, image paths, or resume file here without touching layout components.
 */

export const PERSONAL_INFO = {
  fullName: 'Singireddy Sahasra Reddy',
  shortName: 'Sahasra Reddy',
  initials: 'SR',
  greeting: "Hello, I'm",
  headline: 'B.Tech CSE Student | Aspiring Software Engineer',
  roleBadge: 'B.Tech CSE (2028) · Open to SDE & SWE Internships',
  heroIntro:
    'Building dependable full-stack applications and backend APIs with Java, Spring Boot, React, and Node.js — backed by a strong foundation in Data Structures & Algorithms.',
  summary:
    'B.Tech Computer Science and Engineering student (2028) with a strong foundation in Java, Data Structures and Algorithms, and Object-Oriented Programming. Experienced in developing full-stack applications, building REST APIs, working with databases, and implementing microservices-based solutions. Familiar with software development tools and collaborative development using Git and GitHub. Interested in building scalable, reliable, and efficient software solutions.',
  phone: '+91 90325 27904',
  phoneHref: 'tel:+919032527904',
  email: '2410030225cse@gmail.com',
  emailHref: 'mailto:2410030225cse@gmail.com',
  location: 'Hyderabad, Telangana, India',
  profileImage: '/images/profile.jpeg',
  resumePath: '/resume.pdf',
  availabilityText: 'Available for Software Engineer Intern & SDE Intern opportunities',
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export const SOCIAL_PROFILES = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'in/singireddy-sahasra-reddy',
    url: 'https://www.linkedin.com/in/singireddy-sahasra-reddy-5787b3367/',
    showInHero: true,
  },
  {
    id: 'github',
    label: 'GitHub',
    handle: 'github.com/sahasrareddy225',
    url: 'https://github.com/sahasrareddy225',
    showInHero: true,
  },
  {
    id: 'leetcode',
    label: 'LeetCode',
    handle: 'leetcode.com/u/sahasra_0576',
    url: 'https://leetcode.com/u/sahasra_0576/',
    showInHero: true,
  },
  {
    id: 'codechef',
    label: 'CodeChef',
    handle: 'codechef.com/users/sahasra_756',
    url: 'https://www.codechef.com/users/sahasra_756',
    showInHero: true,
  },
  {
    id: 'codeforces',
    label: 'Codeforces',
    handle: 'codeforces.com/profile/sahasra_756',
    url: 'https://codeforces.com/profile/sahasra_756',
    showInHero: true,
  },
];

export const ABOUT_HIGHLIGHTS = [
  {
    id: 'academic',
    label: 'Academic Record',
    value: '9.93 / 10',
    detail: 'B.Tech CSE CGPA at KL University',
  },
  {
    id: 'foundation',
    label: 'Core Focus',
    value: 'Java & DSA',
    detail: 'Problem solving & CS fundamentals',
  },
  {
    id: 'stack',
    label: 'Engineering',
    value: 'Full-Stack',
    detail: 'Spring Boot, React, Node.js & REST APIs',
  },
  {
    id: 'certs',
    label: 'Certifications',
    value: '5 Earned',
    detail: 'Red Hat, AWS, MongoDB & Automation',
  },
];

export const ABOUT_PILLARS = [
  {
    id: 'cs-student',
    title: 'Computer Science & Engineering Student',
    description: 'Pursuing B.Tech CSE (2024–2028) at KL University, Hyderabad with consistent academic excellence.',
    icon: 'GraduationCap',
  },
  {
    id: 'java-dsa',
    title: 'Java & DSA Foundation',
    description: 'Focused on data structures, algorithms, and object-oriented design for writing clear, maintainable code.',
    icon: 'Code2',
  },
  {
    id: 'fullstack',
    title: 'Full-Stack & REST API Development',
    description: 'Building end-to-end applications with Spring Boot, Node.js, React, relational/NoSQL databases, and Postman testing.',
    icon: 'Layers',
  },
  {
    id: 'practical',
    title: 'Practical Engineering Mindset',
    description: 'Interested in developing dependable software systems that address real workflow and user problems.',
    icon: 'Compass',
  },
];

export const EDUCATION = [
  {
    id: 'klu',
    institution: 'Koneru Lakshmaiah Education Foundation (KL University)',
    location: 'Hyderabad, Telangana',
    degree: 'Bachelor of Technology – Computer Science and Engineering',
    duration: '2024 – 2028',
    scores: [{ label: 'CGPA', value: '9.93 / 10' }],
    current: true,
  },
  {
    id: 'mcgs',
    institution: 'Mount Carmel Global School',
    location: 'Hyderabad, Telangana',
    degree: 'Senior Secondary & Secondary Education (CBSE)',
    duration: 'School Education',
    scores: [
      { label: 'Class XII (CBSE)', value: '89%' },
      { label: 'Class X (CBSE)', value: '97%' },
    ],
    current: false,
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'languages',
    title: 'Programming Languages',
    icon: 'Terminal',
    tone: 'blue',
    skills: ['C', 'Java', 'Python'],
  },
  {
    id: 'core-cs',
    title: 'Core Computer Science',
    icon: 'Cpu',
    tone: 'navy',
    skills: [
      'Data Structures and Algorithms',
      'Object-Oriented Programming',
      'DBMS',
      'Operating Systems',
      'Computer Networks',
    ],
  },
  {
    id: 'backend',
    title: 'Backend Technologies',
    icon: 'Server',
    tone: 'blue',
    skills: ['Spring Boot', 'REST APIs', 'Node.js'],
  },
  {
    id: 'frontend',
    title: 'Frontend Technologies',
    icon: 'Layout',
    tone: 'royal',
    skills: ['HTML', 'CSS', 'React.js', 'JavaScript'],
  },
  {
    id: 'databases',
    title: 'Databases',
    icon: 'Database',
    tone: 'blue',
    skills: ['SQL', 'MySQL', 'MongoDB'],
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    icon: 'Wrench',
    tone: 'navy',
    skills: ['Git', 'GitHub', 'Maven', 'Postman', 'VS Code'],
  },
  {
    id: 'other',
    title: 'Other Technical Knowledge',
    icon: 'Sparkles',
    tone: 'blue',
    skills: [
      'AWS Cloud Fundamentals',
      'Machine Learning',
      'Deep Learning',
      'TensorFlow',
      'Pandas',
      'NumPy',
    ],
  },
];

export const EXPERIENCES = [
  {
    id: 'stepup',
    role: 'Web Development Intern',
    company: 'StepUp Intern',
    workMode: 'Remote',
    duration: 'June 2026 – August 2026',
    summary:
      'Contributed to core user-facing features on a student career platform in a collaborative, Git-based workflow.',
    responsibilities: [
      'Developed the Profile Management page and contributed to the Skill Gap Analyser feature for a student career platform.',
      'Collaborated with team members using Git and GitHub to integrate code across feature branches.',
    ],
    tags: ['Web Development', 'Git', 'GitHub', 'Team Collaboration'],
  },
];

export const PROJECT_CATEGORIES = [
  { id: 'all', label: 'All Projects' },
  { id: 'full-stack', label: 'Full-Stack' },
  { id: 'microservices', label: 'Microservices' },
  { id: 'ai-ml', label: 'AI & ML' },
];

export const PROJECTS = [
  {
    id: 'projectpulse',
    number: '01',
    name: 'ProjectPulse',
    title: 'ProjectPulse – Microservices Project Management Platform',
    category: 'Microservices',
    filterKeys: ['microservices', 'full-stack'],
    description:
      'A microservices-based platform for project planning, task assignment, progress tracking and team collaboration.',
    contributions: [
      'Built a microservices-based platform for project management.',
      'Implemented service discovery with Spring Cloud and Eureka to enable communication between microservices.',
      'Tested REST APIs using Postman.',
      'Managed project builds using Maven.',
    ],
    technologies: [
      'React.js',
      'Spring Boot',
      'Spring Cloud',
      'Eureka',
      'MySQL',
      'Postman',
      'Maven',
    ],
    githubUrl: 'https://github.com/sahasrareddy225/ProjectPulse',
    liveUrl: '',
    screenshot: '', // Drop an image in public/images/ and set path here later
    visualType: 'projectpulse',
  },
  {
    id: 'culinaryconnect',
    number: '02',
    name: 'CulinaryConnect',
    title: 'CulinaryConnect – Full-Stack Recipe Sharing',
    category: 'Full-Stack',
    filterKeys: ['full-stack'],
    description:
      'A full-stack application for sharing and discovering recipes.',
    contributions: [
      'Developed a full-stack application for sharing and discovering recipes.',
      'Implemented REST APIs using Spring Boot.',
      'Integrated MySQL for persistent data storage.',
      'Included leaderboard-driven engagement and role-based access control.',
    ],
    technologies: ['React.js', 'Spring Boot', 'MySQL', 'Postman'],
    githubUrl: 'https://github.com/sahasrareddy225/FSAD-CulinaryConnect',
    liveUrl: '',
    screenshot: '',
    visualType: 'culinaryconnect',
  },
  {
    id: 'briefready',
    number: '03',
    name: 'BriefReady',
    title: 'BriefReady – AI-Powered Project Requirements Analyzer',
    category: 'AI & Full-Stack',
    filterKeys: ['ai-ml', 'full-stack'],
    description:
      'An AI-powered application that analyzes client requests and identifies confirmed, unclear and missing project requirements.',
    contributions: [
      'Developed an application to analyze client requests and identify confirmed, unclear, and missing project requirements.',
      'Integrated Gemini API with Node.js and Express to generate project briefs and client questions.',
      'Used Zod for schema validation and implemented error handling for AI-generated responses.',
    ],
    technologies: [
      'React.js',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'Gemini API',
      'Zod',
    ],
    githubUrl: 'https://github.com/sahasrareddy225/BriefReady',
    liveUrl: 'https://brief-ready-sigma.vercel.app',
    screenshot: '',
    visualType: 'briefready',
  },
  {
    id: 'paysim',
    number: '04',
    name: 'PaySim Fraud Detection',
    title: 'PaySim Fraud Detection using Deep Learning',
    category: 'AI & Deep Learning',
    filterKeys: ['ai-ml'],
    description:
      'A deep learning-based fraud detection application using the PaySim financial transaction dataset.',
    contributions: [
      'Developed a deep learning-based fraud detection system.',
      'Performed data preprocessing.',
      'Developed a deep learning model to identify potentially fraudulent transactions.',
      'Integrated the trained model with FastAPI and Streamlit to provide an interface for fraud prediction.',
    ],
    technologies: [
      'Python',
      'Deep Learning',
      'TensorFlow',
      'FastAPI',
      'Streamlit',
      'Pandas',
      'NumPy',
    ],
    githubUrl: 'https://github.com/sahasrareddy225/ai-digital-banking-fraud-detection',
    liveUrl: '',
    screenshot: '',
    visualType: 'paysim',
  },
];

export const ACHIEVEMENTS = [
  {
    id: 'techsprint',
    title: 'Top 10 Shortlisted Team',
    event: 'TechSprint AI 2026',
    tag: 'Hackathon',
    icon: 'Trophy',
    tone: 'blue',
    description: 'Recognized among the top 10 shortlisted teams at TechSprint AI 2026.',
  },
  {
    id: 'wehub',
    title: 'WE Enable Cohort-1 Graduate',
    event: 'WE Hub',
    tag: 'Fellowship',
    icon: 'Award',
    tone: 'royal',
    description: 'Completed the WE Hub – WE Enable Cohort-1 program.',
  },
  {
    id: 'ieee-prismtech',
    title: 'Technical Volunteer Lead',
    event: 'IEEE PrismTech Hackathon 2026',
    tag: 'Volunteering',
    icon: 'Users',
    tone: 'blue',
    description:
      'Coordinated volunteers, managed task allocation, and supported technical event operations in collaboration with the organizing committee.',
  },
];

export const CERTIFICATIONS = [
  {
    id: 'redhat-ex183',
    name: 'Red Hat Certified Enterprise Application Developer (EX183)',
    issuer: 'Red Hat',
    year: '2026',
    code: 'EX183',
    credentialUrl: '',
    certificateImage: '',
  },
  {
    id: 'aws-ccp',
    name: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    year: '2026',
    code: 'Cloud',
    credentialUrl: '',
    certificateImage: '',
  },
  {
    id: 'mongodb-dev',
    name: 'MongoDB Certified Associate Developer',
    issuer: 'MongoDB',
    year: '2026',
    code: 'Database',
    credentialUrl: '',
    certificateImage: '',
  },
  {
    id: 'automation-pro',
    name: 'Certified Advanced Automation Professional',
    issuer: 'Automation Credential',
    year: '2025',
    code: 'Automation',
    credentialUrl: '',
    certificateImage: '',
  },
  {
    id: 'cambridge-linguaskill',
    name: 'Cambridge Linguaskill Certificate',
    issuer: 'Cambridge Assessment English',
    year: '',
    code: 'English',
    credentialUrl: '',
    certificateImage: '',
  },
];
