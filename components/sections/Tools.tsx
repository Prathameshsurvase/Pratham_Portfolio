export default function Tools() {
  return (
    <section className="story-section right" id="sec-tools">
      <div className="story-text" data-side="right">

        <h2>
          <span className="word-clip"><span className="word-clip-inner" style={{ transitionDelay: "120ms" }}>Core</span></span>{" "}
          <span className="word-clip"><span className="word-clip-inner" style={{ transitionDelay: "220ms" }}>tech</span></span>{" "}
          <span className="word-clip"><span className="word-clip-inner" style={{ transitionDelay: "300ms" }}>stack,</span></span>{" "}
          <span className="word-clip"><span className="word-clip-inner" style={{ transitionDelay: "380ms" }}>systems</span></span>{" "}
          <span className="word-clip text-gradient-neon"><span className="word-clip-inner" style={{ transitionDelay: "460ms" }}>&amp; AI workflows.</span></span>
        </h2>

        <span className="zine-note fade-up d3">Synthesizing modern design systems &amp; AI-assisted engineering</span>

        <div className="tools-list" style={{ marginTop: "1.2rem" }}>
          <div className="tools-row fade-left d4">
            <span className="tools-row-label">UI/UX Design</span>
            <span className="tools-row-dots" />
            <span className="tools-row-value">Figma · Illustrator · Photoshop · Canva</span>
          </div>
          <div className="tools-row fade-left d5">
            <span className="tools-row-label">Web &amp; No-Code</span>
            <span className="tools-row-dots" />
            <span className="tools-row-value">Framer · Webflow · Duda (Shazame)</span>
          </div>
          <div className="tools-row fade-left d6">
            <span className="tools-row-label">Front-End Code</span>
            <span className="tools-row-dots" />
            <span className="tools-row-value">React JS · Next JS · JavaScript · Three.js</span>
          </div>
          <div className="tools-row fade-left d7">
            <span className="tools-row-label">AI &amp; Vibe Coding</span>
            <span className="tools-row-dots" />
            <span className="tools-row-value">Antigravity · Claude Code · Cursor · Gemini</span>
          </div>
          <div className="tools-row fade-left d8">
            <span className="tools-row-label">APIs &amp; Cloud</span>
            <span className="tools-row-dots" />
            <span className="tools-row-value">WhatsApp Cloud API · Cloudflare · CRM APIs</span>
          </div>
        </div>
      </div>
    </section>
  );
}
