"use client";

import Link from "next/link";
import { useState } from "react";
import { BigText } from "@/components/motion/BigText";
import { PROFILE } from "@/data/profile";

export function BeyondEngineeringSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = PROFILE.personalDimensions[activeIndex];

  return (
    <section className="border-t border-[var(--rule)]/55 py-20 md:py-28">
      <div className="editorial-container">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          <div className="md:col-span-3">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
              03 / Beyond Engineering
            </span>
          </div>
          <div className="md:col-span-9">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
              Select a perspective
            </p>
          </div>
        </div>
      </div>

      {/* Expressive oversized marquee strip */}
      <div className="mt-8 overflow-hidden border-y border-[var(--rule)]/50 py-5">
        <div className="editorial-marquee-track select-none text-[clamp(2.4rem,6.5vw,5.75rem)] font-medium uppercase leading-none tracking-[-0.03em] text-[var(--ink)]">
          <span className="pr-10">
            Technology · Philosophy · Photography ·
          </span>
          <span className="pr-10" aria-hidden="true">
            Technology · Philosophy · Photography ·
          </span>
        </div>
      </div>

      <div className="editorial-container mt-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
          <div className="md:col-span-5">
            <div
              role="group"
              aria-label="Personal interests"
              className="flex flex-col divide-y divide-[var(--rule)]/55 border-y border-[var(--rule)]/55"
            >
              {PROFILE.personalDimensions.map((dim, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={dim.title}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveIndex(idx)}
                    className={`group flex min-h-[56px] items-center justify-between py-4 text-left transition-colors ${
                      isActive
                        ? "text-[var(--ink)]"
                        : "text-[var(--muted)] hover:text-[var(--ink)]"
                    }`}
                  >
                    <span className="text-2xl font-medium uppercase tracking-[-0.02em] md:text-3xl">
                      {dim.title}
                    </span>
                    <span className="font-mono text-xs uppercase tracking-[0.12em]">
                      {isActive ? "Active" : `0${idx + 1}`}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="md:col-span-7 md:pl-8">
            <BigText
              key={active.title}
              as="h2"
              lines={[`${active.title.toUpperCase()}.`]}
              trigger="mount"
              staggerMs={18}
              className="text-[clamp(2.25rem,5vw,4.5rem)] font-medium uppercase leading-[0.94] tracking-[-0.035em] text-[var(--ink)]"
            />
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--ink-soft)]">
              {active.description}
            </p>
            <div className="mt-8">
              <Link
                href="/about"
                className="editorial-link text-xs font-medium uppercase tracking-[0.14em] text-[var(--ink)]"
              >
                More about me
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
