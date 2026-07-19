interface Project {
  num: string;
  title: string;
  desc: string;
  role: string;
}

const PROJECTS: Project[] = [
  {
    num: "Story 01",
    title: "Zen Realestate Portal",
    desc: "Cinematic property discovery — scroll-linked 3D viewport with live CRM sync.",
    role: "UI/UX Design & GSAP Front-End Engineering",
  },
  {
    num: "Story 02",
    title: "HHG Tailored Automation",
    desc: "Premium industrial storytelling — dark grid layout with SVG micro-animations.",
    role: "Brand Strategy & Responsive Vibe Coding",
  },
  {
    num: "Story 03",
    title: "3D Rubik's Portfolio Engine",
    desc: "Interactive WebGL + Web Audio experience — this very site you're reading.",
    role: "Creative WebGL Coding & Web Audio Design",
  },
];

const DELAYS = ["d4", "d5", "d6"] as const;

export default function Projects() {
  return (
    <section className="story-section right tall" id="sec-projects">
      <div className="story-text" data-side="right">

        {/* Zine metadata bar */}
        <div className="zine-meta fade-up d1">
          <span>Phase 03</span>
          <span className="zine-meta-dot" />
          <span>Solved Challenges</span>
          <span className="zine-meta-dot" />
          <span>Selected Work</span>
        </div>

        <h2>
          <span className="word-clip"><span className="word-clip-inner" style={{ transitionDelay: "100ms" }}>Real</span></span>{" "}
          <span className="word-clip"><span className="word-clip-inner scribble" style={{ transitionDelay: "200ms" }}>constraints,</span></span>{" "}
          <span className="word-clip"><span className="word-clip-inner" style={{ transitionDelay: "300ms" }}>clean</span></span>{" "}
          <span className="word-clip"><span className="word-clip-inner" style={{ transitionDelay: "400ms" }}>solutions.</span></span>
        </h2>

        <div className="projects-list">
          {PROJECTS.map((proj, i) => (
            <article
              className={`project-entry fade-up ${DELAYS[i] ?? "d6"}`}
              key={proj.title}
            >
              <div className="project-entry-header">
                <span className="project-num">{proj.num}</span>
                <h3>{proj.title}</h3>
              </div>
              <p>{proj.desc}</p>
              <div style={{ marginTop: "0.4rem", fontSize: "0.82rem", color: "var(--muted)", fontFamily: "var(--font-caveat), cursive" }}>
                ✦ {proj.role}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
