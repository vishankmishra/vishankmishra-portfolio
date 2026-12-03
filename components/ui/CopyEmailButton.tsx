"use client";

import { BigActionLink } from "@/components/ui/ActionLinks";

type EmailActionProps = {
  email: string;
  variant?: "light" | "dark";
  lines?: string[];
  className?: string;
};

/**
 * Primary mailto: CTA paired with desktop AreaCursor ("Send a message") per owner preference (R-11).
 */
export function EmailAction({
  email,
  variant = "light",
  lines,
  className = "",
}: EmailActionProps) {
  const displayLines = lines ?? ["IAMVISHANKMISHRA@", "GMAIL.COM"];
  const inverse = variant === "dark";

  return (
    <BigActionLink
      href={`mailto:${email}`}
      lines={displayLines}
      inverse={inverse}
      areaCursor="Send a message"
      aria-label={`Send a message to ${email}`}
      className={`email-action-cta ${className}`}
    />
  );
}

export const CopyEmailButton = EmailAction;
