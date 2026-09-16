import { CONTACT_EMAIL, CONTACT_PHONE, CANDIDATE_LOCATION, RESUME_PDF_PATH, SOCIAL_LINKS } from "@/lib/content";
import { LinkedInIcon, GitHubIcon, EmailIcon, BehanceIcon } from "@/components/ui/SocialIcons";

export default function Cta() {
  return (
    <section className="story-section left" id="sec-cta">
      <div className="story-text" data-side="left">

        <h2>
          <span className="word-clip"><span className="word-clip-inner" style={{ transitionDelay: "100ms" }}>Let&apos;s</span></span>{" "}
          <span className="word-clip"><span className="word-clip-inner" style={{ transitionDelay: "200ms" }}>build</span></span>{" "}
          <span className="word-clip"><span className="word-clip-inner" style={{ transitionDelay: "300ms" }}>something</span></span>{" "}
          <span className="word-clip text-gradient-electric"><span className="word-clip-inner" style={{ transitionDelay: "400ms" }}>exceptional</span></span>{" "}
          <span className="word-clip text-gradient-neon"><span className="word-clip-inner" style={{ transitionDelay: "500ms" }}>together.</span></span>
        </h2>

        <span className="zine-note fade-up d3">Available for UI/UX Design &amp; Creative Technology Roles</span>

        {/* Stamp block with live neon pulse dot */}
        <div className="zine-stamp fade-up d4">
          <span className="zine-stamp-big">
            <span className="zine-stamp-live-dot" aria-hidden="true" />
            Available for Hire
          </span>
          <span className="zine-stamp-small">{CONTACT_EMAIL} · {CONTACT_PHONE} · {CANDIDATE_LOCATION}</span>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "14px", alignItems: "center", marginTop: "1.2rem" }}>
          <a className="cta-button fade-up d5" href={`mailto:${CONTACT_EMAIL}`}>
            Drop me an email →
          </a>
          <a
            className="cta-button-secondary fade-up d6"
            href={RESUME_PDF_PATH}
            target="_blank"
            rel="noopener noreferrer"
            download="Pratham_Survase_Resume.pdf"
          >
            Download Resume PDF ↓
          </a>
        </div>

        <div className="social-row fade-up d7" style={{ marginTop: "1.2rem" }}>
          <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LinkedInIcon /></a>
          <a href={SOCIAL_LINKS.behance} target="_blank" rel="noopener noreferrer" aria-label="Behance"><BehanceIcon /></a>
          <a href={SOCIAL_LINKS.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><GitHubIcon /></a>
          <a href={`mailto:${CONTACT_EMAIL}`} aria-label="Email"><EmailIcon /></a>
        </div>
      </div>
    </section>
  );
}
