"use client";

import { useRef, useState } from "react";

type Dimension = {
  readonly title: string;
  readonly eyebrow: string;
  readonly subtitle: string;
  readonly description: string;
  readonly accent: string;
};

type InterestsCarouselProps = {
  dimensions: readonly Dimension[];
};

export function InterestsCarousel({ dimensions }: InterestsCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const wordRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [translateX, setTranslateX] = useState(0);
  const count = dimensions.length;

  // Build 12-item horizontal reference ticker ([Technology, Philosophy, Art] × 4)
  const tickerItems = Array.from({ length: count * 4 }, (_, slot) => {
    const dimIndex = (activeIndex + slot) % count;
    const dim = dimensions[dimIndex];
    let tier: "high" | "mid" | "low" = "low";
    if (slot === 0) tier = "high";
    else if (slot === 1) tier = "mid";

    return {
      slot,
      dimIndex,
      title: dim.title,
      tier,
      isCurrent: slot === 0,
    };
  });

  const handleSelect = (dimIndex: number, slot: number) => {
    if (slot > 0 && trackRef.current && wordRefs.current[slot]) {
      const targetLeft = wordRefs.current[slot]?.offsetLeft ?? 0;
      setTranslateX(-targetLeft);
      window.setTimeout(() => {
        setTranslateX(0);
        setActiveIndex(dimIndex);
      }, 280);
      return;
    }
    setTranslateX(0);
    setActiveIndex(dimIndex);
  };

  const active = dimensions[activeIndex] ?? dimensions[0];

  return (
    <div className="space-y-12">
      {/* Horizontal 12-Button Sliding Ticker Matching Reference Opacity Tiers (1.0 / 0.24 / 0.17) */}
      <div className="interests-ticker-viewport" aria-label="Personal interests selector">
        <div
          ref={trackRef}
          className="interests-ticker-track"
          style={{ transform: `translate3d(${translateX}px, 0, 0)` }}
        >
          {tickerItems.map((item) => (
            <button
              key={`${item.slot}-${item.dimIndex}`}
              ref={(el) => {
                wordRefs.current[item.slot] = el;
              }}
              type="button"
              onClick={() => handleSelect(item.dimIndex, item.slot)}
              aria-current={item.isCurrent ? "true" : undefined}
              data-tier={item.tier}
              className="interests-ticker-word"
            >
              {item.title}
            </button>
          ))}
        </div>
      </div>

      {/* Caption Detail + Rich Editorial Visual Stage (Zero Empty Colored Cards) */}
      <div className="editorial-grid items-center gap-y-10">
        <div className="col-span-6 lg:col-span-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
            {active.eyebrow}
          </p>
          <h3 className="mt-3 text-[clamp(24px,2.4vw,34px)] leading-[1.12] tracking-[-0.02em] text-[var(--ink)]">
            {active.subtitle}
          </h3>
          <p className="mt-4 max-w-md text-[18px] leading-[1.45] text-[var(--ink-soft)]">
            {active.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {dimensions.map((dim, idx) => (
              <button
                key={dim.title}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`min-h-[44px] border px-4 font-mono text-[11px] uppercase tracking-[0.12em] transition cursor-pointer ${
                  idx === activeIndex
                    ? "border-[var(--ink)] bg-[var(--ink)] text-white"
                    : "border-[var(--rule)] text-[var(--ink-soft)] hover:border-[var(--ink)]"
                }`}
              >
                {dim.title}
              </button>
            ))}
          </div>
        </div>

        <div className="col-span-6 lg:col-start-7 lg:col-span-6">
          <div
            style={{ backgroundColor: active.accent }}
            className="interests-stage relative aspect-[16/10] w-full overflow-hidden p-8 text-white"
          >
            {active.title === "Technology" && (
              <svg
                aria-label="Visual study representing Technology exploration and systems trajectories"
                role="img"
                viewBox="0 0 640 400"
                className="h-full w-full"
              >
                <defs>
                  <linearGradient id="techGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#94a3b8" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#e1dfdd" stopOpacity="0.1" />
                  </linearGradient>
                </defs>
                <rect width="640" height="400" fill="none" />
                <circle cx="320" cy="200" r="150" stroke="url(#techGrad)" strokeWidth="1.5" fill="none" />
                <ellipse cx="320" cy="200" rx="220" ry="72" transform="rotate(-18 320 200)" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" fill="none" />
                <ellipse cx="320" cy="200" rx="220" ry="72" transform="rotate(24 320 200)" stroke="rgba(255,255,255,0.22)" strokeWidth="1" fill="none" />
                <circle cx="320" cy="200" r="28" fill="#e1dfdd" />
                <circle cx="492" cy="144" r="7" fill="#ffffff" />
                <circle cx="148" cy="256" r="5" fill="#ffffff" fillOpacity="0.7" />
              </svg>
            )}

            {active.title === "Philosophy" && (
              <svg
                aria-label="Visual study representing Philosophy: balance, structure, and reasoning"
                role="img"
                viewBox="0 0 640 400"
                className="h-full w-full"
              >
                <line x1="60" y1="200" x2="580" y2="200" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />
                <line x1="320" y1="40" x2="320" y2="360" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />
                <rect x="170" y="90" width="150" height="220" stroke="rgba(255,255,255,0.75)" strokeWidth="2" fill="rgba(255,255,255,0.04)" />
                <circle cx="395" cy="200" r="110" stroke="#e1dfdd" strokeWidth="2" fill="rgba(255,255,255,0.08)" />
                <circle cx="320" cy="200" r="8" fill="#ffffff" />
              </svg>
            )}

            {active.title === "Art" && (
              <svg
                aria-label="Visual study representing Art: framing, aperture, light and proportion"
                role="img"
                viewBox="0 0 640 400"
                className="h-full w-full"
              >
                <rect x="80" y="50" width="480" height="300" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" fill="rgba(255,255,255,0.03)" />
                <rect x="150" y="95" width="340" height="210" stroke="rgba(255,255,255,0.6)" strokeWidth="1.5" fill="none" />
                <circle cx="290" cy="185" r="76" fill="#d5d2ce" fillOpacity="0.9" />
                <rect x="330" y="140" width="130" height="145" fill="#2b3033" fillOpacity="0.88" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" />
                <line x1="80" y1="350" x2="560" y2="50" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
              </svg>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
