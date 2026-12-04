import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { fetchPortfolioProjects } from '../lib/portfolioStorage';

/**
 * Stylized mini visual preview rendered inside each project card header.
 */
function ProjectVisualAccent({ visualType }) {
  if (visualType === 'telemetry' || visualType === 'metrics') {
    return (
      <svg width="96" height="54" viewBox="0 0 96 54" fill="none" aria-hidden="true">
        <path
          d="M4 42 C18 42, 22 18, 34 26 C46 34, 52 10, 66 18 C78 24, 84 8, 92 14"
          stroke="#ef233c"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M4 42 C18 42, 22 18, 34 26 C46 34, 52 10, 66 18 C78 24, 84 8, 92 14 L92 50 L4 50 Z"
          fill="url(#redPulse)"
        />
        <defs>
          <linearGradient id="redPulse" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ef233c" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#ef233c" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    );
  }

  if (visualType === 'vision' || visualType === 'orbital') {
    return (
      <svg width="78" height="54" viewBox="0 0 78 54" fill="none" aria-hidden="true">
        <circle cx="39" cy="27" r="18" stroke="rgba(239,35,60,0.55)" strokeWidth="1.5" strokeDasharray="4 4" />
        <circle cx="39" cy="27" r="9" stroke="#ff4d6d" strokeWidth="2" />
        <circle cx="39" cy="27" r="2.5" fill="#ffffff" />
      </svg>
    );
  }

  if (visualType === 'security') {
    return (
      <svg width="78" height="54" viewBox="0 0 78 54" fill="none" aria-hidden="true">
        <path
          d="M39 7 L58 14 V27 C58 37.5 49.5 44.5 39 48 C28.5 44.5 20 37.5 20 27 V14 L39 7 Z"
          stroke="#ef233c"
          strokeWidth="2"
          fill="rgba(239,35,60,0.14)"
        />
        <path d="M32 27 L37 32 L47 21" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  return (
    <svg width="88" height="54" viewBox="0 0 88 54" fill="none" aria-hidden="true">
      <rect x="6" y="10" width="22" height="34" rx="4" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.14)" />
      <rect x="34" y="6" width="22" height="38" rx="4" fill="rgba(239,35,60,0.22)" stroke="rgba(239,35,60,0.6)" />
      <rect x="62" y="16" width="20" height="28" rx="4" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.12)" />
    </svg>
  );
}

/**
 * Projects section with 3D perspective fan-in grid animation and interactive detail modal.
 */
export default function Projects() {
  const [selected, setSelected] = useState(null);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);

  useEffect(() => {
    let active = true;
    fetchPortfolioProjects()
      .then((rows) => {
        if (!active) return;
        setProjects(rows);
        setLoading(false);
      })
      .catch((err) => {
        if (!active) return;
        setLoadError(err instanceof Error ? err.message : 'Failed to load projects.');
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section id="projects" className="section-block">
      <div className="container">
        <div className="section-eyebrow">FEATURED WORK</div>
        <h2 className="section-heading">
          PROJECTS<span className="dot">.</span>
        </h2>

        {loading && (
          <p style={{ color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }}>
            LOADING PROJECTS FROM SUPABASE...
          </p>
        )}

        {loadError && (
          <p style={{ color: '#ff6b81', fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }}>
            {loadError}
          </p>
        )}

        <div className="projects-perspective">
          <div className="projects-grid">
            {projects.map((project, idx) => {
              const colOffset = (idx % 3) - 1;
              return (
                <motion.article
                  key={project.id}
                  className="glass-card project-card"
                  initial={{
                    opacity: 0,
                    y: 44,
                    scale: 0.86,
                    rotateY: colOffset * 16,
                    rotateX: 12,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    rotateY: 0,
                    rotateX: 0,
                  }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.65,
                    delay: idx * 0.055,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -6 }}
                  onClick={() => setSelected(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelected(project);
                    }
                  }}
                >
                  <div>
                    <div className="project-card-visual">
                      <span className="project-index-bg">{project.id}</span>
                      <ProjectVisualAccent visualType={project.visualType} />
                    </div>

                    <div className="project-category">{project.category}</div>
                    <h3 className="project-title" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span>{project.title}</span>
                      <ArrowUpRight size={17} style={{ color: 'var(--crimson-bright)', flexShrink: 0 }} />
                    </h3>
                    <p className="project-desc">{project.shortDesc}</p>
                  </div>

                  <div className="project-tags">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span key={tech} className="tag-pill">
                        {tech}
                      </span>
                    ))}
                    {project.stack.length > 4 && (
                      <span className="tag-pill" style={{ color: 'var(--crimson-bright)' }}>
                        +{project.stack.length - 4} more
                      </span>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="glass-card modal-panel"
              initial={{ opacity: 0, scale: 0.92, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                aria-label="Close project details"
                onClick={() => setSelected(null)}
                style={{
                  position: 'absolute',
                  top: '1.15rem',
                  right: '1.15rem',
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.12)',
                  color: '#fff',
                  borderRadius: '10px',
                  padding: '0.4rem',
                  cursor: 'pointer',
                }}
              >
                <X size={18} />
              </button>

              <div className="section-eyebrow">
                PROJECT {selected.id} • {selected.category}
              </div>
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '2rem',
                  fontWeight: 900,
                  margin: '0 0 0.85rem',
                }}
              >
                {selected.title}
              </h3>
              {selected.abstractPoints ? (
                <ul
                  style={{
                    color: 'var(--text-secondary)',
                    lineHeight: 1.65,
                    margin: '0 0 1.4rem',
                    paddingLeft: '1.15rem',
                    display: 'grid',
                    gap: '0.45rem',
                  }}
                >
                  {selected.abstractPoints.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              ) : (
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, margin: '0 0 1.4rem' }}>
                  {selected.details}
                </p>
              )}

              <div className="project-tags">
                {selected.stack.map((tech) => (
                  <span key={tech} className="tag-pill">
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
