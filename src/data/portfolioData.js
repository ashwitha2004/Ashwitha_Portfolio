// ============================================================
// portfolioData.js — Centralized configuration for Kavvam Ashwitha's Portfolio
// All external links, personal info, and content in one place.
// Update this file to change any content across the entire site.
// ============================================================

export const personalInfo = {
  name: "Kavvam Ashwitha",
  firstName: "Ashwitha",
  brandName: "Ashwitha",
  title: "AI Full Stack Developer",
  location: "Hyderabad, Telangana",
  phone: "+91 63020 04848",
  emails: {
    primary: "ashwithareddykavvam39@gmail.com",
    secondary: "ashwithareddykavvam39@gmail.com",
  },
  summary:
    "Software engineer who ships across the whole stack — secure API backends in Python and FastAPI, production React and Next.js interfaces, and Generative AI systems from RAG pipelines to multi-agent architectures. Currently working full-time at a startup on secure document and AI systems, alongside seven shipped personal projects spanning payments, real-time platforms, document intelligence and LLM orchestration.",
  resumeUrl: "/Kavvam_Ashwitha_Resume.pdf",
};

export const socialLinks = {
  github: "https://github.com/ashwitha2004/",
  linkedin: "https://www.linkedin.com/in/kavvam-ashwitha/",
};

export const heroContent = {
  greeting: "Hi, I'm Ashwitha",
  titleHighlight: "AI Full Stack Developer",
  // Rotating roles for the typed line under the headline.
  roles: [
    "AI Full Stack Developer",
    "Full Stack Web Developer",
    "FastAPI + React Builder",
    "Turning ideas into shipped software",
  ],
  subtitle:
    "I help startups and small businesses turn an idea into a working product — AI chatbots over your own documents, SaaS MVPs and secure web apps, built end to end with Python, FastAPI and React.",
  ctaPrimary: { text: "Start a Project", href: "#contact" },
  ctaSecondary: { text: "View My Work", href: "#projects" },
  ctaResume: { text: "Download Resume", href: "/Kavvam_Ashwitha_Resume.pdf" },
};

export const aboutContent = {
  heading: "Hello!",
  bio: `I'm <span class="font-display text-ink">Kavvam Ashwitha</span> — a software engineer in Hyderabad who likes the hard middle of a problem. I work end to end: designing the data model, writing the API, wiring the AI layer, then building the interface that makes all of it usable. Currently I'm doing that full-time at a startup, on secure document and AI systems.<br/><br/>Outside work I've built and shipped seven of my own projects — payments, real-time platforms, retrieval systems that cite their sources rather than inventing them. The thread through all of it is that I'd rather ship something that holds up under real traffic than something that only demos well.`,
  techStack: ["Python", "FastAPI", "React & Next.js"],
};

// Horizontal marquee strip — the stack, in motion.
export const marqueeTech = [
  "Python", "FastAPI", "React", "Next.js", "Node.js", "TypeScript",
  "LangChain", "RAG", "Pinecone", "FAISS", "PostgreSQL", "MongoDB",
  "Supabase", "Docker", "AWS", "Redux Toolkit", "Tailwind CSS",
  "Socket.IO", "JWT", "Gemini API", "Playwright", "Git",
];

export const skillsContent = {
  badge: "My Process",
  heading: "How a rough idea becomes something people can actually use",
  description:
    "Four stages, repeated until it holds. Nothing exotic — just the discipline that keeps a project from falling apart at week three.",
  cards: [
    {
      number: "01",
      title: "Research",
      text: "Before a line of code: what is this actually for, who breaks it first, and what constraints are non-negotiable? Skipping this is how you build the wrong thing beautifully.",
    },
    {
      number: "02",
      title: "Design",
      text: "Schema, API contracts, and the failure paths — mapped before the fun part. Clean boundaries here are what let the codebase survive its own growth.",
    },
    {
      number: "03",
      title: "Develop",
      text: "Backends, AI pipelines, and interfaces built in vertical slices, so there's always something running end-to-end rather than three half-finished layers.",
    },
    {
      number: "04",
      title: "Deploy",
      text: "Tested, profiled, and pushed to real infrastructure — because software that only works on my machine isn't finished, it's a prototype.",
    },
  ],
  endText: "Ready to ship!",
};

