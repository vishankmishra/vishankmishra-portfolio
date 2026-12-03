"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ElementType,
} from "react";

export type BigTextProps = {
  lines: string[];
  as?: ElementType;
  className?: string;
  trigger?: "mount" | "scroll";
  waitForIntro?: boolean;
  staggerMs?: number;
  baseDelayMs?: number;
};

export function BigText({
  lines,
  as: Tag = "h2",
  className = "",
  trigger = "scroll",
  waitForIntro = false,
  staggerMs = 24,
  baseDelayMs = 0,
}: BigTextProps) {
  const rootRef = useRef<HTMLElement>(null);
  const [animateMount, setAnimateMount] = useState(false);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof window === "undefined") return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      el.setAttribute("data-revealed", "true");
      return;
    }

    if (trigger === "mount") {
      const introPending =
        waitForIntro && document.documentElement.dataset.intro === "pending";

      if (!introPending) {
        el.setAttribute("data-revealed", "true");
        const rafId = window.requestAnimationFrame(() => {
          setAnimateMount(true);
        });
        return () => window.cancelAnimationFrame(rafId);
      }

      const releaseFromIntro = () => {
        el.setAttribute("data-revealed", "true");
        setAnimateMount(true);
      };

      window.addEventListener("vm:intro-done", releaseFromIntro, { once: true });
      const fallbackTimer = window.setTimeout(releaseFromIntro, 5200);

      return () => {
        window.removeEventListener("vm:intro-done", releaseFromIntro);
        window.clearTimeout(fallbackTimer);
      };
    }

    const rect = el.getBoundingClientRect();
    const inViewport = rect.top < window.innerHeight * 0.96 && rect.bottom > 0;
    if (inViewport) {
      el.setAttribute("data-revealed", "true");
      return;
    }

    el.setAttribute("data-revealed", "false");
    let rafId = 0;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            rafId = window.requestAnimationFrame(() => {
              el.setAttribute("data-revealed", "true");
            });
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.02, rootMargin: "0px 0px -12px 0px" }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [trigger, waitForIntro]);

  return (
    <Tag
      ref={rootRef}
      aria-label={lines.join(" ")}
      data-revealed="true"
      data-wait-for-intro={waitForIntro ? "true" : undefined}
      data-animate-mount={animateMount ? "true" : undefined}
      className={`bigtext-root ${className}`}
    >
      <span className="sr-only">{lines.join(" ")}</span>
      <span aria-hidden="true" className="bigtext-animated-chars block">
        {lines.map((line, lineIdx) => {
          const chars = Array.from(line);
          const lineStartOffset = lines
            .slice(0, lineIdx)
            .reduce((sum, l) => sum + Array.from(l).length, 0);

          return (
            <span key={`${line}-${lineIdx}`} className="bigtext-line">
              {chars.map((char, charIdx) => {
                const rawDelay = (lineStartOffset + charIdx) * staggerMs;
                const delay = baseDelayMs + Math.min(540, rawDelay);
                const charStyle: CSSProperties = {
                  transitionDelay: `${delay}ms`,
                  ["--char-delay" as string]: `${delay}ms`,
                };

                return (
                  <span
                    key={`${lineIdx}-${charIdx}`}
                    aria-hidden="true"
                    className="bigtext-char"
                    style={charStyle}
                  >
                    {char === " " ? "\u00A0" : char}
                  </span>
                );
              })}
            </span>
          );
        })}
      </span>
    </Tag>
  );
}
