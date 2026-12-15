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

function buildOrganicSteps(): [number, number, number, number] {
  const step1 = 18 + Math.floor(Math.random() * 14); // 18..31
  const step2 = 54 + Math.floor(Math.random() * 18); // 54..71
  return [0, step1, step2, 100];
}

function splitThreeDigits(value: number): [string, string, string] {
  const padded = String(value).padStart(3, " ");
  return [padded[0] ?? " ", padded[1] ?? " ", padded[2] ?? "0"];
}

type ReelState = {
  from: number;
  to: number;
  flipping: boolean;
};

export function IntroCurtain() {
  const pathname = usePathname();
  const [phase, setPhase] = useState<"idle" | "counting" | "wiping" | "done">(
    "idle"
  );
  const [reel, setReel] = useState<ReelState>({
    from: 0,
    to: 0,
    flipping: false,
  });
  const [progressValue, setProgressValue] = useState(0);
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
    const rafs: number[] = [];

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
      for (const id of rafs) window.cancelAnimationFrame(id);
      window.__vmIntroDone = true;
      delete document.documentElement.dataset.intro;
      delete document.documentElement.dataset.introMounted;
      emitIntroDoneOnce();
      setPhase("done");
    };

    const triggerSlotStep = (fromVal: number, toVal: number) => {
      if (canceled || completedRef.current) return;
      setReel({ from: fromVal, to: toVal, flipping: false });
      setProgressValue(toVal);

      // Commit resting row state before engaging 1.25s dual-row slot flip
      const r1 = window.requestAnimationFrame(() => {
        if (canceled || completedRef.current) return;
        const r2 = window.requestAnimationFrame(() => {
          if (canceled || completedRef.current) return;
          setReel({ from: fromVal, to: toVal, flipping: true });
        });
        rafs.push(r2);
      });
      rafs.push(r1);
    };

    const startWipe = () => {
      if (canceled || completedRef.current) return;
      setPhase("wiping");

      // Dispatch vm:intro-done once the upward wipe clears the top ~65% hero band
      schedule(() => {
        if (completedRef.current) return;
        delete document.documentElement.dataset.intro;
        emitIntroDoneOnce();
      }, 780);

      schedule(completeIntro, 1280);
    };

    const initRaf = window.requestAnimationFrame(() => {
      if (canceled) return;
      const steps = buildOrganicSteps();
      setReel({ from: steps[0], to: steps[0], flipping: false });
      setProgressValue(steps[0]);
      setPhase("counting");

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
        // ~600ms beat at 0 -> 3x 1.35s smooth slot climbs -> 700ms hold at 100 -> 1.28s wipe
        await minStep(600);
        if (canceled || completedRef.current) return;
        triggerSlotStep(steps[0], steps[1]);

        await Promise.all([minStep(1350), waitFonts]);
        if (canceled || completedRef.current) return;
        triggerSlotStep(steps[1], steps[2]);

        await Promise.all([minStep(1350), waitHeroImage()]);
        if (canceled || completedRef.current) return;
        triggerSlotStep(steps[2], steps[3]);

        await minStep(1350);
        if (canceled || completedRef.current) return;
        setReel({ from: steps[3], to: steps[3], flipping: false });

        await minStep(700); // intentional pause at 100 before exit wipe
        startWipe();
      })();
    });
    rafs.push(initRaf);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        completeIntro();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      canceled = true;
      for (const id of timers) window.clearTimeout(id);
      for (const id of rafs) window.cancelAnimationFrame(id);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [pathname]);

  useEffect(() => {
    if (phase === "counting") {
      document.documentElement.dataset.introMounted = "true";
    }
  }, [phase]);

  if (phase === "idle" || phase === "done") return null;

  const progressFraction = progressValue / 100;
  const remaining = 1 - progressFraction;
  const fromDigits = splitThreeDigits(reel.from);
  const toDigits = splitThreeDigits(reel.to);
  const isFinalTarget = reel.to === 100;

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
          className="inline-flex min-h-[44px] min-w-[44px] items-center border border-white/20 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-white/70 transition hover:border-white hover:bg-white hover:text-black cursor-pointer"
        >
          Skip intro
        </button>
      </div>

      <div className="intro-loader-progress">
        <div
          className="intro-loader-progress-track"
          style={{
            transform: `translate3d(0, ${(remaining * 100).toFixed(4)}%, 0)`,
          }}
        >
          <div
            className="intro-loader-progress-block"
            style={{
              transform: `translate3d(0, ${(-remaining * 100).toFixed(4)}%, 0)`,
            }}
          >
            <div
              className={`intro-loader-progress-value${
                reel.flipping ? " is-flipping" : ""
              }${isFinalTarget ? " is-final" : ""}`}
              aria-hidden="true"
            >
              {fromDigits.map((ch, idx) => (
                <span
                  key={`from-${idx}`}
                  className={`intro-loader-digit intro-loader-digit-${idx}`}
                >
                  {ch === " " ? "\u00A0" : ch}
                </span>
              ))}
            </div>
            <div
              className={`intro-loader-progress-value${
                reel.flipping ? " is-flipping" : ""
              }${isFinalTarget ? " is-final" : ""}`}
              aria-hidden="true"
            >
              {toDigits.map((ch, idx) => (
                <span
                  key={`to-${idx}`}
                  className={`intro-loader-digit intro-loader-digit-${idx}`}
                >
                  {ch === " " ? "\u00A0" : ch}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
