export default function Cta() {
  return (
    <section className="story-section left" id="sec-cta">
      <div className="story-text" data-side="left">

        {/* Zine metadata bar */}
        <div className="zine-meta fade-up d1">
          <span>Phase 04</span>
          <span className="zine-meta-dot" />
          <span>The Final Move</span>
          <span className="zine-meta-dot" />
          <span>Let&apos;s Connect</span>
        </div>

        <h2>
          <span className="word-clip"><span className="word-clip-inner" style={{ transitionDelay: "100ms" }}>Let&apos;s</span></span>{" "}
          <span className="word-clip"><span className="word-clip-inner scribble" style={{ transitionDelay: "200ms" }}>solve</span></span>{" "}
          <span className="word-clip"><span className="word-clip-inner" style={{ transitionDelay: "300ms" }}>your</span></span>{" "}
          <span className="word-clip"><span className="word-clip-inner" style={{ transitionDelay: "400ms" }}>next</span></span>{" "}
          <span className="word-clip"><span className="word-clip-inner" style={{ transitionDelay: "500ms" }}>challenge.</span></span>
        </h2>

        <span className="zine-note fade-up d3">Always looking for the next puzzle worth solving</span>

        {/* Stamp block */}
        <div className="zine-stamp fade-up d4">
          <span className="zine-stamp-big">Get in touch</span>
          <span className="zine-stamp-small">hello@pratham.design · Open to work</span>
        </div>

        <a className="cta-button fade-up d5" href="mailto:hello@example.com">
          Drop me a line →
        </a>
      </div>
    </section>
  );
}
