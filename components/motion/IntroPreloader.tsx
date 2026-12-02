"use client";

import { useEffect, useState } from "react";

const SESSION_KEY = "vm_intro_seen";

export function IntroPreloader() {
  const [active, setActive] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    try {
      if (window.sessionStorage.getItem(SESSION_KEY) === "1") {
        return;
      }
    } catch {
      return;
    }

    const start = performance.now();
    const duration = 1100;
    let rafId = 0;

    const finish = () => {
      try {
        window.sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        // Ignore storage errors
      }
      setActive(false);
    };

    const tick = (now: number) => {
      setActive(true);
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * 100));

      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        window.setTimeout(finish, 140);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        window.cancelAnimationFrame(rafId);
        finish();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  if (!active) return null;

  return (
    <div
      className="dark-surface fixed inset-0 z-50 flex flex-col justify-between bg-[var(--black)] px-6 py-8 text-[var(--white)] md:px-14 md:py-10"
      aria-hidden="true"
    >
      <div className="flex items-start justify-between text-xs uppercase tracking-[0.14em] text-[#A9A5A0]">
        <div>
          <p className="text-[var(--white)]">Vishank Mishra</p>
          <p>Portfolio</p>
        </div>
        <button
          type="button"
          onClick={() => {
            try {
              window.sessionStorage.setItem(SESSION_KEY, "1");
            } catch {
              // Ignore
            }
            setActive(false);
          }}
          className="border border-white/25 px-3 py-1.5 text-[11px] uppercase tracking-[0.12em] text-white transition hover:border-white"
        >
          Skip
        </button>
      </div>

      <div className="flex items-end justify-between">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#A9A5A0]">
          Mumbai, India
        </p>
        <p className="font-mono text-[clamp(3.5rem,11vw,8rem)] font-medium leading-none tracking-[-0.04em] tabular-nums">
          {count}
        </p>
      </div>
    </div>
  );
}
