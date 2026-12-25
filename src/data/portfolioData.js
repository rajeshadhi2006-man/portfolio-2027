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
    { label: "INTERNSHIPS", href: "#internships" },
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
    portraitSrc: "/portrait.png",
    portraitAlt: "Rajesh S studio portrait",
  },

  stats: [
    { value: 8, suffix: "+", label: "SOFTWARE PROJECTS BUILT" },
    { value: 10, suffix: "+", label: "TECHNOLOGIES USED" },
    { value: 10, suffix: "", label: "HACKATHONS ATTENDED" },
    { value: 2, suffix: "", label: "HACKATHON WINNER" },
    { value: 8, suffix: "", label: "COURSES & CERTIFICATIONS" },
  ],

  projects: [
    {
      id: "01",
      title: "Autonomous Security Engineer (ASE)",
      category: "AI-BASED CYBERSECURITY / SECURITY AUTOMATION",
      shortDesc:
        "AI-assisted cybersecurity platform automating network reconnaissance, vulnerability scanning, and intelligent reporting.",
      abstractPoints: [
        "An AI-assisted cybersecurity platform designed to automate security assessment and monitoring.",
        "Integrates security tools to perform network reconnaissance and vulnerability scanning.",
        "Uses Nmap, WhatWeb and Nuclei to identify network assets, web technologies and potential vulnerabilities.",
        "Integrates OpenAI models to assist with security analysis and intelligent reporting.",
        "Provides a unified dashboard for managing security assessments and security operations.",
      ],
      stack: [
        "Python",
        "FastAPI",
        "Supabase",
        "OpenAI GPT-4o / 4o-mini",
        "JavaScript",
        "HTML",
        "CSS",
        "Nmap",
        "WhatWeb",
        "Nuclei",
        "Kali Linux",
      ],
      visualType: "security",
    },
    {
      id: "02",
      title: "DoSJE – Smart Real-Time Monitoring & Inspection",
      category: "MOBILE APPLICATION / GOVERNMENT TECHNOLOGY",
      shortDesc:
        "Smart mobile application for real-time monitoring, geofenced field inspections, attendance, and anomaly detection.",
      abstractPoints: [
        "A smart mobile application designed to support real-time monitoring and inspection of government schemes.",
        "Supports field-level monitoring and employee attendance management.",
        "Uses geofencing and geo-tagged evidence to support location-based verification.",
        "Includes CCTV monitoring and AI-assisted anomaly detection concepts.",
        "Connects mobile application activities with a centralized government dashboard.",
      ],
      stack: ["Flutter", "Python", "FastAPI", "Supabase", "SQLite", "YOLO", "Face Recognition"],
      visualType: "telemetry",
    },
    {
      id: "03",
      title: "Smart Parking System Using YOLOv8n",
      category: "ARTIFICIAL INTELLIGENCE / COMPUTER VISION",
      shortDesc:
        "AI-based smart parking system using YOLOv8n visual detection to track vehicle occupancy and space availability.",
      abstractPoints: [
        "An AI-based smart parking system designed to monitor parking space availability.",
        "Uses YOLOv8n for visual detection of vehicles and parking spaces.",
        "Processes visual information to identify parking occupancy.",
        "Helps improve parking-space utilization and reduce manual monitoring.",
        "Demonstrates the application of computer vision in smart parking management.",
      ],
      stack: ["YOLOv8n", "Computer Vision", "Python"],
      visualType: "vision",
    },
    {
      id: "04",
      title: "AI Image Detection System",
      category: "MACHINE LEARNING / IMAGE AUTHENTICATION",
      shortDesc:
        "Three-stage image verification combining an independent ML model on Hugging Face, footprint verification, and metadata analysis.",
      abstractPoints: [
        "Developed an image detection system using a machine learning model created independently.",
        "Designed to identify AI-generated and real images.",
        "Hosted the custom detection model on Hugging Face.",
        "Includes footprint verification and image metadata analysis.",
        "Combines three verification steps: ML-based detection, footprint verification and metadata analysis.",
      ],
      stack: [
        "Python",
        "Machine Learning",
        "Hugging Face",
        "Image Processing",
        "Metadata Analysis",
        "Footprint Verification",
      ],
      visualType: "metrics",
    },
    {
      id: "05",
      title: "Smart Campus Optimizer",
      category: "AI / SMART CAMPUS MANAGEMENT",
      shortDesc:
        "AI-powered campus space optimizer using YOLOv8n live classroom feeds to count occupancy and free capacity.",
      abstractPoints: [
        "An AI-powered system designed to improve campus space utilization.",
        "Uses YOLOv8n computer vision to detect and count students in classrooms.",
        "Analyzes classroom occupancy using live camera feeds.",
        "Calculates available classroom space based on room capacity.",
        "Supports better classroom allocation and campus resource management.",
      ],
      stack: ["YOLOv8n", "Computer Vision", "Python"],
      visualType: "vision",
    },
    {
      id: "06",
      title: "AI-Driven Fraud Detection",
      category: "ARTIFICIAL INTELLIGENCE / FRAUD DETECTION",
      shortDesc:
        "AI-based fraud monitoring application analyzing transaction data to flag suspicious patterns through a clean React UI.",
      abstractPoints: [
        "An AI-based application designed to identify potentially fraudulent activities.",
        "Focuses on analyzing data to recognize suspicious patterns.",
        "Aims to support intelligent fraud identification and monitoring.",
        "Provides a user-friendly interface for interacting with detection results.",
        "Applies data-driven analysis to support digital security.",
      ],
      stack: ["Python", "React"],
      visualType: "telemetry",
    },
    {
      id: "07",
      title: "Cyber Shield",
      category: "CYBERSECURITY / NETWORK SECURITY",
      shortDesc:
        "Network security assessment tool leveraging Nmap and Kali Linux to discover connected devices, open ports, and services.",
      abstractPoints: [
        "A cybersecurity project focused on identifying potential network security risks.",
        "Uses Nmap to perform network scanning and discover connected devices.",
        "Helps identify open ports and running network services.",
        "Supports network reconnaissance and security assessment.",
        "Improves network visibility and security awareness.",
      ],
      stack: ["Nmap", "Kali Linux", "Network Scanning", "Network Reconnaissance"],
      visualType: "security",
    },
    {
      id: "08",
      title: "Alpha Hunter",
      category: "CYBERSECURITY / AI AUTOMATION",
      shortDesc:
        "AI-powered cybersecurity terminal assistant for Kali Linux using Groq AI, Nmap, Nuclei, WhatWeb, and SQLite for evidence-based vulnerability analysis.",
      abstractPoints: [
        "An AI-powered cybersecurity terminal assistant designed for Kali Linux.",
        "Uses Groq AI to understand natural-language security requests and plan testing workflows.",
        "Intelligently selects suitable cybersecurity tools and generates context-aware commands.",
        "Integrates Nmap, Nuclei, and WhatWeb for network scanning and vulnerability assessment.",
        "Executes approved security commands and analyzes actual tool outputs.",
        "Identifies potential vulnerabilities, evaluates severity, and provides CVE references and remediation suggestions where supported by evidence.",
        "Uses SQLite to maintain investigation history, execution records, and security findings.",
        "Aims to simplify cybersecurity operations through AI-assisted automation and evidence-based analysis.",
      ],
      stack: [
        "Groq AI",
        "Python",
        "SQLite",
        "Kali Linux",
        "Nmap",
        "Nuclei",
        "WhatWeb",
        "AI Automation",
        "Network Security",
        "Vulnerability Assessment",
        "Command Execution",
      ],
      visualType: "security",
    },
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

  internships: {
    eyebrow: "INDUSTRY EXPERIENCE",
    items: [
      {
        name: "Cyber Security Internship",
        domain: "CYBER SECURITY",
        durationWithDate: "15 June 2026 – 1 July 2026",
        mode: "Offline",
        companyName: "Praapthi Softech",
        companyWebsite: "https://praapthisoftech.com/",
        certificateImage: "/internships/praapthi-softech-cyber-security.png",
      },
    ],
  },

  certifications: {
    eyebrow: "CREDENTIALS & PROFESSIONAL LEARNING",
    items: [
      {
        kind: "DIGITAL BADGE",
        hasCredential: true,
        status: "COMPLETED",
        title: "Cybersecurity Fundamentals",
        issuer: "IBM SkillsBuild",
        year: "Mar 05, 2026",
        summary:
          "Completed foundational learning in cybersecurity concepts, security principles, threats, vulnerabilities, and defensive practices.",
        credentialLabel: "Credential ID",
        credentialId: "035c2c7b-7585-482b-8a05-33927799577e",
        credentialUrl:
          "https://www.credly.com/badges/035c2c7b-7585-482b-8a05-33927799577e/public_url",
        certificateImage: "/certificates/cybersecurity-fundamentals.png",
      },
      {
        kind: "DIGITAL BADGE",
        hasCredential: true,
        status: "COMPLETED",
        title: "Craft Precise Prompts for AI Models",
        issuer: "IBM SkillsBuild • Credly",
        year: "Mar 18, 2026",
        summary:
          "Completed learning focused on prompt engineering techniques and creating precise, effective prompts for AI models.",
        credentialLabel: "Credential ID",
        credentialId: "146ca091-3216-4d34-98d6-78e897a2226b",
        credentialUrl:
          "https://www.credly.com/badges/146ca091-3216-4d34-98d6-78e897a2226b/public_url",
        certificateImage: "/certificates/craft-precise-prompts.png",
      },
      {
        kind: "DIGITAL BADGE",
        hasCredential: true,
        status: "COMPLETED",
        title: "Cybersecurity Defense Analyst Career Path",
        issuer: "Cisco Networking Academy • Credly",
        year: "Dec 11, 2026",
        summary:
          "Completed the Cybersecurity Defense Analyst Career Path covering MITRE ATT&CK, SOC operations, Splunk & SPL, Risk-Based Alerting, SOAR playbooks, structured incident investigation, and PEAK Threat Hunting.",
        credentialLabel: "Credential ID",
        credentialId: "6fb6da74-4525-45f8-ba38-5477524b630a",
        credentialUrl:
          "https://www.credly.com/badges/6fb6da74-4525-45f8-ba38-5477524b630a/public_url",
        certificateImage: "/certificates/cybersecurity-defense-analyst.png",
      },
      {
        kind: "DIGITAL BADGE",
        hasCredential: true,
        status: "COMPLETED",
        title: "Ethical Hacker",
        issuer: "Cisco Networking Academy • Credly",
        year: "Jun 19, 2026",
        summary:
          "Completed foundational training in ethical hacking concepts, identifying security weaknesses, and understanding offensive security principles.",
        credentialLabel: "Credential ID",
        credentialId: "b5dfdd1e-26eb-411c-a6e4-dc01ec271bc1",
        credentialUrl:
          "https://www.credly.com/badges/b5dfdd1e-26eb-411c-a6e4-dc01ec271bc1/public_url",
        certificateImage: "/certificates/ethical-hacker.png",
      },
      {
        kind: "DIGITAL BADGE",
        hasCredential: true,
        status: "COMPLETED",
        title: "Introduction to Cybersecurity",
        issuer: "Cisco Networking Academy",
        year: "Mar 28, 2026",
        summary:
          "Completed introductory cybersecurity learning covering cybersecurity fundamentals, common threats, and the importance of protecting digital systems and networks.",
        credentialLabel: "Credential ID",
        credentialId: "47a03ec5-e453-4235-af35-8b733cb3fd48",
        credentialUrl:
          "https://www.credly.com/badges/47a03ec5-e453-4235-af35-8b733cb3fd48/public_url",
        certificateImage: "/certificates/intro-to-cybersecurity.png",
      },
      {
        kind: "COURSE CERTIFICATE",
        hasCredential: true,
        status: "COMPLETED • 15 HRS",
        title: "IBM QRadar SIEM Foundation Badge",
        issuer: "IBM SkillsBuild • Security Learning Academy",
        year: "Dec 01, 2026",
        summary:
          "Completed the IBM SkillsBuild learning activity and received a shareable completion certificate.",
        credentialLabel: "Activity ID",
        credentialId: "URL-9817D4B0366D",
        credentialUrl:
          "https://skills.yourlearning.ibm.com/certificate/share/75e4e26dc3ewogICJvYmplY3RJZCIgOiAiVVJMLTk4MTdENEIwMzY2RCIsCiAgIm9iamVjdFR5cGUiIDogIkFDVElWSVRZIiwKICAibGVhcm5lckNOVU0iIDogIjU2NzcyODdSRUciCn0c8ba04dce0-10",
        certificateImage: "/certificates/ibm-qradar-siem.png",
      },
      {
        kind: "COURSE CERTIFICATE",
        hasCredential: true,
        status: "COMPLETED",
        title: "Introduction to Kali Linux Basics",
        issuer: "Simplilearn SkillUP",
        year: "Aug 21, 2026",
        summary:
          "Completed the Introduction to Kali Linux Basics online course, building foundational skills in Kali Linux security environments and tooling.",
        credentialLabel: "Certificate Code",
        credentialId: "10631955",
        credentialUrl: null,
        certificateImage: "/certificates/kali-linux-basics.png",
      },
      {
        kind: "COURSE CERTIFICATE",
        hasCredential: true,
        status: "COMPLETED",
        title: "Digital Application Fundamentals (STEM)",
        issuer: "FutureSkills Prime • NASSCOM IT-ITeS SSC",
        year: "Mar 23, 2026",
        summary:
          "Completed Digital Application Fundamentals (STEM), aligned to competency standards developed by IT-ITeS Sector Skills Council Nasscom in collaboration with Industry and Government.",
        credentialLabel: "Certificate ID",
        credentialId: "26230333842",
        credentialUrl: null,
        certificateImage: "/certificates/digital-application-fundamentals.png",
      },
    ],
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
