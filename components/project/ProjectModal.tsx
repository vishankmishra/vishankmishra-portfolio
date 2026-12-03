"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSmoothScroll } from "@/components/motion/SmoothScrollProvider";
import {
  GallerySlideCard,
  buildDeepDiveSlides,
  buildProjectSlides,
} from "@/components/project/MagiQGallerySlides";
import {
  MAGIQ_DEEP_DIVES,
  getMagiQDeepDiveBySlug,
  getProjectBySlug,
} from "@/data/projects";

type ProjectModalProps = {
  kind: "project" | "magiq-deep-dive";
  slug: string;
};

export function ProjectModal({ kind, slug }: ProjectModalProps) {
  const router = useRouter();
  const { stop, start } = useSmoothScroll();

  const modalRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const spacerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const progressBarRef = useRef<HTMLSpanElement>(null);
  const prevFocusRef = useRef<HTMLElement | null>(null);
  const closeTimerRef = useRef<number>(0);
  const openRafRef = useRef<number>(0);
  const maxXRef = useRef<number>(0);

  const [state, setState] = useState<"opening" | "open" | "closing">("opening");
  const stateRef = useRef<"opening" | "open" | "closing">("opening");

  const project =
    kind === "project" ? getProjectBySlug(slug) : getProjectBySlug("magiq-ai");
  const deepDive =
    kind === "magiq-deep-dive" ? getMagiQDeepDiveBySlug(slug) : undefined;

  const isMagiQContext =
    kind === "magiq-deep-dive" || slug === "magiq-ai";

  const surfaceColor =
    deepDive?.surfaceColor ?? project?.surfaceColor ?? "#1e2226";

  const title = deepDive?.title ?? project?.title ?? "Case Study";
  const subtitle = deepDive?.subtitle ?? project?.subtitle ?? "";
  const period = deepDive?.period ?? project?.period ?? "";
  const role = deepDive?.role ?? project?.role ?? "";
  const stack = deepDive?.stack ?? project?.stack ?? [];
  const summary =
    kind === "magiq-deep-dive" && deepDive
      ? deepDive.sections[0]?.body[0] ?? deepDive.subtitle
      : project?.summary ?? "";

  const canonicalPath =
    kind === "magiq-deep-dive"
      ? `/work/magiq-ai/${slug}`
      : `/work/${slug}`;

  const slides = useMemo(() => {
    const resolvedDive =
      kind === "magiq-deep-dive" ? getMagiQDeepDiveBySlug(slug) : undefined;
    if (resolvedDive) {
      return buildDeepDiveSlides(resolvedDive);
    }
    const resolvedProject =
      kind === "project" ? getProjectBySlug(slug) : getProjectBySlug("magiq-ai");
    if (resolvedProject) {
      return buildProjectSlides(resolvedProject);
    }
    return [];
  }, [kind, slug]);

  const finishClose = useCallback(() => {
    start();
    if (prevFocusRef.current?.isConnected) {
      prevFocusRef.current.focus();
    }
    if (window.history.length > 1) {
      router.back();
    } else {
      router.push("/work");
    }
  }, [router, start]);

  const handleClose = useCallback(() => {
    if (stateRef.current === "closing") return;
    window.cancelAnimationFrame(openRafRef.current);

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      stateRef.current = "closing";
      finishClose();
      return;
    }

    stateRef.current = "closing";
    setState("closing");
    window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => {
      finishClose();
    }, 700);
  }, [finishClose]);

  const handleMagiQSwitch = (targetHref: string) => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
    if (trackRef.current) {
      trackRef.current.style.transform = "translate3d(0, 0, 0)";
    }
    if (progressBarRef.current) {
      progressBarRef.current.style.transform = "scaleX(0.08)";
    }
    router.replace(targetHref, { scroll: false });
  };

  // Mount lifecycle: pause Lenis, trap focus, animate entry, guarantee clean unmount resume
  useEffect(() => {
    prevFocusRef.current = document.activeElement as HTMLElement | null;
    stop();

    openRafRef.current = window.requestAnimationFrame(() => {
      if (stateRef.current === "closing") return;
      stateRef.current = "open";
      setState("open");
      closeBtnRef.current?.focus();
    });

    return () => {
      window.cancelAnimationFrame(openRafRef.current);
      window.clearTimeout(closeTimerRef.current);
      start();
    };
  }, [start, stop]);

  // Keyboard Escape + Tab Focus Trap + Arrow horizontal advance
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        handleClose();
        return;
      }

      if (event.key === "ArrowRight" && scrollRef.current) {
        if (window.matchMedia("(min-width: 992px)").matches) {
          event.preventDefault();
          scrollRef.current.scrollBy({ top: 380, behavior: "smooth" });
        }
        return;
      }

      if (event.key === "ArrowLeft" && scrollRef.current) {
        if (window.matchMedia("(min-width: 992px)").matches) {
          event.preventDefault();
          scrollRef.current.scrollBy({ top: -380, behavior: "smooth" });
        }
        return;
      }

      if (event.key === "Tab" && modalRef.current) {
        const focusables = modalRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleClose]);

  // Measure horizontal overflow and synchronize vertical scrollTop -> horizontal translateX (-1:1)
  useEffect(() => {
    const scroller = scrollRef.current;
    const spacer = spacerRef.current;
    const stage = stageRef.current;
    const track = trackRef.current;
    if (!scroller || !spacer || !stage || !track) return;

    const mqDesktop = window.matchMedia("(min-width: 992px)");
    const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateMetrics = () => {
      const desktopActive = mqDesktop.matches && !mqReduced.matches;
      if (!desktopActive) {
        maxXRef.current = 0;
        spacer.style.height = "auto";
        track.style.transform = "translate3d(0, 0, 0)";
        return;
      }

      const maxX = Math.max(0, track.scrollWidth - stage.clientWidth);
      maxXRef.current = maxX;
      spacer.style.height = `${scroller.clientHeight + maxX}px`;

      const clamped = Math.min(maxX, Math.max(0, scroller.scrollTop));
      track.style.transform = `translate3d(-${clamped.toFixed(2)}px, 0, 0)`;
      if (progressBarRef.current) {
        const pct = maxX > 0 ? Math.max(0.08, clamped / maxX) : 1;
        progressBarRef.current.style.transform = `scaleX(${pct.toFixed(3)})`;
      }
    };

    const onScroll = () => {
      if (!mqDesktop.matches || mqReduced.matches) return;
      const maxX = maxXRef.current;
      const clamped = Math.min(maxX, Math.max(0, scroller.scrollTop));
      track.style.transform = `translate3d(-${clamped.toFixed(2)}px, 0, 0)`;
      if (progressBarRef.current) {
        const pct = maxX > 0 ? Math.max(0.08, clamped / maxX) : 1;
        progressBarRef.current.style.transform = `scaleX(${pct.toFixed(3)})`;
      }
    };

    const onWheel = (event: WheelEvent) => {
      if (!mqDesktop.matches || mqReduced.matches) return;
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) {
        event.preventDefault();
      }
    };

    const ro = new ResizeObserver(() => {
      window.requestAnimationFrame(updateMetrics);
    });
    ro.observe(scroller);
    ro.observe(stage);
    ro.observe(track);

    updateMetrics();
    scroller.addEventListener("scroll", onScroll, { passive: true });
    scroller.addEventListener("wheel", onWheel, { passive: false });
    mqDesktop.addEventListener("change", updateMetrics);
    mqReduced.addEventListener("change", updateMetrics);

    return () => {
      ro.disconnect();
      scroller.removeEventListener("scroll", onScroll);
      scroller.removeEventListener("wheel", onWheel);
      mqDesktop.removeEventListener("change", updateMetrics);
      mqReduced.removeEventListener("change", updateMetrics);
    };
  }, [slides, slug]);

  return (
    <div
      ref={modalRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      data-state={state}
      style={{ backgroundColor: surfaceColor }}
      className="project-modal-root"
    >
      {/* Modal Fixed Header Bar (75px) */}
      <header className="project-modal-header">
        <div className="editorial-container flex h-full items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/70">
              {deepDive ? `${deepDive.code} · Deep Dive` : project?.categoryLabel}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={canonicalPath}
              className="hidden sm:inline-flex min-h-[44px] items-center font-mono text-[11px] uppercase tracking-[0.14em] text-white/75 underline decoration-white/30 underline-offset-4 transition hover:text-white"
            >
              Canonical Page ↗
            </a>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={handleClose}
              aria-label="Close project modal"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-white/25 px-4 font-mono text-[11px] uppercase tracking-[0.14em] text-white transition hover:border-white hover:bg-white hover:text-black cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </header>

      {/* Scroll Container isolated from root Lenis via data-lenis-prevent */}
      <div
        ref={scrollRef}
        data-lenis-prevent="true"
        className="project-modal-scroll"
      >
        <div ref={spacerRef} className="project-modal-spacer">
          <div className="project-modal-viewport">
            <div className="editorial-container h-full">
              <div className="project-modal-grid">
                {/* Left Pinned Info Column */}
                <aside className="project-modal-info">
                  <p className="font-mono text-[11px] tracking-[0.08em] text-white/65">
                    {period}
                  </p>
                  <h1
                    id="project-modal-title"
                    className="mt-2 text-[clamp(28px,3vw,44px)] font-medium leading-[1.04] tracking-[-0.03em] text-white"
                  >
                    {title}
                  </h1>
                  <p className="mt-2 text-[15px] text-white/80">{subtitle}</p>

                  {isMagiQContext && (
                    <nav
                      aria-label="MagiQ AI modules"
                      className="mt-5 flex flex-wrap gap-2"
                    >
                      <button
                        type="button"
                        onClick={() => handleMagiQSwitch("/work/magiq-ai")}
                        className={`border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] transition cursor-pointer ${
                          kind === "project"
                            ? "border-white bg-white text-black"
                            : "border-white/25 text-white/80 hover:border-white"
                        }`}
                      >
                        Overview
                      </button>
                      {MAGIQ_DEEP_DIVES.map((item) => {
                        const active =
                          kind === "magiq-deep-dive" && item.slug === slug;
                        return (
                          <button
                            key={item.slug}
                            type="button"
                            onClick={() =>
                              handleMagiQSwitch(`/work/magiq-ai/${item.slug}`)
                            }
                            className={`border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] transition cursor-pointer ${
                              active
                                ? "border-white bg-white text-black"
                                : "border-white/25 text-white/80 hover:border-white"
                            }`}
                          >
                            {item.code}
                          </button>
                        );
                      })}
                    </nav>
                  )}

                  <p className="mt-5 text-[15px] leading-[1.5] text-white/85">
                    {summary}
                  </p>

                  <div className="mt-5 border-t border-white/15 pt-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/55">
                      Role &amp; Attribution
                    </p>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-white/85">
                      {role}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {stack.slice(0, 6).map((tech) => (
                      <span
                        key={tech}
                        className="border border-white/20 px-2 py-0.5 font-mono text-[11px] text-white/80"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {project?.links && project.links.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-4 border-t border-white/15 pt-4">
                      {project.links.map((ext) => (
                        <a
                          key={ext.href}
                          href={ext.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono text-[11px] uppercase tracking-[0.14em] text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
                        >
                          {ext.label} ↗
                        </a>
                      ))}
                    </div>
                  )}

                  <div className="mt-6 hidden items-center gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-white/55 lg:flex">
                    <span>Scroll vertical to browse slides</span>
                    <span className="h-[2px] flex-1 bg-white/15">
                      <span
                        ref={progressBarRef}
                        className="block h-full bg-white transition-transform duration-150"
                        style={{
                          transform: "scaleX(0.08)",
                          transformOrigin: "left center",
                        }}
                      />
                    </span>
                  </div>
                </aside>

                {/* Right Gallery Stage: Desktop Horizontal Track / Mobile Vertical Stack */}
                <div ref={stageRef} className="project-modal-stage">
                  <div ref={trackRef} className="project-modal-track">
                    {slides.map((slide) => (
                      <GallerySlideCard key={slide.id} slide={slide} />
                    ))}
                  </div>

                  <div className="project-modal-mobile-list">
                    {slides.map((slide) => (
                      <GallerySlideCard key={slide.id} slide={slide} compact />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
