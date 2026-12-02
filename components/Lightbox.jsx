"use client";

import { useEffect, useRef, useState } from "react";

export default function Lightbox({ state, onClose }) {
  const [index, setIndex] = useState(state.index);
  const closeRef = useRef(null);
  const total = state.shots.length;

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") setIndex((i) => (i - 1 + total) % total);
      if (e.key === "ArrowRight") setIndex((i) => (i + 1) % total);
    };
    addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [total, onClose]);

  useEffect(() => {
    state.sync(index);
  }, [index, state]);

  const [src, alt] = state.shots[index];

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <button
        type="button"
        ref={closeRef}
        className="lb-close"
        onClick={onClose}
        aria-label="Close"
      >
        ×
      </button>
      {total > 1 && (
        <button
          type="button"
          className="gal-nav prev"
          onClick={() => setIndex((index - 1 + total) % total)}
          aria-label="Previous image"
        >
          ❮
        </button>
      )}
      <figure>
        <img key={src} src={src || "/placeholder.svg"} alt={alt} />
        <figcaption className="mono small">
          {alt} ({index + 1}/{total}) ·{" "}
          <a href={src} target="_blank" rel="noopener noreferrer">
            open original
          </a>
        </figcaption>
      </figure>
      {total > 1 && (
        <button
          type="button"
          className="gal-nav next"
          onClick={() => setIndex((index + 1) % total)}
          aria-label="Next image"
        >
          ❯
        </button>
      )}
    </div>
  );
}
