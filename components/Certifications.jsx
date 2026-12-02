"use client";

import { useCallback, useState } from "react";
import { certifications } from "@/lib/data";
import Lightbox from "./Lightbox";

const filters = [
  ["All", "All"],
  ["Achievement", "Achievements"],
  ["Certification", "Certifications"],
];
const noop = () => {};

export default function Certifications() {
  const [filter, setFilter] = useState("All");
  const [lightbox, setLightbox] = useState(null);
  const visible = certifications.filter((c) => filter === "All" || c.type === filter);
  const close = useCallback(() => setLightbox(null), []);

  return (
    <section id="certifications">
      <h2 className="title">Certifications &amp; Achievements</h2>
      <div className="tabs" role="tablist" aria-label="Filter certifications and achievements">
        {filters.map(([key, label]) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={filter === key}
            className={`tab${filter === key ? " on" : ""}`}
            onClick={() => setFilter(key)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="certs">
        {visible.map((c) => (
          <div
            key={c.title + c.detail}
            className={`card glass cert${c.type === "Achievement" ? " award" : ""}`}
          >
            {c.images && (
              <div className={`cert-media${c.images.length > 1 ? " two" : ""}`}>
                {c.images.map(([src, alt], i) => (
                  <button
                    key={src}
                    type="button"
                    className="cert-shot"
                    onClick={() =>
                      setLightbox({ id: Date.now(), shots: c.images, index: i, sync: noop })
                    }
                    aria-label={`Open ${alt} full screen`}
                  >
                    <img src={src || "/placeholder.svg"} alt={alt} loading="lazy" decoding="async" />
                  </button>
                ))}
              </div>
            )}
            <p className="mono tag">
              {c.type === "Achievement" ? "★ Achievement" : "✓ Certification"}
            </p>
            <h3>{c.title}</h3>
            <p>{c.detail}</p>
          </div>
        ))}
      </div>
      {lightbox && <Lightbox key={lightbox.id} state={lightbox} onClose={close} />}
    </section>
  );
}
