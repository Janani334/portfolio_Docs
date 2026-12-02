"use client";

import { useEffect } from "react";

const SELECTOR = ".card,.chip,.stop,.title";

export default function RevealObserver() {
  useEffect(() => {
    const main = document.querySelector("main");
    if (!main || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 },
    );
    const watch = (el) => {
      el.classList.add("reveal");
      if (!el.classList.contains("in")) io.observe(el);
    };
    main.querySelectorAll(SELECTOR).forEach(watch);
    const mo = new MutationObserver((muts) =>
      muts.forEach((m) =>
        m.addedNodes.forEach((n) => {
          if (n.nodeType !== 1) return;
          if (n.matches(SELECTOR)) watch(n);
          n.querySelectorAll(SELECTOR).forEach(watch);
        }),
      ),
    );
    mo.observe(main, { childList: true, subtree: true });
    const id = decodeURIComponent(location.hash.slice(1));
    const target = id ? document.getElementById(id) : null;
    if (target) requestAnimationFrame(() => target.scrollIntoView({ block: "start" }));
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);
  return null;
}
