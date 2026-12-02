"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

let introHandledInSpa = false;

export function dispatchIntroDone() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("vm:intro-done"));
  }
}

export function IntroCurtain() {
  const pathname = usePathname();
  const [phase, setPhase] = useState<"idle" | "counting" | "wiping" | "done">(
    "idle"
  );
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced || introHandledInSpa || pathname !== "/") {
      introHandledInSpa = true;
      dispatchIntroDone();
      return;
    }

    introHandledInSpa = true;
    const duration = 1150;
    const start = performance.now();
    let rafId = 0;
    let wipeTimer = 0;
    let doneTimer = 0;

    const finishImmediately = () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(wipeTimer);
      window.clearTimeout(doneTimer);
      setPhase("done");
      dispatchIntroDone();
    };

    const tick = (now: number) => {
      setPhase((prev) => (prev === "idle" ? "counting" : prev));
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * 100));

      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        wipeTimer = window.setTimeout(() => {
          setPhase("wiping");
          dispatchIntroDone();
          doneTimer = window.setTimeout(() => {
            setPhase("done");
          }, 720);
        }, 120);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        finishImmediately();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(wipeTimer);
      window.clearTimeout(doneTimer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [pathname]);

  if (phase === "idle" || phase === "done") return null;

  return (
    <div
      data-exiting={phase === "wiping" ? "true" : "false"}
      className="intro-curtain dark-surface fixed inset-0 z-50 flex flex-col justify-between bg-[var(--black)] px-6 py-8 text-[var(--white)] md:px-16 md:py-12"
      aria-hidden="true"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="text-[clamp(1.1rem,2vw,1.75rem)] font-medium uppercase leading-[1.15] tracking-[-0.02em]">
          <p>Vishank Mishra</p>
          <p className="text-[#A9A5A0]">Portfolio ©2026</p>
        </div>
        <button
          type="button"
          onClick={() => {
            setPhase("done");
            dispatchIntroDone();
          }}
          className="border border-white/25 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-white transition hover:border-white hover:bg-white hover:text-black"
        >
          Skip
        </button>
      </div>

      <div className="flex items-end justify-between">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#A9A5A0]">
          Mumbai, India
        </p>
        <p className="font-mono text-[clamp(4.25rem,12vw,9.5rem)] font-normal leading-[0.85] tracking-[-0.04em] tabular-nums">
          {count}
        </p>
      </div>
    </div>
  );
}
