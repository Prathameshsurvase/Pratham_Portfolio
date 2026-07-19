"use client";
import { useEffect } from "react";

/**
 * Mounts once. Watches every .story-section — when it enters the
 * viewport, adds .in-view so CSS transitions on children fire.
 * Deliberately does NOT touch .story-text (cube engine owns that).
 */
export default function ScrollReveal() {
  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>(".story-section")
    );

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            // keep class after leaving so re-scroll looks clean
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -80px 0px" }
    );

    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  return null;
}
