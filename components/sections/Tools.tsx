export default function Tools() {
  return (
    <section className="story-section right" id="sec-tools">
      <div className="story-text" data-side="right">

        {/* Zine metadata bar */}
        <div className="zine-meta fade-up d1">
          <span>Phase 01</span>
          <span className="zine-meta-dot" />
          <span>The Algorithm</span>
          <span className="zine-meta-dot" />
          <span>Tools &amp; Stack</span>
        </div>

        <h2>
          <span className="word-clip"><span className="word-clip-inner" style={{ transitionDelay: "120ms" }}>The</span></span>{" "}
          <span className="word-clip"><span className="word-clip-inner" style={{ transitionDelay: "220ms" }}>tools</span></span>{" "}
          <span className="word-clip"><span className="word-clip-inner" style={{ transitionDelay: "300ms" }}>that</span></span>{" "}
          <span className="word-clip"><span className="word-clip-inner scribble" style={{ transitionDelay: "380ms" }}>align</span></span>{" "}
          <span className="word-clip"><span className="word-clip-inner" style={{ transitionDelay: "460ms" }}>the layers.</span></span>
        </h2>

        <span className="zine-note fade-up d3">Split between visual architecture &amp; vibe coding</span>

        <div className="tools-list" style={{ marginTop: "1.2rem" }}>
          <div className="tools-row fade-left d4">
            <span className="tools-row-label">Design Stack</span>
            <span className="tools-row-dots" />
            <span className="tools-row-value">Figma · Illustrator · Photoshop</span>
          </div>
          <div className="tools-row fade-left d5">
            <span className="tools-row-label">Development</span>
            <span className="tools-row-dots" />
            <span className="tools-row-value">React / Next.js · Three.js</span>
          </div>
          <div className="tools-row fade-left d6">
            <span className="tools-row-label">Vibe Coding</span>
            <span className="tools-row-dots" />
            <span className="tools-row-value">Cursor · AI Prompting</span>
          </div>
        </div>
      </div>
    </section>
  );
}
