export const profile = {
  name: 'Anas Siddiqui',
  headline: 'Software Engineer',
  location: 'New Delhi, India',
  availability: 'Immediate joiner · Open to relocation',
  roles: [
    'Software Engineer',
    'Java Developer',
    'Spring Boot Backend Engineer',
    'Full Stack Developer (React 19)',
  ],
  tagline:
    '2026 B.Tech CSE (Cyber Security) graduate and Diploma holder (9.02/10 Distinction). I build concurrent backend APIs in Java & Spring Boot, clean PostgreSQL/MySQL schemas, and React 19 interfaces.',
  email: 'anassiddiqui6846@gmail.com',
  phone: '+91 7256996846',
  github: 'https://github.com/anas-byte-dev',
  githubHandle: 'github.com/anas-byte-dev',
  linkedin: 'https://linkedin.com/in/anas-siddiqui-b46a23209',
  linkedinHandle: 'linkedin.com/in/anas-siddiqui-b46a23209',
  leetcode: 'https://leetcode.com/u/AnasBit',
  leetcodeHandle: 'leetcode.com/u/AnasBit',
  portfolioUrl: 'https://anas-sidd-portfolio.vercel.app',
  resume: '/resume.pdf',
}

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Training', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Resume', href: '#resume' },
  { label: 'Contact', href: '#contact' },
]

export const about = {
  bio: [
    'I am a 2026 B.Tech Computer Science (Cyber Security) graduate from GEC Samastipur and a Diploma holder in CSE from MANUU Hyderabad (9.02/10, Distinction). Currently based in New Delhi and open to relocation for Associate Software Engineer, Java Developer, and Full Stack roles.',
    'Most of my work lives on the backend: designing REST APIs with Java (8/17/25) and Spring Boot, protecting routes with stateless JWT and RBAC, tuning JPA/Hibernate queries to eliminate N+1 bottlenecks, and handling concurrent writes safely in PostgreSQL and MySQL.',
    'On the frontend, I pair those APIs with React 19, TypeScript, and Tailwind CSS — shipping complete, containerized products from database schema and JUnit/MockMvc tests all the way to Docker on Render and Vercel.',
  ],
  highlights: [
    { label: 'Degree', value: 'B.Tech CSE (Cyber Security) · 2026' },
    { label: 'Diploma', value: '9.02 / 10 CGPA (Distinction)' },
    { label: 'Flagship API', value: '32 Endpoints · 18 Passing Tests' },
    { label: 'Availability', value: 'Immediate Joiner · Open to Relocate' },
  ],
}

export interface SkillItem {
  name: string
  logo: string
  note?: string
}

