"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ElementType,
} from "react";

export type AnimatedLinesProps = {
  text: string;
  as?: ElementType;
  className?: string;
  trigger?: "mount" | "scroll";
  threshold?: number;
  lineDelayMs?: number;
  noTextTransform?: boolean;
  waitForIntro?: boolean;
};

type MeasuredLine = {
  text: string;
  top: number;
  height: number;
};

export function AnimatedLines({
  text,
  as: Tag = "p",
  className = "",
  trigger = "scroll",
  threshold = 0.02,
  lineDelayMs = 70,
  noTextTransform = false,
  waitForIntro = false,
}: AnimatedLinesProps) {
  const rootRef = useRef<HTMLElement>(null);
  const passiveRef = useRef<HTMLSpanElement>(null);
  const [measuredLines, setMeasuredLines] = useState<MeasuredLine[]>([]);

  const tokens = useMemo(() => {
    const cleaned = text.trim();
    return cleaned ? cleaned.split(/\s+/) : [];
  }, [text]);

  const measure = useCallback(() => {
    const passiveEl = passiveRef.current;
    if (!passiveEl || typeof window === "undefined") return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setMeasuredLines([]);
      return;
    }

    const wordNodes = Array.from(
      passiveEl.querySelectorAll<HTMLSpanElement>("[data-word-idx]")
    );
    if (wordNodes.length === 0) return;

    const computed = window.getComputedStyle(passiveEl);
    const parsedLineHeight = Number.parseFloat(computed.lineHeight);
    const fallbackHeight = Number.isNaN(parsedLineHeight)
      ? Number.parseFloat(computed.fontSize) * 1.25 || 24
      : parsedLineHeight;

    const buckets: Array<{ top: number; height: number; words: string[] }> = [];

    for (const node of wordNodes) {
      const top = node.offsetTop;
      const height = Math.max(node.offsetHeight, fallbackHeight);
      const word = node.textContent ?? "";
      const last = buckets[buckets.length - 1];

      if (!last || Math.abs(last.top - top) > 4) {
        buckets.push({ top, height, words: [word] });
      } else {
        last.words.push(word);
        last.height = Math.max(last.height, height);
      }
    }

    setMeasuredLines(
      buckets.map((bucket) => ({
        text: bucket.words.join(" "),
        top: bucket.top,
        height: bucket.height,
      }))
    );
  }, []);

  useEffect(() => {
    const rootEl = rootRef.current;
    const passiveEl = passiveRef.current;
    if (!rootEl || !passiveEl || typeof window === "undefined") return;

    let canceled = false;
    let rafId = 0;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      rootEl.setAttribute("data-revealed", "true");
      rafId = window.requestAnimationFrame(() => {
        if (!canceled) setMeasuredLines([]);
      });
      return () => {
        canceled = true;
        if (rafId) window.cancelAnimationFrame(rafId);
      };
    }

    const runMeasure = () => {
      rafId = window.requestAnimationFrame(() => {
        if (!canceled) measure();
      });
    };

    runMeasure();

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!canceled) runMeasure();
      });
    }

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
            if (!canceled) runMeasure();
          })
        : null;
    resizeObserver?.observe(rootEl);

    if (trigger === "mount") {
      const introPending =
        waitForIntro && document.documentElement.dataset.intro === "pending";

      if (!introPending) {
        rootEl.setAttribute("data-revealed", "true");
        return () => {
          canceled = true;
          resizeObserver?.disconnect();
          if (rafId) window.cancelAnimationFrame(rafId);
        };
      }

      rootEl.setAttribute("data-revealed", "false");
      const releaseFromIntro = () => {
        if (!canceled) {
          rootEl.setAttribute("data-revealed", "true");
        }
      };
      window.addEventListener("vm:intro-done", releaseFromIntro, { once: true });
      const introFallback = window.setTimeout(releaseFromIntro, 5200);
      return () => {
        canceled = true;
        resizeObserver?.disconnect();
        if (rafId) window.cancelAnimationFrame(rafId);
        window.removeEventListener("vm:intro-done", releaseFromIntro);
        window.clearTimeout(introFallback);
      };
    }

    const rect = rootEl.getBoundingClientRect();
    const inViewport = rect.top < window.innerHeight * 0.96 && rect.bottom > 0;
    if (inViewport) {
      rootEl.setAttribute("data-revealed", "true");
      return () => {
        canceled = true;
        resizeObserver?.disconnect();
        if (rafId) window.cancelAnimationFrame(rafId);
      };
    }

    rootEl.setAttribute("data-revealed", "false");
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            rootEl.setAttribute("data-revealed", "true");
            io.disconnect();
            break;
          }
        }
      },
      { threshold, rootMargin: "0px 0px -12px 0px" }
    );
    io.observe(rootEl);

    return () => {
      canceled = true;
      resizeObserver?.disconnect();
      io.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [measure, text, threshold, trigger, waitForIntro]);

  const isMeasured = measuredLines.length > 0;

  return (
    <Tag
      ref={rootRef}
      aria-label={text}
      data-measured={isMeasured ? "true" : "false"}
      data-revealed="true"
      className={`animated-lines-container ${
        noTextTransform ? "" : "uppercase"
      } ${className}`}
    >
      <span ref={passiveRef} className="animated-lines-passive">
        {tokens.map((word, idx) => (
          <span key={`${word}-${idx}`}>
            <span data-word-idx={idx}>{word}</span>
            {idx < tokens.length - 1 ? " " : null}
          </span>
        ))}
      </span>

      {isMeasured && (
        <span aria-hidden="true" className="animated-lines-layer">
          {measuredLines.map((line, idx) => {
            const lineStyle: CSSProperties = {
              top: `${line.top}px`,
              height: `${line.height}px`,
            };
            const textStyle: CSSProperties = {
              ["--line-delay" as string]: `${idx * lineDelayMs}ms`,
            };

            return (
              <span
                key={`${idx}-${line.text}`}
                className="animated-lines-row"
                style={lineStyle}
              >
                <span className="animated-lines-text" style={textStyle}>
                  {line.text}
                </span>
              </span>
            );
          })}
        </span>
      )}
    </Tag>
  );
}
