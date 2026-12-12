"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { LOADER_REVEALED_EVENT } from "@/components/IntroLoader";

export default function ConsultantMotion({ children, className, lang }: { children: ReactNode; className: string; lang: "en" | "es" }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let observer: IntersectionObserver | undefined;
    let fallback: ReturnType<typeof setTimeout> | undefined;

    function start() {
      if (!root || media.matches) return;
      root.dataset.heroMotion = "ready";
    }

    function configure() {
      if (!root) return;
      observer?.disconnect();
      window.removeEventListener(LOADER_REVEALED_EVENT, start);
      if (fallback) clearTimeout(fallback);
      delete root.dataset.heroMotion;
      delete root.dataset.scrollMotion;
      if (media.matches) return;

      if (document.querySelector("[data-site-intro]")) {
        root.dataset.heroMotion = "waiting";
        window.addEventListener(LOADER_REVEALED_EVENT, start, { once: true });
        // Keep the type visible even if a different entry path never emits the event.
        fallback = setTimeout(start, 2300);
      } else {
        start();
      }

      if ("IntersectionObserver" in window) {
        root.dataset.scrollMotion = "on";
        observer = new IntersectionObserver(entries => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.setAttribute("data-type-visible", "");
            observer?.unobserve(entry.target);
          }
        }, { threshold: 0.18, rootMargin: "0px 0px -9% 0px" });
        root.querySelectorAll("[data-type-reveal]:not([data-type-visible])").forEach(el => observer?.observe(el));
      }
    }

    configure();
    media.addEventListener("change", configure);
    return () => {
      observer?.disconnect();
      media.removeEventListener("change", configure);
      window.removeEventListener(LOADER_REVEALED_EVENT, start);
      if (fallback) clearTimeout(fallback);
    };
  }, []);

  return <div ref={rootRef} id="top" className={className} lang={lang}>{children}</div>;
}
