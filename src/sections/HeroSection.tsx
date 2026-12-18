import { useEffect, useRef, useState } from "react";
import { CONTACT_INFO, TRANSLATIONS } from "../constants/translations";
import type { Language } from "../hooks/useLanguage";
import { copyToClipboard } from "../utils/clipboard";

function TypedRole({ roles }: { roles: string[] }) {
  const [display, setDisplay] = useState("");
  const state = useRef({ ri: 0, ci: 0, deleting: false });

  useEffect(() => {
    state.current = { ri: 0, ci: 0, deleting: false };
    setDisplay("");

    let timeout: ReturnType<typeof setTimeout>;
    function loop() {
      const { ri, deleting } = state.current;
      const word = roles[ri % roles.length];
      if (!deleting) {
        state.current.ci++;
        setDisplay(word.slice(0, state.current.ci));
        if (state.current.ci === word.length) {
          state.current.deleting = true;
          timeout = setTimeout(loop, 2200);
          return;
        }
      } else {
        state.current.ci--;
        setDisplay(word.slice(0, state.current.ci));
        if (state.current.ci === 0) {
          state.current.deleting = false;
          state.current.ri = (ri + 1) % roles.length;
        }
      }
      timeout = setTimeout(loop, deleting ? 36 : 64);
    }
    timeout = setTimeout(loop, 500);
    return () => clearTimeout(timeout);
  }, [roles]);

  return (
    <p className="hero-typed">
      <span className="hero-typed-text">{display}</span>
      <span className="hero-caret" />
    </p>
  );
}

interface HeroSectionProps {
  animating: boolean;
  lang: Language;
}

export default function HeroSection({ animating, lang }: HeroSectionProps) {
  const [copiedKey, setCopiedKey] = useState<"phone" | "email" | null>(null);
  const t = TRANSLATIONS[lang];

  const handleCopy = async (key: "phone" | "email", value: string) => {
    const ok = await copyToClipboard(value);
    if (ok) {
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 1800);
    }
  };

  return (
    <div
      className="hero-content"
      style={{
        opacity: animating ? 0 : 1,
        transform: animating ? "translateY(12px)" : "translateY(0)",
      }}
    >
      <div className="hero-center">
        <h1 className="hero-name hero-glitch">{t.hero.name}</h1>
        <TypedRole roles={t.hero.roles} />

        <p className="hero-tagline">{t.hero.tagline}</p>

        {/* Quick-Save Contact Bar (1-Click Copy without passive redirect) */}
        <div className="hero-contact-grid">
          {/* Card 1: Location & Availability */}
          <div className="hero-contact-card is-static">
            <span className="hero-contact-label">
              {t.hero.cards.locationLabel}
            </span>
            <div className="hero-contact-row">
              <span className="hero-contact-value">
                <svg
                  className="hero-contact-icon"
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M2 12h20" />
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
                <span>{t.hero.cards.locationValue}</span>
              </span>
              <span className="hero-status-dot" aria-hidden="true" />
            </div>
          </div>

          {/* Card 2: Phone / Zalo / WhatsApp */}
          <button
            type="button"
            className={`hero-contact-card is-copyable ${
              copiedKey === "phone" ? "is-copied" : ""
            }`}
            onClick={() => handleCopy("phone", t.hero.cards.phoneCopyValue)}
            title={t.hero.cards.copyHint}
          >
            <span className="hero-contact-label">{t.hero.cards.phoneLabel}</span>
            <div className="hero-contact-row">
              <span className="hero-contact-value">
                <svg
                  className="hero-contact-icon"
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <span>{t.hero.cards.phoneDisplay}</span>
              </span>
              <span className="hero-copy-badge" aria-hidden="true">
                {copiedKey === "phone" ? (
                  <>
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span className="hero-copied-text">
                      {t.hero.cards.copiedLabel}
                    </span>
                  </>
                ) : (
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
                    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
                  </svg>
                )}
              </span>
            </div>
          </button>

          {/* Card 3: Direct Email */}
          <button
            type="button"
            className={`hero-contact-card is-copyable ${
              copiedKey === "email" ? "is-copied" : ""
            }`}
            onClick={() => handleCopy("email", CONTACT_INFO.email)}
            title={t.hero.cards.copyHint}
          >
            <span className="hero-contact-label">{t.hero.cards.emailLabel}</span>
            <div className="hero-contact-row">
              <span className="hero-contact-value">
                <svg
                  className="hero-contact-icon"
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <span className="hero-contact-email">{CONTACT_INFO.email}</span>
              </span>
              <span className="hero-copy-badge" aria-hidden="true">
                {copiedKey === "email" ? (
                  <>
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span className="hero-copied-text">
                      {t.hero.cards.copiedLabel}
                    </span>
                  </>
                ) : (
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
                    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
                  </svg>
                )}
              </span>
            </div>
          </button>
        </div>
      </div>

      <div className="hero-scroll-indicator" aria-hidden="true">
        <span className="hero-scroll-text">{t.nav.scroll}</span>
        <div className="hero-mouse">
          <span className="hero-mouse-dot" />
        </div>
      </div>
    </div>
  );
}
