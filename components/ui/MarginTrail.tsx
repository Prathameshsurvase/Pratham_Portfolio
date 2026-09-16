"use client";

import { useEffect, useRef } from "react";
import { getScrollProgress } from "@/lib/cube/journey";
import { Shape, type DoodleShape } from "./Doodles";

/**
 * "The Editor's Margin Line" — a hand-inked reading trail down the page
 * margin that draws itself in sync with scroll (stroke-dashoffset driven by
 * a --scroll-p custom property), with a small stamp mark at each chapter
 * divider. Reframes the generic scroll-progress-bar as an in-universe
 * object — the editor annotating your reading — reusing the site's existing
 * stamp-arrive keyframe and doodle vocabulary rather than a new visual
 * language. Purely decorative: aria-hidden, pointer-events: none throughout.
 */

const CHAPTER_MARK_SHAPES: DoodleShape[] = ["sparkle", "asterisk", "star", "tick"];

function buildWobblePath(height: number): string {
  if (height <= 0) return "M6,0";
  const step = 260; // px between wobble control points
  const amp = 5; // horizontal wobble amplitude
  let d = "M6,0";
  let y = 0;
  let side = 1;
  while (y < height) {
    const nextY = Math.min(height, y + step);
    const midY = (y + nextY) / 2;
    const x = 6 + side * amp;
    d += ` Q${x.toFixed(1)},${midY.toFixed(1)} 6,${nextY.toFixed(1)}`;
    y = nextY;
    side *= -1;
  }
  return d;
}

export default function MarginTrail() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const markRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    function measure() {
      const wrap = wrapRef.current;
      const path = pathRef.current;
      if (!wrap || !path) return;
      const main = document.getElementById("main-content");
      const height = main ? main.clientHeight : (wrap.clientHeight || 0);
      path.setAttribute("d", buildWobblePath(height));

      const dividers = Array.from(document.querySelectorAll<HTMLElement>(".chapter-divider"));
      dividers.forEach((el, i) => {
        const mark = markRefs.current[i];
        if (!mark) return;
        const rect = el.getBoundingClientRect();
        const top = rect.top + window.scrollY + rect.height / 2;
        mark.style.top = `${top}px`;
        mark.style.display = "block";
      });
    }
    measure();

    const mainEl = document.getElementById("main-content");
    const ro = mainEl && typeof ResizeObserver !== "undefined" ? new ResizeObserver(() => measure()) : null;
    if (mainEl && ro) ro.observe(mainEl);

    let resizeTimer: ReturnType<typeof setTimeout>;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(measure, 200);
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("load", measure);

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        wrapRef.current?.style.setProperty("--scroll-p", String(getScrollProgress()));
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const dividers = Array.from(document.querySelectorAll<HTMLElement>(".chapter-divider"));
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const idx = dividers.indexOf(entry.target as HTMLElement);
          if (idx >= 0) markRefs.current[idx]?.classList.add("is-stamped");
        });
      },
      { threshold: 0.3 }
    );
    dividers.forEach((el) => obs.observe(el));

    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("load", measure);
      window.removeEventListener("scroll", onScroll);
      clearTimeout(resizeTimer);
      obs.disconnect();
      ro?.disconnect();
    };
  }, []);

  return (
    <div className="margin-trail" ref={wrapRef} aria-hidden="true">
      <svg className="margin-trail-svg">
        <path ref={pathRef} className="margin-trail-path" pathLength={100} d="M6,0" />
      </svg>
      {CHAPTER_MARK_SHAPES.map((shape, i) => (
        <div
          key={shape}
          className="margin-stamp"
          ref={(el) => { markRefs.current[i] = el; }}
        >
          <div className="margin-stamp-glyph">
            <Shape shape={shape} size={22} fill="rgba(26, 18, 8, 0.45)" />
          </div>
        </div>
      ))}
    </div>
  );
}