export interface SkillGroup {
  title: string
  summary: string
  items: SkillItem[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Languages',
    summary: 'Core programming, querying & web markup',
    items: [
      { name: 'Java', logo: 'java', note: 'Core, 8 / 17 / 25' },
      { name: 'SQL', logo: 'sql', note: 'Joins, Indexing, ACID' },
      { name: 'JavaScript', logo: 'javascript', note: 'ES6+' },
      { name: 'TypeScript', logo: 'typescript', note: 'Strict typing' },
      { name: 'Python', logo: 'python', note: 'Basics' },
      { name: 'HTML5', logo: 'html5', note: 'Semantic markup' },
      { name: 'CSS3', logo: 'css3', note: 'Responsive layouts' },
    ],
  },
  {
    title: 'Backend',
    summary: 'REST services, security & ORM persistence',
    items: [
      { name: 'Spring Boot', logo: 'springboot', note: 'Spring Boot 3 / 4' },
      { name: 'Spring MVC', logo: 'spring', note: 'Controllers & routing' },
      { name: 'Spring Security', logo: 'springsecurity', note: 'JWT & 5-Role RBAC' },
      { name: 'Spring Data JPA', logo: 'jpa', note: 'Locks & Repositories' },
      { name: 'Hibernate', logo: 'hibernate', note: 'ORM & Caching' },
      { name: 'JDBC', logo: 'jdbc', note: 'Low-level SQL' },
      { name: 'REST APIs', logo: 'rest', note: 'JSON contracts' },
    ],
  },
  {
    title: 'Frontend',
    summary: 'Modern React interfaces & client tooling',
    items: [
      { name: 'React.js', logo: 'react', note: 'React 19' },
      { name: 'React Router', logo: 'reactrouter', note: 'SPA navigation' },
      { name: 'Tailwind CSS', logo: 'tailwindcss', note: 'Utility styling' },
      { name: 'Vite', logo: 'vite', note: 'Fast bundler' },
      { name: 'Axios', logo: 'axios', note: 'HTTP client' },
      { name: 'Next.js', logo: 'nextjs', note: 'App Router' },
      { name: 'jsPDF', logo: 'jspdf', note: 'PDF generation' },
    ],
  },
  {
    title: 'Databases',
    summary: 'Relational modeling & query performance',
    items: [
      { name: 'PostgreSQL', logo: 'postgresql', note: 'Primary RDBMS' },
      { name: 'MySQL', logo: 'mysql', note: 'Relational DB' },
      { name: 'Supabase', logo: 'supabase', note: 'Managed Postgres' },
      { name: 'H2 Database', logo: 'h2', note: 'In-memory testing' },
      { name: 'SQL Indexing', logo: 'indexing', note: 'Query tuning' },
      { name: 'N+1 Optimization', logo: 'optimization', note: 'Batch + Cache' },
    ],
  },
  {
    title: 'Tools & CS',
    summary: 'Build, testing, containers & core CS',
    items: [
      { name: 'Git', logo: 'git', note: 'Version control' },
      { name: 'GitHub', logo: 'github', note: 'Repos & PRs' },
      { name: 'Docker', logo: 'docker', note: 'Containers' },
      { name: 'Maven', logo: 'maven', note: 'Build & deps' },
      { name: 'Postman', logo: 'postman', note: 'API testing' },
      { name: 'Swagger / OpenAPI', logo: 'swagger', note: 'API docs' },
      { name: 'JUnit 5', logo: 'junit', note: 'Unit testing' },
      { name: 'MockMvc', logo: 'mockmvc', note: 'Controller tests' },
      { name: 'OOP', logo: 'oop', note: 'Design & SOLID' },
      { name: 'Collections', logo: 'collections', note: 'Java Collections' },
      { name: 'DSA', logo: 'dsa', note: 'Problem solving' },
      { name: 'DBMS', logo: 'dbms', note: 'Normalization & ACID' },
    ],
  },
]

export const marqueeTech: { name: string; logo: string }[] = [
  { name: 'Java 25', logo: 'java' },
  { name: 'Spring Boot', logo: 'springboot' },
  { name: 'Spring Security', logo: 'springsecurity' },
  { name: 'Hibernate', logo: 'hibernate' },
  { name: 'PostgreSQL', logo: 'postgresql' },
  { name: 'MySQL', logo: 'mysql' },
  { name: 'React 19', logo: 'react' },
  { name: 'TypeScript', logo: 'typescript' },
  { name: 'Tailwind CSS', logo: 'tailwindcss' },
  { name: 'Next.js', logo: 'nextjs' },
  { name: 'Docker', logo: 'docker' },
  { name: 'Maven', logo: 'maven' },
  { name: 'JUnit 5', logo: 'junit' },
  { name: 'Postman', logo: 'postman' },
  { name: 'Swagger', logo: 'swagger' },
  { name: 'Git', logo: 'git' },
]

export interface TechCategory {
  category: string
  items: string[]
}

export interface EngineeringPattern {
  label: string
  detail: string
}

export interface DemoAccount {
  role: string
  email: string
  password: string
}

export interface ProjectMetric {
  label: string
  value: string
}

export interface Project {
  title: string
  subtitle: string
  domain?: string
  description: string
  stack: string[]
  href: string
  demoUrl?: string
  apiDocsUrl?: string
  category: 'Full Stack' | 'Java Core' | 'Frontend'
  featured?: boolean
  metrics?: ProjectMetric[]
  architecture?: string
  features?: string[]
  techCategories?: TechCategory[]
  engineeringPatterns?: EngineeringPattern[]
  demoAccounts?: DemoAccount[]
  frontendRepo?: string
  backendRepo?: string
}

