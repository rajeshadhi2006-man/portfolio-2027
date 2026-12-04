import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight, Mail } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { playGlitchBurst, unlockGlitchAudio } from '../utils/glitchAudio';

/**
 * Animates a numeric counter from 0 to `target` when scrolled into view.
 */
function AnimatedCounter({ target, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let frame = 0;
    const start = performance.now();
    const duration = 1250;

    const tick = (now) => {
      const ratio = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - ratio, 3);
      setCount(Math.round(eased * target));
      if (ratio < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {count}
      <span className="plus">{suffix}</span>
    </span>
  );
}

const CYBER_GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

/**
 * Crisp cyberpunk name heading with tight holographic slice bursts and smooth decode.
 */
function CyberGlitchName({ text }) {
  const [displayText, setDisplayText] = useState(text);
  const [bursting, setBursting] = useState(false);

  const triggerScramble = useRef(null);

  useEffect(() => {
    let rafTimer = 0;
    let frameCount = 0;

    const runScramble = () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      frameCount = 0;
      clearInterval(rafTimer);
      setBursting(true);

      rafTimer = setInterval(() => {
        frameCount += 1;
        const progress = frameCount / 8;
        const next = text
          .split('')
          .map((ch, idx) => {
            if (ch === ' ') return ' ';
            if (idx / text.length < progress) return ch;
            return CYBER_GLYPHS[Math.floor(Math.random() * CYBER_GLYPHS.length)];
          })
          .join('');

        setDisplayText(next);

        if (frameCount >= 8) {
          clearInterval(rafTimer);
          setDisplayText(text);
          setBursting(false);
        }
      }, 34);
    };

    triggerScramble.current = runScramble;
    const initialTimer = setTimeout(runScramble, 600);
    const loopTimer = setInterval(runScramble, 3800);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(loopTimer);
      clearInterval(rafTimer);
    };
  }, [text]);

  const handleHoverGlitch = async () => {
    await unlockGlitchAudio();
    playGlitchBurst('light');
    triggerScramble.current?.();
  };

  return (
    <h1
      className={`hero-name glitch-name ${bursting ? 'glitch-name--active' : ''}`}
      data-text={displayText}
      onMouseEnter={handleHoverGlitch}
      onClick={handleHoverGlitch}
    >
      {displayText}
    </h1>
  );
}

/**
 * Hero section with asymmetric editorial typography, crimson-lit portrait, and live stats strip.
 */
export default function Hero() {
  const { hero, stats } = PORTFOLIO_DATA;

  return (
    <section id="top" className="hero-section">
      <div className="container">
        <div className="hero-grid">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="section-eyebrow">{hero.eyebrow}</div>
            <CyberGlitchName text={hero.name} />
            <p className="hero-role">{hero.role}</p>
            <p className="hero-tagline">{hero.tagline}</p>

            <div className="hero-actions">
              <a href={hero.primaryCta.href} className="btn-crimson">
                {hero.primaryCta.label}
                <ArrowUpRight size={16} />
              </a>
              <a href={hero.secondaryCta.href} className="btn-glass">
                <Mail size={15} />
                {hero.secondaryCta.label}
              </a>
            </div>
          </motion.div>

          <motion.div
            className="hero-portrait-stage"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero-portrait-glow" aria-hidden="true" />
            <div className="hero-portrait-frame">
              <img
                src={hero.portraitSrc}
                alt={hero.portraitAlt}
                className="hero-portrait-img"
              />
              <div className="hero-portrait-vignette" aria-hidden="true" />
            </div>
          </motion.div>
        </div>

        <motion.div
          className="glass-card stats-strip"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65 }}
        >
          {stats.map((stat) => (
            <div key={stat.label} className="stat-item">
              <div className="stat-value">
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
