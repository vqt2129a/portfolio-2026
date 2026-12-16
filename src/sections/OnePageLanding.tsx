import { Suspense, lazy } from "react";
import QTLogo from "../components/QTLogo";
import { SECTION_LABELS } from "../constants/landing";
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
        {current === "home" && <HeroSection animating={animating} />}
        {current === "about" && <AboutSection animating={animating} />}
        {current === "experience" && <ExperienceSection animating={animating} />}
        {current === "project" && <ProjectsSection animating={animating} />}
      </div>

      {/* Scroll indicator — visible on all sections */}
      <div className="scroll-indicator" style={{ opacity: animating ? 0 : 1 }}>
        <span className="scroll-text">Scroll</span>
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
              onClick={() => goTo(section)}
              className={`onepage-nav-item ${current === section ? "active" : ""}`}
            >
              {SECTION_LABELS[section]}
            </button>
          ))}

          <a
            href="https://mail.google.com/mail/?view=cm&to=voquangthanh2004@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="onepage-cta-btn"
          >
            Contact
          </a>

          <button
            type="button"
            onClick={toggleTheme}
            className="onepage-theme-toggle"
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {theme === "dark" ? (
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
            onClick={() => goTo(section)}
            className={`onepage-dot ${current === section ? "active" : ""}`}
            aria-label={section}
          />
        ))}
      </div>
    </main>
  );
}
