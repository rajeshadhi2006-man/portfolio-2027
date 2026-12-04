import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ChevronsRight,
  ExternalLink,
  Eye,
  GraduationCap,
  ShieldCheck,
  X,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { fetchCertifications } from '../lib/portfolioStorage';

const FILTERS = [
  { id: 'all', label: 'ALL' },
  { id: 'credentials', label: 'CREDENTIALS' },
  { id: 'courses', label: 'COURSES' },
];

/**
 * Courses & Certifications horizontal carousel with animated scroll cues,
 * cursor edge-hover smooth panning, animated edge arrows, and certificate modal.
 */
export default function Certifications() {
  const { certifications } = PORTFOLIO_DATA;
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);
  const [filter, setFilter] = useState('all');
  const [previewItem, setPreviewItem] = useState(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);

  const trackRef = useRef(null);
  const panVelocityRef = useRef(0);
  const panRafRef = useRef(0);
  const arrowAnimRef = useRef(0);

  useEffect(() => {
    let active = true;
    fetchCertifications()
      .then((rows) => {
        if (!active) return;
        setItems(rows);
        setLoading(false);
      })
      .catch((err) => {
        if (!active) return;
        setLoadError(err instanceof Error ? err.message : 'Failed to load certifications.');
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const visibleItems = items.filter((item) => {
    if (filter === 'credentials') return Boolean(item.hasCredential);
    if (filter === 'courses') return !item.hasCredential || item.kind.includes('COURSE');
    return true;
  });

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft < maxScroll - 4);
    setScrollProgress(maxScroll > 0 ? Math.min(1, Math.max(0, el.scrollLeft / maxScroll)) : 0);
  }, []);

  useEffect(() => {
    updateScrollState();
    window.addEventListener('resize', updateScrollState);
    return () => window.removeEventListener('resize', updateScrollState);
  }, [filter, visibleItems.length, updateScrollState]);

  useEffect(() => {
    const step = () => {
      const el = trackRef.current;
      const v = panVelocityRef.current;
      if (el && Math.abs(v) > 0.15) {
        el.scrollLeft += v;
        updateScrollState();
      }
      panRafRef.current = requestAnimationFrame(step);
    };

    panRafRef.current = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(panRafRef.current);
      cancelAnimationFrame(arrowAnimRef.current);
    };
  }, [updateScrollState]);

  const animateScrollBy = (delta) => {
    const el = trackRef.current;
    if (!el) return;
    cancelAnimationFrame(arrowAnimRef.current);
    panVelocityRef.current = 0;

    const startLeft = el.scrollLeft;
    const maxLeft = Math.max(0, el.scrollWidth - el.clientWidth);
    const targetLeft = Math.max(0, Math.min(maxLeft, startLeft + delta));
    const change = targetLeft - startLeft;
    if (Math.abs(change) < 1) return;

    const startTime = performance.now();
    const duration = 420;

    const tick = (now) => {
      const ratio = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - ratio, 3);
      el.scrollLeft = startLeft + change * eased;
      updateScrollState();
      if (ratio < 1) {
        arrowAnimRef.current = requestAnimationFrame(tick);
      }
    };

    arrowAnimRef.current = requestAnimationFrame(tick);
  };

  const handleFilterChange = (nextFilter) => {
    setFilter(nextFilter);
    const el = trackRef.current;
    if (el) {
      animateScrollBy(-el.scrollLeft);
    }
  };

  const scrollByStep = (direction) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(260, el.clientWidth * 0.72);
    animateScrollBy(direction * step);
  };

  const handleShellMouseMove = (e) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;

    if (ratio < 0.28) {
      const strength = (0.28 - ratio) / 0.28;
      panVelocityRef.current = -(strength * 7.5);
    } else if (ratio > 0.72) {
      const strength = (ratio - 0.72) / 0.28;
      panVelocityRef.current = strength * 7.5;
    } else {
      panVelocityRef.current = 0;
    }
  };

  const handleShellMouseLeave = () => {
    panVelocityRef.current = 0;
  };

  const handleWheel = (e) => {
    const el = trackRef.current;
    if (!el || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
    const atStart = el.scrollLeft <= 1 && e.deltaY < 0;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 1 && e.deltaY > 0;
    if (!atStart && !atEnd) {
      e.preventDefault();
      el.scrollLeft += e.deltaY * 0.9;
      updateScrollState();
    }
  };

  const isScrollable = canScrollLeft || canScrollRight;

  return (
    <section id="certifications" className="section-block">
      <div className="container">
        <div className="certs-header-row">
          <div>
            <div className="section-eyebrow">{certifications.eyebrow}</div>
            <h2 className="section-heading" style={{ marginBottom: 0 }}>
              COURSES &amp; CERTIFICATIONS<span className="dot">.</span>
            </h2>
          </div>

          <div className="certs-toolbar">
            <div className="cert-filter-bar" role="tablist" aria-label="Filter certifications and courses">
              {FILTERS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={filter === tab.id}
                  className={`cert-filter-btn ${filter === tab.id ? 'is-active' : ''}`}
                  onClick={() => handleFilterChange(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="cert-slider-nav" aria-label="Scroll certificates horizontally">
              <button
                type="button"
                className="cert-nav-btn"
                aria-label="Scroll left"
                disabled={!canScrollLeft}
                onClick={() => scrollByStep(-1)}
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                className={`cert-nav-btn ${canScrollRight ? 'cert-nav-btn--pulse' : ''}`}
                aria-label="Scroll right"
                disabled={!canScrollRight}
                onClick={() => scrollByStep(1)}
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>

        {loading && (
          <p style={{ color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }}>
            LOADING CERTIFICATIONS FROM SUPABASE...
          </p>
        )}

        {loadError && (
          <p style={{ color: '#ff6b81', fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }}>
            {loadError}
          </p>
        )}

        <div
          className="certs-scroll-shell"
          onMouseMove={handleShellMouseMove}
          onMouseLeave={handleShellMouseLeave}
          onWheel={handleWheel}
        >
          {canScrollLeft && (
            <>
              <div className="cert-edge-fade cert-edge-fade--left" aria-hidden="true" />
              <button
                type="button"
                className="cert-edge-arrow cert-edge-arrow--left"
                aria-label="Move certificates left"
                onClick={() => scrollByStep(-1)}
              >
                <ChevronLeft size={18} />
              </button>
            </>
          )}

          {canScrollRight && (
            <>
              <div className="cert-edge-fade cert-edge-fade--right" aria-hidden="true" />
              <button
                type="button"
                className="cert-edge-arrow cert-edge-arrow--right cert-edge-arrow--animated"
                aria-label="Move certificates right"
                onClick={() => scrollByStep(1)}
              >
                <ChevronRight size={18} />
              </button>
            </>
          )}

          <div
            ref={trackRef}
            className={`certs-scroll-track ${isScrollable ? 'certs-scroll-track--peek' : ''}`}
            onScroll={updateScrollState}
          >
            {visibleItems.map((item, idx) => {
              const Icon = item.kind.includes('BADGE')
                ? ShieldCheck
                : item.kind.includes('COURSE')
                  ? GraduationCap
                  : Award;

              return (
                <article key={`${item.title}-${idx}`} className="glass-card cert-card cert-card--compact cert-slide-card">
                  <div className="cert-card-top">
                    <div className="skill-icon-box" style={{ width: 38, height: 38 }}>
                      <Icon size={18} />
                    </div>
                    <div className="cert-badges">
                      <span className="cert-kind-pill">{item.kind}</span>
                    </div>
                  </div>

                  <div className="cert-status-inline">
                    <CheckCircle2 size={12} />
                    <span>{item.status}</span>
                  </div>

                  <h3 className="cert-title cert-title--compact">{item.title}</h3>
                  <div className="cert-issuer">
                    {item.issuer} • {item.year}
                  </div>
                  <p className="cert-summary cert-summary--compact">{item.summary}</p>

                  {(item.certificateImage ||
                    (item.hasCredential !== false && (item.credentialId || item.credentialUrl))) && (
                    <div className="cert-meta-footer">
                      {item.hasCredential !== false && item.credentialId && (
                        <div className="cert-cred-id">
                          <span>{item.credentialLabel || 'Credential ID'}:</span>{' '}
                          <code>{item.credentialId}</code>
                        </div>
                      )}

                      <div className="cert-actions-row">
                        {item.certificateImage && (
                          <a
                            href={item.certificateImage}
                            className="cert-text-link"
                            onClick={(e) => {
                              e.preventDefault();
                              setPreviewItem(item);
                            }}
                          >
                            <Eye size={13} />
                            CERTIFICATE
                          </a>
                        )}
                        {item.hasCredential !== false && item.credentialUrl && (
                          <a
                            href={item.credentialUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="cert-text-link cert-text-link--verify"
                          >
                            {item.credentialLabel === 'Activity ID' ? 'LINK' : 'VERIFY'}
                            <ExternalLink size={13} />
                          </a>
                        )}
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>

        {isScrollable && (
          <div className="cert-scroll-footer">
            <div className="cert-progress-rail" aria-hidden="true">
              <div
                className="cert-progress-fill"
                style={{ width: `${Math.max(22, scrollProgress * 100)}%` }}
              />
            </div>

            <button
              type="button"
              className="cert-scroll-hint"
              onClick={() => scrollByStep(canScrollRight ? 1 : -1)}
            >
              <span>
                {canScrollRight ? 'MOVE CURSOR OR CLICK TO SLIDE' : 'SLIDE BACK LEFT'}
              </span>
              <span className="cert-hint-arrows" aria-hidden="true">
                <ChevronsRight size={15} />
              </span>
            </button>
          </div>
        )}
      </div>

      <AnimatePresence>
        {previewItem && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewItem(null)}
          >
            <motion.div
              className="glass-card modal-panel cert-modal-panel"
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.24 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                aria-label="Close certificate preview"
                onClick={() => setPreviewItem(null)}
                className="cert-modal-close"
              >
                <X size={18} />
              </button>

              <div className="section-eyebrow">{previewItem.issuer}</div>
              <h3 className="cert-modal-title">{previewItem.title}</h3>

              {previewItem.certificateImage && (
                <div className="cert-modal-image-wrap">
                  <img
                    src={previewItem.certificateImage}
                    alt={`${previewItem.title} certificate`}
                    className="cert-modal-image"
                  />
                </div>
              )}

              {previewItem.hasCredential !== false &&
                (previewItem.credentialId || previewItem.credentialUrl) && (
                  <div className="cert-modal-footer">
                    {previewItem.credentialId && (
                      <div className="cert-cred-id">
                        <span>{previewItem.credentialLabel || 'Credential ID'}:</span>{' '}
                        <code>{previewItem.credentialId}</code>
                      </div>
                    )}

                    {previewItem.credentialUrl && (
                      <a
                        href={previewItem.credentialUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-crimson cert-action-btn"
                      >
                        {previewItem.credentialLabel === 'Activity ID'
                          ? 'OPEN CERTIFICATE LINK'
                          : 'VERIFY CREDENTIAL'}
                        <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
