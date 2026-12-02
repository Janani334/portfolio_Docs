"use client";

import { useCallback, useEffect, useState } from "react";
import { profile } from "@/lib/data";
import { DownloadIcon, EyeIcon, ext } from "./Icons";
import Modal from "./Modal";

const OPEN_EVENT = "resume:open";
const FILE_NAME = "Janani_Murugan_Resume.pdf";

export function ResumeButton({ className = "btn", children }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => dispatchEvent(new Event(OPEN_EVENT))}
      aria-haspopup="dialog"
    >
      {children ?? (
        <>
          <EyeIcon /> View Resume
        </>
      )}
    </button>
  );
}

export function ResumeViewer() {
  const [open, setOpen] = useState(false);
  const [canPreview, setCanPreview] = useState(true);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    setCanPreview(navigator.pdfViewerEnabled !== false);
    const onOpen = () => setOpen(true);
    addEventListener(OPEN_EVENT, onOpen);
    return () => removeEventListener(OPEN_EVENT, onOpen);
  }, []);

  if (!open) return null;

  return (
    <Modal label={`${profile.name} resume`} onClose={close} className="resume-modal">
      <div className="resume-box glass">
        <div className="resume-bar">
          <p className="mono small">{FILE_NAME}</p>
          <div className="resume-actions">
            <a className="btn" href={profile.resume} {...ext}>
              Open in new tab
            </a>
            <a className="btn primary" href={profile.resume} download={FILE_NAME}>
              <DownloadIcon /> Download
            </a>
          </div>
        </div>
        {canPreview ? (
          <iframe
            className="resume-frame"
            src={`${profile.resume}#view=FitH`}
            title={`${profile.name} resume (PDF)`}
          />
        ) : (
          <div className="resume-fallback">
            <p>Your browser can&apos;t preview PDFs inline.</p>
            <p className="mono small">&gt; use &quot;Open in new tab&quot; or &quot;Download&quot; above</p>
          </div>
        )}
      </div>
    </Modal>
  );
}