export const projects: Project[] = [
  {
    title: 'MedPlus – Specialist Healthcare & OPD Platform',
    subtitle: 'Multi-Hospital OPD Booking & Clinical Platform',
    domain: 'Java 25 · Spring Boot 4 · PostgreSQL · React 19',
    category: 'Full Stack',
    featured: true,
    description:
      'Built a live multi-hospital OPD and specialist booking platform serving 41 doctors across 15 hospitals with a 32-endpoint Spring Boot 4 API, concurrency-safe slot locking, 5-role JWT RBAC, and a React 19 UI.',
    metrics: [
      { label: 'REST Endpoints', value: '32 / 8 Controllers' },
      { label: 'Scale Seeded', value: '41 Doctors · 15 Hospitals' },
      { label: 'Test Suite', value: '18 JUnit / MockMvc' },
      { label: 'Security', value: '5-Role JWT RBAC' },
    ],
    stack: [
      'Java 25',
      'Spring Boot 4',
      'Spring Security',
      'Spring Data JPA',
      'PostgreSQL',
      'React 19',
      'Tailwind CSS',
      'Docker',
      'JUnit 5',
      'jsPDF',
    ],
    href: 'https://github.com/anas-byte-dev/MedPlus-Frontend',
    frontendRepo: 'https://github.com/anas-byte-dev/MedPlus-Frontend',
    backendRepo: 'https://github.com/anas-byte-dev/MedPlus-Backend',
    demoUrl: 'https://medplus-specialist-healthcare-and-opd.vercel.app/',
    architecture:
      'Spring Boot 4 REST API (32 endpoints across 8 controllers) backed by PostgreSQL on Supabase and Dockerized on Render, paired with a React 19 + Tailwind CSS + Vite frontend deployed on Vercel.',
    features: [
      'Concurrency-Safe OPD Booking: Prevented double-bookings under concurrent requests using JPA PESSIMISTIC_WRITE row locks, unique active-slot keys, and 30-min Asia/Kolkata OPD slot windows.',
      'Stateless JWT & 5-Role RBAC: Enforced route and data boundaries across Admin, Hospital, Doctor, Nurse, and Patient roles, with masked PII on public booking lookups.',
      'Query & Latency Optimization: Eliminated N+1 queries using batch lookups and Spring Cache for faster doctor and hospital search.',
      'React 19 Patient & Staff UI: Connected GPS location filters, Gemini AI symptom chat, and downloadable jsPDF OPD passes with 0 oxlint warnings.',
      'Automated Test Coverage: Verified booking, auth, and RBAC flows with 18 passing JUnit 5 and MockMvc integration tests.',
    ],
    techCategories: [
      {
        category: 'Backend & Security',
        items: [
          'Java 25',
          'Spring Boot 4',
          'Spring Security (JWT)',
          '5-Role RBAC',
          'Spring Data JPA',
          'Hibernate',
          'Spring Cache',
          'Maven',
        ],
      },
      {
        category: 'Database & Locking',
        items: [
          'PostgreSQL',
          'PESSIMISTIC_WRITE Locks',
          'Unique Active-Slot Keys',
          'Batch Lookups (N+1 Fix)',
          'SQL Indexing',
        ],
      },
      {
        category: 'Frontend & Client',
        items: [
          'React 19',
          'React Router',
          'Tailwind CSS',
          'Axios',
          'GPS Location Filters',
          'Gemini AI Chat',
          'jsPDF OPD Passes',
        ],
      },
      {
        category: 'Testing & Deployment',
        items: [
          'JUnit 5 (18 Tests)',
          'MockMvc',
          'Docker (Render)',
          'Vercel',
          'oxlint (0 Warnings)',
        ],
      },
    ],
    engineeringPatterns: [
      {
        label: 'Pessimistic Row Locking',
        detail:
          'Used JPA PESSIMISTIC_WRITE locks alongside unique active-slot constraints so concurrent patients cannot book the same 30-minute Asia/Kolkata OPD slot.',
      },
      {
        label: '5-Role RBAC & PII Masking',
        detail:
          'Stateless JWT filter enforcing Admin, Hospital, Doctor, Nurse, and Patient scopes while masking sensitive patient PII on public lookup endpoints.',
      },
      {
        label: 'Batch Lookups + Spring Cache',
        detail:
          'Replaced lazy per-row queries with batch fetches and Spring Cache to resolve N+1 query bottlenecks across 41 doctors and 15 hospitals.',
      },
      {
        label: 'Test-Backed Shipping',
        detail:
          'Validated controller endpoints and lock behavior via 18 JUnit/MockMvc tests and clean lint checks (0 oxlint warnings) before deploying Docker + Vercel.',
      },
    ],
  },
  {
    title: 'Image Encryption & Decryption Desktop Utility',
    subtitle: 'O(N) Bitwise XOR Stream Utility in Core Java',
    domain: 'Core Java · Java Swing · File I/O',
    category: 'Java Core',
    description:
      'Desktop utility built with Java Swing that reads local PNG, JPEG, and BMP images into byte arrays and performs reversible O(N) bitwise XOR encryption with 100% SHA-256 verified lossless recovery up to 5.50 MB.',
    metrics: [
      { label: 'Complexity', value: 'O(N) Time & Space' },
      { label: 'Integrity', value: '100% SHA-256 Match' },
      { label: 'Tested Up To', value: '5.50 MB Images' },
      { label: 'Formats', value: 'PNG · JPEG · BMP' },
    ],
    stack: [
      'Core Java',
      'Java Swing',
      'JFrame / JFileChooser',
      'FileInputStream',
      'FileOutputStream',
      'Bitwise XOR',
      'SHA-256',
    ],
    href: 'https://github.com/anas-byte-dev',
    architecture:
      'Pure Core Java Swing desktop application separating UI file-picker dialogs (JFrame, JFileChooser, JOptionPane) from buffered FileInputStream/FileOutputStream byte[] transformation.',
    features: [
      'Java Swing GUI: Built an intuitive file selection and key entry workflow using JFrame, JFileChooser, and JOptionPane.',
      'Direct Byte-Stream I/O: Read local image files directly into a byte[] buffer via FileInputStream and wrote transformed bytes back with FileOutputStream.',
      'Reversible Bitwise XOR: Applied data[i] ^ key in O(N) time and O(N) space for instant symmetric encryption and decryption (distinct from AES block ciphers).',
      'Verified Lossless Recovery: Confirmed 100% identical SHA-256 checksums before encryption and after decryption on PNG, JPEG, and BMP files up to 5.50 MB.',
    ],
    techCategories: [
      {
        category: 'Core Java & I/O',
        items: [
          'Core Java',
          'FileInputStream',
          'FileOutputStream',
          'byte[] Buffer Handling',
          'Exception Handling',
        ],
      },
      {
        category: 'UI & Verification',
        items: [
          'Java Swing',
          'JFrame',
          'JFileChooser',
          'JOptionPane',
          'SHA-256 Checksum Check',
        ],
      },
    ],
    engineeringPatterns: [
      {
        label: 'O(N) Linear Byte Pass',
        detail:
          'Single-pass bitwise XOR (data[i] ^ key) executes in O(N) time and O(N) memory without block-padding overhead.',
      },
      {
        label: 'SHA-256 Integrity Verification',
        detail:
          'Verified byte-for-byte identity across original and decrypted PNG/JPEG/BMP images up to 5.50 MB via SHA-256 hashes.',
      },
    ],
  },
  {
    title: 'HireSphere AI – Recruitment & ATS Platform',
    subtitle: 'Full-Stack ATS with SSE Live Sync & Gemini AI',
    domain: 'Java 17/21 · Spring Boot 3 · React 19 · SSE',
    category: 'Full Stack',
    description:
      'Full-stack Applicant Tracking System with Spring Boot 3, React 19, Server-Sent Events (SSE) for live stage updates, and Google Gemini API resume matching & mock interview practice.',
    metrics: [
      { label: 'Live Sync', value: 'Server-Sent Events' },
      { label: 'AI Engine', value: 'Gemini Resume Fit' },
      { label: 'Portals', value: 'Candidate · Recruiter · Admin' },
      { label: 'Packaging', value: 'Multi-stage Docker' },
    ],
    stack: [
      'Java 17/21',
      'Spring Boot 3',
      'Spring Data JPA',
      'React 19',
      'Server-Sent Events',
      'Gemini API',
      'Swagger / OpenAPI',
      'Docker',
    ],
    href: 'https://github.com/anas-byte-dev/HireSphereAI-FrontEnd',
    frontendRepo: 'https://github.com/anas-byte-dev/HireSphereAI-FrontEnd',
    backendRepo: 'https://github.com/anas-byte-dev/HireSphereAI-BackEnd',
    demoUrl: 'https://hire-sphere-ai.vercel.app/',
    architecture:
      'Spring Boot 3 REST API packaged in multi-stage Alpine Docker on Render, paired with a Vite + React 19 SPA on Vercel and an SSE event stream for live stage updates.',
    features: [
      'Resume Screening & Fit Scoring: Parses candidate resumes against job descriptions with 0–100% match scoring and gap analysis.',
      'Real-Time Stage Tracking: Pushes pipeline transitions (APPLIED → REVIEWING → SHORTLISTED → INTERVIEW_SCHEDULED) to open recruiter/candidate views via SSE.',
      'Interactive Mock Interviewer: Turn-by-turn technical interview practice with persistent transcripts.',
      'Multi-Role Portals: Separate views and permissions for Candidates, Recruiters, and Administrators.',
    ],
    demoAccounts: [
      { role: 'Candidate', email: 'alice@example.com', password: 'candidate123' },
      { role: 'Recruiter', email: 'recruiter@techcorp.com', password: 'recruiter123' },
      { role: 'Admin', email: 'admin@hiresphere.ai', password: 'admin123' },
    ],
  },
]

