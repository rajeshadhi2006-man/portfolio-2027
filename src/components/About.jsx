import { useState } from 'react';
import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';

/**
 * About section featuring editorial bio, stack pills, focus areas, and interactive 3D tilted ID card.
 */
export default function About() {
  const { about, hero } = PORTFOLIO_DATA;
  const [tilt, setTilt] = useState({ rotateX: 2, rotateY: -4, rotateZ: -2.5 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: -y * 14,
      rotateY: x * 16,
      rotateZ: 0,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 2, rotateY: -4, rotateZ: -2.5 });
  };

  return (
    <section id="about" className="section-block">
      <div className="container">
        <div className="section-eyebrow">{about.eyebrow}</div>
        <h2 className="section-heading">
          ABOUT ME<span className="dot">.</span>
        </h2>

        <div className="about-grid">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
          >
            <p className="about-lead">{about.lead}</p>
            <p className="about-body">{about.body}</p>

            <div className="about-sublabel">TECH FOCUS</div>
            <div className="core-stack-pills">
              {about.coreStack.map((item) => (
                <span key={item} className="core-pill">
                  {item}
                </span>
              ))}
            </div>

            <div className="about-sublabel">FOCUS AREAS</div>
            <div className="focus-grid">
              {about.focusAreas.map((area) => (
                <div key={area} className="focus-item">
                  <span className="focus-dot" aria-hidden="true" />
                  <span>{area}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="about-card-wrap"
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
          >
            <motion.div
              className="about-id-card"
              animate={tilt}
              transition={{ type: 'spring', stiffness: 220, damping: 20 }}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
            >
              <div className="about-id-photo">
                <img src={hero.portraitSrc} alt={hero.portraitAlt} />
                <div className="hero-portrait-vignette" aria-hidden="true" />
              </div>

              <div className="about-status-pill">
                <span className="status-pulse" aria-hidden="true" />
                {about.card.badge}
              </div>

              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.5rem',
                  fontWeight: 900,
                  letterSpacing: '0.03em',
                }}
              >
                {about.card.name}
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  letterSpacing: '0.14em',
                  color: 'var(--text-secondary)',
                  marginTop: '0.2rem',
                }}
              >
                {about.card.role}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
