"use client";

import { useEffect, useRef, type ReactNode } from "react";

type RevealMediaProps = {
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
      return;
    }

    let revealed = false;
    const reveal = () => {
      if (revealed) return;
      revealed = true;
      window.requestAnimationFrame(() => {
        clipEl.setAttribute("data-revealed", "true");
      });
    };

    if (waitForIntro) {
      clipEl.setAttribute("data-revealed", "false");
      window.addEventListener("vm:intro-done", reveal, { once: true });
      const fallback = window.setTimeout(reveal, 1700);
      return () => {
        window.removeEventListener("vm:intro-done", reveal);
        window.clearTimeout(fallback);
      };
    }

    const rect = container.getBoundingClientRect();
    let observer: IntersectionObserver | null = null;

    if (rect.top < window.innerHeight * 0.95 && rect.bottom > 0) {
      revealed = true;
      clipEl.setAttribute("data-revealed", "true");
    } else {
      clipEl.setAttribute("data-revealed", "false");
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              reveal();
              observer?.disconnect();
              break;
            }
          }
        },
        { threshold: 0, rootMargin: "120px 0px 120px 0px" }
      );
      observer.observe(container);
    }

    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;

    let rafId = 0;
    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const r = container.getBoundingClientRect();
        const vh = window.innerHeight;
        if (!revealed && r.top < vh * 0.96 && r.bottom > 0) {
          reveal();
          observer?.disconnect();
        }
        if (parallax && finePointer && parallaxEl && r.bottom >= 0 && r.top <= vh) {
          const center = (r.top + r.height / 2 - vh / 2) / vh;
          const offset = Math.max(-20, Math.min(20, center * -30));
          parallaxEl.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0) scale(1.05)`;
        }
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      observer?.disconnect();
      window.removeEventListener("scroll", handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [parallax, waitForIntro]);

  return (
    <div ref={containerRef} className={className}>
      <div
        ref={clipRef}
        data-revealed="true"
        style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
        className="curtain-media h-full w-full overflow-hidden"
      >
        <div
          ref={parallaxRef}
          className="h-full w-full transition-transform duration-300 ease-out will-change-transform"
        >
          {children}
        </div>
      </div>
    </div>
  );
}
