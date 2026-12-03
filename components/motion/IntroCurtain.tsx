"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

declare global {
  interface Window {
    __vmIntroEligible?: boolean;
    __vmIntroDone?: boolean;
  }
}

export function dispatchIntroDone() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("vm:intro-done"));
  }
}

const MILESTONES = [0, 23, 68, 94, 100] as const;

export function IntroCurtain() {
  const pathname = usePathname();
  const [phase, setPhase] = useState<"idle" | "counting" | "wiping" | "done">(
    "idle"
  );
  const [stepIdx, setStepIdx] = useState(0);
  const progressValue = MILESTONES[stepIdx] ?? 100;
  const completedRef = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const isEligible =
      pathname === "/" &&
      !prefersReduced &&
      window.__vmIntroEligible === true &&
      window.__vmIntroDone !== true;

    if (!isEligible) {
      delete document.documentElement.dataset.intro;
      delete document.documentElement.dataset.introMounted;
      if (prefersReduced) {
        window.__vmIntroDone = true;
      }
      return;
    }

    let canceled = false;
    let introDoneDispatched = false;
    const timers: number[] = [];

    const emitIntroDoneOnce = () => {
      if (introDoneDispatched) return;
      introDoneDispatched = true;
      dispatchIntroDone();
    };

    const schedule = (fn: () => void, ms: number) => {
      const id = window.setTimeout(() => {
        if (!canceled) fn();
      }, ms);
      timers.push(id);
      return id;
    };

    const completeIntro = () => {
      if (canceled || completedRef.current) return;
      completedRef.current = true;
      for (const id of timers) window.clearTimeout(id);
      window.__vmIntroDone = true;
      delete document.documentElement.dataset.intro;
      delete document.documentElement.dataset.introMounted;
      emitIntroDoneOnce();
      setPhase("done");
    };

    const startWipe = () => {
      if (canceled || completedRef.current) return;
      setPhase("wiping");

      // Dispatch vm:intro-done once the upward curtain has uncovered the top ~60% hero band
      schedule(() => {
        if (completedRef.current) return;
        delete document.documentElement.dataset.intro;
        emitIntroDoneOnce();
      }, 650);

      schedule(completeIntro, 1260);
    };

    const rafId = window.requestAnimationFrame(() => {
      if (canceled) return;
      document.documentElement.dataset.introMounted = "true";
      setPhase("counting");
      setStepIdx(0);

      const waitWithCap = (promise: Promise<unknown>, capMs: number) =>
        Promise.race([
          promise.catch(() => {}),
          new Promise<void>((res) => schedule(res, capMs)),
        ]);

      const waitFonts =
        document.fonts && document.fonts.ready
          ? waitWithCap(document.fonts.ready, 900)
          : Promise.resolve();

      const waitHeroImage = () => {
        const heroImg = document.querySelector<HTMLImageElement>(
          "[data-hero-media] img, main img"
        );
        if (!heroImg) return Promise.resolve();
        if (heroImg.complete && heroImg.naturalWidth > 0) {
          return waitWithCap(heroImg.decode?.() ?? Promise.resolve(), 350);
        }
        return waitWithCap(
          new Promise<void>((res) => {
            const done = () => res();
            heroImg.addEventListener("load", done, { once: true });
            heroImg.addEventListener("error", done, { once: true });
          }),
          800
        );
      };

      const minStep = (ms: number) =>
        new Promise<void>((res) => schedule(res, ms));

      (async () => {
        await minStep(260);
        if (canceled || completedRef.current) return;
        setStepIdx(1); // 23

        await Promise.all([minStep(420), waitFonts]);
        if (canceled || completedRef.current) return;
        setStepIdx(2); // 68

        await Promise.all([minStep(420), waitHeroImage()]);
        if (canceled || completedRef.current) return;
        setStepIdx(3); // 94

        await minStep(300);
        if (canceled || completedRef.current) return;
        setStepIdx(4); // 100 docked at top-right

        await minStep(260);
        startWipe();
      })();
    });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        completeIntro();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      canceled = true;
      window.cancelAnimationFrame(rafId);
      for (const id of timers) window.clearTimeout(id);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [pathname]);

  if (phase === "idle" || phase === "done") return null;

  const digits = String(progressValue).padStart(2, "0");
  const isThreeDigits = digits.length === 3;
  const tensOrHundreds = isThreeDigits ? digits[0] : digits[0];
  const progressFraction = progressValue / 100;

  return (
    <div
      data-exiting={phase === "wiping" ? "true" : "false"}
      className="intro-loader"
      role="status"
      aria-label="Loading portfolio"
    >
      <div className="intro-loader-description">
        <p>Vishank Mishra</p>
        <p className="text-[var(--rule)]">Portfolio ©2026</p>
        <button
          type="button"
          onClick={() => {
            completedRef.current = true;
            window.__vmIntroDone = true;
            delete document.documentElement.dataset.intro;
            delete document.documentElement.dataset.introMounted;
            dispatchIntroDone();
            setPhase("done");
          }}
          className="mt-6 inline-flex min-h-[44px] min-w-[44px] items-center border border-white/25 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-white transition hover:border-white hover:bg-white hover:text-black"
        >
          Skip intro
        </button>
      </div>

      <div className="intro-loader-progress">
        <div
          className="intro-loader-progress-block"
          style={{
            transform: `translate3d(0, calc(${-progressFraction} * (100vh - 116px - 0.875em)), 0)`,
          }}
        >
          <span
            className="intro-loader-progress-value"
            aria-hidden="true"
            key={digits}
          >
            {isThreeDigits ? (
              <>
                <span className="intro-loader-digit intro-loader-digit-0">
                  1
                </span>
                <span className="intro-loader-digit intro-loader-digit-1">
                  0
                </span>
                <span className="intro-loader-digit intro-loader-digit-2">
                  0
                </span>
              </>
            ) : (
              <>
                <span className="intro-loader-digit intro-loader-digit-0">
                  {tensOrHundreds}
                </span>
                <span className="intro-loader-digit intro-loader-digit-1">
                  {digits[1]}
                </span>
              </>
            )}
          </span>
        </div>
      </div>
    </div>
  );
}
