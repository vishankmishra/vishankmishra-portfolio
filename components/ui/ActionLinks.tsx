"use client";

import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { TransitionLink } from "@/components/navigation/TransitionLink";

type BigActionBaseProps = {
  lines: string[];
  srTitle?: string;
  inverse?: boolean;
  passive?: boolean;
  areaCursor?: string;
  className?: string;
  lineClassName?: string;
};

export type BigActionButtonProps = BigActionBaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children">;

export function BigActionButton({
  lines,
  srTitle,
  inverse = false,
  passive = false,
  areaCursor,
  className = "",
  lineClassName = "",
  type = "button",
  ...rest
}: BigActionButtonProps) {
  return (
    <button
      type={type}
      data-area-cursor={areaCursor}
      className={`big-action ${inverse ? "big-action-inverse" : ""} ${
        passive ? "big-action-passive" : ""
      } ${className}`}
      {...rest}
    >
      {srTitle ? <span className="sr-only">{srTitle}</span> : null}
      {lines.map((line, idx) => (
        <span
          key={`${idx}-${line}`}
          aria-hidden={srTitle ? true : undefined}
          className={`big-action-line ${lineClassName}`}
        >
          {line}
        </span>
      ))}
    </button>
  );
}

export type BigActionLinkProps = BigActionBaseProps & {
  href: string;
  external?: boolean;
  scroll?: boolean;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "children">;

export function BigActionLink({
  href,
  lines,
  srTitle,
  inverse = false,
  passive = false,
  external = false,
  scroll,
  areaCursor,
  className = "",
  lineClassName = "",
  ...rest
}: BigActionLinkProps) {
  const classes = `big-action ${inverse ? "big-action-inverse" : ""} ${
    passive ? "big-action-passive" : ""
  } ${className}`;

  const content = (
    <>
      {srTitle ? <span className="sr-only">{srTitle}</span> : null}
      {lines.map((line, idx) => (
        <span
          key={`${idx}-${line}`}
          aria-hidden={srTitle ? true : undefined}
          className={`big-action-line ${lineClassName}`}
        >
          {line}
        </span>
      ))}
    </>
  );

  if (external || !href.startsWith("/") || href.startsWith("//")) {
    return (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        data-area-cursor={areaCursor}
        className={classes}
        {...rest}
      >
        {content}
      </a>
    );
  }

  if (scroll === false) {
    return (
      <Link
        href={href}
        scroll={false}
        data-area-cursor={areaCursor}
        className={classes}
        {...rest}
      >
        {content}
      </Link>
    );
  }

  return (
    <TransitionLink
      href={href}
      data-area-cursor={areaCursor}
      className={classes}
      {...rest}
    >
      {content}
    </TransitionLink>
  );
}

export type UnderlinedLinkProps = {
  href: string;
  children: ReactNode;
  external?: boolean;
  inverse?: boolean;
  scroll?: boolean;
  className?: string;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "children">;

export function UnderlinedLink({
  href,
  children,
  external = false,
  inverse = false,
  scroll,
  className = "",
  ...rest
}: UnderlinedLinkProps) {
  const classes = `underlined-link ${
    inverse ? "underlined-link-inverse" : ""
  } ${className}`;

  if (external || !href.startsWith("/") || href.startsWith("//")) {
    return (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className={classes}
        {...rest}
      >
        {children}
      </a>
    );
  }

  if (scroll === false) {
    return (
      <Link href={href} scroll={false} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <TransitionLink href={href} className={classes} {...rest}>
      {children}
    </TransitionLink>
  );
}
