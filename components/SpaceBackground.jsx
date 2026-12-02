"use client";

import { useEffect, useRef } from "react";

const NO_PAN =
  "a,button,input,textarea,label,select,p,h1,h2,h3,h4,li,span,b,small,img,figure,.card,.chip,.glass,.nav,.hero-text,.portrait-wrap,.zoom-ctl,.lightbox";

export default function SpaceBackground() {
  const canvasRef = useRef(null);
  const nebulaRef = useRef(null);
  const moonRef = useRef(null);
  const glowRef = useRef(null);
  const view = useRef({ zoom: 1, pan: { x: 0, y: 0 } });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const v = view.current;
    let W = 0;
    let H = 0;
    let stars = [];
    let meteors = [];
    let raf = 0;
    const m = { x: 0, y: 0, px: 0, py: 0, cx: -999, cy: -999, gx: -999, gy: -999 };
    let panning = false;
    let last = { x: 0, y: 0 };

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = innerWidth;
      H = innerHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = Array.from(
        { length: Math.round(Math.min((W * H) / 600, W < 700 ? 700 : 2200)) },
        () => ({
          x: Math.random() * W,
          y: Math.random() * H,
          d: 0.1 + 0.9 * Math.random(),
          r: Math.random() < 0.03 ? 1.8 : 0.4 + 0.9 * Math.random(),
          c: Math.random() < 0.2 ? "#FFD966" : Math.random() < 0.35 ? "#60A5FA" : "#E5E7EB",
          t: 6.28 * Math.random(),
          fine: Math.random() < 0.35,
        }),
      );
    }

    const onMove = (e) => {
      m.x = e.clientX / W - 0.5;
      m.y = e.clientY / H - 0.5;
      if (m.cx === -999) {
        m.gx = e.clientX;
        m.gy = e.clientY;
        glowRef.current?.classList.add("on");
      }
      m.cx = e.clientX;
      m.cy = e.clientY;
      if (panning) {
        v.pan.x += e.clientX - last.x;
        v.pan.y += e.clientY - last.y;
        last = { x: e.clientX, y: e.clientY };
      }
    };
    const onLeave = () => {
      m.cx = m.cy = -999;
      glowRef.current?.classList.remove("on");
    };
    const onDown = (e) => {
      if (e.button !== 0 || e.target.closest(NO_PAN)) return;
      panning = true;
      last = { x: e.clientX, y: e.clientY };
      document.body.classList.add("panning");
    };
    const onUp = () => {
      panning = false;
      document.body.classList.remove("panning");
    };
    const onWheel = (e) => {
      if (!e.ctrlKey) return;
      e.preventDefault();
      v.zoom = Math.min(2.5, Math.max(0.6, v.zoom - 0.002 * e.deltaY));
    };

    function frame(t) {
      const { zoom, pan } = v;
      ctx.clearRect(0, 0, W, H);
      m.px += (m.x - m.px) * 0.05;
      m.py += (m.y - m.py) * 0.05;
      for (const s of stars) {
        if (s.fine && zoom < 1.15) continue;
        const k = s.d * zoom;
        let x = (s.x + pan.x * k + 30 * m.px * s.d) % W;
        if (x < 0) x += W;
        let y = (s.y + pan.y * k + 30 * m.py * s.d) % H;
        if (y < 0) y += H;
        const dx = x - m.cx;
        const dy = y - m.cy;
        const dist = Math.hypot(dx, dy);
        if (dist < 90 && dist > 0) {
          const push = ((90 - dist) / 90) * 14;
          x += (dx / dist) * push;
          y += (dy / dist) * push;
        }
        const tw = reduced ? 1 : 0.6 + 0.4 * Math.sin(t / 900 + s.t);
        ctx.globalAlpha = (0.25 + 0.75 * s.d) * tw;
        ctx.fillStyle = s.c;
        ctx.beginPath();
        ctx.arc(x, y, s.r * (0.8 + 0.35 * zoom), 0, 6.28);
        ctx.fill();
        if (s.r > 1.5) {
          ctx.globalAlpha *= 0.18;
          ctx.beginPath();
          ctx.arc(x, y, 4 * s.r, 0, 6.28);
          ctx.fill();
        }
        if (!reduced) {
          s.y -= 0.02 * s.d;
          if (s.y < 0) s.y = H;
        }
      }
      if (!reduced && Math.random() < 0.002 && meteors.length < 2) {
        meteors.push({ x: Math.random() * W, y: Math.random() * H * 0.4, l: 0 });
      }
      meteors = meteors.filter((mt) => mt.l < 40);
      for (const mt of meteors) {
        mt.x += 9;
        mt.y += 4;
        mt.l++;
        const g = ctx.createLinearGradient(mt.x, mt.y, mt.x - 70, mt.y - 30);
        g.addColorStop(0, "rgba(245,230,168,.8)");
        g.addColorStop(1, "transparent");
        ctx.globalAlpha = 1 - mt.l / 40;
        ctx.strokeStyle = g;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(mt.x, mt.y);
        ctx.lineTo(mt.x - 70, mt.y - 30);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      if (nebulaRef.current) {
        nebulaRef.current.style.transform = `translate(${-18 * m.px + 0.1 * pan.x}px,${-18 * m.py + 0.1 * pan.y}px) scale(${0.85 + 0.15 * zoom})`;
      }
      if (moonRef.current) {
        moonRef.current.style.translate = `${-40 * m.px}px ${-40 * m.py}px`;
      }
      if (glowRef.current && m.cx > -999) {
        m.gx += (m.cx - m.gx) * 0.12;
        m.gy += (m.cy - m.gy) * 0.12;
        glowRef.current.style.transform = `translate(${m.gx - 200}px,${m.gy - 200}px)`;
      }
      raf = requestAnimationFrame(frame);
    }

    resize();
    raf = requestAnimationFrame(frame);
    addEventListener("resize", resize);
    if (finePointer) {
      addEventListener("mousemove", onMove);
      document.documentElement.addEventListener("mouseleave", onLeave);
      addEventListener("mousedown", onDown);
      addEventListener("mouseup", onUp);
    }
    addEventListener("wheel", onWheel, { passive: false });
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", resize);
      removeEventListener("mousemove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      removeEventListener("mousedown", onDown);
      removeEventListener("mouseup", onUp);
      removeEventListener("wheel", onWheel);
    };
  }, []);

  const setZoom = (z) => {
    view.current.zoom = Math.min(2.5, Math.max(0.6, z));
  };

  return (
    <>
      <div className="nebula" ref={nebulaRef} aria-hidden="true" />
      <div className="moon" ref={moonRef} aria-hidden="true" />
      <canvas id="space" ref={canvasRef} aria-hidden="true" />
      <div className="cursor-glow" ref={glowRef} aria-hidden="true" />
      <div className="zoom-ctl" role="group" aria-label="Universe zoom">
        <button
          type="button"
          onClick={() => setZoom(view.current.zoom + 0.25)}
          aria-label="Zoom in"
          title="Zoom into the stars"
        >
          +
        </button>
        <button
          type="button"
          onClick={() => setZoom(view.current.zoom - 0.25)}
          aria-label="Zoom out"
          title="Zoom out"
        >
          −
        </button>
        <button
          type="button"
          onClick={() => {
            view.current.zoom = 1;
            view.current.pan = { x: 0, y: 0 };
          }}
          aria-label="Reset view"
          title="Reset view"
        >
          ↺
        </button>
      </div>
    </>
  );
}
