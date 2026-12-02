"use client";

import { useState } from "react";
import { journey } from "@/lib/data";

export default function Journey() {
  const [index, setIndex] = useState(journey.length - 2);
  return (
    <section id="journey">
      <h2 className="title">My Journey</h2>
      <p className="sub mono">&gt; pick a stop on the route</p>
      <div className="journey" role="tablist" aria-label="Journey milestones">
        {journey.map(([label], i) => (
          <button
            key={label}
            type="button"
            role="tab"
            aria-selected={index === i}
            className={`stop${index === i ? " on" : ""}`}
            onClick={() => setIndex(i)}
          >
            <i />
            <span>{label}</span>
          </button>
        ))}
      </div>
      <p className="desc mono card glass" aria-live="polite">
        &gt; {journey[index][0]}: {journey[index][1]}
      </p>
    </section>
  );
}
