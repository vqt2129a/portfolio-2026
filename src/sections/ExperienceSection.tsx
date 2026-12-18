import { useRef, useState, useEffect, type RefObject } from "react";
import { TRANSLATIONS } from "../constants/translations";
import type { Language } from "../hooks/useLanguage";

function useInView(ref: RefObject<HTMLDivElement | null>) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref]);
  return inView;
}

interface ExperienceSectionProps {
  animating: boolean;
  lang: Language;
}

export default function ExperienceSection({ animating, lang }: ExperienceSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const t = TRANSLATIONS[lang].experience;

  return (
    <div
      ref={ref}
      className="exp-wrapper"
      style={{
        opacity: animating ? 0 : 1,
        transform: animating ? "translateY(12px)" : "translateY(0)",
      }}
    >
      <div
        className="exp-container"
        data-in-view={inView || !animating ? "true" : "false"}
      >
        <span className="exp-label">{t.label}</span>
        <h2 className="exp-heading">
          {t.headingPrefix}
          <span>{t.headingHighlight}</span>
        </h2>

        <div className="exp-timeline">
          {t.timeline.map((item, idx) => (
            <div key={idx} className="exp-card">
              {/* Left: Company info */}
              <div className="exp-card-left">
                <div className="exp-card-period">{item.period}</div>
                <div className="exp-card-company-header">
                  <h3 className="exp-card-company">{item.company}</h3>
                  {item.link && (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="exp-company-link"
                      title={item.link}
                    >
                      <span>{item.link.replace(/^https?:\/\//, "")}</span>
                      <svg
                        width="11"
                        height="11"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                        <polyline points="15 3 21 3 21 9" />
                        <line x1="10" y1="14" x2="21" y2="3" />
                      </svg>
                    </a>
                  )}
                </div>
                <div className="exp-card-role">{item.role}</div>
                <p className="exp-card-summary">{item.summary}</p>
                <div className="exp-card-tech">
                  {item.tech.map((techItem) => (
                    <span key={techItem} className="exp-tech-tag">{techItem}</span>
                  ))}
                </div>
              </div>

              {/* Right: Projects */}
              <div className="exp-card-right">
                {item.projects.map((project) => (
                  <div key={project.name} className="exp-project-chip">
                    <h4 className="exp-project-name">
                      <span className="exp-project-dot" />
                      {project.name}
                    </h4>
                    <p className="exp-project-desc">{project.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
