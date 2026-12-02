"use client";

import { useEffect, useRef, type ElementType } from "react";

type BigTextProps = {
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
  staggerMs = 20,
  baseDelayMs = 0,
}: BigTextProps) {
  const rootRef = useRef<HTMLElement>(null);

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

    const reveal = () => {
      window.requestAnimationFrame(() => {
        el.setAttribute("data-revealed", "true");
      });
    };

    if (trigger === "mount") {
      el.setAttribute("data-revealed", "false");
      if (!waitForIntro) {
        const t = window.setTimeout(reveal, 60);
        return () => window.clearTimeout(t);
      }

      const onIntroDone = () => reveal();
      window.addEventListener("vm:intro-done", onIntroDone, { once: true });
      const fallbackTimer = window.setTimeout(reveal, 1650);

      return () => {
        window.removeEventListener("vm:intro-done", onIntroDone);
        window.clearTimeout(fallbackTimer);
      };
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.9) {
      el.setAttribute("data-revealed", "true");
      return;
    }

    el.setAttribute("data-revealed", "false");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            reveal();
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [trigger, waitForIntro]);

  return (
    <Tag
      ref={rootRef}
      data-revealed="true"
      className={`bigtext-root ${className}`}
    >
      <span className="sr-only">{lines.join(" ")}</span>
      <span aria-hidden="true" className="block">
        {lines.map((line, lineIdx) => {
          const chars = Array.from(line);
          const lineStartOffset = lines
            .slice(0, lineIdx)
            .reduce((sum, l) => sum + Array.from(l).length, 0);
          return (
            <span key={`${line}-${lineIdx}`} className="bigtext-line">
              {chars.map((char, charIdx) => {
                const delay =
                  baseDelayMs + (lineStartOffset + charIdx) * staggerMs;
                return (
                  <span
                    key={`${lineIdx}-${charIdx}`}
                    className="bigtext-char"
                    style={{ transitionDelay: `${delay}ms` }}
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
