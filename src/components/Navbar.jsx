import { useState } from 'react';
import { Menu, RotateCcw, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { unlockGlitchAudio } from '../utils/glitchAudio';

/**
 * Sticky floating glass navigation bar with intro replay and mobile drawer.
 */
export default function Navbar({ onReplayIntro }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { brand, navLinks } = PORTFOLIO_DATA;

  const handleReplay = async () => {
    await unlockGlitchAudio();
    onReplayIntro?.();
  };

  return (
    <header className="navbar-wrap">
      <nav className="navbar-bar" aria-label="Primary navigation">
        <a href="#top" className="brand-link">
          <span className="brand-badge">{brand.logoMark}</span>
          <span className="brand-name">{brand.name}</span>
        </a>

        <div className="nav-links">
          {navLinks.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
          <button
            type="button"
            className="nav-icon-btn nav-cta-desktop"
            aria-label="Replay cinematic intro"
            title="Replay Cinematic Intro"
            onClick={handleReplay}
          >
            <RotateCcw size={15} />
          </button>

          <a href="#contact" className="btn-crimson nav-cta nav-cta-desktop">
            LET&apos;S TALK
          </a>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="mobile-drawer">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="nav-link"
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="btn-crimson nav-cta"
            onClick={() => setMenuOpen(false)}
          >
            LET&apos;S TALK
          </a>
        </div>
      )}
    </header>
  );
}
