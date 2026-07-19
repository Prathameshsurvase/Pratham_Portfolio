"use client";

import { LinkedInIcon, GitHubIcon, EmailIcon } from "@/components/ui/SocialIcons";

function W({ children, delay }: { children: string; delay: number }) {
  return (
    <span className="word-clip">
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
          <span>@pratham.survase</span>
          <span className="zine-meta-dot" />
          <span>Pune, IN</span>
        </div>

        {/* Headline */}
        <h1 className="hero-h1">
          <W delay={80}>Every</W>{" "}
          <W delay={180}>design</W>{" "}
          <W delay={280}>is</W>{" "}
          <W delay={360}>a</W>{" "}
          <span className="word-clip">
            <span className="word-clip-inner scribble" style={{ transitionDelay: "460ms" }}>
              puzzle
            </span>
          </span>{" "}
          <W delay={560}>to</W>{" "}
          <W delay={640}>solve.</W>
        </h1>

        {/* Annotation note */}
        <span className="zine-note fade-up d3">UI/UX Designer &amp; Vibe Coder</span>

        {/* Rubber stamp */}
        <div className="zine-stamp fade-up d4">
          <span className="zine-stamp-big">3.5 Years</span>
          <span className="zine-stamp-small">of deliberate craft · Pune</span>
        </div>

        {/* CTA */}
        <div className="hero-row fade-up d5" style={{ marginTop: "1.4rem" }}>
          <a className="cta-button" href="#sec-projects">See the work ↓</a>
          <div className="social-row">
            <a href="#" aria-label="LinkedIn"><LinkedInIcon /></a>
            <a href="#" aria-label="GitHub"><GitHubIcon /></a>
            <a href="mailto:hello@example.com" aria-label="Email"><EmailIcon /></a>
          </div>
        </div>

      </div>
    </section>
  );
}
