import { Suspense, lazy, useState } from "react";
import ContactModal from "../components/ContactModal";
import QTLogo from "../components/QTLogo";
import { TRANSLATIONS } from "../constants/translations";
import { useLanguage } from "../hooks/useLanguage";
import { useOnePageNavigation } from "../hooks/useOnePageNavigation";
import { useTheme } from "../hooks/useTheme";
import AboutSection from "./AboutSection";
import ExperienceSection from "./ExperienceSection";
import HeroSection from "./HeroSection";
import ProjectsSection from "./ProjectsSection";

const IntroScenes = lazy(() => import("../scenes/IntroScenes"));

export default function OnePageLanding() {
  const { current, animating, goTo, sections } = useOnePageNavigation();
  const { theme, toggleTheme } = useTheme();
  const { lang, setLang } = useLanguage();
  const [contactOpen, setContactOpen] = useState(false);

  const t = TRANSLATIONS[lang];

  return (
    <main className="onepage-main">
      {theme === "dark" && (
        <div className="onepage-bg">
          <Suspense fallback={<div className="onepage-fallback-bg" />}>
            <IntroScenes />
          </Suspense>
        </div>
      )}
      <div className="onepage-grid-overlay" />

      <div className="onepage-content-layer">
        {current === "home" && <HeroSection animating={animating} lang={lang} />}
        {current === "about" && <AboutSection animating={animating} lang={lang} />}
        {current === "experience" && (
          <ExperienceSection animating={animating} lang={lang} />
        )}
        {current === "project" && (
          <ProjectsSection animating={animating} lang={lang} />
        )}
      </div>

      {/* Scroll indicator — visible on all sections */}
      <div className="scroll-indicator" style={{ opacity: animating ? 0 : 1 }}>
        <span className="scroll-text">{t.nav.scroll}</span>
        <div className="scroll-mouse">
          <div className="scroll-mouse-dot" />
        </div>
      </div>

      <nav className="onepage-nav">
        <a
          href="#"
          className="onepage-logo"
          onClick={(event) => {
            event.preventDefault();
            goTo("home");
          }}
        >
          <QTLogo theme={theme} />
        </a>

        <div className="onepage-nav-links">
          {sections.map((section) => (
            <button
              key={section}
              type="button"
              onClick={() => goTo(section)}
              className={`onepage-nav-item ${current === section ? "active" : ""}`}
            >
              {t.nav.sections[section]}
            </button>
          ))}

          <button
            type="button"
            onClick={() => setContactOpen(true)}
            className="onepage-cta-btn"
          >
            {t.nav.contact}
          </button>

          {/* Segmented Language Pill: English | Tiếng Việt */}
          <div
            className="onepage-lang-switch"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`onepage-lang-btn ${lang === "en" ? "active" : ""}`}
            >
              <span className="lang-full">English</span>
              <span className="lang-short">EN</span>
            </button>
            <button
              type="button"
              onClick={() => setLang("vi")}
              className={`onepage-lang-btn ${lang === "vi" ? "active" : ""}`}
            >
              <span className="lang-full">Tiếng Việt</span>
              <span className="lang-short">VI</span>
            </button>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            className="onepage-theme-toggle"
            aria-label={
              theme === "dark"
                ? t.nav.switchThemeToLight
                : t.nav.switchThemeToDark
            }
            title={
              theme === "dark"
                ? t.nav.switchThemeToLight
                : t.nav.switchThemeToDark
            }
          >
            {theme === "dark" ? (
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="5" />
                <line x1="12" y1="1" x2="12" y2="3" />
                <line x1="12" y1="21" x2="12" y2="23" />
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                <line x1="1" y1="12" x2="3" y2="12" />
                <line x1="21" y1="12" x2="23" y2="12" />
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
              </svg>
            ) : (
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      <div className="onepage-dots">
        {sections.map((section) => (
          <button
            key={section}
            type="button"
            onClick={() => goTo(section)}
            className={`onepage-dot ${current === section ? "active" : ""}`}
            aria-label={t.nav.sections[section]}
          />
        ))}
      </div>

      <ContactModal
        open={contactOpen}
        onClose={() => setContactOpen(false)}
        lang={lang}
      />
    </main>
  );
}
