"use client";

import { useEffect, useRef, type ReactNode } from "react";

export type RevealMediaProps = {
  children: ReactNode;
  className?: string;
  parallax?: boolean;
  waitForIntro?: boolean;
  delayMs?: number;
};

export function RevealMedia({
  children,
  className = "",
  parallax = true,
  waitForIntro = false,
  delayMs = 0,
}: RevealMediaProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const clipRef = useRef<HTMLDivElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const clipEl = clipRef.current;
    const parallaxEl = parallaxRef.current;
    if (!container || !clipEl || typeof window === "undefined") return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      clipEl.setAttribute("data-revealed", "true");
      if (parallaxEl) parallaxEl.style.transform = "translate3d(0, 0, 0)";
      return;
    }

    let revealed = false;
    let revealRaf = 0;

    const triggerReveal = () => {
      if (revealed) return;
      revealed = true;
      revealRaf = window.requestAnimationFrame(() => {
        clipEl.setAttribute("data-revealed", "true");
      });
    };

    if (waitForIntro) {
      const introPending =
        document.documentElement.dataset.intro === "pending";

      if (!introPending) {
        revealed = true;
        clipEl.setAttribute("data-revealed", "true");
      } else {
        window.addEventListener("vm:intro-done", triggerReveal, { once: true });
        const fallback = window.setTimeout(triggerReveal, 1800);
        return () => {
          window.removeEventListener("vm:intro-done", triggerReveal);
          window.clearTimeout(fallback);
          if (revealRaf) window.cancelAnimationFrame(revealRaf);
        };
      }
    }

    const initialRect = container.getBoundingClientRect();
    let observer: IntersectionObserver | null = null;

    if (
      initialRect.top < window.innerHeight * 0.92 &&
      initialRect.bottom > 0
    ) {
      revealed = true;
      clipEl.setAttribute("data-revealed", "true");
    } else if (!revealed) {
      clipEl.setAttribute("data-revealed", "false");
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              triggerReveal();
              observer?.disconnect();
              break;
            }
          }
        },
        { threshold: 0.12 }
      );
      observer.observe(container);
    }

    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;

    let parallaxRaf = 0;

    // Decoupled +0.2000 parallax layer ready to connect to Lenis onScroll in Stage 2
    const updateParallax = () => {
      parallaxRaf = 0;
      if (!parallax || !finePointer || !parallaxEl) return;
      const r = container.getBoundingClientRect();
      const vh = window.innerHeight;
      if (r.bottom < 0 || r.top > vh) return;

      const deltaFromCenter = vh * 0.5 - (r.top + r.height * 0.5);
      const offset = Math.max(-96, Math.min(96, deltaFromCenter * 0.2));
      parallaxEl.style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0)`;
    };

    const scheduleParallax = () => {
      if (parallaxRaf) return;
      parallaxRaf = window.requestAnimationFrame(updateParallax);
    };

    if (parallax && finePointer && parallaxEl) {
      updateParallax();
      window.addEventListener("scroll", scheduleParallax, { passive: true });
    }

    return () => {
      observer?.disconnect();
      window.removeEventListener("scroll", scheduleParallax);
      if (revealRaf) window.cancelAnimationFrame(revealRaf);
      if (parallaxRaf) window.cancelAnimationFrame(parallaxRaf);
    };
  }, [parallax, waitForIntro]);

  return (
    <div ref={containerRef} className={`reveal-media-root ${className}`}>
      <div className="reveal-media-hover">
        <div
          ref={clipRef}
          data-revealed="true"
          data-wait-for-intro={waitForIntro ? "true" : undefined}
          style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
          className="reveal-media-mask"
        >
          <div className="reveal-media-scale">
            <div ref={parallaxRef} className="reveal-media-parallax">
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
