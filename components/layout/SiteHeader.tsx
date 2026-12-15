"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { TransitionLink } from "@/components/navigation/TransitionLink";
import { PROFILE } from "@/data/profile";

type SiteHeaderProps = {
  showWriting: boolean;
};

export function SiteHeader({ showWriting }: SiteHeaderProps) {
  const pathname = usePathname();
  const [introEntered, setIntroEntered] = useState(false);

  const navItems = [
    { label: "Work", href: "/work" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
    ...(showWriting ? [{ label: "Blog", href: "/writing" }] : []),
  ];

  useEffect(() => {
    if (typeof window === "undefined") return;
    const isIntro = document.documentElement.dataset.intro === "pending";
    if (!isIntro) {
      const rafId = window.requestAnimationFrame(() => setIntroEntered(true));
      return () => window.cancelAnimationFrame(rafId);
    }
    const onDone = () => setIntroEntered(true);
    window.addEventListener("vm:intro-done", onDone, { once: true });
    const t = window.setTimeout(onDone, 7800);
    return () => {
      window.removeEventListener("vm:intro-done", onDone);
      window.clearTimeout(t);
    };
  }, []);

  return (
    <header
      className="site-header-root"
      data-entered={introEntered ? "true" : "false"}
    >
      {/* Layer 1: Fixed mix-blend-difference Brand + 4-link Nav */}
      <div className="site-header-fixed">
        <div className="editorial-container">
          <div className="editorial-grid items-start">
            <div className="site-header-brand-cell">
              <TransitionLink href="/" className="site-header-brand">
                {PROFILE.name}
              </TransitionLink>
            </div>

            <nav
              aria-label="Primary navigation"
              className="site-header-desktop-nav"
            >
              <ul className="m-0 flex list-none items-center justify-end gap-[10px] p-0">
                {navItems.map((item, idx) => {
                  const isActive =
                    pathname === item.href ||
                    pathname.startsWith(`${item.href}/`);
                  const hasComma = idx < navItems.length - 1;
                  return (
                    <li key={item.href} className="inline-flex items-baseline">
                      <TransitionLink
                        href={item.href}
                        data-active={isActive ? "true" : "false"}
                        className="site-header-nav-link"
                      >
                        {item.label}
                      </TransitionLink>
                      {hasComma && (
                        <span
                          aria-hidden="true"
                          className="select-none text-[length:var(--title-4)] font-medium leading-none"
                        >
                          ,
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="site-header-mobile-cell">
              <MobileMenu showWriting={showWriting} />
            </div>
          </div>
        </div>
      </div>

      {/* Layer 2: Document-anchored zero-flow-height contextual Role & Location scrolling 1:1 with page */}
      <div className="site-header-meta-layer">
        <div className="editorial-container">
          <div className="editorial-grid items-start">
            <p className="site-header-role-cell site-header-meta">
              {PROFILE.headerRoleLines[0]}{" "}
              <br />
              {PROFILE.headerRoleLines[1]}
            </p>
            <p className="site-header-location-cell site-header-meta">
              {PROFILE.headerLocationLines[0]}{" "}
              <br />
              {PROFILE.headerLocationLines[1]}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
