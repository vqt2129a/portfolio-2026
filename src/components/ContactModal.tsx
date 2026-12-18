import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { CONTACT_INFO, TRANSLATIONS } from "../constants/translations";
import type { Language } from "../hooks/useLanguage";
import { copyToClipboard } from "../utils/clipboard";

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
  lang: Language;
}

export default function ContactModal({ open, onClose, lang }: ContactModalProps) {
  const [copiedField, setCopiedField] = useState<"phone" | "email" | null>(null);
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleCopy = async (field: "phone" | "email", value: string) => {
    const ok = await copyToClipboard(value);
    if (ok) {
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev));
      }, 1800);
    }
  };

  const phoneDisplay = t.hero.cards.phoneDisplay;
  const phoneCopyVal = t.hero.cards.phoneCopyValue;

  return createPortal(
    <div className="contact-modal-overlay" onClick={onClose}>
      <div
        className="contact-modal-card"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-modal-title"
      >
        <button
          type="button"
          className="proj-modal-close"
          onClick={onClose}
          aria-label="Close"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>

        <span className="contact-modal-badge">{t.contactModal.badge}</span>
        <h3 id="contact-modal-title" className="contact-modal-title">
          {t.contactModal.title}
        </h3>
        <p className="contact-modal-subtitle">{t.contactModal.subtitle}</p>

        <div className="contact-modal-list">
          {/* Phone / Zalo row */}
          <button
            type="button"
            className={`contact-modal-row ${copiedField === "phone" ? "is-copied" : ""}`}
            onClick={() => handleCopy("phone", phoneCopyVal)}
          >
            <div className="contact-modal-row-main">
              <span className="contact-modal-row-label">{t.contactModal.phoneLabel}</span>
              <span className="contact-modal-row-val">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                {phoneDisplay}
              </span>
            </div>
            <span className="contact-modal-copy-pill">
              {copiedField === "phone" ? (
                <>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  {t.contactModal.copiedBtn}
                </>
              ) : (
                <>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
                    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
                  </svg>
                  {t.contactModal.copyBtn}
                </>
              )}
            </span>
          </button>

          {/* Direct Email row */}
          <button
            type="button"
            className={`contact-modal-row ${copiedField === "email" ? "is-copied" : ""}`}
            onClick={() => handleCopy("email", CONTACT_INFO.email)}
          >
            <div className="contact-modal-row-main">
              <span className="contact-modal-row-label">{t.contactModal.emailLabel}</span>
              <span className="contact-modal-row-val">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                {CONTACT_INFO.email}
              </span>
            </div>
            <span className="contact-modal-copy-pill">
              {copiedField === "email" ? (
                <>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  {t.contactModal.copiedBtn}
                </>
              ) : (
                <>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
                    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
                  </svg>
                  {t.contactModal.copyBtn}
                </>
              )}
            </span>
          </button>

          {/* Location static row */}
          <div className="contact-modal-row is-static">
            <div className="contact-modal-row-main">
              <span className="contact-modal-row-label">{t.contactModal.locationLabel}</span>
              <span className="contact-modal-row-val">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M2 12h20" />
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
                {t.contactModal.locationValue}
              </span>
            </div>
          </div>
        </div>

        <div className="contact-modal-actions">
          <a
            href={CONTACT_INFO.zaloUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-action-btn primary"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
            </svg>
            {t.contactModal.openZalo}
          </a>
          <a
            href={CONTACT_INFO.gmailComposeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-action-btn"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect width="20" height="16" x="2" y="4" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
            {t.contactModal.sendEmail}
          </a>
          <a
            href={CONTACT_INFO.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-action-btn"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            {t.contactModal.downloadCv}
          </a>
        </div>
      </div>
    </div>,
    document.body
  );
}
