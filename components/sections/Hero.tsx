"use client";

import { LinkedInIcon, GitHubIcon, EmailIcon, BehanceIcon } from "@/components/ui/SocialIcons";
import { CONTACT_EMAIL, SOCIAL_LINKS, CANDIDATE_LOCATION } from "@/lib/content";

function W({ children, delay, className }: { children: string; delay: number; className?: string }) {
  return (
    <span className={`word-clip ${className ?? ""}`}>
      <span className="word-clip-inner" style={{ transitionDelay: `${delay}ms` }}>
        {children}
      </span>
    </span>
  );
}

export default function Hero() {
  return (
    <section className="story-section left" id="sec-hero">
      <div className="story-text" data-side="left">

        {/* Zine metadata bar */}
        <div className="zine-meta fade-up d1">
          <span>2026</span>
          <span className="zine-meta-dot" />
          <span>@prathameshsurvase31</span>
          <span className="zine-meta-dot" />
          <span>{CANDIDATE_LOCATION}</span>
        </div>

        {/* Headline with Electric Blue & Neon Green Accents */}
        <h1 className="hero-h1">
          <W delay={80}>I</W>{" "}
          <W delay={140}>take</W>{" "}
          <W delay={200}>messy,</W>{" "}
          <W delay={280} className="text-gradient-electric">broken</W>{" "}
          <W delay={360} className="text-gradient-electric">ideas</W>{" "}
          <W delay={440}>and</W>{" "}
          <W delay={520} className="text-gradient-neon">make</W>{" "}
          <W delay={600} className="text-gradient-neon">them</W>{" "}
          <W delay={680} className="text-gradient-neon">click.</W>
        </h1>

        {/* Annotation note */}
        <span className="zine-note fade-up d3">UI/UX &amp; Product Designer</span>

        {/* Subtext description */}
        <p className="hero-subtext fade-up d3" style={{ color: "#475569", fontSize: "0.98rem", lineHeight: 1.6, margin: "0.8rem 0 1.2rem", maxWidth: "520px" }}>
          Good design shouldn&apos;t feel like hard work. I turn complicated ideas into intuitive, beautiful products that people actually enjoy using every day.
        </p>

        {/* Glass Status Stamp */}
        <div className="zine-stamp fade-up d4">
          <span className="zine-stamp-big">
            <span className="zine-stamp-live-dot" aria-hidden="true" />
            3.5 Years
          </span>
          <span className="zine-stamp-small">turning chaos into order · Product UI/UX · India</span>
        </div>

        {/* CTA */}
        <div className="hero-row fade-up d5" style={{ marginTop: "1.4rem" }}>
          <a className="cta-button" href="#sec-projects">See the work ↓</a>
          <div className="social-row">
            <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LinkedInIcon /></a>
            <a href={SOCIAL_LINKS.behance} target="_blank" rel="noopener noreferrer" aria-label="Behance"><BehanceIcon /></a>
            <a href={SOCIAL_LINKS.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><GitHubIcon /></a>
            <a href={`mailto:${CONTACT_EMAIL}`} aria-label="Email"><EmailIcon /></a>
          </div>
        </div>

      </div>
    </section>
  );
}