// ============================================================
// Section headings — centralized so copy edits never touch JSX.
// ============================================================
export const sectionCopy = {
  projects: {
    badge: "Featured Projects",
    heading: "Things I built",
    headingBreak: "and shipped",
    description:
      "Seven shipped projects — secure infrastructure, RAG pipelines, real-time platforms, payments, automation and front-end craft. Five have live demos you can open right now.",
  },
  experience: {
    heading: "Where I've shipped",
    description:
      "A startup engineering role and two internships — backend, frontend and machine learning, all with code running in front of real users.",
  },
  strengths: {
    heading: "How I work",
    description:
      "The traits that show up in code review and standups, not just on a résumé.",
  },
};

// ============================================================
// Services — what clients can hire me for. Keep to work backed by
// shipped projects below; do not add offerings without proof.
// ============================================================
export const servicesOffer = {
  badge: "What I build",
  heading: "Three things I can take from idea to a working product",
  description:
    "I focus on a small set of services I have already shipped, rather than offering everything. If your project fits one of these, I can start with a short scoping conversation.",
  cta: { text: "Discuss your idea", href: "#contact" },
  items: [
    {
      number: "01",
      title: "AI chatbot over your documents (RAG)",
      forWho: "For teams with PDFs, manuals or knowledge bases people keep asking questions about.",
      text: "A retrieval-augmented chatbot that answers only from your content and cites the source document and page, so answers can be checked instead of trusted blindly.",
      deliverables: ["Document ingestion and search index", "Chat interface with source citations", "FastAPI backend and deployment"],
      proof: { label: "See MedAssist — Medical RAG Chatbot", href: "#projects" },
    },
    {
      number: "02",
      title: "SaaS & web-app MVPs",
      forWho: "For founders who need a working first version — logins, dashboards, payments — to put in front of users.",
      text: "A full-stack app with authentication, role-based access, an admin dashboard and a database, built in React with a Python or Node backend and deployed live.",
      deliverables: ["React front end and REST API", "Auth, roles, admin panel", "PostgreSQL / Supabase / MongoDB, deployed"],
      proof: { label: "See the Learning Management System", href: "#projects" },
    },
    {
      number: "03",
      title: "Secure document & verification workflows",
      forWho: "For businesses that store, share or verify sensitive files and need access control.",
      text: "Upload, OCR, verification and controlled-sharing pipelines — expiring links, OTP checks and access rules — with the audit trail that makes them trustworthy.",
      deliverables: ["OCR / metadata extraction pipeline", "Secure sharing with expiry and OTP", "Admin review dashboard"],
      proof: { label: "See PINIT Vault & DNA", href: "#projects" },
    },
  ],
  howWeStart: [
    "Send a short description of your idea.",
    "We talk for 20–30 minutes to scope it.",
    "You get a clear plan, timeline and quote before any work begins.",
  ],
};

// Technical Skills Data
export const technicalSkills = {
  categories: [
    {
      title: "Languages",
      skills: [
        { name: "Python", level: 92 },
        { name: "JavaScript", level: 88 },
        { name: "TypeScript", level: 82 },
        { name: "SQL (PostgreSQL)", level: 88 },
        { name: "HTML / CSS", level: 90 },
      ],
    },
    {
      title: "AI & Generative AI",
      skills: [
        { name: "RAG Systems", level: 93 },
        { name: "LLM Orchestration", level: 90 },
        { name: "AI Agents", level: 88 },
        { name: "Prompt Engineering", level: 90 },
        { name: "LangChain", level: 88 },
        { name: "FAISS / Pinecone", level: 85 },
        { name: "OCR (Tesseract, Apache Tika)", level: 86 },
        { name: "CLIP / Embeddings", level: 80 },
      ],
    },
    {
      title: "Backend & APIs",
      skills: [
        { name: "FastAPI", level: 92 },
        { name: "Node.js / Express", level: 84 },
        { name: "RESTful APIs", level: 90 },
        { name: "Socket.IO / Realtime", level: 80 },
        { name: "JWT / OAuth / OTP Auth", level: 87 },
        { name: "Razorpay Integration", level: 78 },
      ],
    },
    {
      title: "Frontend",
      skills: [
        { name: "React.js", level: 90 },
        { name: "Next.js", level: 82 },
        { name: "Redux Toolkit", level: 82 },
        { name: "Tailwind CSS", level: 88 },
        { name: "Vite", level: 85 },
        { name: "Responsive UI", level: 88 },
      ],
    },
    {
      title: "Databases & Storage",
      skills: [
        { name: "PostgreSQL", level: 88 },
        { name: "Supabase", level: 86 },
        { name: "MongoDB", level: 82 },
        { name: "AWS S3 / Object Storage", level: 80 },
        { name: "Cloudinary", level: 78 },
        { name: "Database Normalization", level: 85 },
      ],
    },
    {
      title: "Tooling & Practice",
      skills: [
        { name: "Git & GitHub", level: 90 },
        { name: "Docker", level: 82 },
        { name: "GitHub Actions / CI", level: 84 },
        { name: "Playwright Automation", level: 82 },
        { name: "Postman", level: 88 },
        { name: "SDLC & Agile", level: 88 },
      ],
    },
  ],
};

