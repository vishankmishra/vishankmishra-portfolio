"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Dimension = {
  readonly title: string;
  readonly description: string;
};

type InterestsCarouselProps = {
  dimensions: readonly Dimension[];
};

const VISUAL_FRAMES = [
  {
    eyebrow: "01 / Technology",
    label: "Systems, Developer Tooling & AI Craft",
    metric: "React · TypeScript · Python · Distributed Web",
    surface: "#1e2226",
  },
  {
    eyebrow: "02 / Philosophy",
    label: "Epistemology, Clarity & Systems Thinking",
    metric: "First Principles · Explicit Trade-offs · Reasoning",
    surface: "#464c47",
  },
  {
    eyebrow: "03 / Photography",
    label: "Natural Light, Framing & Unhurried Observation",
    metric: "Composition · Contrast · Archival Documentary",
    surface: "#5c5151",
  },
] as const;

export function InterestsCarousel({ dimensions }: InterestsCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const pausedRef = useRef(false);

  const count = dimensions.length;

  const advance = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % count);
  }, [count]);

  useEffect(() => {
    if (typeof window === "undefined" || count <= 1) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const timer = window.setInterval(() => {
      if (!pausedRef.current) {
        setActiveIndex((prev) => (prev + 1) % count);
      }
    }, 3400);

    return () => window.clearInterval(timer);
  }, [count]);

  const active = dimensions[activeIndex] ?? dimensions[0];
  const frame = VISUAL_FRAMES[activeIndex % VISUAL_FRAMES.length];

  // Build 4-cycle rotating ticker sequence anchored at activeIndex
  const tickerItems = Array.from({ length: count * 4 }, (_, offset) => {
    const idx = (activeIndex + offset) % count;
    const dim = dimensions[idx];
    let opacityLevel: "high" | "mid" | "low" = "low";
    if (offset === 0) opacityLevel = "high";
    else if (offset === 1) opacityLevel = "mid";

    return {
      key: `${offset}-${idx}-${dim.title}`,
      idx,
      title: dim.title,
      opacityLevel,
      isCurrent: offset === 0,
    };
  });

  return (
    <div
      onMouseEnter={() => {
        pausedRef.current = true;
      }}
      onMouseLeave={() => {
        pausedRef.current = false;
      }}
      onFocusCapture={() => {
        pausedRef.current = true;
      }}
      onBlurCapture={() => {
        pausedRef.current = false;
      }}
      className="editorial-grid items-center gap-y-10"
    >
      {/* Left Interactive Rotating Word Ticker */}
      <div className="col-span-6 lg:col-span-6">
        <div
          className="flex flex-col items-start gap-2"
          aria-label="Personal interests selector"
        >
          {tickerItems.slice(0, 4).map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setActiveIndex(item.idx)}
              aria-current={item.isCurrent ? "true" : undefined}
              data-tier={item.opacityLevel}
              className="interests-ticker-word text-left cursor-pointer"
            >
              {item.title}
            </button>
          ))}
        </div>

        <div className="mt-8 flex items-center gap-3">
          <button
            type="button"
            onClick={advance}
            className="inline-flex min-h-[44px] items-center border border-[var(--ink)] px-4 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink)] transition hover:bg-[var(--ink)] hover:text-white cursor-pointer"
          >
            Next dimension →
          </button>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
            0{activeIndex + 1} / 0{count}
          </span>
        </div>
      </div>

      {/* Right Curated Editorial Stage */}
      <div className="col-span-6 lg:col-start-7 lg:col-span-6">
        <div
          style={{ backgroundColor: frame.surface }}
          className="interests-stage flex min-h-[300px] flex-col justify-between p-7 text-white lg:min-h-[360px] lg:p-10"
        >
          <div className="flex items-center justify-between border-b border-white/20 pb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-white/70">
            <span>{frame.eyebrow}</span>
            <span>Practice &amp; Curiosity</span>
          </div>

          <div className="my-auto py-6">
            <h3 className="text-[clamp(26px,2.8vw,38px)] font-medium leading-[1.08] tracking-[-0.025em] text-white">
              {frame.label}
            </h3>
            <p className="mt-4 max-w-xl text-[16px] leading-[1.58] text-white/85">
              {active.description}
            </p>
          </div>

          <div className="border-t border-white/20 pt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-white/70">
            {frame.metric}
          </div>
        </div>
      </div>
    </div>
  );
}
