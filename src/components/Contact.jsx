import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Mail, MessageCircle, Send } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { submitContactMessage } from '../lib/portfolioStorage';

/**
 * Contact section with quick-copy WhatsApp & Email tiles and Supabase-backed inquiry form.
 */
export default function Contact({ messageDraft, onMessageDraftChange }) {
  const { contact } = PORTFOLIO_DATA;
  const [copiedField, setCopiedField] = useState(null);
  const [form, setForm] = useState({ name: '', email: '' });
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const handleCopy = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(key);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !messageDraft.trim() || submitting) return;

    setSubmitting(true);
    setFeedback(null);

    const result = await submitContactMessage({
      name: form.name,
      email: form.email,
      message: messageDraft,
    });

    setSubmitting(false);

    if (result.ok) {
      setForm({ name: '', email: '' });
      onMessageDraftChange('');
      setFeedback({ type: 'success', text: 'Message sent and stored in Supabase!' });
      setTimeout(() => setFeedback(null), 5000);
    } else {
      const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name.trim()}`);
      const body = encodeURIComponent(
        `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${messageDraft.trim()}`
      );
      setFeedback({
        type: 'error',
        text: 'Database is currently asleep. Use direct email below to send immediately:',
        mailtoHref: `mailto:${contact.email}?subject=${subject}&body=${body}`,
      });
    }
  };

  return (
    <section id="contact" className="section-block">
      <div className="container">
        <div style={{ textAlign: 'center' }}>
          <div className="section-eyebrow">{contact.eyebrow}</div>
          <h2 className="section-heading">
            CONTACT<span className="dot">.</span>
          </h2>
        </div>

        <motion.div
          className="contact-shell"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <div className="contact-quick-grid">
            <button
              type="button"
              className="glass-card contact-quick-card"
              onClick={() => handleCopy('whatsapp', contact.whatsapp)}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                <span className="skill-icon-box" style={{ width: 40, height: 40 }}>
                  <MessageCircle size={18} />
                </span>
                <div>
                  <div className="field-label" style={{ marginBottom: '0.15rem' }}>
                    WHATSAPP
                  </div>
                  <div style={{ fontSize: '0.94rem', fontWeight: 600 }}>{contact.whatsapp}</div>
                </div>
              </div>
              <span style={{ color: 'var(--text-muted)' }}>
                {copiedField === 'whatsapp' ? <Check size={16} color="#10b981" /> : <Copy size={16} />}
              </span>
            </button>

            <button
              type="button"
              className="glass-card contact-quick-card"
              onClick={() => handleCopy('email', contact.email)}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                <span className="skill-icon-box" style={{ width: 40, height: 40 }}>
                  <Mail size={18} />
                </span>
                <div>
                  <div className="field-label" style={{ marginBottom: '0.15rem' }}>
                    EMAIL
                  </div>
                  <div style={{ fontSize: '0.94rem', fontWeight: 600 }}>{contact.email}</div>
                </div>
              </div>
              <span style={{ color: 'var(--text-muted)' }}>
                {copiedField === 'email' ? <Check size={16} color="#10b981" /> : <Copy size={16} />}
              </span>
            </button>
          </div>

          <form className="glass-card contact-form-card" onSubmit={handleSubmit}>
            <div className="form-row-2">
              <div>
                <label htmlFor="contact-name" className="field-label">
                  YOUR NAME
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  className="field-input"
                  placeholder="Your Name"
                  value={form.name}
                  onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="field-label">
                  YOUR EMAIL
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  className="field-input"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                />
              </div>
            </div>

            <div style={{ marginBottom: '1.35rem' }}>
              <label htmlFor="contact-message" className="field-label">
                MESSAGE &amp; PROJECT SCOPE
              </label>
              <textarea
                id="contact-message"
                required
                className="field-textarea"
                placeholder="Tell me about your idea, timeline and what you need built..."
                value={messageDraft}
                onChange={(e) => onMessageDraftChange(e.target.value)}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem' }}>
              <button type="submit" className="btn-crimson" disabled={submitting}>
                <Send size={15} />
                {submitting ? 'Sending...' : 'Send Message'}
              </button>

              {feedback && (
                <div
                  role="status"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '0.6rem',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.76rem',
                    color: feedback.type === 'success' ? '#6ee7b7' : '#fda4af',
                    textAlign: 'center',
                  }}
                >
                  <span>{feedback.text}</span>
                  {feedback.mailtoHref && (
                    <a href={feedback.mailtoHref} className="btn-glass" style={{ padding: '0.55rem 1.15rem', fontSize: '0.68rem' }}>
                      <Mail size={14} />
                      SEND VIA EMAIL APP
                    </a>
                  )}
                </div>
              )}
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
