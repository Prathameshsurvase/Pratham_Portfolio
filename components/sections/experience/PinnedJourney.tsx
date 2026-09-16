"use client";

import { JOURNEY } from "./data";
import JourneyCard from "./JourneyCard";

export default function PinnedJourney() {
  return (
    <div className="experience-timeline-container">
      <div className="experience-timeline-track">
        {JOURNEY.map((item, i) => (
          <JourneyCard key={item.company + item.meta} item={item} index={i} />
        ))}
      </div>
    </div>
  );
}

