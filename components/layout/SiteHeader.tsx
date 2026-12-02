"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { PROFILE } from "@/data/profile";

type SiteHeaderProps = {
  showWriting: boolean;
};

export function SiteHeader({ showWriting }: SiteHeaderProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { label: "Work", href: "/work" },
    { label: "About", href: "/about" },
    ...(showWriting ? [{ label: "Writing", href: "/writing" }] : []),
    { label: "Contact", href: "/contact" },
  ];

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const isActive = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));

  return (
    <header className="sticky top-0 z-40 bg-[var(--paper)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-[var(--ink)] focus:px-4 focus:py-2 focus:text-xs focus:uppercase focus:tracking-[0.12em] focus:text-[var(--paper)]"
      >
        Skip to main content
      </a>

      <div className="editorial-container py-6 md:py-7">
        <div className="grid grid-cols-2 items-start gap-4 text-[15px] leading-[1.25] md:grid-cols-12">
          <div className="md:col-span-3">
            <Link
              href="/"
              className="font-medium tracking-[-0.01em] text-[var(--ink)] transition-opacity hover:opacity-65"
            >
              {PROFILE.name}
            </Link>
          </div>

          <div className="hidden md:col-span-3 md:block">
            <p className="text-[var(--ink-soft)]">
              Full-Stack Software
              <br />
              Engineer
            </p>
          </div>

          <div className="hidden md:col-span-3 md:block">
            <p className="text-[var(--ink-soft)]">
              Based in Mumbai
              <br />
              India
            </p>
          </div>

          <div className="flex items-start justify-end md:col-span-3">
            <nav aria-label="Primary navigation" className="hidden md:block">
              <ul className="flex items-center gap-1.5">
                {navItems.map((item, idx) => {
                  const active = isActive(item.href);
                  return (
                    <li key={item.href} className="inline-flex items-center">
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={`editorial-link-hover transition-colors ${
                          active
                            ? "font-medium text-[var(--ink)] underline underline-offset-4"
                            : "text-[var(--ink)] hover:opacity-70"
                        }`}
                      >
                        {item.label}
                      </Link>
                      {idx < navItems.length - 1 && (
                        <span
                          aria-hidden="true"
                          className="mr-1 text-[var(--ink-soft)]"
                        >
                          ,
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </nav>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={
                menuOpen ? "Close navigation menu" : "Open navigation menu"
              }
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-end gap-2 text-[15px] font-medium text-[var(--ink)] md:hidden"
            >
              <span>{menuOpen ? "Close" : "Menu"}</span>
              {menuOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-[var(--rule)]/60 bg-[var(--paper)] md:hidden"
        >
          <div className="editorial-container py-8">
            <p className="mb-6 font-mono text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
              {PROFILE.role} · {PROFILE.location}
            </p>
            <ul className="flex flex-col divide-y divide-[var(--rule)]/50">
              {navItems.map((item, idx) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={`flex min-h-[56px] items-center justify-between py-3 text-3xl font-medium uppercase tracking-[-0.03em] ${
                        active ? "text-[var(--ink)]" : "text-[var(--ink-soft)]"
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-xs text-[var(--muted)]">
                        0{idx + 1}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </nav>
      )}
    </header>
  );
}
