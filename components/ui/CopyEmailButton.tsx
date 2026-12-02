"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

type CopyEmailButtonProps = {
  email: string;
  variant?: "light" | "dark";
};

export function CopyEmailButton({
  email,
  variant = "light",
}: CopyEmailButtonProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "fallback">("idle");

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(email);
        setStatus("copied");
        window.setTimeout(() => setStatus("idle"), 2600);
        return;
      }
      setStatus("fallback");
    } catch {
      setStatus("fallback");
    }
  };

  const baseClass =
    variant === "dark"
      ? "border-white/30 text-white hover:border-white hover:bg-white hover:text-black"
      : "border-[var(--rule)] text-[var(--ink)] hover:border-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--paper)]";

  return (
    <div className="inline-flex items-center gap-3">
      <button
        type="button"
        onClick={handleCopy}
        className={`inline-flex items-center gap-2 border px-4 py-2.5 text-xs font-medium uppercase tracking-[0.1em] transition-colors ${baseClass}`}
      >
        {status === "copied" ? (
          <>
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Email copied</span>
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Copy email</span>
          </>
        )}
      </button>
      <span className="sr-only" aria-live="polite">
        {status === "copied"
          ? `Copied ${email} to clipboard`
          : status === "fallback"
            ? `Email address is ${email}`
            : ""}
      </span>
      {status === "fallback" && (
        <span className="text-xs text-[var(--muted)]">{email}</span>
      )}
    </div>
  );
}
