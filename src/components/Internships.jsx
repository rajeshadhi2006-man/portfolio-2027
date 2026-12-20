import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Briefcase,
  Building2,
  Calendar,
  ExternalLink,
  Eye,
  Globe,
  MapPin,
  X,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

/**
 * Internships section positioned above Courses & Certifications,
 * displaying role title, domain, duration with dates, mode (Offline / Remote),
 * company name & website, and optional certificate lightbox preview.
 */
export default function Internships() {
  const { internships } = PORTFOLIO_DATA;
  const [previewItem, setPreviewItem] = useState(null);

  return (
    <section id="internships" className="section-block">
      <div className="container">
        <div className="section-eyebrow">{internships.eyebrow}</div>
        <h2 className="section-heading">
          INTERNSHIPS<span className="dot">.</span>
        </h2>

        <div className="internships-grid">
          {internships.items.map((item, idx) => {
            const isRemote = item.mode?.toLowerCase() === 'remote';

            return (
              <motion.article
                key={`${item.name}-${idx}`}
                className="glass-card internship-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
              >
                <div className="cert-card-top">
                  <div className="skill-icon-box">
                    <Briefcase size={20} />
                  </div>
                  <div className="cert-badges">
                    <span className="cert-kind-pill">{item.domain}</span>
                    <span
                      className={`internship-mode-pill ${
                        isRemote ? 'is-remote' : 'is-offline'
                      }`}
                    >
                      {isRemote ? <Globe size={11} /> : <MapPin size={11} />}
                      {item.mode?.toUpperCase()}
                    </span>
                  </div>
                </div>

                <h3 className="internship-title">{item.name}</h3>

                <div className="internship-meta-list">
                  <div className="internship-meta-row">
                    <Building2 size={14} className="internship-meta-icon" />
                    <span>{item.companyName}</span>
                  </div>

                  <div className="internship-meta-row">
                    <Calendar size={14} className="internship-meta-icon" />
                    <span>{item.durationWithDate}</span>
                  </div>
                </div>

                {(item.companyWebsite || item.certificateImage) && (
                  <div className="cert-meta-footer">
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
                          VIEW CERTIFICATE
                        </a>
                      )}
                      {item.companyWebsite && (
                        <a
                          href={item.companyWebsite}
                          target="_blank"
                          rel="noreferrer"
                          className="cert-text-link cert-text-link--verify"
                        >
                          COMPANY WEBSITE
                          <ExternalLink size={13} />
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </motion.article>
            );
          })}
        </div>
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
                aria-label="Close internship certificate preview"
                onClick={() => setPreviewItem(null)}
                className="cert-modal-close"
              >
                <X size={18} />
              </button>

              <div className="section-eyebrow">
                {previewItem.companyName} • {previewItem.mode}
              </div>
              <h3 className="cert-modal-title">{previewItem.name}</h3>

              {previewItem.certificateImage && (
                <div className="cert-modal-image-wrap">
                  <img
                    src={previewItem.certificateImage}
                    alt={`${previewItem.name} internship certificate`}
                    className="cert-modal-image"
                  />
                </div>
              )}

              <div className="cert-modal-footer">
                <div className="cert-cred-id">
                  <span>{previewItem.domain}</span> • {previewItem.durationWithDate}
                </div>

                {previewItem.companyWebsite && (
                  <a
                    href={previewItem.companyWebsite}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-crimson cert-action-btn"
                  >
                    COMPANY WEBSITE
                    <ExternalLink size={14} />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
