# RAJESH S — Portfolio

> **Cybersecurity Enthusiast / AI & Full-Stack Developer**  
> Computer Science Engineering (specialised in Cyber Security) student building AI-powered applications, automated security workflows, secure backends, and intuitive user interfaces.

---

## About Me

I'm a Computer Science Engineering (specialised in Cyber Security) student and aspiring developer passionate about **full-stack development**, **artificial intelligence**, **cybersecurity**, and **automation**.

I turn ideas into practical solutions by building AI-powered applications, automating workflows, developing secure backends, integrating databases, and creating user-friendly interfaces. My goal is to transform innovative ideas into smart, efficient, and real-world software solutions.

### Focus Areas
- Full-Stack Development & Backend Engineering
- Artificial Intelligence, Machine Learning & Computer Vision
- Cybersecurity, Network Reconnaissance & Security Automation
- API Development, Integration & Workflow Automation

---

## Key Features & Design

- **Cinematic Glitch Entry & Web Audio SFX:** Opening title sequence (`READY TO BUILD ANYTHING`) featuring a custom `<canvas>` RGB laser-tear overlay, scanlines, anamorphic crimson lens flare, and procedural Web Audio sound synthesis ([`Preloader.jsx`](src/components/Preloader.jsx), [`glitchAudio.js`](src/utils/glitchAudio.js)).
- **Cyberpunk Name Glitch & Atmospheric Fire Sparks:** Interactive glyph-scramble RGB glitch on the hero name ([`Hero.jsx`](src/components/Hero.jsx)) paired with a 3-layer depth-of-field fire-spark canvas backdrop ([`ParticleBackground.jsx`](src/components/ParticleBackground.jsx)).
- **3D Perspective Projects Showcase:** Interactive 3D fan-in project grid loaded live from Supabase with modal abstract breakdowns ([`Projects.jsx`](src/components/Projects.jsx)).
- **Interactive About ID Card:** Mouse-reactive 3D-tilted developer card with core stack and focus areas ([`About.jsx`](src/components/About.jsx)).
- **Technical Skills & Categorized Tech Stack:** Clean dark glassmorphic skill cards and designer-divided tech logo grids across Frontend, Backend, Database, AI & ML, Cybersecurity, and Mobile & Automation ([`SkillsAndStack.jsx`](src/components/SkillsAndStack.jsx)).
- **Smooth-Scrolling Courses & Certifications Carousel:** Filterable (`ALL` / `CREDENTIALS` / `COURSES`) horizontal carousel with cursor edge-hover panning, animated scroll indicators, certificate preview modal, and verification links ([`Certifications.jsx`](src/components/Certifications.jsx)).
- **Supabase Database & Storage Integration:** Projects, certifications, certificate/portrait assets, and contact form inquiries are stored and served via Supabase Postgres and Storage ([`portfolioStorage.js`](src/lib/portfolioStorage.js), [`Contact.jsx`](src/components/Contact.jsx)).

---

## Tech Stack

| Domain | Technologies |
| --- | --- |
| **Frontend** | React, JavaScript, HTML, CSS, Framer Motion, Lucide Icons, Vite |
| **Backend & APIs** | Python, FastAPI, REST APIs |
| **Database & Storage** | Supabase (PostgreSQL, Row-Level Security, Storage), SQLite |
| **AI & Machine Learning** | YOLO (YOLOv8n), OpenAI API (`GPT-4o` / `GPT-4o-mini`), Computer Vision, Hugging Face |
| **Cybersecurity** | Kali Linux, Nmap, WhatWeb, Nuclei |
| **Mobile & Automation** | Flutter, Dart, AI Workflow Automation |

---

## Project Structure

```text
portfolio/
├── index.html                  # App entry & typography (Outfit, Inter, JetBrains Mono)
├── .env.example                # Environment variable template
├── supabase/
│   ├── schema.sql              # Tables, RLS policies, and portfolio-assets Storage bucket
│   └── seed.sql                # Seed script for projects and courses/certifications
└── src/
    ├── App.jsx                 # Root layout and intro replay orchestration
    ├── index.css               # Obsidian & crimson glassmorphic theme + animations
    ├── data/
    │   └── portfolioData.js    # Bio, hero, stats, skills, tech stack, and contact config
    ├── lib/
    │   └── portfolioStorage.js # Supabase client, DB queries, and Storage URL helpers
    ├── utils/
    │   └── glitchAudio.js      # Procedural Web Audio API glitch & impact synthesizer
    └── components/
        ├── Preloader.jsx       # Cinematic entry sequence
        ├── ParticleBackground.jsx
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── Projects.jsx
        ├── About.jsx
        ├── SkillsAndStack.jsx
        ├── Certifications.jsx
        ├── Contact.jsx
        └── Footer.jsx
```

---

## Local Setup & Supabase Configuration

### 1. Clone & Install Dependencies
```bash
git clone https://github.com/rajeshadhi2006-man/portfolio-2027.git
cd portfolio-2027
npm install
```

### 2. Configure Supabase Database & Storage
1. Create or open your project in the **Supabase Dashboard**.
2. Open **SQL Editor → New Query** and run [`supabase/schema.sql`](supabase/schema.sql) to create:
   - `public.contact_messages` (public `INSERT`, authenticated `SELECT`)
   - `public.portfolio_projects` (public `SELECT`)
   - `public.certifications` (public `SELECT`)
   - `portfolio-assets` Storage bucket (public read access)
3. Run [`supabase/seed.sql`](supabase/seed.sql) to populate projects and certifications.
4. Upload `portrait.png` and `certificates/*.png` into **Storage → `portfolio-assets`**.

### 3. Add Environment Variables
Create `.env.local` from `.env.example` (never commit `.env.local` or secret keys):
```env
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-public-anon-or-publishable-key
```

### 4. Run Locally or Build for Production
```bash
npm run dev      # Start local Vite dev server (http://localhost:5173)
npm run lint     # Run Oxlint checks
npm run build    # Build production bundle into dist/
```

---

## Connect

- **GitHub:** [github.com/rajeshadhi2006-man](https://github.com/rajeshadhi2006-man)
- **LinkedIn:** [linkedin.com/in/rajeshsaravanan](https://www.linkedin.com/in/rajeshsaravanan)
- **Email:** rajeshadhi2006@gmail.com
- **Phone / WhatsApp:** +91 7339560690