// Soft Skills Data
export const softSkillsList = [
  { name: "Ownership", icon: "🎯", desc: "Architecting and shipping end-to-end systems in fast-moving, agile startup environments." },
  { name: "Systems Thinking", icon: "🧠", desc: "Designing scalable pipelines and architectures that stay reliable as complexity grows." },
  { name: "Team Collaboration", icon: "🤝", desc: "Working closely across product, design, and engineering to ship production-ready features." },
  { name: "Communication", icon: "💬", desc: "Translating complex AI and backend systems into clear, structured technical narratives." },
  { name: "Problem Solving", icon: "🧩", desc: "Breaking down ambiguous, high-stakes engineering problems into clean, modular solutions." },
  { name: "Adaptability", icon: "🌟", desc: "Quick to pick up new frameworks and tools — from LangChain to Playwright automation." },
  { name: "Attention to Detail", icon: "🔍", desc: "Sweating the details on security, data integrity, and edge cases before they become incidents." },
  { name: "Time Management", icon: "⏰", desc: "Balancing B.Tech coursework with real production engineering responsibilities." },
];

export const projects = [
  {
    id: "pinit-vault-dna",
    number: "01",
    badge: "🚀 Flagship Project",
    title: "PINIT Vault & DNA",
    description:
      "A secure asset registry and forensic infrastructure platform. Engineered a digital identity pipeline running 10 verification layers with cryptographic dual-hashing, asynchronous workers combining Apache Tika and Tesseract OCR for rich-metadata extraction, and a full-stack sharing layer with link expiration, OTP verification, IP prefix routing, country access blocks, and automated privacy masking.",
    techTags: ["Node.js", "Express", "React.js", "Supabase", "Apache Tika", "Tesseract OCR", "Cryptographic Hashing"],
    links: {
      github: "https://github.com/ashwitha2004/",
      demo: null,
    },
    isFlagship: true,
  },
  {
    id: "medassist-medical-rag",
    number: "02",
    badge: "🔬 Live Demo",
    title: "MedAssist — Medical RAG Chatbot",
    description:
      "A Retrieval-Augmented Generation chatbot that answers medical questions from reference literature and cites the exact source document and page for every answer. Rather than trusting a model's memorised knowledge — which can't be cited and may be fabricated — it embeds each document chunk into a FAISS index, retrieves the most relevant passages, and constrains a Groq-hosted Llama 3.3 model to answer only from that context. Retrieval depth, chain strategy, model and temperature are all adjustable at runtime, with exponential-backoff retries and automatic provider fallback behind it.",
    techTags: ["Python", "LangChain", "FAISS", "sentence-transformers", "Groq / Llama 3.3", "Streamlit", "PyPDF"],
    links: {
      github: "https://github.com/ashwitha2004/medical-rag-chatbot",
      demo: "https://medical-rag-chatbot-khlrsjhnxdz5g2qfknn8af.streamlit.app",
      caseStudy: "/case-studies/medassist/",
    },
    isFlagship: false,
  },
  {
    id: "job-application-automation-platform",
    number: "03",
    badge: null,
    title: "AI Job Application Automation Platform",
    description:
      "A multi-user platform that automates the highest-effort part of a job search: tailoring a résumé for every posting. It scrapes fresh listings from Adzuna and JSearch, uses an LLM to parse each description into structured requirements, rewrites the master résumé to match, and compiles a typeset one-page PDF via LaTeX. The distinguishing piece is a closed ATS loop — the generated PDF is scored through browser automation, missing keywords are read back, and the résumé is re-tailored across up to three rounds until it clears the target. Runs as a web app with per-user accounts and data isolation, and headlessly on a GitHub Actions schedule three times daily.",
    techTags: ["Python", "FastAPI", "SQLite", "Gemini", "Claude", "Playwright", "LaTeX", "GitHub Actions", "Docker"],
    links: {
      github: "https://github.com/ashwitha2004/Job_Search_Bot",
      demo: null,
    },
    isFlagship: false,
  },
  {
    id: "genai-placement-management-system",
    number: "04",
    badge: null,
    title: "GenAI Placement Management System",
    description:
      "An AI-powered placement management platform with role-based dashboards for Students, Staff, HR, and Admin. Covers end-to-end hiring workflows — job postings, requisitions, applications, interview and exam scheduling, and onboarding — with real-time interview signaling over Socket.IO, AI-driven resume analysis and ATS scoring, and a Gemini-powered chat assistant, all behind secure OTP verification and Google OAuth authentication.",
    techTags: ["MongoDB", "Express.js", "React", "Node.js", "Vite", "Tailwind CSS", "Socket.IO", "JWT & Google OAuth", "Google Gemini AI"],
    links: {
      github: "https://github.com/ashwitha2004/Placement-Management-System",
      demo: "https://placement-management-system-bice.vercel.app",
    },
    isFlagship: false,
  },
  {
    id: "learning-management-system",
    number: "05",
    badge: null,
    title: "Learning Management System",
    description:
      "A full-stack e-learning platform where admins create and manage video courses and users browse, subscribe, and stream lectures. Built with JWT authentication and role-based access control, Cloudinary-backed media storage for course videos and thumbnails, and a live Razorpay subscription flow with server-side signature verification — deployed as a production system across three independent cloud services.",
    techTags: ["MongoDB", "Express.js", "React", "Node.js", "Redux Toolkit", "Tailwind CSS", "DaisyUI", "Cloudinary", "Razorpay", "JWT Auth"],
    links: {
      github: "https://github.com/ashwitha2004/Learning-Management-System",
      demo: "https://learning-management-system-theta-lilac.vercel.app",
    },
    isFlagship: false,
  },
  {
    id: "ash-y-sazon-restaurant",
    number: "06",
    badge: null,
    title: "ASH y SAZÓN — Restaurant Website",
    description:
      "A responsive single-page restaurant landing site built on a modular React 19 component architecture. Includes a fixed navbar with mobile hamburger menu, hero, about, dynamic menu listings, chef profile, awards showcase, a horizontally-scrollable photo gallery driven by useRef, and a newsletter footer. Menu and award data live in centralized constants files, so content updates need no component changes — wrapped in a custom gold-and-dark luxury theme with continuous deployment from GitHub.",
    techTags: ["React 19", "JavaScript (ES6+)", "Create React App", "CSS3 Flexbox & Grid", "React Icons", "Vercel"],
    links: {
      github: "https://github.com/ashwitha2004/Ash-y-sazon-website",
      demo: "https://ash-y-sazon-website.vercel.app/",
    },
    isFlagship: false,
  },
  {
    id: "zomato-landing-page",
    number: "07",
    badge: null,
    title: "Zomato Landing Page — Front-end Concept",
    description:
      "A responsive, accessible food-discovery landing page built with semantic HTML, modern CSS and vanilla JavaScript — no frameworks or build step. Features a sticky glass navbar with mobile menu, a hero search bar with quick-search chips, a remembered dark/light theme that respects system preference, scroll-reveal animations via IntersectionObserver (disabled for reduced-motion users), and an app-link form with live email/phone validation. Accessibility-first with semantic landmarks, a skip link and ARIA labels. A design practice project, not affiliated with Zomato.",
    techTags: ["HTML5", "CSS3 Grid & Flexbox", "JavaScript (ES6+)", "IntersectionObserver", "Responsive Design", "Vercel"],
    links: {
      github: "https://github.com/ashwitha2004/ZOMATO-landing-page",
      demo: "https://zomato-landing-page-eight-bice.vercel.app",
    },
    isFlagship: false,
  },
];

