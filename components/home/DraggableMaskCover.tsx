"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";

type DraggableMaskCoverProps = {
  portraitSrc: string;
  portraitAlt: string;
};

export function DraggableMaskCover({
  portraitSrc,
  portraitAlt,
}: DraggableMaskCoverProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const xRef = useRef(0);
  const draggingRef = useRef(false);
  const startClientXRef = useRef(0);
  const startOffsetXRef = useRef(0);
  const maxDragRef = useRef(200);
  const releaseRafRef = useRef(0);
  const [dragging, setDragging] = useState(false);
  const [a11yValue, setA11yValue] = useState(0);
  const [interactiveDesktop, setInteractiveDesktop] = useState(false);

  const applyOffset = useCallback((nextX: number) => {
    xRef.current = nextX;
    if (rootRef.current) {
      rootRef.current.style.setProperty("--x", `${nextX.toFixed(2)}px`);
    }
  }, []);

  const stopReleaseAnimation = useCallback(() => {
    if (releaseRafRef.current) {
      window.cancelAnimationFrame(releaseRafRef.current);
      releaseRafRef.current = 0;
    }
  }, []);

  const animateBackToZero = useCallback(() => {
    stopReleaseAnimation();
    const tick = () => {
      const current = xRef.current;
      if (Math.abs(current) < 0.4) {
        applyOffset(0);
        setA11yValue(0);
        releaseRafRef.current = 0;
        return;
      }
      const next = current * 0.84;
      applyOffset(next);
      releaseRafRef.current = window.requestAnimationFrame(tick);
    };
    releaseRafRef.current = window.requestAnimationFrame(tick);
  }, [applyOffset, stopReleaseAnimation]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const mqDesktop = window.matchMedia(
      "(min-width: 992px) and (hover: hover) and (pointer: fine)"
    );
    const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateMode = () => {
      const active = mqDesktop.matches && !mqReduced.matches;
      setInteractiveDesktop(active);
      if (!active) {
        stopReleaseAnimation();
        applyOffset(0);
        setA11yValue(0);
      }
    };

    const rafId = window.requestAnimationFrame(updateMode);
    mqDesktop.addEventListener("change", updateMode);
    mqReduced.addEventListener("change", updateMode);

    return () => {
      window.cancelAnimationFrame(rafId);
      stopReleaseAnimation();
      mqDesktop.removeEventListener("change", updateMode);
      mqReduced.removeEventListener("change", updateMode);
    };
  }, [applyOffset, stopReleaseAnimation]);

  const computeClamp = (rawX: number) => {
    const rect = rootRef.current?.getBoundingClientRect();
    const limit = rect ? Math.min(260, Math.max(120, rect.width * 0.2)) : 200;
    maxDragRef.current = limit;
    return Math.max(-limit, Math.min(limit, rawX));
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (!interactiveDesktop || event.button !== 0) return;
    stopReleaseAnimation();
    draggingRef.current = true;
    startClientXRef.current = event.clientX;
    startOffsetXRef.current = xRef.current;
    setDragging(true);
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // Ignore if synthetic pointer capture isn't active
    }
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current || !interactiveDesktop) return;
    const delta = event.clientX - startClientXRef.current;
    const next = computeClamp(startOffsetXRef.current + delta);
    applyOffset(next);
    setA11yValue(Math.round(next));
  };

  const handlePointerEnd = (event: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    setDragging(false);
    try {
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
    } catch {
      // Ignore
    }
    animateBackToZero();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!interactiveDesktop) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      stopReleaseAnimation();
      const next = computeClamp(xRef.current - 48);
      applyOffset(next);
      setA11yValue(Math.round(next));
      window.setTimeout(() => animateBackToZero(), 420);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      stopReleaseAnimation();
      const next = computeClamp(xRef.current + 48);
      applyOffset(next);
      setA11yValue(Math.round(next));
      window.setTimeout(() => animateBackToZero(), 420);
    } else if (event.key === "Home" || event.key === "Escape") {
      stopReleaseAnimation();
      applyOffset(0);
      setA11yValue(0);
    }
  };

  return (
    <div
      ref={rootRef}
      data-hero-media="true"
      data-area-cursor={interactiveDesktop ? "Drag me" : undefined}
      data-dragging={dragging ? "true" : "false"}
      role={interactiveDesktop ? "slider" : undefined}
      tabIndex={interactiveDesktop ? 0 : undefined}
      aria-label={
        interactiveDesktop
          ? "Interactive studio portrait composition. Drag horizontally or press left and right arrow keys."
          : undefined
      }
      aria-valuemin={interactiveDesktop ? -260 : undefined}
      aria-valuemax={interactiveDesktop ? 260 : undefined}
      aria-valuenow={interactiveDesktop ? a11yValue : undefined}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      onKeyDown={handleKeyDown}
      className="draggable-mask-root"
    >
      {/* Opposing background layer with architectural grid + safe portrait framing */}
      <div className="draggable-mask-media">
        <div className="draggable-mask-spread">
          <div className="draggable-mask-meta">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/55">
              Systems / AI Infrastructure
            </span>
            <p className="mt-2 max-w-[26ch] text-[15px] leading-[1.35] text-white/85">
              Next.js interfaces, idempotent webhook ledgers & Python research extraction pipelines.
            </p>
          </div>

          <div className="draggable-mask-portrait-frame">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={portraitSrc}
              alt={portraitAlt}
              width={1086}
              height={1448}
              decoding="async"
              fetchPriority="high"
              className="h-full w-full object-cover object-[50%_18%] grayscale contrast-[1.08]"
              draggable={false}
            />
          </div>

          <div className="draggable-mask-spec font-mono text-[11px] uppercase tracking-[0.14em] text-white/55">
            <span>MagiQ AI · Remote</span>
            <span>Mumbai, IN · ©2026</span>
          </div>
        </div>
      </div>

      {/* Reference-faithful left 41.67% interactive foreground shutter/mask hotspot */}
      <div className="draggable-mask-hotspot" aria-hidden="true">
        <div className="flex h-full flex-col justify-between p-5 lg:p-7">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/50">
            01 / Studio Field
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/65">
            Full-Stack · SaaS · AI
          </span>
        </div>
      </div>
    </div>
  );
}
