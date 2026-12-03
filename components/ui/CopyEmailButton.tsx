"use client";

import { useEffect, useRef, useState } from "react";
import { BigActionButton, BigActionLink } from "@/components/ui/ActionLinks";

type CopyEmailButtonProps = {
  email: string;
  variant?: "light" | "dark";
  lines?: string[];
  className?: string;
};

export function CopyEmailButton({
  email,
  variant = "light",
  lines,
  className = "",
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);
  const resetTimerRef = useRef<number>(0);

  useEffect(() => {
    return () => {
      window.clearTimeout(resetTimerRef.current);
    };
  }, []);

  const displayLines = lines ?? [email];
  const inverse = variant === "dark";

  const copyFallback = (value: string) => {
    const textarea = document.createElement("textarea");
    textarea.value = value;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    document.body.removeChild(textarea);
  };

  const handleCopy = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
      } else {
        copyFallback(email);
      }
      setCopied(true);
      window.dispatchEvent(
        new CustomEvent("vm:cursor-label", { detail: "Done!" })
      );
      window.clearTimeout(resetTimerRef.current);
      resetTimerRef.current = window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  const handleMouseLeave = () => {
    if (copied) {
      setCopied(false);
      window.dispatchEvent(
        new CustomEvent("vm:cursor-label", { detail: "Click to copy" })
      );
    }
  };

  return (
    <div className={`inline-flex flex-col items-start gap-2 ${className}`}>
      <div className="only-desktop-992">
        <BigActionButton
          type="button"
          lines={displayLines}
          inverse={inverse}
          areaCursor={copied ? "Done!" : "Click to copy"}
          onClick={handleCopy}
          onMouseLeave={handleMouseLeave}
          aria-label={`Copy email address ${email}`}
          className="text-left"
        />
      </div>

      <div className="only-mobile-991">
        <BigActionLink
          href={`mailto:${email}`}
          lines={displayLines}
          inverse={inverse}
          aria-label={`Send email to ${email}`}
        />
      </div>

      <span
        role="status"
        aria-live="polite"
        className={`font-mono text-[11px] uppercase tracking-[0.14em] transition-opacity duration-300 ${
          inverse ? "text-white/75" : "text-[var(--muted)]"
        } ${copied ? "opacity-100" : "pointer-events-none opacity-0"}`}
      >
        Copied {email} to clipboard
      </span>
    </div>
  );
}