export const experience = [
  {
    org: 'QSpiders, Noida',
    role: 'Java Full Stack Training',
    period: 'Jul 2026 – Present',
    points: [
      'Ongoing Java (8/17/25, OOP, Collections, Exceptions), Spring Boot, Spring Security, JPA, Hibernate, and REST API training.',
      'Practicing React 19, JavaScript, TypeScript, HTML5/CSS3, MySQL, DBMS, Data Structures, and Git/GitHub workflows.',
    ],
  },
  {
    org: 'NareshIT, Hyderabad',
    role: 'Core Java Training',
    period: 'Mar 2022 – May 2022',
    points: [
      'Studied Core Java OOP (Inheritance, Polymorphism, Abstraction, Encapsulation, Interfaces, Strings).',
      'Practiced Collections, Generics, Exception Handling, File I/O, Multithreading basics, and Data Structures.',
    ],
  },
]

export const education = [
  {
    degree: 'B.Tech in Computer Science and Engineering (Cyber Security)',
    school: 'Government Engineering College, Samastipur',
    university: 'Bihar Engineering University · Samastipur, Bihar',
    period: '2023 – 2026',
    score: 'CGPA: 7.6 / 10',
  },
  {
    degree: 'Diploma in Computer Science and Engineering',
    school: 'Maulana Azad National Urdu University (MANUU)',
    university: 'Hyderabad, Telangana',
    period: '2019 – 2022',
    score: 'CGPA: 9.02 / 10 (Distinction)',
  },
]

