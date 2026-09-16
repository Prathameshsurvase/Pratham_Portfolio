"use client";

import { useState } from "react";
import ResumeModal from "@/components/ui/ResumeModal";

export default function Header() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMobile = () => setMobileMenuOpen(false);

  return (
    <>
      <header className="site-header" id="site-header">
        <a href="#sec-hero" className="masthead-left" aria-label="Pratham Survase - Home">
          <span className="masthead-symbol">✦</span>
          <span className="masthead-name">Pratham Survase</span>
        </a>

        <div className="logo">UI/UX &amp; Product Design</div>

        <nav className={`desktop-nav ${mobileMenuOpen ? "is-open" : ""}`}>
          <a href="#sec-projects" onClick={closeMobile}>Work</a>
          <a href="#sec-experience" onClick={closeMobile}>Experience</a>
          <a href="#sec-tools" onClick={closeMobile}>Stack</a>
          <a href="#sec-cta" onClick={closeMobile}>Contact</a>
          <button
            type="button"
            className="header-resume-btn"
            onClick={() => {
              closeMobile();
              setResumeOpen(true);
            }}
          >
            Resume 📄
          </button>
        </nav>

        <button
          type="button"
          className="mobile-menu-toggle"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? "✕" : "☰"}
        </button>
      </header>

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}
