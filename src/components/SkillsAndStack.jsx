import { motion } from 'framer-motion';
import {
  Bot,
  Box,
  Brain,
  Cpu,
  Database,
  Eye,
  Globe,
  Layers,
  Radar,
  Server,
  Shield,
  Smartphone,
  Sparkles,
  Terminal,
  Webhook,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

const SKILL_ICON_MAP = {
  layers: Layers,
  server: Server,
  database: Database,
  sparkles: Sparkles,
  shield: Shield,
  cpu: Cpu,
  smartphone: Smartphone,
  box: Box,
};

/**
 * Clean brand & capability SVG logos for every technology in My Tech Stack.
 */
function TechGlyph({ techKey, color }) {
  switch (techKey) {
    case 'react':
      return (
        <svg width="36" height="36" viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <circle cx="20" cy="20" r="3.4" fill={color} />
          <ellipse cx="20" cy="20" rx="15" ry="5.8" stroke={color} strokeWidth="1.8" />
          <ellipse cx="20" cy="20" rx="15" ry="5.8" stroke={color} strokeWidth="1.8" transform="rotate(60 20 20)" />
          <ellipse cx="20" cy="20" rx="15" ry="5.8" stroke={color} strokeWidth="1.8" transform="rotate(120 20 20)" />
        </svg>
      );
    case 'javascript':
      return (
        <div
          style={{
            width: 34,
            height: 34,
            borderRadius: 7,
            background: color,
            color: '#09090b',
            fontFamily: 'var(--font-display)',
            fontWeight: 900,
            fontSize: '1rem',
            display: 'grid',
            placeItems: 'center',
          }}
        >
          JS
        </div>
      );
    case 'html':
      return (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <path d="M6 5h24l-2.2 22.8L18 31l-9.8-3.2L6 5Z" fill={color} />
          <path d="M18 7.5v21l7.8-2.5L27.5 7.5H18Z" fill="#f16529" />
          <path d="M11.5 11.5h13l-.4 3.5H15l.3 3.2h8.4l-.8 7.4L18 27.2l-4.9-1.6-.3-3.6h3.4l.2 1.6 1.6.5 1.7-.5.3-2.7h-8l-.5-9.4Z" fill="#fff" />
        </svg>
      );
    case 'css':
      return (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <path d="M6 5h24l-2.2 22.8L18 31l-9.8-3.2L6 5Z" fill={color} />
          <path d="M18 7.5v21l7.8-2.5L27.5 7.5H18Z" fill="#2965f1" />
          <path d="M11.8 11.5h12.4l-.4 3.4h-8.5l.3 3h7.9l-.7 7.6L18 27.2l-4.8-1.6-.3-3.5h3.3l.2 1.5 1.6.5 1.7-.5.3-2.6h-7.8l-.4-9.5Z" fill="#fff" />
        </svg>
      );
    case 'python':
      return (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <path d="M18 4C11.5 4 12 7 12 7v3.5h6.5V12H9.5C6.5 12 5 14.5 5 18s1.5 6 4.5 6H12v-3.5c0-2.5 2-4.5 4.5-4.5h6c2 0 3.5-1.5 3.5-3.5V7.5C26 5.2 23.5 4 18 4Z" fill="#3776ab" />
          <path d="M18 32c6.5 0 6-3 6-3v-3.5h-6.5V24h9c3 0 4.5-2.5 4.5-6s-1.5-6-4.5-6H24v3.5c0 2.5-2 4.5-4.5 4.5h-6c-2 0-3.5 1.5-3.5 3.5v5c0 2.3 2.5 3.5 8 3.5Z" fill="#ffd43b" />
        </svg>
      );
    case 'fastapi':
      return (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <circle cx="18" cy="18" r="14" fill={color} />
          <path d="M19.5 8.5L11.5 20h6l-1 7.5 8-11.5h-6l1-7.5Z" fill="#ffffff" />
        </svg>
      );
    case 'restapi':
      return <Webhook size={32} color={color} strokeWidth={1.9} />;
    case 'supabase':
      return (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <path d="M20.4 31.2c-.9 1.1-2.7.5-2.7-.9V19.5h11.4c2.1 0 3.2 2.4 1.9 4.1l-10.6 7.6Z" fill={color} />
          <path d="M15.6 4.8c.9-1.1 2.7-.5 2.7.9v10.8H6.9c-2.1 0-3.2-2.4-1.9-4.1l10.6-7.6Z" fill="#249361" />
        </svg>
      );
    case 'sqlite':
      return (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <ellipse cx="18" cy="10.5" rx="10.5" ry="4.5" stroke={color} strokeWidth="2.1" fill="rgba(78,168,222,0.16)" />
          <path d="M7.5 10.5v15c0 2.5 4.7 4.5 10.5 4.5s10.5-2 10.5-4.5v-15" stroke={color} strokeWidth="2.1" />
          <path d="M7.5 18c0 2.5 4.7 4.5 10.5 4.5s10.5-2 10.5-4.5" stroke={color} strokeWidth="2.1" />
        </svg>
      );
    case 'yolov8n':
      return (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <path d="M6 12V7h5M25 7h5v5M30 24v5h-5M11 29H6v-5" stroke={color} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="11.5" y="11.5" width="13" height="13" rx="2.5" stroke="#ffffff" strokeWidth="1.6" strokeDasharray="3 2" />
          <circle cx="18" cy="18" r="2.6" fill={color} />
        </svg>
      );
    case 'openai':
      return (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <circle cx="18" cy="18" r="13.5" stroke={color} strokeWidth="1.7" strokeDasharray="5 3" />
          <polygon points="18,8 26.6,13 26.6,23 18,28 9.4,23 9.4,13" stroke={color} strokeWidth="1.8" fill="none" />
          <circle cx="18" cy="18" r="3" fill={color} />
        </svg>
      );
    case 'ml':
      return <Brain size={32} color={color} strokeWidth={1.85} />;
    case 'cv':
      return <Eye size={32} color={color} strokeWidth={1.85} />;
    case 'huggingface':
      return (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <circle cx="18" cy="18" r="13" fill={color} />
          <circle cx="13.5" cy="15.5" r="1.8" fill="#18181b" />
          <circle cx="22.5" cy="15.5" r="1.8" fill="#18181b" />
          <path d="M13 20.5c1.3 2 3 3 5 3s3.7-1 5-3" stroke="#18181b" strokeWidth="2.1" strokeLinecap="round" />
          <circle cx="11" cy="24" r="3" fill="#fb923c" />
          <circle cx="25" cy="24" r="3" fill="#fb923c" />
        </svg>
      );
    case 'kali':
      return <Terminal size={32} color={color} strokeWidth={1.9} />;
    case 'nmap':
      return <Radar size={32} color={color} strokeWidth={1.9} />;
    case 'whatweb':
      return <Globe size={32} color={color} strokeWidth={1.9} />;
    case 'nuclei':
      return (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <circle cx="18" cy="18" r="3.5" fill={color} />
          <ellipse cx="18" cy="18" rx="13.5" ry="6" stroke={color} strokeWidth="1.8" transform="rotate(35 18 18)" />
          <ellipse cx="18" cy="18" rx="13.5" ry="6" stroke="#ffffff" strokeOpacity="0.65" strokeWidth="1.6" transform="rotate(-35 18 18)" />
        </svg>
      );
    case 'flutter':
      return (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <path d="M20 5L8 17l3.7 3.7L27.4 5H20Z" fill="#54c5f8" />
          <path d="M20 18.5L13.5 25l3.7 3.7 10.2-10.2H20Z" fill="#29b6f6" />
          <path d="M17.2 28.7l3.7 3.7h6.5l-6.5-6.5-3.7 2.8Z" fill="#01579b" />
        </svg>
      );
    case 'dart':
      return (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <path d="M9 11.5L19.5 6 29 15.5V27H17.5L9 18.5v-7Z" fill="#0175c2" />
          <path d="M9 11.5L19.5 6l4 4L13 20.5 9 16.5v-5Z" fill="#40c4ff" />
          <path d="M17.5 27L29 15.5V27H17.5Z" fill="#00b0ff" />
        </svg>
      );
    case 'automation':
    default:
      return <Bot size={32} color={color} strokeWidth={1.9} />;
  }
}

/**
 * Technical Skills (2-column card grid) and My Tech Stack (categorized logo tiles).
 */
export default function SkillsAndStack() {
  const { skills, techStack } = PORTFOLIO_DATA;

  return (
    <>
      <section id="skills" className="section-block">
        <div className="container">
          <div className="section-eyebrow">CAPABILITIES</div>
          <h2 className="section-heading">
            TECHNICAL SKILLS<span className="dot">.</span>
          </h2>

          <div className="skills-grid">
            {skills.map((skill, idx) => {
              const Icon = SKILL_ICON_MAP[skill.icon] || Cpu;
              return (
                <motion.div
                  key={skill.title}
                  className="glass-card skill-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                >
                  <div className="skill-icon-box">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.1rem',
                        fontWeight: 800,
                        margin: '0 0 0.35rem',
                      }}
                    >
                      {skill.title}
                    </h3>
                    <p
                      style={{
                        fontSize: '0.86rem',
                        lineHeight: 1.55,
                        color: 'var(--text-secondary)',
                        margin: 0,
                      }}
                    >
                      {skill.subtitle}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-block" style={{ paddingTop: '2.5rem' }}>
        <div className="container">
          <div className="section-eyebrow">LANGUAGES &amp; TOOLS</div>
          <h2 className="section-heading">
            MY TECH STACK<span className="dot">.</span>
          </h2>

          <div className="stack-categories">
            {techStack.map((group) => (
              <div key={group.category} className="stack-category-block">
                <div className="stack-category-header">
                  <span className="stack-category-title">{group.category}</span>
                  <span className="stack-designer-line" aria-hidden="true" />
                </div>
                <div className="stack-grid">
                  {group.items.map((tech, idx) => (
                    <motion.div
                      key={tech.key}
                      className="glass-card stack-tile"
                      initial={{ opacity: 0, scale: 0.88 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.35, delay: idx * 0.04 }}
                      whileHover={{ y: -5, scale: 1.03 }}
                    >
                      <TechGlyph techKey={tech.key} color={tech.color} />
                      <span className="stack-tile-label">{tech.name}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
