"use client";

import { BigActionLink } from "@/components/ui/ActionLinks";

type EmailActionProps = {
  email: string;
  variant?: "light" | "dark";
  lines?: string[];
  mobileLines?: string[];
  className?: string;
};

/**
 * Primary mailto: CTA paired with desktop AreaCursor ("Send a message") per owner preference (R-11).
 */
export function EmailAction({
  email,
  variant = "light",
  lines,
  mobileLines,
  className = "",
}: EmailActionProps) {
  const desktopDisplay = lines ?? ["IAMVISHANK", "MISHRA@GMAIL.COM"];
  const inverse = variant === "dark";

  if (mobileLines && mobileLines.length > 0) {
    return (
      <>
        <BigActionLink
          href={`mailto:${email}`}
          lines={desktopDisplay}
          srTitle={email}
          inverse={inverse}
          areaCursor="Send a message"
          aria-label={`Send a message to ${email}`}
          className={`email-action-cta only-desktop-email ${className}`}
        />
        <BigActionLink
          href={`mailto:${email}`}
          lines={mobileLines}
          srTitle={email}
          inverse={inverse}
          areaCursor="Send a message"
          aria-label={`Send a message to ${email}`}
          className={`email-action-cta only-mobile-email ${className}`}
        />
      </>
    );
  }

  return (
    <BigActionLink
      href={`mailto:${email}`}
      lines={desktopDisplay}
      inverse={inverse}
      areaCursor="Send a message"
      aria-label={`Send a message to ${email}`}
      className={`email-action-cta ${className}`}
    />
  );
}

export const CopyEmailButton = EmailAction;
