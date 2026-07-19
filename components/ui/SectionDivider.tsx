"use client";
import { useEffect, useRef } from "react";

interface Props {
  num: string;      // "I", "II", "III"
  label: string;    // "The Algorithm"
  note: string;     // "Phase 01 — Tools & Stack"
}

export default function SectionDivider({ num, label, note }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) el.classList.add("in-view"); },
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div className="chapter-divider" ref={ref}>
      {/* Giant ghost numeral — watermark in the background */}
      <span className="chapter-ghost" aria-hidden="true">{num}</span>

      <div className="chapter-inner">
        {/* Top ink rule */}
        <div className="chapter-rule" />

        {/* Meta row */}
        <div className="chapter-meta">
          <span className="chapter-eyebrow">{note}</span>
          <span className="chapter-note stamp-in">✦</span>
        </div>

        {/* Big italic chapter label — word-clip reveal */}
        <div className="chapter-label">
          {label.split(" ").map((word, i) => (
            <span key={i} className="word-clip" style={{ marginRight: "0.35em" }}>
              <span
                className="word-clip-inner"
                style={{ transitionDelay: `${180 + i * 100}ms` }}
              >
                {word}
              </span>
            </span>
          ))}
        </div>

        {/* Bottom ink rule */}
        <div className="chapter-rule" style={{ transitionDelay: "0.35s" }} />
      </div>
    </div>
  );
}
