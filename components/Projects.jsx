"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { profile, projects } from "@/lib/data";
import { GitHubIcon, PlayIcon, ext } from "./Icons";
import Lightbox from "./Lightbox";
import Modal from "./Modal";
import CaseStudy from "./CaseStudy";


function VideoModal({ project, src, onClose }) {
  return (
    <Modal label={`${project.title} demo video`} onClose={onClose}>
      <figure className="video-fig">
        <video
          src={src}
          poster={project.shots[0][0]}
          controls
          autoPlay
          playsInline
          preload="metadata"
        >
          <track kind="captions" />
        </video>
        <figcaption className="mono small">
          {project.title} · demo walkthrough ·{" "}
          <a href={src} target="_blank" rel="noopener noreferrer">
            open original
          </a>
        </figcaption>
      </figure>
    </Modal>
  );
}


export function Gallery({ shots, title, onOpen }) {
  const [index, setIndex] = useState(0);
  const thumbsRef = useRef(null);
  const total = shots.length;
  const go = (i) => setIndex((i + total) % total);
  const [src, caption] = shots[index];

  useEffect(() => {
    const strip = thumbsRef.current;
    const thumb = strip?.children[index];
    if (thumb && strip) {
      strip.scrollTo({
        left: thumb.offsetLeft - strip.clientWidth / 2 + thumb.clientWidth / 2,
        behavior: "smooth",
      });
    }
  }, [index]);

  return (
    <div className="gallery">
      <div className="gal-stage">
        <button
          type="button"
          className="gal-main"
          onClick={() => onOpen(shots, index, setIndex)}
          aria-label={`Open ${caption} full screen`}
        >
          <img
            key={src}
            src={src || "/placeholder.svg"}
            alt={`${title}: ${caption}`}
            loading="lazy"
            decoding="async"
          />
          <span className="gal-zoom" aria-hidden="true">
            ⤢ view
          </span>
        </button>
        {total > 1 && (
          <>
            <button
              type="button"
              className="gal-nav prev"
              onClick={() => go(index - 1)}
              aria-label="Previous screenshot"
            >
              ❮
            </button>
            <button
              type="button"
              className="gal-nav next"
              onClick={() => go(index + 1)}
              aria-label="Next screenshot"
            >
              ❯
            </button>
          </>
        )}
      </div>
      <p className="gal-cap mono small">
        {caption} ({index + 1}/{total})
      </p>
      {total > 1 && (
        <div className="thumbs" ref={thumbsRef}>
          {shots.map(([s, a], i) => (
            <button
              key={s}
              type="button"
              className={`thumb${i === index ? " on" : ""}`}
              onClick={() => setIndex(i)}
              aria-label={`Show ${a}`}
              aria-pressed={i === index}
            >
              <img src={s || "/placeholder.svg"} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function TiltCard({ className, children }) {
  const ref = useRef(null);
  const [tilt, setTilt] = useState(false);
  useEffect(() => {
    setTilt(
      matchMedia("(hover: hover)").matches &&
        !matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
  }, []);
  return (
    <article
      ref={ref}
      className={className}
      onMouseMove={
        tilt
          ? (e) => {
              const el = ref.current;
              const r = el.getBoundingClientRect();
              const x = (e.clientX - r.left) / r.width - 0.5;
              const y = (e.clientY - r.top) / r.height - 0.5;
              el.style.transform = `perspective(900px) rotateY(${6 * x}deg) rotateX(${-(6 * y)}deg) translateY(-4px)`;
            }
          : undefined
      }
      onMouseLeave={tilt ? () => (ref.current.style.transform = "") : undefined}
    >
      {children}
    </article>
  );
}

const tools = ["All", "Gen AI", "Excel", "SQL", "Power BI", "Python", "Machine Learning"];
const toolNote = {
  Excel: " · final dashboard",
  SQL: " · includes ER diagram",
  "Power BI": " · final dashboard",
  Python: " · OOP application",
  "Machine Learning": " · classification model",
  "Gen AI": " · live web app",
};

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const [lightbox, setLightbox] = useState(null);
  const [video, setVideo] = useState(null);
  const [caseStudy, setCaseStudy] = useState(null);
  const visible = projects.filter((p) => filter === "All" || p.tool === filter);
  const openShots = useCallback(
    (shots, index, sync) => setLightbox({ id: Date.now(), shots, index, sync }),
    [],
  );
  const closeLightbox = useCallback(() => setLightbox(null), []);
  const closeVideo = useCallback(() => setVideo(null), []);
  const closeCase = useCallback(() => setCaseStudy(null), []);
  const demoCount = projects.filter((p) => p.video || p.video2).length;

  return (
    <section id="projects">
      <h2 className="title">Projects</h2>
      <p className="sub mono">
        {`> 9 projects across Data Analytics, AI, Machine Learning and Python · click a screenshot to enlarge · ${demoCount} with demo videos`}
      </p>
      <div className="tabs" role="tablist" aria-label="Filter projects by tool">
        {tools.map((t) => (
          <button
            key={t}
            type="button"
            role="tab"
            aria-selected={filter === t}
            className={`tab${filter === t ? " on" : ""}`}
            onClick={() => setFilter(t)}
          >
            {t}{" "}
            <span className="count">
              {t === "All" ? projects.length : projects.filter((p) => p.tool === t).length}
            </span>
          </button>
        ))}
      </div>
      <div className="projects">
        {visible.map((p) => (
          <TiltCard key={p.id} className="card glass project">
            <Gallery shots={p.shots} title={p.title} onOpen={openShots} />
            <p className="mono tag">
              {p.tool}
              {toolNote[p.tool]}
              {(p.video || p.video2) && " · demo video"}
            </p>
            <h3>{p.title}</h3>
            <p>{p.summary}</p>
            <ul className="feat">
              {p.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <div className="tags">
              {p.tags.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            <div className="btns">
              
              {p.video && (
                <button
                  type="button"
                  className="btn demo"
                  onClick={() => setVideo({ project: p, src: p.video })}
                  aria-haspopup="dialog"
                >
                  <PlayIcon /> Watch Demo
                </button>
              )}

              {p.video2 && (
                <button
                  type="button"
                  className="btn demo"
                  onClick={() => setVideo({ project: p, src: p.video2 })}
                  aria-haspopup="dialog"
                >
                  <PlayIcon /> Watch Walkthrough
                </button>
              )}

              <a className="btn primary" href={p.github} {...ext}>
                <GitHubIcon /> GitHub
              </a>
              {p.live && (
                <a className="btn" href={p.live} {...ext}>
                  Live App ↗
                </a>
              )}
              {p.caseStudy ? (
                <button
                  type="button"
                  className="btn"
                  onClick={() => setCaseStudy(p)}
                  aria-haspopup="dialog"
                >
                  Case Study
                </button>
              ) : (
                <a className="btn" href={p.readme} {...ext}>
                  Case Study
                </a>
              )}
            </div>
          </TiltCard>
        ))}
      </div>
      <p className="center">
        <a className="btn ghost" href={profile.repo} {...ext}>
          <GitHubIcon /> Browse the full analytics repository
        </a>
      </p>
      {lightbox && <Lightbox key={lightbox.id} state={lightbox} onClose={closeLightbox} />}
      
      {video && (
        <VideoModal
          key={video.src}
          project={video.project}
          src={video.src}
          onClose={closeVideo}
        />
      )}

      {caseStudy && (
        <CaseStudy key={caseStudy.id} project={caseStudy} onClose={closeCase} />
      )}
    </section>
  );
}
