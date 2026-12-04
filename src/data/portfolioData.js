/**
 * Centralized portfolio content configuration.
 * Edit these values (or replace /public/portrait.jpg) to personalize every section.
 */
export const PORTFOLIO_DATA = {
  brand: {
    logoMark: "R",
    name: "RAJESH S",
    title: "Rajesh S — Cybersecurity Enthusiast & AI / Full-Stack Developer",
  },

  preloader: {
    line1Prefix: "READY TO",
    line1Highlight: "BUILD",
    line2Highlight: "ANYTHING",
  },

  navLinks: [
    { label: "PROJECTS", href: "#projects" },
    { label: "ABOUT", href: "#about" },
    { label: "SKILLS", href: "#skills" },
    { label: "CERTIFICATIONS", href: "#certifications" },
    { label: "CONTACT", href: "#contact" },
  ],

  hero: {
    eyebrow: "CSE ENGINEER  •  INDEPENDENT DEVELOPER",
    name: "RAJESH S",
    role: "CYBERSECURITY ENTHUSIAST  /  AI & FULL-STACK DEVELOPER",
    tagline:
      "Computer Science Engineering student passionate about cybersecurity, AI-powered applications, and automation. Building practical projects focused on digital security, intelligent systems, and real-world problem-solving.",
    primaryCta: { label: "EXPLORE MY WORK", href: "#projects" },
    secondaryCta: { label: "GET IN TOUCH", href: "#contact" },
    portraitSrc:
      "https://nzklawernokrkknceodw.supabase.co/storage/v1/object/public/portfolio-assets/portrait.png",
    portraitAlt: "Rajesh S studio portrait",
  },

  stats: [
    { value: 7, suffix: "+", label: "SOFTWARE PROJECTS BUILT" },
    { value: 10, suffix: "+", label: "TECHNOLOGIES USED" },
    { value: 10, suffix: "", label: "HACKATHONS ATTENDED" },
    { value: 2, suffix: "", label: "HACKATHON WINNER" },
    { value: 8, suffix: "", label: "COURSES & CERTIFICATIONS" },
  ],

  about: {
    eyebrow: "GET TO KNOW ME",
    heading: "ABOUT ME.",
    lead: "I'm a Computer Science Engineering (specialised in Cyber Security) student and aspiring developer passionate about full-stack development, artificial intelligence, cybersecurity, and automation.",
    body: "I turn ideas into practical solutions by building AI-powered applications, automating workflows, developing secure backends, integrating databases, and creating user-friendly interfaces. My goal is to transform innovative ideas into smart, efficient, and real-world software solutions.",
    coreStack: ["React", "Python", "FastAPI", "PostgreSQL", "Supabase", "Three.js"],
    focusAreas: [
      "Full-Stack Development",
      "Backend Engineering",
      "Artificial Intelligence & Machine Learning",
      "Cybersecurity & Security Automation",
      "AI-Powered Applications",
      "API Development & Integration",
      "Workflow Automation",
      "Computer Vision & Intelligent Systems",
    ],
    card: {
      badge: "AVAILABLE FOR WORK",
      name: "RAJESH S",
      role: "FULL-STACK & AI ENGINEER",
      location: "REMOTE / WORLDWIDE",
    },
  },

  skills: [
    {
      icon: "layers",
      title: "Full-Stack Development",
      subtitle:
        "React, JavaScript, HTML, CSS, responsive interfaces, frontend integration, and full-stack application development.",
    },
    {
      icon: "server",
      title: "Backend Development & APIs",
      subtitle:
        "Python, FastAPI, REST API development, backend logic, API integration, and server-side application development.",
    },
    {
      icon: "database",
      title: "Databases & Backend Services",
      subtitle:
        "Supabase, SQLite, database integration, data management, and real-time data handling.",
    },
    {
      icon: "sparkles",
      title: "Artificial Intelligence & Machine Learning",
      subtitle:
        "YOLOv8n, computer vision, machine learning models, image detection, OpenAI API, GPT-4o, and GPT-4o-mini.",
    },
    {
      icon: "shield",
      title: "Cybersecurity & Security Tools",
      subtitle:
        "Kali Linux, Nmap, WhatWeb, Nuclei, network reconnaissance, port scanning, web technology fingerprinting, and vulnerability assessment.",
    },
    {
      icon: "cpu",
      title: "Automation & Intelligent Systems",
      subtitle:
        "AI-assisted automation, security assessment workflows, automated scanning, intelligent analysis, and workflow optimization.",
    },
    {
      icon: "smartphone",
      title: "Mobile Application Development",
      subtitle:
        "Flutter, Dart, mobile application development, and API integration.",
    },
    {
      icon: "box",
      title: "AI Model Deployment & Integration",
      subtitle:
        "Hugging Face, machine learning model hosting, model integration, image processing, and metadata analysis.",
    },
  ],

  techStack: [
    {
      category: "Frontend",
      items: [
        { name: "React", key: "react", color: "#61dafb" },
        { name: "JavaScript", key: "javascript", color: "#f7df1e" },
        { name: "HTML", key: "html", color: "#e34f26" },
        { name: "CSS", key: "css", color: "#264de4" },
      ],
    },
    {
      category: "Backend",
      items: [
        { name: "Python", key: "python", color: "#3776ab" },
        { name: "FastAPI", key: "fastapi", color: "#009688" },
        { name: "REST APIs", key: "restapi", color: "#ef233c" },
      ],
    },
    {
      category: "Database",
      items: [
        { name: "Supabase", key: "supabase", color: "#3ecf8e" },
        { name: "SQLite", key: "sqlite", color: "#4ea8de" },
      ],
    },
    {
      category: "AI & Machine Learning",
      items: [
        { name: "YOLO", key: "yolov8n", color: "#ffbe0b" },
        { name: "OpenAI API", key: "openai", color: "#ffffff" },
        { name: "Machine Learning", key: "ml", color: "#c084fc" },
        { name: "Computer Vision", key: "cv", color: "#38bdf8" },
        { name: "Hugging Face", key: "huggingface", color: "#ffd21e" },
      ],
    },
    {
      category: "Cybersecurity",
      items: [
        { name: "Kali Linux", key: "kali", color: "#38bdf8" },
        { name: "Nmap", key: "nmap", color: "#60a5fa" },
        { name: "WhatWeb", key: "whatweb", color: "#fb923c" },
        { name: "Nuclei", key: "nuclei", color: "#ff4d6d" },
      ],
    },
    {
      category: "Mobile & Automation",
      items: [
        { name: "Flutter", key: "flutter", color: "#54c5f8" },
        { name: "Dart", key: "dart", color: "#40c4ff" },
        { name: "AI Automation", key: "automation", color: "#ff4d6d" },
      ],
    },
  ],

  certifications: {
    eyebrow: "CREDENTIALS & PROFESSIONAL LEARNING",
  },

  contact: {
    eyebrow: "START A CONVERSATION",
    heading: "CONTACT.",
    whatsapp: "+91 7339560690",
    whatsappHref: "https://wa.me/917339560690",
    email: "rajeshadhi2006@gmail.com",
    socials: [
      { label: "GITHUB", href: "https://github.com/rajeshadhi2006-man" },
      { label: "LINKEDIN", href: "https://www.linkedin.com/in/rajeshsaravanan" },
      { label: "EMAIL", href: "mailto:rajeshadhi2006@gmail.com" },
    ],
  },
};
