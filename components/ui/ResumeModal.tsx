"use client";

import { useEffect } from "react";
import { CONTACT_EMAIL, CONTACT_PHONE, CANDIDATE_LOCATION, RESUME_PDF_PATH, SOCIAL_LINKS } from "@/lib/content";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="resume-modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="resume-modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="resume-modal-header">
          <div>
            <span className="resume-tag">Official Curriculum Vitae · 2026</span>
            <h2 className="resume-name">Pratham Survase</h2>
            <p className="resume-title">UI/UX Designer &amp; Creative Technologist</p>
            <div className="resume-contact-bar">
              <span>{CANDIDATE_LOCATION}</span>
              <span>·</span>
              <a href={`tel:${CONTACT_PHONE.replace(/\s+/g, '')}`}>{CONTACT_PHONE}</a>
              <span>·</span>
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              <span>·</span>
              <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
              <span>·</span>
              <a href={SOCIAL_LINKS.behance} target="_blank" rel="noopener noreferrer">Behance ↗</a>
              <span>·</span>
              <a href={SOCIAL_LINKS.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            </div>
          </div>
          <button className="resume-close-btn" onClick={onClose} aria-label="Close modal">
            ✕
          </button>
        </div>

        <div className="resume-modal-body">
          {/* Awards Banner */}
          <div style={{ background: "rgba(26, 18, 8, 0.03)", border: "1px solid rgba(26, 18, 8, 0.12)", borderRadius: "6px", padding: "10px 14px", marginBottom: "20px" }}>
            <span style={{ fontFamily: "var(--font-plex-mono), monospace", fontSize: "0.78rem", color: "var(--accent)", fontWeight: 700, textTransform: "uppercase" }}>✦ Award</span>
            <div style={{ fontWeight: 700, fontSize: "0.95rem", marginTop: "2px", color: "var(--ink)" }}>Best Performer Award — Vtech Solutions</div>
            <div style={{ fontSize: "0.85rem", color: "var(--muted)", marginTop: "2px" }}>Awarded for revamping the old vTech healthcare website within a rapid one-week timeframe.</div>
          </div>

          {/* Professional Experience */}
          <section className="resume-section">
            <h3 className="resume-section-title">Professional Experience</h3>

            {/* 1. INFOTEK Solutions */}
            <div className="resume-job">
              <div className="resume-job-head">
                <div>
                  <strong>UI/UX Designer</strong>
                  <div className="resume-company">INFOTEK Solutions · Vadodara, India (On-site)</div>
                </div>
                <span className="resume-dates">Jun 2025 — Present</span>
              </div>
              <ul className="resume-bullets">
                <li>Designed and delivered end-to-end UI/UX for 9+ client platforms across real estate, logistics, manufacturing, travel, automotive, and ed-tech verticals spanning desktop and mobile platforms.</li>
                <li>Developed and maintained live websites with full responsiveness, resolving cross-device UI glitches, animation issues, and layout inconsistencies.</li>
                <li>Collaborated with developers to integrate third-party APIs (WhatsApp Cloud API, Cloudflare, CRM APIs) into production websites.</li>
                <li>Designed marketing collaterals — brochures, social media carousels, flyers, and presentation decks — aligned with brand guidelines.</li>
                <li>Applied AI-assisted design-to-code workflows (“vibe coding”) using Figma, Claude, and Antigravity to accelerate prototyping and developer handoff.</li>
                <li>Conducted UI brainstorming sessions and ideated design and marketing strategies for client brands, incorporating feedback from senior stakeholders.</li>
              </ul>
            </div>

            {/* 2. IMS Group */}
            <div className="resume-job">
              <div className="resume-job-head">
                <div>
                  <strong>Web Designer</strong>
                  <div className="resume-company">IMS Group · Ahmedabad, India</div>
                </div>
                <span className="resume-dates">Aug 2024 — Jun 2025</span>
              </div>
              <ul className="resume-bullets">
                <li>Utilized Duda (Shazame), Webflow, and framework tools to create visually appealing and functional websites, focusing on no-code development platforms.</li>
                <li>Designed and developed an online portfolio for IMS Group aligning with brand identity and corporate objectives.</li>
                <li>Ensured responsive and user-friendly website designs compatible across multiple devices and browsers, reducing development time and technical complexity.</li>
              </ul>
            </div>

            {/* 3. BMBC Foundation */}
            <div className="resume-job">
              <div className="resume-job-head">
                <div>
                  <strong>UI/UX Designer</strong>
                  <div className="resume-company">BMBC Foundation · Remote</div>
                </div>
                <span className="resume-dates">Apr 2024 — Jul 2024</span>
              </div>
              <ul className="resume-bullets">
                <li>Collaborated with US-based clients to create engaging and functional designs, including dashboards and website revamps, aligning with client objectives and brand guidelines.</li>
                <li>Spearheaded website redesign and optimization, focusing on improved user experience, visual appeal, and modern web standards.</li>
              </ul>
            </div>

            {/* 4. Vtech Solutions */}
            <div className="resume-job">
              <div className="resume-job-head">
                <div>
                  <strong>UI/UX Designer</strong>
                  <div className="resume-company">Vtech Solutions · Vadodara, India</div>
                </div>
                <span className="resume-dates">Oct 2023 — Mar 2024</span>
              </div>
              <ul className="resume-bullets">
                <li>Participated in the redesign process of an e-commerce website, contributing to a 25% increase in conversion rates.</li>
                <li>Enhanced visual appeal and usability of university landing pages, resulting in a 30% decrease in bounce rates and a 20% increase in user engagement.</li>
                <li>Partnered on university internal projects, designing interfaces for student portals and administrative tools, resulting in a 40% decrease in user complaints.</li>
                <li>Overhauled company websites leading to a 50% decrease in page load times and a 15% increase in user satisfaction.</li>
                <li>Led web app designs for a company subcompany, resulting in a 25% improvement in user workflow efficiency and a 20% increase in task completion rates.</li>
              </ul>
            </div>

            {/* 5. CH Developers */}
            <div className="resume-job">
              <div className="resume-job-head">
                <div>
                  <strong>UI/UX Intern</strong>
                  <div className="resume-company">CH Developers · Remote</div>
                </div>
                <span className="resume-dates">Apr 2023 — Oct 2023</span>
              </div>
              <ul className="resume-bullets">
                <li>Designed the user interface for Crypsii, a crypto news platform mobile application, ensuring intuitive navigation and engaging content presentation.</li>
                <li>Developed mobile and web application designs for FarmClub, a plant-based e-commerce platform, emphasizing a clean, user-friendly interface.</li>
              </ul>
            </div>
          </section>

          {/* Education */}
          <section className="resume-section">
            <h3 className="resume-section-title">Education</h3>
            <div className="resume-job">
              <div className="resume-job-head">
                <div>
                  <strong>Bachelor of Technology (B.Tech) — Computer Science Engineering</strong>
                  <div className="resume-company">Parul Institute of Technology · Vadodara, India</div>
                </div>
                <span className="resume-dates">Apr 2019 — Apr 2023</span>
              </div>
            </div>
          </section>

          {/* Skills Breakdown */}
          <section className="resume-section">
            <h3 className="resume-section-title">Skills &amp; Technologies</h3>
            <div className="resume-skills-grid">
              <div className="resume-skill-cat">
                <strong>Design Stack:</strong>
                <span>Figma · Illustrator · Photoshop · Canva · Figma Make · Webflow · Framer · Duda (Shazame)</span>
              </div>
              <div className="resume-skill-cat">
                <strong>AI &amp; Vibe Coding:</strong>
                <span>Antigravity · Claude Code · Cursor · Google AI Studio · Magnific AI · ChatGPT · Claude · DeepSeek · Gemini · Higgsfield · Lovable · Replit</span>
              </div>
              <div className="resume-skill-cat">
                <strong>Development &amp; Web:</strong>
                <span>HTML · CSS · JavaScript · React JS · Next JS · Three.js · Hostinger (Server Management &amp; Website Maintenance)</span>
              </div>
              <div className="resume-skill-cat">
                <strong>Core Disciplines:</strong>
                <span>User Interface (UI) Design · User Experience (UX) Design · Wireframing &amp; Prototyping · Responsive Design Principles · API Integration (WhatsApp Cloud API, Cloudflare, CRM APIs)</span>
              </div>
            </div>
          </section>
        </div>

        <div className="resume-modal-footer">
          <a
            href={RESUME_PDF_PATH}
            target="_blank"
            rel="noopener noreferrer"
            download="Pratham_Survase_Resume.pdf"
            className="resume-btn primary"
          >
            Download Official Resume PDF ↓
          </a>
          <a
            href={`mailto:${CONTACT_EMAIL}?subject=Job%20Opportunity%20-%20UI/UX%20Design%20Role`}
            className="resume-btn secondary"
          >
            Email Candidate →
          </a>
        </div>
      </div>
    </div>
  );
}
