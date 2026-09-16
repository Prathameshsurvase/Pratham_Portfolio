"use client";

import { useState } from "react";
import type { JourneyStop } from "./data";

export default function JourneyCard({ item, index }: { item: JourneyStop; index: number }) {
  const [isAccordionOpen, setIsAccordionOpen] = useState(false);

  return (
    <article className={`timeline-stop-card ${item.isAward ? "is-award-card" : ""} ${item.isEducation ? "is-education-card" : ""}`}>
      {/* Node indicator */}
      <div className="timeline-node-wrap">
        <div className={`timeline-node ${item.isAward ? "node-award" : ""} ${item.isEducation ? "node-education" : ""}`}>
          {item.isAward ? "★" : item.isEducation ? "🎓" : String(item.stop).padStart(2, "0")}
        </div>
        <div className="timeline-node-stem" aria-hidden="true" />
      </div>

      {/* Main card content */}
      <div className="timeline-content-card">
        <div className="timeline-card-header">
          <div>
            <div className="timeline-card-role">{item.role}</div>
            <div className="timeline-card-company">{item.company}</div>
          </div>
          <div className="timeline-card-meta-wrap">
            <span className="timeline-card-date">{item.meta}</span>
            {item.badge && (
              <span className={`timeline-badge ${item.isAward ? "badge-award" : ""} ${item.isEducation ? "badge-education" : ""}`}>
                {item.badge}
              </span>
            )}
          </div>
        </div>

        {item.awardText && (
          <div className="timeline-award-banner">
            <span className="timeline-award-icon">🏆</span>
            <span className="timeline-award-text">{item.awardText}</span>
          </div>
        )}

        {item.educationBanner && (
          <div className="timeline-education-banner">
            <span className="timeline-education-icon">🎓</span>
            <span className="timeline-education-text">{item.educationBanner}</span>
          </div>
        )}

        <ul className="timeline-bullets-list">
          {item.bullets.map((bullet, i) => (
            <li key={i}>{bullet}</li>
          ))}
        </ul>

        {item.projects && item.projects.length > 0 && (
          <div className="timeline-projects-wrap">
            <span className="timeline-projects-label">
              {item.isEducation ? "Core Focus & Coursework:" : "Key Projects:"}
            </span>
            <div className="timeline-projects-pills">
              {item.projects.map((proj) => (
                <span key={proj} className="timeline-project-chip">
                  ✦ {proj}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Live Client Websites Accordion (clean, expandable without industry grouping) */}
        {item.clientSites && item.clientSites.length > 0 && (
          <div className={`timeline-accordion-wrap ${isAccordionOpen ? "expanded" : ""}`}>
            <button
              type="button"
              className={`timeline-accordion-toggle ${isAccordionOpen ? "active" : ""}`}
              onClick={() => setIsAccordionOpen(!isAccordionOpen)}
              aria-expanded={isAccordionOpen}
            >
              <div className="timeline-accordion-label-group">
                <span className="timeline-accordion-pulse-dot" aria-hidden="true" />
                <span className="timeline-accordion-badge">Live Deployments</span>
                <span className="timeline-accordion-title">
                  {item.clientSites.length} Live Client Websites &amp; Prototypes
                </span>
              </div>
              <div className="timeline-accordion-cta">
                <span className="timeline-accordion-hint">
                  {isAccordionOpen ? "Hide Sites" : "View Live Sites"}
                </span>
                <span className={`timeline-accordion-arrow ${isAccordionOpen ? "open" : ""}`} aria-hidden="true">
                  ▾
                </span>
              </div>
            </button>

            {isAccordionOpen && (
              <div className="timeline-accordion-content">
                <div className="timeline-accordion-subhead">
                  <span>✦ Direct links to live platforms, client mockups &amp; production environments</span>
                </div>
                <div className="timeline-sites-grid">
                  {item.clientSites.map((site) => (
                    <a
                      key={site.name + site.url}
                      href={site.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="timeline-site-card"
                      title={`Visit ${site.name} (${site.domain})`}
                    >
                      <span className="timeline-site-live-dot" aria-hidden="true" />
                      <div className="timeline-site-details">
                        <span className="timeline-site-name">{site.name}</span>
                        <span className="timeline-site-domain">{site.domain}</span>
                      </div>
                      <span className="timeline-site-external-icon" aria-hidden="true">
                        ↗
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Skills pills commented out for now
        {item.skills && item.skills.length > 0 && (
          <div className="timeline-skills-wrap">
            {item.skills.map((skill) => (
              <span key={skill} className="timeline-skill-pill">
                {skill}
              </span>
            ))}
          </div>
        )}
        */}
      </div>
    </article>
  );
}

