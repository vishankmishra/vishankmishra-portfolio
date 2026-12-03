"use client";

import Lenis from "lenis";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  type ReactNode,
} from "react";

type ScrollListener = (scrollY: number) => void;

type SmoothScrollContextValue = {
  stop: () => void;
  start: () => void;
  subscribe: (fn: ScrollListener) => () => void;
};

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  stop: () => {},
  start: () => {},
  subscribe: () => () => {},
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const listenersRef = useRef<Set<ScrollListener>>(new Set());

  const stop = useCallback(() => {
    lenisRef.current?.stop();
  }, []);

  const start = useCallback(() => {
    lenisRef.current?.start();
  }, []);

  const subscribe = useCallback((fn: ScrollListener) => {
    listenersRef.current.add(fn);
    return () => {
      listenersRef.current.delete(fn);
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const notifyListeners = (y: number) => {
      for (const listener of listenersRef.current) {
        listener(y);
      }
    };

    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    if (reducedMotionQuery.matches) {
      const onNativeScroll = () => notifyListeners(window.scrollY);
      window.addEventListener("scroll", onNativeScroll, { passive: true });
      return () => {
        window.removeEventListener("scroll", onNativeScroll);
      };
    }

    const lenis = new Lenis({
      lerp: 0.11,
      smoothWheel: true,
      syncTouch: false,
      anchors: true,
    });

    lenisRef.current = lenis;
    (window as Window & { __vmLenis?: Lenis }).__vmLenis = lenis;

    lenis.on("scroll", ({ scroll }: { scroll: number }) => {
      notifyListeners(scroll);
    });

    let rafId = 0;
    let canceled = false;

    const raf = (time: number) => {
      if (canceled) return;
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      canceled = true;
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
      delete (window as Window & { __vmLenis?: Lenis }).__vmLenis;
    };
  }, []);

  return (
    <SmoothScrollContext.Provider value={{ stop, start, subscribe }}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
