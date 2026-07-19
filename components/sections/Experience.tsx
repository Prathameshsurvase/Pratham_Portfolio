"use client";

interface ExperienceRow {
  role: string;
  company: string;
  meta: string;
  bullets: string[];
}

const EXPERIENCE: ExperienceRow[] = [
  {
    role: "Lead UI/UX & Graphic Designer",
    company: "Z Ventures Pvt Ltd",
    meta: "2025 — Present",
    bullets: [
      "Led design architecture and component systems for desktop and mobile.",
      "Vibe-coded custom interactive WebGL elements, elevating conversion rates.",
    ],
  },
  {
    role: "UI/UX & Brand Designer",
    company: "PixelCraft Studio",
    meta: "2023 — 2025",
    bullets: [
      "Designed wireframes, visual systems, and user flows for web portals.",
      "Established full brand identities and style guides for early-stage startups.",
    ],
  },
  {
    role: "Freelance Designer & Vibe Coder",
    company: "Self-Employed",
    meta: "2022 — 2023",
    bullets: [
      "Designed custom logotypes, editorial templates, and brand collateral.",
      "Vibe-coded responsive landing pages using Next.js and AI prompting.",
    ],
  },
];

const DELAYS = ["d3", "d4", "d5"] as const;

export default function Experience() {
  return (
    <section className="story-section left" id="sec-experience">
      <div className="story-text" data-side="left" style={{ maxWidth: "560px" }}>

        {/* Zine metadata bar */}
        <div className="zine-meta fade-up d1">
          <span>Phase 02</span>
          <span className="zine-meta-dot" />
          <span>The Journey</span>
          <span className="zine-meta-dot" />
          <span>3.5 Years</span>
        </div>

        <h2>
          <span className="word-clip"><span className="word-clip-inner" style={{ transitionDelay: "100ms" }}>3.5 years</span></span>{" "}
          <span className="word-clip"><span className="word-clip-inner" style={{ transitionDelay: "220ms" }}>of</span></span>{" "}
          <span className="word-clip"><span className="word-clip-inner scribble" style={{ transitionDelay: "340ms" }}>systematic</span></span>{" "}
          <span className="word-clip"><span className="word-clip-inner" style={{ transitionDelay: "460ms" }}>solving.</span></span>
        </h2>

        <div style={{ display: "flex", flexDirection: "column", gap: 0, marginTop: "1.4rem" }}>
          {EXPERIENCE.map((row, i) => (
            <div
              key={row.company}
              className={`fade-up ${DELAYS[i] ?? "d5"}`}
              style={{
                paddingTop: i === 0 ? 0 : "1.2rem",
                paddingBottom: "1.2rem",
                borderBottom: "1px solid var(--line)",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "0.1rem" }}>
                <span style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "0.88rem", color: "var(--muted)", fontWeight: 600 }}>
                  {row.company}
                </span>
                <span style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "0.8rem", color: "var(--muted)" }}>
                  {row.meta}
                </span>
              </div>
              <div style={{ fontFamily: "var(--font-playfair), Georgia, serif", fontSize: "1rem", fontWeight: 700, fontStyle: "italic", color: "var(--ink)", marginBottom: "0.6rem" }}>
                {row.role}
              </div>
              <ul className="timeline-bullets">
                {row.bullets.map((b, idx) => (
                  <li key={idx}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
