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

function buildOrganicSteps(): [number, number, number, number, number] {
  const step1 = 18 + Math.floor(Math.random() * 14); // 18..31
  const step2 = 46 + Math.floor(Math.random() * 18); // 46..63
  const step3 = 76 + Math.floor(Math.random() * 16); // 76..91
  return [0, step1, step2, step3, 100];
}

export function IntroCurtain() {
  const pathname = usePathname();
  const [phase, setPhase] = useState<"idle" | "counting" | "wiping" | "done">(
    "idle"
  );
  const [steps, setSteps] = useState<number[]>([0, 24, 58, 86, 100]);
  const [stepIdx, setStepIdx] = useState(0);
  const progressValue = steps[stepIdx] ?? 100;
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

      // Dispatch vm:intro-done once the upward wipe clears the top ~65% hero band
      schedule(() => {
        if (completedRef.current) return;
        delete document.documentElement.dataset.intro;
        emitIntroDoneOnce();
      }, 720);

      schedule(completeIntro, 1120);
    };

    const rafId = window.requestAnimationFrame(() => {
      if (canceled) return;
      document.documentElement.dataset.introMounted = "true";
      setSteps(buildOrganicSteps());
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
        // ~2.2s smooth variable climb -> ~0.8s intentional hold at 100 -> ~1.1s wipe = ~4.1s total (D2)
        await minStep(440);
        if (canceled || completedRef.current) return;
        setStepIdx(1);

        await Promise.all([minStep(620), waitFonts]);
        if (canceled || completedRef.current) return;
        setStepIdx(2);

        await Promise.all([minStep(640), waitHeroImage()]);
        if (canceled || completedRef.current) return;
        setStepIdx(3);

        await minStep(500);
        if (canceled || completedRef.current) return;
        setStepIdx(4); // docked cleanly at 100

        await minStep(800); // intentional pause at 100 before exit wipe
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
  const progressFraction = progressValue / 100;

  return (
    <div
      data-exiting={phase === "wiping" ? "true" : "false"}
      className="intro-loader"
      role="status"
      aria-label="Loading portfolio"
    >
      <div className="intro-loader-description">
        <p className="intro-loader-title">Vishank Mishra</p>
        <p className="intro-loader-subtitle">Portfolio ©2026</p>
      </div>

      <div className="intro-loader-skip-cell">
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
          className="inline-flex min-h-[44px] min-w-[44px] items-center border border-white/25 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-white transition hover:border-white hover:bg-white hover:text-black cursor-pointer"
        >
          Skip intro
        </button>
      </div>

      <div className="intro-loader-progress">
        <div
          className="intro-loader-progress-block"
          style={{
            transform: `translate3d(0, calc(${-progressFraction} * (100vh - 168px - 1em)), 0)`,
          }}
        >
          <span
            className="intro-loader-progress-value"
            aria-hidden="true"
            key={digits}
          >
            {Array.from(digits).map((ch, idx) => (
              <span
                key={`${digits}-${idx}`}
                className={`intro-loader-digit intro-loader-digit-${Math.min(
                  idx,
                  2
                )}`}
              >
                {ch}
              </span>
            ))}
          </span>
        </div>
      </div>
    </div>
  );
}
