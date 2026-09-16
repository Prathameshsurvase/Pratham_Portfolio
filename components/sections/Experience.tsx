import PinnedJourney from "./experience/PinnedJourney";

export default function Experience() {
  return (
    <section className="story-section left" id="sec-experience">
      <div className="story-text" data-side="left">
        <h2>
          <span className="word-clip"><span className="word-clip-inner" style={{ transitionDelay: "100ms" }}>3.5 years</span></span>{" "}
          <span className="word-clip"><span className="word-clip-inner" style={{ transitionDelay: "220ms" }}>of</span></span>{" "}
          <span className="word-clip text-gradient-electric"><span className="word-clip-inner" style={{ transitionDelay: "340ms" }}>product</span></span>{" "}
          <span className="word-clip text-gradient-neon"><span className="word-clip-inner" style={{ transitionDelay: "460ms" }}>craft &amp; engineering.</span></span>
        </h2>

        <span className="zine-note fade-up d3">
          Chronological track record &amp; academic foundation: from B.Tech Computer Science to senior enterprise product design systems.
        </span>

        {/* Vertical Career Roadmap Timeline */}
        <PinnedJourney />
      </div>
    </section>
  );
}

