"use client";

import { useEffect, useRef, type ReactNode } from "react";

export type RevealProps = {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  threshold?: number;
};

/** FadeIn / Reveal primitive: pure 1000ms var(--primary-curve) opacity transition. */
export function Reveal({
  children,
  className = "",
  delayMs = 0,
  threshold = 0.15,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === "undefined") return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      el.setAttribute("data-state", "visible");
      return;
    }

    const rect = el.getBoundingClientRect();
    const inViewport = rect.top < window.innerHeight * 0.92 && rect.bottom > 0;
    if (inViewport) {
      el.setAttribute("data-state", "visible");
      return;
    }

    el.setAttribute("data-state", "hidden");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.setAttribute("data-state", "visible");
            observer.disconnect();
            break;
          }
        }
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return (
    <div
      ref={ref}
      data-state="visible"
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`reveal-item ${className}`}
    >
      {children}
    </div>
  );
}

export const FadeIn = Reveal;
