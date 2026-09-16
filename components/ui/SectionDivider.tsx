"use client";
import { useEffect, useRef } from "react";

interface Props {
  num: string;      // "01", "02", "03", "04"
  label: string;    // "Featured Work", "Career Journey", etc.
  note: string;     // "Phase 01 — Solved Challenges", etc.
}

export default function SectionDivider({ num, label, note }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) el.classList.add("in-view"); },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div className="modern-divider" ref={ref}>
      <div className="modern-divider-line" />
      <div className="modern-divider-center">
        <span className="modern-divider-chip">
          <span className="chip-dot" />
          {note}
        </span>
        <h3 className="modern-divider-title">{label}</h3>
      </div>
      <div className="modern-divider-line" />
    </div>
  );
}

