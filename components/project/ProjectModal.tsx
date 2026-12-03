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
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const prevFocusRef = useRef<HTMLElement | null>(null);
  const closeTimerRef = useRef<number>(0);
  const wheelAccumRef = useRef<number>(0);
  const lastWheelStepAtRef = useRef<number>(0);

  const [state, setState] = useState<"opening" | "open" | "closing">("opening");
  const [navigatingFull, setNavigatingFull] = useState(false);
  const stateRef = useRef<"opening" | "open" | "closing">("opening");

  // Client-owned view state prevents Next.js route-remount flicker when toggling MagiQ tabs (D6)
  const [activeView, setActiveView] = useState<{
    kind: "project" | "magiq-deep-dive";
    slug: string;
  }>({ kind, slug });
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  const project =
    activeView.kind === "project"
      ? getProjectBySlug(activeView.slug)
      : getProjectBySlug("magiq-ai");
  const deepDive =
    activeView.kind === "magiq-deep-dive"
      ? getMagiQDeepDiveBySlug(activeView.slug)
      : undefined;

  const isMagiQContext =
    activeView.kind === "magiq-deep-dive" || activeView.slug === "magiq-ai";

  const surfaceColor =
    deepDive?.surfaceColor ?? project?.surfaceColor ?? "#1e2226";

  const title = deepDive?.title ?? project?.title ?? "Case Study";
  const period = deepDive?.period ?? project?.period ?? "";
  const role = deepDive?.role ?? project?.role ?? "";
  const stack = deepDive?.stack ?? project?.stack ?? [];
  const summary =
    activeView.kind === "magiq-deep-dive" && deepDive
      ? deepDive.sections[0]?.body[0] ?? deepDive.subtitle
      : project?.summary ?? "";

  const canonicalPath =
    activeView.kind === "magiq-deep-dive"
      ? `/work/magiq-ai/${activeView.slug}`
      : `/work/${activeView.slug}`;

  const primaryLiveLink = project?.links?.[0];

  const slides = useMemo(() => {
    if (activeView.kind === "magiq-deep-dive") {
      const resolvedDive = getMagiQDeepDiveBySlug(activeView.slug);
      if (resolvedDive) return buildDeepDiveSlides(resolvedDive);
    }
    const resolvedProject =
      activeView.kind === "project"
        ? getProjectBySlug(activeView.slug)
        : getProjectBySlug("magiq-ai");
    if (resolvedProject) return buildProjectSlides(resolvedProject);
    return [];
  }, [activeView.kind, activeView.slug]);

  const totalSlides = Math.max(1, slides.length);
  const safeSlideIndex = Math.min(activeSlideIndex, totalSlides - 1);

  const stepSlide = useCallback(
    (delta: -1 | 1) => {
      setActiveSlideIndex((prev) =>
        Math.max(0, Math.min(totalSlides - 1, prev + delta))
      );
    },
    [totalSlides]
  );

  const finishClose = useCallback(() => {
    if (prevFocusRef.current?.isConnected) {
      prevFocusRef.current.focus();
    }
    if (window.history.length > 1) {
      router.back();
    } else {
      router.push("/work");
    }
  }, [router]);

  const handleClose = useCallback(() => {
    if (stateRef.current === "closing") return;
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

  const handleMagiQSwitch = (
    nextKind: "project" | "magiq-deep-dive",
    nextSlug: string,
    targetHref: string
  ) => {
    setActiveView({ kind: nextKind, slug: nextSlug });
    setActiveSlideIndex(0);
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
    window.history.replaceState(window.history.state, "", targetHref);
  };

  const handleOpenCanonicalArticle = () => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      window.location.assign(canonicalPath);
      return;
    }
    setNavigatingFull(true);
    window.setTimeout(() => {
      window.location.assign(canonicalPath);
    }, 420);
  };

  // Mount lifecycle: lock root HTML/Body scrollbacks (eliminating nested white scrollbar), trap focus, guarantee clean unmount resume
  useEffect(() => {
    prevFocusRef.current = document.activeElement as HTMLElement | null;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    stop();

    const rafId = window.requestAnimationFrame(() => {
      if (stateRef.current === "closing") return;
      stateRef.current = "open";
      setState("open");
      closeBtnRef.current?.focus();
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(closeTimerRef.current);
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      start();
    };
  }, [start, stop]);

  // Discrete keyboard navigation + Escape + Focus trap
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        handleClose();
        return;
      }

      if (window.matchMedia("(min-width: 992px)").matches) {
        if (event.key === "ArrowRight") {
          event.preventDefault();
          stepSlide(1);
          return;
        }
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          stepSlide(-1);
          return;
        }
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
  }, [handleClose, stepSlide]);

  // Discrete snapped wheel progression on desktop >= 992px (eliminates stranded partial cards)
  useEffect(() => {
    const scroller = scrollRef.current;
    if (!scroller) return;

    const mqDesktop = window.matchMedia("(min-width: 992px)");
    const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    const onWheel = (event: WheelEvent) => {
      if (!mqDesktop.matches || mqReduced.matches) return;

      // Allow vertical wheel inside long left sidebar text if it overflows internally
      const target = event.target as HTMLElement | null;
      const inAside = target?.closest(".project-modal-info") as HTMLElement | null;
      if (inAside && inAside.scrollHeight > inAside.clientHeight + 2) {
        const atTop = inAside.scrollTop <= 0 && event.deltaY < 0;
        const atBottom =
          inAside.scrollTop + inAside.clientHeight >= inAside.scrollHeight - 2 &&
          event.deltaY > 0;
        if (!atTop && !atBottom) return;
      }

      event.preventDefault();
      const dominantDelta =
        Math.abs(event.deltaY) >= Math.abs(event.deltaX)
          ? event.deltaY
          : event.deltaX;
      if (Math.abs(dominantDelta) < 4) return;

      const now = Date.now();
      if (now - lastWheelStepAtRef.current < 480) {
        return;
      }

      wheelAccumRef.current += dominantDelta;
      if (Math.abs(wheelAccumRef.current) >= 42) {
        const dir: -1 | 1 = wheelAccumRef.current > 0 ? 1 : -1;
        wheelAccumRef.current = 0;
        lastWheelStepAtRef.current = now;
        stepSlide(dir);
      }
    };

    scroller.addEventListener("wheel", onWheel, { passive: false });
    return () => scroller.removeEventListener("wheel", onWheel);
  }, [stepSlide]);

  const progressRatio = (safeSlideIndex + 1) / totalSlides;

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
      {navigatingFull && (
        <div
          aria-hidden="true"
          className="layout-wipe"
          data-phase="covering"
        />
      )}

      {/* Reference 4-Column Fixed Case-Study Header (75px) */}
      <header className="project-modal-header">
        <div className="editorial-container flex h-full items-center">
          <div className="editorial-grid w-full items-center">
            <div className="col-span-3 lg:col-span-3">
              <span className="font-mono text-[12px] uppercase tracking-[0.12em] text-white/75">
                {deepDive ? `${deepDive.code} · Deep Dive` : "Case Study"}
              </span>
            </div>

            <div className="hidden lg:col-span-3 lg:flex lg:items-center lg:gap-5">
              {primaryLiveLink ? (
                <a
                  href={primaryLiveLink.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-modal-header-link"
                >
                  Visit live link ↗
                </a>
              ) : (
                <span className="font-mono text-[12px] uppercase tracking-[0.1em] text-white/55">
                  {project?.period}
                </span>
              )}
            </div>

            <div className="hidden lg:col-span-3 lg:block">
              <span className="block truncate text-[20px] text-white">
                {project?.title ?? title}
              </span>
            </div>

            <div className="col-span-3 flex items-center justify-end gap-5 lg:col-span-3">
              <button
                type="button"
                onClick={handleOpenCanonicalArticle}
                className="hidden sm:inline-flex project-modal-header-link whitespace-nowrap text-[15px] text-white/80"
                title="Switch from interactive slides to full scrollable engineering write-up"
              >
                Full Article ↗
              </button>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={handleClose}
                aria-label="Close project modal"
                className="project-modal-header-link whitespace-nowrap"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Single Modal Scroll Surface */}
      <div ref={scrollRef} data-lenis-prevent="true" className="project-modal-scroll">
        <div className="project-modal-viewport">
          <div className="editorial-container h-full">
            <div className="project-modal-grid">
              {/* Left Info Panel + PROJECT INFO Hairline Table */}
              <aside className="project-modal-info">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/65">
                  {period}
                </p>

                <h1
                  id="project-modal-title"
                  className="mt-2 text-[clamp(28px,3.1vw,44px)] leading-[1.06] tracking-[-0.025em] text-white"
                >
                  {title}
                </h1>

                {isMagiQContext && (
                  <nav
                    aria-label="MagiQ AI modules"
                    className="mt-4 flex flex-wrap gap-2"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        handleMagiQSwitch("project", "magiq-ai", "/work/magiq-ai")
                      }
                      className={`border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] transition cursor-pointer ${
                        activeView.kind === "project"
                          ? "border-white bg-white text-black"
                          : "border-white/30 text-white/85 hover:border-white"
                      }`}
                    >
                      Overview
                    </button>
                    {MAGIQ_DEEP_DIVES.map((item) => {
                      const active =
                        activeView.kind === "magiq-deep-dive" &&
                        item.slug === activeView.slug;
                      return (
                        <button
                          key={item.slug}
                          type="button"
                          onClick={() =>
                            handleMagiQSwitch(
                              "magiq-deep-dive",
                              item.slug,
                              `/work/magiq-ai/${item.slug}`
                            )
                          }
                          className={`border px-3 py-1.5 font-mono text-[11px] tracking-[0.04em] transition cursor-pointer ${
                            active
                              ? "border-white bg-white text-black"
                              : "border-white/30 text-white/85 hover:border-white"
                          }`}
                        >
                          {item.code} · {item.title}
                        </button>
                      );
                    })}
                  </nav>
                )}

                <p className="mt-4 text-[16px] leading-[1.45] text-white/90">
                  {summary}
                </p>

                {/* Structured Hairline Project Info Table */}
                <div className="mt-6">
                  <h2 className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/65">
                    Project Info
                  </h2>
                  <dl className="mt-2 divide-y divide-white/30 border-y border-white/30 text-[14px]">
                    <div className="grid grid-cols-12 gap-2 py-2.5">
                      <dt className="col-span-4 text-white/65">Role</dt>
                      <dd className="col-span-8 m-0 leading-snug text-white">
                        {role}
                      </dd>
                    </div>
                    <div className="grid grid-cols-12 gap-2 py-2.5">
                      <dt className="col-span-4 text-white/65">Timeline</dt>
                      <dd className="col-span-8 m-0 text-white">{period}</dd>
                    </div>
                    <div className="grid grid-cols-12 gap-2 py-2.5">
                      <dt className="col-span-4 text-white/65">Stack</dt>
                      <dd className="col-span-8 m-0 leading-snug text-white">
                        {stack.slice(0, 6).join(" · ")}
                      </dd>
                    </div>
                  </dl>
                </div>

                {project?.links && project.links.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-4 pt-1">
                    {project.links.map((ext) => (
                      <a
                        key={ext.href}
                        href={ext.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-[11px] uppercase tracking-[0.12em] text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
                      >
                        {ext.label} ↗
                      </a>
                    ))}
                  </div>
                )}

                <div className="mt-4 sm:hidden">
                  <button
                    type="button"
                    onClick={handleOpenCanonicalArticle}
                    className="font-mono text-[11px] uppercase tracking-[0.12em] text-white underline underline-offset-4"
                  >
                    Read Full Article ↗
                  </button>
                </div>
              </aside>

              {/* Right Stage: Discrete Snap-Settled Desktop Carousel / Mobile Vertical Cards */}
              <div className="project-modal-stage">
                <div className="project-modal-carousel">
                  <div className="flex items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.14em] text-white/75">
                    <span>
                      Slide {String(safeSlideIndex + 1).padStart(2, "0")} /{" "}
                      {String(totalSlides).padStart(2, "0")}
                    </span>

                    <div className="mx-3 h-[2px] flex-1 bg-white/20">
                      <span
                        className="block h-full bg-white transition-transform duration-500"
                        style={{
                          transform: `scaleX(${progressRatio.toFixed(3)})`,
                          transformOrigin: "left center",
                        }}
                      />
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => stepSlide(-1)}
                        disabled={safeSlideIndex === 0}
                        aria-label="Previous slide"
                        className="min-h-[36px] border border-white/30 px-3 text-[11px] text-white transition hover:border-white disabled:opacity-35 cursor-pointer"
                      >
                        Prev
                      </button>
                      <button
                        type="button"
                        onClick={() => stepSlide(1)}
                        disabled={safeSlideIndex >= totalSlides - 1}
                        aria-label="Next slide"
                        className="min-h-[36px] border border-white/30 px-3 text-[11px] text-white transition hover:border-white disabled:opacity-35 cursor-pointer"
                      >
                        Next
                      </button>
                    </div>
                  </div>

                  <div className="project-modal-track-viewport">
                    <div
                      className="project-modal-track"
                      style={{
                        transform: `translate3d(-${safeSlideIndex * 100}%, 0, 0)`,
                      }}
                    >
                      {slides.map((slide) => (
                        <div key={slide.id} className="project-modal-slide-slot">
                          <GallerySlideCard slide={slide} />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Slide selector">
                      {slides.map((slide, idx) => (
                        <button
                          key={slide.id}
                          type="button"
                          role="tab"
                          aria-selected={idx === safeSlideIndex}
                          aria-label={`Go to slide ${idx + 1}: ${slide.title}`}
                          onClick={() => setActiveSlideIndex(idx)}
                          className={`h-2.5 transition-all cursor-pointer ${
                            idx === safeSlideIndex
                              ? "w-8 bg-white"
                              : "w-2.5 bg-white/30 hover:bg-white/60"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/60">
                      Scroll wheel, arrow keys, or buttons step one slide
                    </span>
                  </div>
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
  );
}
