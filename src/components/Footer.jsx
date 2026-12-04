import { PORTFOLIO_DATA } from '../data/portfolioData';

const CURRENT_YEAR = new Date().getFullYear();

/**
 * Minimal obsidian footer matching the navigation bar identity.
 */
export default function Footer() {
  const { brand, contact } = PORTFOLIO_DATA;

  return (
    <footer className="footer-bar">
      <div className="container footer-inner">
        <a href="#top" className="brand-link">
          <span className="brand-badge">{brand.logoMark}</span>
          <span className="brand-name">{brand.name}</span>
        </a>

        <div className="footer-links">
          {contact.socials.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.href.startsWith('http') ? '_blank' : undefined}
              rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
              className="nav-link"
            >
              {item.label}
            </a>
          ))}
        </div>

        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.7rem',
            color: 'var(--text-muted)',
          }}
        >
          © {CURRENT_YEAR} {brand.name}
        </span>
      </div>
    </footer>
  );
}
