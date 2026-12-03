"use client";

import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type BigActionBaseProps = {
  lines: string[];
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
      {lines.map((line, idx) => (
        <span
          key={`${idx}-${line}`}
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

  const content = lines.map((line, idx) => (
    <span key={`${idx}-${line}`} className={`big-action-line ${lineClassName}`}>
      {line}
    </span>
  ));

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        data-area-cursor={areaCursor}
        className={classes}
        {...rest}
      >
        {content}
      </a>
    );
  }

  return (
    <Link
      href={href}
      scroll={scroll}
      data-area-cursor={areaCursor}
      className={classes}
      {...rest}
    >
      {content}
    </Link>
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

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} scroll={scroll} className={classes} {...rest}>
      {children}
    </Link>
  );
}