// ============================================================
// Certifications
// `file` paths resolve to /public/certificates/ and open the real document.
// `verifyUrl` is the issuer's own verification endpoint where one exists —
// that is what turns a claim into a checkable credential for a recruiter.
// ============================================================
export const certificateCategories = [
  "All",
  "Cloud & Enterprise",
  "Internships",
  "AI & Data",
  "Engineering",
];

export const certificatesList = [
  // ---------- Cloud & Enterprise ----------
  {
    name: "AWS Academy Graduate — Cloud Foundations",
    issuer: "AWS Academy",
    date: "Aug 2024",
    category: "Cloud & Enterprise",
    icon: "☁️",
    file: "/certificates/aws-cloud-foundations.pdf",
    verifyUrl: null,
    featured: true,
  },
  {
    name: "AWS Academy Graduate — Data Engineering",
    issuer: "AWS Academy",
    date: "2024",
    category: "Cloud & Enterprise",
    icon: "🗄️",
    file: "/certificates/aws-data-engineering.png",
    verifyUrl: null,
    featured: false,
  },
  {
    name: "Oracle Analytics Cloud 2025 Certified Professional",
    issuer: "Oracle",
    date: "2025",
    category: "Cloud & Enterprise",
    icon: "📊",
    file: "/certificates/oracle-analytics-cloud-2025.pdf",
    verifyUrl: null,
    featured: true,
  },

  // ---------- Internships & Simulations ----------
  {
    name: "Python with Machine Learning Internship",
    issuer: "EDUGENE Technologies",
    date: "Jun – Aug 2024",
    category: "Internships",
    icon: "🧠",
    file: "/certificates/edugene-python-ml-internship.jpg",
    verifyUrl: null,
    featured: true,
  },
  {
    name: "Full Stack Web Development Internship",
    issuer: "DevTown",
    date: "Mar – Jun 2024",
    category: "Internships",
    icon: "🚀",
    file: "/certificates/devtown-fullstack-internship.pdf",
    verifyUrl: "https://cert.devtown.in/verify/ewDRG",
    featured: true,
  },
  {
    name: "Google AI-ML Virtual Internship",
    issuer: "AICTE & EduSkills",
    date: "2024",
    category: "Internships",
    icon: "🤖",
    file: "/certificates/google-aiml-virtual-internship.pdf",
    verifyUrl: null,
    featured: true,
  },
  {
    name: "Data Engineering Virtual Internship",
    issuer: "AICTE & EduSkills",
    date: "2024",
    category: "Internships",
    icon: "⚙️",
    file: "/certificates/eduskills-data-engineering.pdf",
    verifyUrl: null,
    featured: false,
  },
  {
    name: "Software Engineering Job Simulation",
    issuer: "Goldman Sachs — Forage",
    date: "2024",
    category: "Internships",
    icon: "💼",
    file: "/certificates/goldman-sachs-job-simulation.pdf",
    verifyUrl: null,
    featured: true,
  },

  // ---------- AI & Data ----------
  {
    name: "AI Foundation",
    issuer: "Hexart.In — sponsored by Hexagon",
    date: "Aug 2025",
    category: "AI & Data",
    icon: "✨",
    file: "/certificates/hexart-ai-foundation.pdf",
    verifyUrl: null,
    featured: false,
  },
  {
    name: "Data Analysis with R Programming",
    issuer: "Google — via Coursera",
    date: "Nov 2023",
    category: "AI & Data",
    icon: "📈",
    file: "/certificates/google-data-analysis-r.pdf",
    verifyUrl: "https://coursera.org/verify/ZBV7X3XYPGW7",
    featured: true,
  },
  {
    name: "Introduction to Artificial Intelligence",
    issuer: "Infosys Springboard",
    date: "Aug 2024",
    category: "AI & Data",
    icon: "🧩",
    file: "/certificates/infosys-intro-to-ai.pdf",
    verifyUrl: null,
    featured: false,
  },
  {
    name: "Introduction to Deep Learning",
    issuer: "Infosys Springboard",
    date: "Aug 2024",
    category: "AI & Data",
    icon: "🕸️",
    file: "/certificates/infosys-intro-to-deep-learning.pdf",
    verifyUrl: null,
    featured: false,
  },
  {
    name: "Introduction to Natural Language Processing",
    issuer: "Infosys Springboard",
    date: "Aug 2024",
    category: "AI & Data",
    icon: "💬",
    file: "/certificates/infosys-intro-to-nlp.pdf",
    verifyUrl: null,
    featured: false,
  },
  {
    name: "Introduction to Data Science",
    issuer: "Infosys Springboard",
    date: "Aug 2024",
    category: "AI & Data",
    icon: "🔬",
    file: "/certificates/infosys-intro-to-data-science.pdf",
    verifyUrl: null,
    featured: false,
  },

  // ---------- Engineering & Practice ----------
  {
    name: "Self-Paced Full Stack Web Development — Course",
    issuer: "DevTown",
    date: "Jun 2024",
    category: "Engineering",
    icon: "🧱",
    file: "/certificates/devtown-course-completion.pdf",
    verifyUrl: "https://cert.devtown.in/verify/a1Gk8Mq1",
    featured: false,
  },
  {
    name: "Full Stack Web Development — Training",
    issuer: "DevTown",
    date: "Jun 2024",
    category: "Engineering",
    icon: "🛠️",
    file: "/certificates/devtown-training-completion.pdf",
    verifyUrl: "https://cert.devtown.in/verify/1MuN5UQQ",
    featured: false,
  },
  {
    name: "Full Stack Web Development — Project",
    issuer: "DevTown",
    date: "Jun 2024",
    category: "Engineering",
    icon: "📦",
    file: "/certificates/devtown-project-completion.pdf",
    verifyUrl: "https://cert.devtown.in/verify/8Pf6Yuyg",
    featured: false,
  },
  {
    name: "Programming Fundamentals using Python",
    issuer: "Infosys Springboard",
    date: "Aug 2024",
    category: "Engineering",
    icon: "🐍",
    file: "/certificates/infosys-python-fundamentals.pdf",
    verifyUrl: null,
    featured: false,
  },
  {
    name: "Agile Scrum in Practice",
    issuer: "Infosys Springboard",
    date: "Aug 2024",
    category: "Engineering",
    icon: "🔄",
    file: "/certificates/infosys-agile-scrum.pdf",
    verifyUrl: null,
    featured: false,
  },
  {
    name: "Time Management",
    issuer: "Infosys Springboard",
    date: "Aug 2024",
    category: "Engineering",
    icon: "⏱️",
    file: "/certificates/infosys-time-management.pdf",
    verifyUrl: null,
    featured: false,
  },
];

