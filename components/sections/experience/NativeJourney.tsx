"use client";

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { JOURNEY } from "./data";
import JourneyCard from "./JourneyCard";
import JourneyRoad, { type JourneyRoadHandle } from "./JourneyRoad";

/**
 * Native horizontal scroll track for the career journey. Used directly as
 * PinnedJourney's reduced-motion/narrow-viewport fallback. Trackpad swipe /
 * touch work for free via overflow-x:auto; drag-to-scroll covers desktop
 * mouse users; the nav buttons + mile-marker ticks make it fully
 * keyboard/click operable too. Never hijacks the page's vertical scroll.
 */
export default function NativeJourney() {
  const trackRef = useRef<HTMLDivElement>(null);
  const roadRef = useRef<JourneyRoadHandle>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const drag = useRef({ dragging: false, startX: 0, startScroll: 0 });

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    // Whichever card's center is closest to the track's visible center is
    // "active" — deterministic, unlike threshold-based IntersectionObserver
    // entries, which can report multiple cards simultaneously near the edges
    // (e.g. the last card mostly visible right alongside the first).
    function updateActive() {
      if (!track) return;
      const cards = Array.from(track.querySelectorAll<HTMLElement>(".journey-card"));
      if (!cards.length) return;
      const viewCenter = track.scrollLeft + track.clientWidth / 2;
      let closest = 0;
      let closestDist = Infinity;
      cards.forEach((c, i) => {
        const cardCenter = c.offsetLeft + c.offsetWidth / 2;
        const dist = Math.abs(cardCenter - viewCenter);
        if (dist < closestDist) {
          closestDist = dist;
          closest = i;
        }
      });
      setActiveIndex(closest);

      const maxScroll = track.scrollWidth - track.clientWidth;
      roadRef.current?.setProgress(maxScroll > 0 ? track.scrollLeft / maxScroll : 0);
    }

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        updateActive();
        ticking = false;
      });
    };
    updateActive();
    track.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      track.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  function goTo(index: number) {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(JOURNEY.length - 1, index));
    const card = track.querySelectorAll<HTMLElement>(".journey-card")[clamped];
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    card?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", inline: "center", block: "nearest" });
  }

  function onPointerDown(e: ReactPointerEvent<HTMLDivElement>) {
    const track = trackRef.current;
    if (!track) return;
    drag.current = { dragging: true, startX: e.clientX, startScroll: track.scrollLeft };
    track.setPointerCapture(e.pointerId);
  }
  function onPointerMove(e: ReactPointerEvent<HTMLDivElement>) {
    const track = trackRef.current;
    if (!track || !drag.current.dragging) return;
    track.scrollLeft = drag.current.startScroll - (e.clientX - drag.current.startX);
  }
  function onPointerUp(e: ReactPointerEvent<HTMLDivElement>) {
    drag.current.dragging = false;
    trackRef.current?.releasePointerCapture(e.pointerId);
  }

  return (
    <div className="journey-variant">
      <div
        className="journey-track"
        ref={trackRef}
        role="region"
        aria-label="Career journey"
        tabIndex={0}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
      >
        <JourneyRoad ref={roadRef} contentRef={trackRef} count={JOURNEY.length} />
        {JOURNEY.map((item, i) => (
          <JourneyCard key={item.stop} item={item} index={i} />
        ))}
      </div>
      <div className="journey-controls">
        <button
          type="button"
          className="journey-nav-btn"
          aria-label="Previous stop"
          onClick={() => goTo(activeIndex - 1)}
          disabled={activeIndex === 0}
        >
          ←
        </button>
        <div className="journey-ticks">
          {JOURNEY.map((item, i) => (
            <button
              key={item.stop}
              type="button"
              className={`journey-tick ${i === activeIndex ? "on" : ""}`}
              aria-label={`Go to ${item.company}`}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
        <button
          type="button"
          className="journey-nav-btn"
          aria-label="Next stop"
          onClick={() => goTo(activeIndex + 1)}
          disabled={activeIndex === JOURNEY.length - 1}
        >
          →
        </button>
      </div>
    </div>
  );
}
