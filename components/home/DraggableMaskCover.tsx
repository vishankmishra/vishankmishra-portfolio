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
  const releaseRafRef = useRef(0);
  const [dragging, setDragging] = useState(false);
  const [a11yValue, setA11yValue] = useState(0);
  const [interactiveDesktop, setInteractiveDesktop] = useState(false);

  const applyProgress = useCallback((nextX: number) => {
    const clampedX = Math.max(0, nextX);
    xRef.current = clampedX;
    const width = rootRef.current?.clientWidth || 1200;
    const maxDrag = Math.min(220, Math.max(160, width * 0.17));
    const ratio = Math.min(1, clampedX / maxDrag);
    if (rootRef.current) {
      rootRef.current.style.setProperty("--x", `${clampedX.toFixed(2)}px`);
      rootRef.current.style.setProperty("--reveal", ratio.toFixed(4));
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
      if (current < 0.6) {
        applyProgress(0);
        setA11yValue(0);
        releaseRafRef.current = 0;
        return;
      }
      applyProgress(current * 0.84);
      releaseRafRef.current = window.requestAnimationFrame(tick);
    };
    releaseRafRef.current = window.requestAnimationFrame(tick);
  }, [applyProgress, stopReleaseAnimation]);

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
        applyProgress(0);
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
  }, [applyProgress, stopReleaseAnimation]);

  const computeClamp = (rawX: number) => {
    const rect = rootRef.current?.getBoundingClientRect();
    const maxRight = rect ? Math.min(240, Math.max(180, rect.width * 0.2)) : 220;
    return Math.max(0, Math.min(maxRight, rawX));
  };

  const handleHotspotPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (!interactiveDesktop || event.button !== 0) return;
    stopReleaseAnimation();
    draggingRef.current = true;
    startClientXRef.current = event.clientX;
    startOffsetXRef.current = xRef.current;
    setDragging(true);
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // Ignore synthetic events
    }
  };

  const handleHotspotPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current || !interactiveDesktop) return;
    const delta = event.clientX - startClientXRef.current;
    const next = computeClamp(startOffsetXRef.current + delta);
    applyProgress(next);
    setA11yValue(Math.round(next));
  };

  const handleHotspotPointerEnd = (event: PointerEvent<HTMLDivElement>) => {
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
    if (event.key === "ArrowRight") {
      event.preventDefault();
      stopReleaseAnimation();
      const next = computeClamp(xRef.current + 64);
      applyProgress(next);
      setA11yValue(Math.round(next));
      window.setTimeout(() => animateBackToZero(), 460);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      stopReleaseAnimation();
      const next = computeClamp(xRef.current - 64);
      applyProgress(next);
      setA11yValue(Math.round(next));
    } else if (event.key === "Home" || event.key === "Escape") {
      stopReleaseAnimation();
      applyProgress(0);
      setA11yValue(0);
    }
  };

  return (
    <div
      ref={rootRef}
      data-hero-media="true"
      data-dragging={dragging ? "true" : "false"}
      role={interactiveDesktop ? "slider" : undefined}
      tabIndex={interactiveDesktop ? 0 : undefined}
      aria-label={
        interactiveDesktop
          ? "Interactive studio hero composition. Drag horizontally from the portrait frame or use right arrow key to expand."
          : undefined
      }
      aria-valuemin={interactiveDesktop ? 0 : undefined}
      aria-valuemax={interactiveDesktop ? 380 : undefined}
      aria-valuenow={interactiveDesktop ? a11yValue : undefined}
      onKeyDown={handleKeyDown}
      className="draggable-mask-root"
    >
      <div className="draggable-mask-window">
        {interactiveDesktop && (
          <div
            className="draggable-mask-hotspot"
            data-area-cursor={"DRAG\nME"}
            onPointerDown={handleHotspotPointerDown}
            onPointerMove={handleHotspotPointerMove}
            onPointerUp={handleHotspotPointerEnd}
            onPointerCancel={handleHotspotPointerEnd}
          />
        )}

        <div className="draggable-mask-media">
          <div className="draggable-mask-spread">
            <div className="draggable-mask-portrait-frame">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={portraitSrc}
                alt={portraitAlt}
                width={1086}
                height={1448}
                decoding="async"
                fetchPriority="high"
                className="h-full w-full object-contain object-center"
                draggable={false}
              />
            </div>

            <div className="draggable-mask-field-panel" aria-hidden="true">
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-white/60">
                <span>Engineering Scope</span>
                <span>MagiQ AI · Independent Builds</span>
              </div>

              <div className="my-auto grid grid-cols-2 gap-6 py-4">
                <div>
                  <p className="text-[20px] leading-[1.15] text-white">
                    Product UX &amp; TypeScript Systems
                  </p>
                  <p className="mt-2 text-[14px] leading-[1.4] text-white/70">
                    Onboarding walkthroughs, multi-filter discovery, and Next.js operational surfaces.
                  </p>
                </div>
                <div>
                  <p className="text-[20px] leading-[1.15] text-white">
                    Search, Scraping &amp; Billing Clarity
                  </p>
                  <p className="mt-2 text-[14px] leading-[1.4] text-white/70">
                    Elasticsearch contacts APIs, hybrid Playwright extraction, and credit-aware UX.
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-white/15 pt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-white/60">
                <span>Mumbai, India</span>
                <span>Release back to fold</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