export const certifications = [
  {
    title: 'Fundamentals of Object-Oriented Programming',
    issuer: 'NPTEL',
    detail: 'Elite (62%) · May 2026',
  },
  {
    title: 'RDBMS PostgreSQL Training',
    issuer: 'Spoken Tutorial, IIT Bombay',
    detail: 'Jun 2025',
  },
  {
    title: 'Python 3.4.3 Training',
    issuer: 'Spoken Tutorial, IIT Bombay',
    detail: 'Feb 2024',
  },
  {
    title: 'AI Skills Passport',
    issuer: 'Ernst & Young (EY) and Microsoft',
    detail: 'Certified',
  },
]

export const leadership = [
  {
    role: 'Training and Placement Coordinator',
    org: 'GEC Samastipur',
    period: 'Dec 2025 – May 2026',
    metric: '200+ Students',
    points: [
      'Coordinated campus recruitment drives and interview schedules for 200+ students with HR and faculty.',
      'Supported resume-building workshops, aptitude prep sessions, and mock interviews for graduating peers.',
    ],
  },
  {
    role: 'Startup Cell Student Representative',
    org: 'GEC Samastipur',
    period: 'Aug 2025 – May 2026',
    metric: '150+ Participants',
    points: [
      'Organized technical hackathons and coding workshops for 150+ participants across engineering batches.',
      'Assisted student teams with technical project ideation, prototype planning, and campus event coordination.',
    ],
  },
]
