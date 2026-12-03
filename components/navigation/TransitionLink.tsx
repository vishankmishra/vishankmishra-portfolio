"use client";

import Link, { type LinkProps } from "next/link";
import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from "react";
import { useTransitionNavigation } from "@/components/motion/LayoutWipe";

export type TransitionLinkProps = LinkProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps> & {
    children: ReactNode;
    href: string;
  };

export function TransitionLink({
  href,
  onClick,
  target,
  download,
  children,
  ...rest
}: TransitionLinkProps) {
  const { navigateWithWipe } = useTransitionNavigation();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) return;

    // Preserve native modifier clicks, middle clicks, new tab, downloads, and external links
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      target === "_blank" ||
      Boolean(download) ||
      !href.startsWith("/") ||
      href.startsWith("//")
    ) {
      return;
    }

    event.preventDefault();
    navigateWithWipe(href);
  };

  return (
    <Link
      href={href}
      target={target}
      download={download}
      onClick={handleClick}
      {...rest}
    >
      {children}
    </Link>
  );
}
