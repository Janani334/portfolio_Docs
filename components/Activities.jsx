"use client";

import { useCallback, useState } from "react";
import { activities } from "@/lib/data";
import Lightbox from "./Lightbox";

const noop = () => {};

export default function Activities() {
  const [lightbox, setLightbox] = useState(null);
  const close = useCallback(() => setLightbox(null), []);
  return (
    <section id="activities">
      <h2 className="title">Activities &amp; Performances</h2>
      <div className="activities">
        {activities.map((a) => (
          <div key={a.title} className="card glass cert award">
            <div className="cert-media">
              {a.image && (
                <button
                  type="button"
                  className="cert-shot activity-shot"
                  onClick={() =>
                    setLightbox({ id: Date.now(), shots: [a.image], index: 0, sync: noop })
                  }
                  aria-label={`Open ${a.image[1]} full screen`}
                >
                  <img
                    src={a.image[0] || "/placeholder.svg"}
                    alt={a.image[1]}
                    loading="lazy"
                    decoding="async"
                  />
                </button>
              )}
              {a.video && (
                <video
                  className="activity-video"
                  src={a.video}
                  controls
                  playsInline
                  preload="metadata"
                >
                  <track kind="captions" />
                </video>
              )}
            </div>
            <p className="mono tag">{a.video ? "▶ Media" : "★ Activity"}</p>
            <h3>{a.title}</h3>
            <p>{a.detail}</p>
          </div>
        ))}
      </div>
      {lightbox && <Lightbox key={lightbox.id} state={lightbox} onClose={close} />}
    </section>
  );
}
