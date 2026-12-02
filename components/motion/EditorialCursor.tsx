"use client";

import { useEffect, useRef, useState } from "react";

export function EditorialCursor() {
  const pillRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!finePointer || reducedMotion) return;

    let rafId = 0;
    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;

    const animate = () => {
      currentX += (targetX - currentX) * 0.22;
      currentY += (targetY - currentY) * 0.22;
      if (pillRef.current) {
        pillRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      }
      rafId = window.requestAnimationFrame(animate);
    };

    const onMove = (event: MouseEvent) => {
      setEnabled(true);
      targetX = event.clientX + 16;
      targetY = event.clientY + 16;

      const target = (event.target as HTMLElement | null)?.closest(
        "[data-cursor]"
      );
      setLabel(target?.getAttribute("data-cursor") ?? null);
    };

    const onLeave = () => {
      setLabel(null);
    };

    rafId = window.requestAnimationFrame(animate);
    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      ref={pillRef}
      aria-hidden="true"
      className={`pointer-events-none fixed left-0 top-0 z-50 border border-[var(--ink)] bg-[var(--ink)] px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--paper)] transition-opacity duration-200 ${
        label ? "opacity-100" : "opacity-0"
      }`}
    >
      {label ?? ""}
    </div>
  );
}
