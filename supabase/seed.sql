-- ============================================================================
-- Portfolio Seed Data for Supabase (Projects + Courses & Certifications)
-- Run supabase/schema.sql first, then run this file in Supabase SQL Editor.
-- Also upload files from public/certificates/*.png into Storage -> portfolio-assets/certificates/
-- ============================================================================

-- 1. Seed 8 Projects
insert into public.portfolio_projects (
  id, title, category, short_desc, abstract_points, stack, visual_type, sort_order
) values
(
  '01',
  'Autonomous Security Engineer (ASE)',
  'AI-BASED CYBERSECURITY / SECURITY AUTOMATION',
  'AI-assisted cybersecurity platform automating network reconnaissance, vulnerability scanning, and intelligent reporting.',
  '["An AI-assisted cybersecurity platform designed to automate security assessment and monitoring.","Integrates security tools to perform network reconnaissance and vulnerability scanning.","Uses Nmap, WhatWeb and Nuclei to identify network assets, web technologies and potential vulnerabilities.","Integrates OpenAI models to assist with security analysis and intelligent reporting.","Provides a unified dashboard for managing security assessments and security operations."]'::jsonb,
  '["Python","FastAPI","Supabase","OpenAI GPT-4o / 4o-mini","JavaScript","HTML","CSS","Nmap","WhatWeb","Nuclei","Kali Linux"]'::jsonb,
  'security',
  1
),
(
  '02',
  'DoSJE – Smart Real-Time Monitoring & Inspection',
  'MOBILE APPLICATION / GOVERNMENT TECHNOLOGY',
  'Smart mobile application for real-time monitoring, geofenced field inspections, attendance, and anomaly detection.',
  '["A smart mobile application designed to support real-time monitoring and inspection of government schemes.","Supports field-level monitoring and employee attendance management.","Uses geofencing and geo-tagged evidence to support location-based verification.","Includes CCTV monitoring and AI-assisted anomaly detection concepts.","Connects mobile application activities with a centralized government dashboard."]'::jsonb,
  '["Flutter","Python","FastAPI","Supabase","SQLite","YOLO","Face Recognition"]'::jsonb,
  'telemetry',
  2
),
(
  '03',
  'Smart Parking System Using YOLOv8n',
  'ARTIFICIAL INTELLIGENCE / COMPUTER VISION',
  'AI-based smart parking system using YOLOv8n visual detection to track vehicle occupancy and space availability.',
  '["An AI-based smart parking system designed to monitor parking space availability.","Uses YOLOv8n for visual detection of vehicles and parking spaces.","Processes visual information to identify parking occupancy.","Helps improve parking-space utilization and reduce manual monitoring.","Demonstrates the application of computer vision in smart parking management."]'::jsonb,
  '["YOLOv8n","Computer Vision","Python"]'::jsonb,
  'vision',
  3
),
(
  '04',
  'AI Image Detection System',
  'MACHINE LEARNING / IMAGE AUTHENTICATION',
  'Three-stage image verification combining an independent ML model on Hugging Face, footprint verification, and metadata analysis.',
  '["Developed an image detection system using a machine learning model created independently.","Designed to identify AI-generated and real images.","Hosted the custom detection model on Hugging Face.","Includes footprint verification and image metadata analysis.","Combines three verification steps: ML-based detection, footprint verification and metadata analysis."]'::jsonb,
  '["Python","Machine Learning","Hugging Face","Image Processing","Metadata Analysis","Footprint Verification"]'::jsonb,
  'metrics',
  4
),
(
  '05',
  'Smart Campus Optimizer',
  'AI / SMART CAMPUS MANAGEMENT',
  'AI-powered campus space optimizer using YOLOv8n live classroom feeds to count occupancy and free capacity.',
  '["An AI-powered system designed to improve campus space utilization.","Uses YOLOv8n computer vision to detect and count students in classrooms.","Analyzes classroom occupancy using live camera feeds.","Calculates available classroom space based on room capacity.","Supports better classroom allocation and campus resource management."]'::jsonb,
  '["YOLOv8n","Computer Vision","Python"]'::jsonb,
  'vision',
  5
),
(
  '06',
  'AI-Driven Fraud Detection',
  'ARTIFICIAL INTELLIGENCE / FRAUD DETECTION',
  'AI-based fraud monitoring application analyzing transaction data to flag suspicious patterns through a clean React UI.',
  '["An AI-based application designed to identify potentially fraudulent activities.","Focuses on analyzing data to recognize suspicious patterns.","Aims to support intelligent fraud identification and monitoring.","Provides a user-friendly interface for interacting with detection results.","Applies data-driven analysis to support digital security."]'::jsonb,
  '["Python","React"]'::jsonb,
  'telemetry',
  6
),
(
  '07',
  'Cyber Shield',
  'CYBERSECURITY / NETWORK SECURITY',
  'Network security assessment tool leveraging Nmap and Kali Linux to discover connected devices, open ports, and services.',
  '["A cybersecurity project focused on identifying potential network security risks.","Uses Nmap to perform network scanning and discover connected devices.","Helps identify open ports and running network services.","Supports network reconnaissance and security assessment.","Improves network visibility and security awareness."]'::jsonb,
  '["Nmap","Kali Linux","Network Scanning","Network Reconnaissance"]'::jsonb,
  'security',
  7
),
(
  '08',
  'Alpha Hunter',
  'CYBERSECURITY / AI AUTOMATION',
  'AI-powered cybersecurity terminal assistant for Kali Linux using Groq AI, Nmap, Nuclei, WhatWeb, and SQLite for evidence-based vulnerability analysis.',
  '["An AI-powered cybersecurity terminal assistant designed for Kali Linux.","Uses Groq AI to understand natural-language security requests and plan testing workflows.","Intelligently selects suitable cybersecurity tools and generates context-aware commands.","Integrates Nmap, Nuclei, and WhatWeb for network scanning and vulnerability assessment.","Executes approved security commands and analyzes actual tool outputs.","Identifies potential vulnerabilities, evaluates severity, and provides CVE references and remediation suggestions where supported by evidence.","Uses SQLite to maintain investigation history, execution records, and security findings.","Aims to simplify cybersecurity operations through AI-assisted automation and evidence-based analysis."]'::jsonb,
  '["Groq AI","Python","SQLite","Kali Linux","Nmap","Nuclei","WhatWeb","AI Automation","Network Security","Vulnerability Assessment","Command Execution"]'::jsonb,
  'security',
  8
)
on conflict (id) do update set
  title = excluded.title,
  category = excluded.category,
  short_desc = excluded.short_desc,
  abstract_points = excluded.abstract_points,
  stack = excluded.stack,
  visual_type = excluded.visual_type,
  sort_order = excluded.sort_order;

-- 2. Seed 8 Courses & Certifications
delete from public.certifications;
insert into public.certifications (
  kind, has_credential, status, title, issuer, year, summary,
  credential_label, credential_id, credential_url, certificate_file_path, sort_order
) values
(
  'DIGITAL BADGE', true, 'COMPLETED',
  'Cybersecurity Fundamentals', 'IBM SkillsBuild', 'Mar 05, 2026',
  'Completed foundational learning in cybersecurity concepts, security principles, threats, vulnerabilities, and defensive practices.',
  'Credential ID', '035c2c7b-7585-482b-8a05-33927799577e',
  'https://www.credly.com/badges/035c2c7b-7585-482b-8a05-33927799577e/public_url',
  'certificates/cybersecurity-fundamentals.png', 1
),
(
  'DIGITAL BADGE', true, 'COMPLETED',
  'Craft Precise Prompts for AI Models', 'IBM SkillsBuild • Credly', 'Mar 18, 2026',
  'Completed learning focused on prompt engineering techniques and creating precise, effective prompts for AI models.',
  'Credential ID', '146ca091-3216-4d34-98d6-78e897a2226b',
  'https://www.credly.com/badges/146ca091-3216-4d34-98d6-78e897a2226b/public_url',
  'certificates/craft-precise-prompts.png', 2
),
(
  'DIGITAL BADGE', true, 'COMPLETED',
  'Cybersecurity Defense Analyst Career Path', 'Cisco Networking Academy • Credly', 'Dec 11, 2026',
  'Completed the Cybersecurity Defense Analyst Career Path covering MITRE ATT&CK, SOC operations, Splunk & SPL, Risk-Based Alerting, SOAR playbooks, structured incident investigation, and PEAK Threat Hunting.',
  'Credential ID', '6fb6da74-4525-45f8-ba38-5477524b630a',
  'https://www.credly.com/badges/6fb6da74-4525-45f8-ba38-5477524b630a/public_url',
  'certificates/cybersecurity-defense-analyst.png', 3
),
(
  'DIGITAL BADGE', true, 'COMPLETED',
  'Ethical Hacker', 'Cisco Networking Academy • Credly', 'Jun 19, 2026',
  'Completed foundational training in ethical hacking concepts, identifying security weaknesses, and understanding offensive security principles.',
  'Credential ID', 'b5dfdd1e-26eb-411c-a6e4-dc01ec271bc1',
  'https://www.credly.com/badges/b5dfdd1e-26eb-411c-a6e4-dc01ec271bc1/public_url',
  'certificates/ethical-hacker.png', 4
),
(
  'DIGITAL BADGE', true, 'COMPLETED',
  'Introduction to Cybersecurity', 'Cisco Networking Academy', 'Mar 28, 2026',
  'Completed introductory cybersecurity learning covering cybersecurity fundamentals, common threats, and the importance of protecting digital systems and networks.',
  'Credential ID', '47a03ec5-e453-4235-af35-8b733cb3fd48',
  'https://www.credly.com/badges/47a03ec5-e453-4235-af35-8b733cb3fd48/public_url',
  'certificates/intro-to-cybersecurity.png', 5
),
(
  'COURSE CERTIFICATE', true, 'COMPLETED • 15 HRS',
  'IBM QRadar SIEM Foundation Badge', 'IBM SkillsBuild • Security Learning Academy', 'Dec 01, 2026',
  'Completed the IBM SkillsBuild learning activity and received a shareable completion certificate.',
  'Activity ID', 'URL-9817D4B0366D',
  'https://skills.yourlearning.ibm.com/certificate/share/75e4e26dc3ewogICJvYmplY3RJZCIgOiAiVVJMLTk4MTdENEIwMzY2RCIsCiAgIm9iamVjdFR5cGUiIDogIkFDVElWSVRZIiwKICAibGVhcm5lckNOVU0iIDogIjU2NzcyODdSRUciCn0c8ba04dce0-10',
  'certificates/ibm-qradar-siem.png', 6
),
(
  'COURSE CERTIFICATE', true, 'COMPLETED',
  'Introduction to Kali Linux Basics', 'Simplilearn SkillUP', 'Aug 21, 2026',
  'Completed the Introduction to Kali Linux Basics online course, building foundational skills in Kali Linux security environments and tooling.',
  'Certificate Code', '10631955', null,
  'certificates/kali-linux-basics.png', 7
),
(
  'COURSE CERTIFICATE', true, 'COMPLETED',
  'Digital Application Fundamentals (STEM)', 'FutureSkills Prime • NASSCOM IT-ITeS SSC', 'Mar 23, 2026',
  'Completed Digital Application Fundamentals (STEM), aligned to competency standards developed by IT-ITeS Sector Skills Council Nasscom in collaboration with Industry and Government.',
  'Certificate ID', '26230333842', null,
  'certificates/digital-application-fundamentals.png', 8
);