export const certificates = {
  heading: "Certifications",
  subheading:
    "Anyone can list credentials. Every card here opens the actual document — and where the issuer offers one, a link that verifies it independently of me.",
  linkedinUrl: "https://www.linkedin.com/in/kavvam-ashwitha/",
};

export const education = {
  degree: "B.Tech — Computer Science & Engineering (Data Science)",
  institution: "CMR Institute of Technology",
  cgpa: "7.8 / 10",
  duration: "2022 – 2026",
  graduation: "2026",
  note: "Specialised in data science while working production engineering roles alongside coursework.",
};

// Work Experience Data
export const internshipsList = [
  {
    organization: "TCT Projects (The Career Tech)",
    role: "AI Full Stack Developer",
    duration: "January 9, 2026 – Present",
    type: "Full-Time",
    skills: [
      "Full-stack feature delivery, backend through UI",
      "Secure REST API design and authentication",
      "AI and document-processing pipelines",
      "Database design, optimization and testing",
    ],
    tech: ["Python", "FastAPI", "React.js", "PostgreSQL", "Supabase", "Docker"],
  },
  {
    organization: "EDUGENE Technologies",
    role: "Python with Machine Learning Intern",
    duration: "June 2024 – August 2024",
    type: "Internship",
    skills: [
      "Preprocessing and imputation across high-dimensional production datasets",
      "Predictive classification models evaluated end to end",
      "Automated hyperparameter tuning for model accuracy",
      "Reliability hardening across the training pipeline",
    ],
    tech: ["Python", "Pandas", "Scikit-learn"],
  },
  {
    organization: "DevTown",
    role: "Full Stack Web Development Intern",
    duration: "March 2024 – June 2024",
    type: "Internship",
    skills: [
      "React.js Product Feature Development",
      "Node.js REST API Integration",
      "Debugging & Testing Following SDLC Practices",
      "Async Programming & Error Handling",
      "Git-Based Version Control & Release Workflows",
    ],
    tech: ["React.js", "Node.js", "REST APIs", "JavaScript", "Git"],
  },
];

export const footerContent = {
  taglines: [
    "AI Full Stack Developer",
    "Python · FastAPI · React · LangChain",
    "RAG Pipelines · AI Agents · Full-Stack Systems",
  ],
  credential: "B.Tech CSE (Data Science) · CGPA 7.8",
  copyright: `© ${new Date().getFullYear()} Kavvam Ashwitha | Built with React`,
};

// EmailJS Configuration
// Will read directly from environment variables in Vite (starting with VITE_)
export const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "YOUR_EMAILJS_SERVICE_ID",
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_EMAILJS_TEMPLATE_ID",
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "YOUR_EMAILJS_PUBLIC_KEY",
};
