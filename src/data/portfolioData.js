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
    "Dynamic Software Engineer with hands-on startup experience building scalable full-stack web applications, backend architectures, and production-ready Generative AI/LLM systems. Proven expertise engineering robust API backends with Python and FastAPI, crafting fluid interfaces with React.js, and architecting advanced Retrieval-Augmented Generation (RAG) pipelines and multi-agent systems.",
  resumeUrl: "/Kavvam_Ashwitha_Resume.pdf",
};

export const socialLinks = {
  github: "https://github.com/ashwitha2004/",
  linkedin: "https://www.linkedin.com/in/kavvam-ashwitha/",
};

export const heroContent = {
  greeting: "Hi, I'm Ashwitha",
  titleHighlight: "AI Full Stack Developer",
  subtitle:
    "I architect production-grade RAG pipelines, multi-agent AI systems, and scalable full-stack platforms using Python, FastAPI, React, and LangChain.",
  ctaPrimary: { text: "View My Work", href: "#projects" },
  ctaSecondary: {
    text: "Contact Me",
    href: "mailto:ashwithareddykavvam39@gmail.com?subject=Hiring Inquiry – Portfolio&body=Hello Ashwitha,%0D%0A%0D%0AI came across your portfolio and would like to discuss an opportunity with you.%0D%0A%0D%0ALooking forward to hearing from you.%0D%0ABest Regards,",
  },
  ctaResume: { text: "Download Resume", href: "/Kavvam_Ashwitha_Resume.pdf" },
};

export const aboutContent = {
  heading: "Hello!",
  bio: `Hi, my name is <span class="text-black text-xl font-black mx-1 tracking-wide uppercase">Kavvam Ashwitha</span>, a software engineer based in Hyderabad, India, building production-ready full-stack platforms and Generative AI systems — from RAG pipelines to multi-agent architectures.`,
  techStack: ["Python", "FastAPI", "React & Next.js"],
};

export const skillsContent = {
  badge: "My Process",
  heading: "Here's how I turn ideas into real-world applications",
  description:
    "I follow a structured, creative, and highly technical approach to turn ideas into robust full-stack and AI-powered applications.",
  cards: [
    {
      number: "01",
      title: "Research",
      text: "I start by understanding goals, user requirements, and technical constraints to lay a rock-solid foundation for the project.",
    },
    {
      number: "02",
      title: "Design",
      text: "Crafting clean architecture, secure APIs, and intuitive interfaces that guarantee an engaging and reliable user experience.",
    },
    {
      number: "03",
      title: "Develop",
      text: "Building scalable backends, RAG/AI pipelines, and responsive frontends using modern tech stacks and best practices.",
    },
    {
      number: "04",
      title: "Deploy",
      text: "Rigorous testing, performance optimization, and seamless deployment to cloud infrastructure, followed by ongoing support.",
    },
  ],
  endText: "Ready to ship!",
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
      ],
    },
    {
      title: "Backend & Frameworks",
      skills: [
        { name: "FastAPI", level: 92 },
        { name: "React.js", level: 90 },
        { name: "Next.js", level: 82 },
        { name: "Node.js / Express", level: 80 },
        { name: "RESTful APIs", level: 90 },
        { name: "Tailwind CSS", level: 85 },
      ],
    },
    {
      title: "Databases & Storage",
      skills: [
        { name: "PostgreSQL", level: 88 },
        { name: "Supabase", level: 86 },
        { name: "MongoDB", level: 82 },
        { name: "AWS S3 / Object Storage", level: 80 },
      ],
    },
    {
      title: "Tools & Core Concepts",
      skills: [
        { name: "Git & GitHub", level: 90 },
        { name: "Docker", level: 82 },
        { name: "Postman", level: 88 },
        { name: "JWT / OTP Authentication", level: 85 },
        { name: "Database Normalization", level: 85 },
        { name: "SDLC", level: 88 },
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
    id: "rag-medical-assistant",
    number: "02",
    badge: null,
    title: "RAG Medical Assistant",
    description:
      "A production-grade Retrieval-Augmented Generation conversational platform built with LangChain to securely ingest, chunk, and index voluminous medical literature. Paired an optimized document-splitting and recursive embedding pipeline with Pinecone vector databases for clean context retrieval, and enforced structured prompt templates with guardrails to eliminate LLM hallucination.",
    techTags: ["LangChain", "Pinecone", "Python", "RAG", "Prompt Engineering", "Vector Search"],
    links: {
      github: "https://github.com/ashwitha2004/",
      demo: null,
    },
    isFlagship: false,
  },
  {
    id: "ai-job-application-pipeline",
    number: "03",
    badge: null,
    title: "AI-Powered Job Application Automation Pipeline",
    description:
      "An automation pipeline aggregating job listings from Adzuna and JSearch (LinkedIn, Indeed, Glassdoor). Integrated the Gemini API to parse job descriptions and dynamically tailor resume skills for ATS alignment, automated ATS score verification with Playwright in an iterative re-tailoring loop targeting 90%+ scores, and wired up a Google Sheets/Drive integration on a scheduled GitHub Actions workflow running 3x daily.",
    techTags: ["Python", "Gemini API", "Playwright", "GitHub Actions", "Google Sheets API", "Automation"],
    links: {
      github: "https://github.com/ashwitha2004/",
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
];

export const certificates = {
  featured: [
    {
      name: "AWS Academy Cloud Foundations",
      issuer: "AWS Academy — Cloud Infrastructure Architecture & Scalable Core Services",
      icon: "☁️",
    },
    {
      name: "Oracle Analytics Cloud 2025 Certified Professional",
      issuer: "Oracle — Enterprise Analytics & Data Architectures",
      icon: "📊",
    },
    {
      name: "Google AI-ML Virtual Internship",
      issuer: "Hosted by AICTE & EduSkills — Practical Machine Learning Engineering",
      icon: "🤖",
    },
    {
      name: "Software Engineering Job Simulation",
      issuer: "Goldman Sachs — Forage Academic Engineering Practicum",
      icon: "💼",
    },
  ],
  viewAllUrl: "https://www.linkedin.com/in/kavvam-ashwitha/",
};

export const education = {
  degree: "B.Tech – Computer Science & Engineering (Data Science)",
  institution: "CMR Institute of Technology",
  cgpa: "7.8",
  graduation: "2026",
};

// Work Experience Data
export const internshipsList = [
  {
    organization: "TCT Projects (The Career Tech)",
    role: "Software Developer (Full-Stack & AI Systems)",
    duration: "April 2026 – Present",
    type: "Full-Time",
    skills: [
      "AI-Powered Document Verification",
      "Secure RESTful API Design",
      "Async OCR Processing Pipelines",
      "Database Normalization & Schema Optimization",
    ],
    tech: ["Python", "FastAPI", "React.js", "PostgreSQL", "Supabase", "Tesseract OCR"],
  },
  {
    organization: "EDUGENE Technologies",
    role: "Python with Machine Learning Intern",
    duration: "June 2024 – August 2024",
    type: "Internship",
    skills: [
      "Data Preprocessing & Feature Engineering",
      "Predictive Classification Modeling",
      "Hyperparameter Tuning",
      "Pipeline Reliability",
    ],
    tech: ["Python", "Pandas", "Scikit-learn"],
  },
  {
    organization: "DevTown",
    role: "Full Stack Web Development Intern",
    duration: "March 2024 – April 2024",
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
