"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef, useState, type RefObject } from "react";

export interface JourneyRoadHandle {
  /** p in [0,1] — how far along the road the reader has actually traveled. */
  setProgress: (p: number) => void;
}

// The site's signature sparkle glyph (same path family as Doodles.tsx and
// the header masthead's "✦") — reused here as the traveler marker so the
// road ties back to the site's own visual signature instead of a generic dot.
const SPARKLE_D = "M12 2C12.3 7.5 16 10 22 12C16 14 12.3 16.5 12 22C11.7 16.5 8 14 2 12C8 10 11.7 7.5 12 2Z";

/**
 * The "career road": connects each journey card with a hand-drawn path that
 * fills in solid as the reader actually travels through the section — the
 * segment behind the traveler marker is bold ink (traveled), the segment
 * ahead stays faint and dashed (not yet reached). Waypoint dots fill in the
 * same way. This turns the road from a static decoration into a real
 * progress readout, driven by the same scroll progress both journey
 * variants already compute — fed in imperatively via `setProgress` (a ref
 * method, not a prop) so a 60fps scroll update never triggers a React
 * re-render.
 *
 * Positions are measured via offsetLeft/offsetWidth (layout-space, NOT
 * getBoundingClientRect) so they stay correct regardless of scroll position
 * (native variant) or transform (pinned variant's translateX). The base
 * path reveals via the ancestor `.in-view` class ScrollReveal.tsx already
 * adds — no separate observer needed.
 */
const JourneyRoad = forwardRef<JourneyRoadHandle, { contentRef: RefObject<HTMLElement>; count: number }>(
  function JourneyRoad({ contentRef, count }, ref) {
    const [dots, setDots] = useState<number[]>([]);
    const [width, setWidth] = useState(0);
    const pathRef = useRef<SVGPathElement>(null);
    const traveledRef = useRef<SVGPathElement>(null);
    const dotRefs = useRef<(SVGCircleElement | null)[]>([]);
    const markerRef = useRef<SVGPathElement>(null);
    const pathLen = useRef(0);

    useEffect(() => {
      function measure() {
        const content = contentRef.current;
        if (!content) return;
        const cards = Array.from(content.querySelectorAll<HTMLElement>(".journey-card"));
        if (!cards.length) return;
        setDots(cards.map((c) => c.offsetLeft + c.offsetWidth / 2));
        setWidth(content.scrollWidth);
      }
      measure();
      let resizeTimer: ReturnType<typeof setTimeout>;
      const onResize = () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(measure, 200);
      };
      window.addEventListener("resize", onResize);
      window.addEventListener("load", measure);
      return () => {
        window.removeEventListener("resize", onResize);
        window.removeEventListener("load", measure);
        clearTimeout(resizeTimer);
      };
    }, [contentRef, count]);

    useEffect(() => {
      pathLen.current = pathRef.current?.getTotalLength() ?? 0;
    }, [dots, width]);

    useImperativeHandle(
      ref,
      () => ({
        setProgress(p: number) {
          const progress = Math.max(0, Math.min(1, p));
          const len = pathLen.current;
          const path = pathRef.current;
          if (!path || !len) return;

          if (traveledRef.current) {
            traveledRef.current.style.strokeDasharray = `${len}`;
            traveledRef.current.style.strokeDashoffset = `${len * (1 - progress)}`;
          }
          const point = path.getPointAtLength(len * progress);
          if (markerRef.current) {
            markerRef.current.style.transform = `translate(${point.x - 12}px, ${point.y - 12}px)`;
          }
          dotRefs.current.forEach((dot, i) => {
            if (!dot) return;
            dot.classList.toggle("is-reached", dots[i] <= point.x + 1);
          });
        },
      }),
      [dots]
    );

    const midY = 20; // vertical center of the fixed-height road strip (see .journey-road-svg CSS)
    const d = dots.length
      ? `M${dots[0]},${midY} ` +
        dots
          .slice(1)
          .map((x, i) => {
            const prevX = dots[i];
            const midX = (prevX + x) / 2;
            return `Q${midX},${midY - 16} ${x},${midY}`;
          })
          .join(" ")
      : "";

    return (
      <svg className="journey-road-svg" style={{ width: width ? `${width}px` : "100%" }}>
        <path ref={pathRef} className="journey-road-path-ahead" d={d} />
        <path ref={traveledRef} className="journey-road-path-traveled" d={d} />
        {dots.map((x, i) => (
          <circle
            key={i}
            ref={(el) => { dotRefs.current[i] = el; }}
            className="journey-road-dot"
            cx={x}
            cy={midY}
            r={6}
          />
        ))}
        <path ref={markerRef} className="journey-road-marker" d={SPARKLE_D} />
      </svg>
    );
  }
);

export default JourneyRoad;
