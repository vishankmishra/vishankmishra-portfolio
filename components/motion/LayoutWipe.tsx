"use client";

import { usePathname, useRouter } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useSmoothScroll } from "@/components/motion/SmoothScrollProvider";

type WipePhase = "idle" | "covering" | "revealing";

type TransitionContextValue = {
  navigateWithWipe: (href: string) => void;
  isTransitioning: boolean;
};

const TransitionContext = createContext<TransitionContextValue>({
  navigateWithWipe: () => {},
  isTransitioning: false,
});

export function useTransitionNavigation() {
  return useContext(TransitionContext);
}

export function LayoutWipeProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { scrollToTopImmediate } = useSmoothScroll();
  const [phase, setPhase] = useState<WipePhase>("idle");
  const pendingHrefRef = useRef<string | null>(null);
  const originPathRef = useRef<string | null>(null);
  const timersRef = useRef<number[]>([]);

  const clearAllTimers = useCallback(() => {
    for (const id of timersRef.current) window.clearTimeout(id);
    timersRef.current = [];
  }, []);

  const schedule = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
  }, []);

  const resetWipe = useCallback(() => {
    clearAllTimers();
    pendingHrefRef.current = null;
    setPhase("idle");
  }, [clearAllTimers]);

  const navigateWithWipe = useCallback(
    (href: string) => {
      if (typeof window === "undefined") return;

      const targetPath = href.split("#")[0]?.split("?")[0] || "/";
      if (targetPath === pathname) {
        router.push(href);
        return;
      }

      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReduced) {
        router.push(href);
        return;
      }

      clearAllTimers();
      originPathRef.current = pathname;
      pendingHrefRef.current = targetPath;
      setPhase("covering");
      window.dispatchEvent(new CustomEvent("vm:wipe-start"));

      // Execute router.push once bottom-up black wipe covers 100% of viewport (~580ms = 40% of 1450ms)
      schedule(() => {
        router.push(href);
      }, 580);

      // Fail-safe reset in case route push stalls or fails silently
      schedule(() => {
        resetWipe();
      }, 2400);
    },
    [clearAllTimers, pathname, resetWipe, router, schedule]
  );

  // Observe committed destination pathname change and finish reveal phase cleanly
  useEffect(() => {
    if (
      phase !== "covering" ||
      !pendingHrefRef.current ||
      pathname === originPathRef.current
    ) {
      return;
    }

    clearAllTimers();
    const rafId = window.requestAnimationFrame(() => {
      scrollToTopImmediate();
      setPhase("revealing");
      window.dispatchEvent(new CustomEvent("vm:wipe-reveal"));
      schedule(() => {
        resetWipe();
      }, 860);
    });

    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [clearAllTimers, pathname, phase, resetWipe, schedule, scrollToTopImmediate]);

  useEffect(() => clearAllTimers, [clearAllTimers]);

  const isTransitioning = phase !== "idle";

  return (
    <TransitionContext.Provider value={{ navigateWithWipe, isTransitioning }}>
      <div className={phase === "covering" ? "layout-exiting" : undefined}>
        {children}
      </div>
      {phase !== "idle" && (
        <div
          className="layout-wipe"
          data-phase={phase}
          aria-hidden="true"
        />
      )}
    </TransitionContext.Provider>
  );
}
