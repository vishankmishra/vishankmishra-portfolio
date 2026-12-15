"use client";

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useSmoothScroll } from "@/components/motion/SmoothScrollProvider";

const LEGACY_CURSOR_MAP: Record<string, string> = {
  VIEW: "See more",
  EXPLORE: "See more",
  OPEN: "See more",
  EMAIL: "Send a message",
  DRAG: "DRAG\nME",
};

function resolveCursorLabel(el: Element | null): string | null {
  if (!el) return null;
  const host = el.closest("[data-area-cursor], [data-cursor]");
  if (!host) return null;
  const explicit = host.getAttribute("data-area-cursor");
  if (explicit) return explicit;
  const legacy = host.getAttribute("data-cursor");
  if (!legacy) return null;
  return LEGACY_CURSOR_MAP[legacy.toUpperCase()] ?? legacy;
}

export function AreaCursor() {
  const pathname = usePathname();
  const { subscribe } = useSmoothScroll();
  const rootRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const [clicked, setClicked] = useState(false);
  const [fading, setFading] = useState(false);
  const lastPointerRef = useRef<{ x: number; y: number } | null>(null);
  const activeLabelRef = useRef<string | null>(null);
  const fadingRef = useRef<boolean>(false);
  const fadeTimerRef = useRef<number>(0);
  const clickTimerRef = useRef<number>(0);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const desktopFineQuery = window.matchMedia(
      "(min-width: 992px) and (hover: hover) and (pointer: fine)"
    );
    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!desktopFineQuery.matches || reducedQuery.matches) return;

    const showLabel = (next: string) => {
      if (activeLabelRef.current === next && !fadingRef.current) return;
      window.clearTimeout(fadeTimerRef.current);
      fadingRef.current = false;
      activeLabelRef.current = next;
      setFading(false);
      setLabel(next);
    };

    const hideWithFade = () => {
      if (fadingRef.current || !activeLabelRef.current) return;
      window.clearTimeout(fadeTimerRef.current);
      fadingRef.current = true;
      setFading(true);
      fadeTimerRef.current = window.setTimeout(() => {
        activeLabelRef.current = null;
        fadingRef.current = false;
        setLabel(null);
        setFading(false);
        setDragging(false);
      }, 460);
    };

    const evaluateTargetAt = (x: number, y: number) => {
      if (x < 0 || y < 0 || x > window.innerWidth || y > window.innerHeight) {
        return;
      }
      const hit = document.elementFromPoint(x, y);
      const next = resolveCursorLabel(hit);
      if (next) {
        showLabel(next);
      } else {
        hideWithFade();
      }
    };

    const onMouseMove = (event: MouseEvent) => {
      const x = event.clientX;
      const y = event.clientY;
      lastPointerRef.current = { x, y };

      if (rootRef.current) {
        rootRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }

      const next = resolveCursorLabel(event.target as Element | null);
      if (next) {
        showLabel(next);
      } else {
        evaluateTargetAt(x, y);
      }
    };

    const onMouseDown = () => {
      if (!lastPointerRef.current) return;
      const hit = document.elementFromPoint(
        lastPointerRef.current.x,
        lastPointerRef.current.y
      );
      if (resolveCursorLabel(hit)) {
        setDragging(true);
      }
    };

    const onMouseUp = () => {
      setDragging(false);
      if (!lastPointerRef.current) return;
      const hit = document.elementFromPoint(
        lastPointerRef.current.x,
        lastPointerRef.current.y
      );
      if (resolveCursorLabel(hit)) {
        setClicked(true);
        window.clearTimeout(clickTimerRef.current);
        clickTimerRef.current = window.setTimeout(() => setClicked(false), 700);
      }
    };

    const onDocLeave = () => {
      lastPointerRef.current = null;
      hideWithFade();
    };

    const onLabelEvent = (event: Event) => {
      const custom = event as CustomEvent<string>;
      if (custom.detail) {
        showLabel(custom.detail);
      }
    };

    const onScrollSync = () => {
      const p = lastPointerRef.current;
      if (!p) return;
      evaluateTargetAt(p.x, p.y);
    };

    const unsubLenis = subscribe(onScrollSync);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown, { passive: true });
    window.addEventListener("mouseup", onMouseUp, { passive: true });
    window.addEventListener("scroll", onScrollSync, { passive: true });
    window.addEventListener("vm:cursor-label", onLabelEvent);
    window.addEventListener("vm:wipe-start", hideWithFade);
    document.addEventListener("mouseleave", onDocLeave);

    return () => {
      unsubLenis();
      window.clearTimeout(fadeTimerRef.current);
      window.clearTimeout(clickTimerRef.current);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("scroll", onScrollSync);
      window.removeEventListener("vm:cursor-label", onLabelEvent);
      window.removeEventListener("vm:wipe-start", hideWithFade);
      document.removeEventListener("mouseleave", onDocLeave);
    };
  }, [subscribe]);

  useLayoutEffect(() => {
    if (!label || !rootRef.current || !lastPointerRef.current) return;
    const { x, y } = lastPointerRef.current;
    rootRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  }, [label]);

  useEffect(() => {
    if (typeof window === "undefined" || !lastPointerRef.current) return;
    const rafId = window.requestAnimationFrame(() => {
      const p = lastPointerRef.current;
      if (!p) return;
      const hit = document.elementFromPoint(p.x, p.y);
      const next = resolveCursorLabel(hit);
      if (!next && activeLabelRef.current) {
        fadingRef.current = true;
        setFading(true);
        window.clearTimeout(fadeTimerRef.current);
        fadeTimerRef.current = window.setTimeout(() => {
          activeLabelRef.current = null;
          fadingRef.current = false;
          setLabel(null);
          setFading(false);
          setDragging(false);
        }, 280);
      }
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [pathname]);

  if (!label) return null;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className={`area-cursor ${dragging ? "area-cursor-dragging" : ""} ${
        clicked ? "area-cursor-clicked" : ""
      } ${fading ? "area-cursor-fading" : ""}`}
    >
      <div className="area-cursor-wrapper">
        <div className="area-cursor-ring">
          <span className="area-cursor-label">{label}</span>
        </div>
      </div>
    </div>
  );
}
