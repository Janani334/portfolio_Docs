"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { GitHubIcon, ext } from "./Icons";
import Lightbox from "./Lightbox";
import Modal from "./Modal";

const noop = () => {};

function Block({ title, children }) {
  return (
    <section className="case-block">
      <h3 className="mono tag">{title}</h3>
      {children}
    </section>
  );
}

export default function CaseStudy({ project, onClose }) {
  const cs = project.caseStudy;
  const [lightbox, setLightbox] = useState(null);
  const lightboxOpen = useRef(false);
  const [dashboard, ...screens] = project.shots;

  // Escape inside an enlarged screenshot should close only the screenshot.
  const close = useCallback(() => {
    if (!lightboxOpen.current) onClose();
  }, [onClose]);
  const closeLightbox = useCallback(() => setLightbox(null), []);

  useEffect(() => {
    lightboxOpen.current = !!lightbox;
    if (!lightbox) document.body.style.overflow = "hidden";
  }, [lightbox]);

  const open = (shots, index) => setLightbox({ id: Date.now(), shots, index, sync: noop });

  return (
    <>
      <Modal label={`${project.title} case study`} onClose={close} className="resume-modal">
        <div className="resume-box glass case-box">
          <div className="resume-bar">
            <p className="mono small">{project.title} · case study</p>
            <div className="resume-actions">
              <a className="btn primary" href={project.github} {...ext}>
                <GitHubIcon /> GitHub
              </a>
            </div>
          </div>
          <div className="case-body">
            <Block title="Project Overview">
              {cs.overview.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Block>

            <Block title="Technologies Used">
              <div className="tags">
                {cs.technologies.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </Block>

            <Block title="Data Preparation">
              <ul className="feat case-list">
                {cs.dataPreparation.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </Block>

            <Block title="Model Development">
              <ul className="feat case-list">
                {cs.modelDevelopment.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </Block>

            <Block title="Dashboard">
              <button
                type="button"
                className="cert-shot case-shot"
                onClick={() => open([dashboard], 0)}
                aria-label={`Open ${dashboard[1]} full screen`}
              >
                <img src={dashboard[0]} alt={dashboard[1]} loading="lazy" decoding="async" />
              </button>
              <p className="mono small case-cap">{dashboard[1]} · click to enlarge</p>
            </Block>

            <Block title="Demo Video">
              <video
                className="activity-video"
                src={project.video}
                poster={dashboard[0]}
                controls
                playsInline
                preload="metadata"
              >
                <track kind="captions" />
              </video>
            </Block>

            <Block title="Project Screenshots">
              <div className="case-shots">
                {screens.map(([src, alt], i) => (
                  <figure key={src}>
                    <button
                      type="button"
                      className="cert-shot"
                      onClick={() => open(screens, i)}
                      aria-label={`Open ${alt} full screen`}
                    >
                      <img src={src} alt={alt} loading="lazy" decoding="async" />
                    </button>
                    <figcaption className="mono small">{alt}</figcaption>
                  </figure>
                ))}
              </div>
            </Block>

            <Block title="Key Insights">
              <ul className="feat case-list">
                {cs.insights.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </Block>

            <Block title="GitHub Repository">
              <p>
                Notebooks, Excel workbooks, dashboard, screenshots, saved model and the
                business requirements document are available on GitHub.
              </p>
              <div className="btns">
                <a className="btn primary" href={project.github} {...ext}>
                  <GitHubIcon /> View Repository
                </a>
              </div>
            </Block>
          </div>
        </div>
      </Modal>
      {lightbox && <Lightbox key={lightbox.id} state={lightbox} onClose={closeLightbox} />}
    </>
  );
}
