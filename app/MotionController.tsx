"use client";

import { useEffect } from "react";

const revealSelector = [
  ".section-heading",
  ".expertise-card",
  ".timeline-item",
  ".project-case",
  ".ai-statement",
  ".workflow-list li",
  ".proof-strip",
  ".stack-grid > div",
  ".education > *",
  ".contact-main > *",
].join(",");

export default function MotionController() {
  useEffect(() => {
    const root = document.documentElement;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion) {
      root.classList.add("motion-reduced");
      return;
    }

    root.classList.add("motion-ready");
    const revealItems = [...document.querySelectorAll<HTMLElement>(revealSelector)];
    revealItems.forEach((item, index) => {
      item.classList.add("reveal-item");
      item.style.setProperty("--reveal-order", String(index % 4));
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );

    revealItems.forEach((item) => observer.observe(item));
    const loadTimer = window.setTimeout(() => root.classList.add("motion-loaded"), 90);

    return () => {
      window.clearTimeout(loadTimer);
      observer.disconnect();
      root.classList.remove("motion-ready", "motion-loaded");
    };
  }, []);

  return <div className="page-curtain" aria-hidden="true" />;
}
