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
  const [scrolledFade, setScrolledFade] = useState(0);
  const [introEntered, setIntroEntered] = useState(false);

  const navItems = [
    { label: "Work", href: "/work" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
    ...(showWriting ? [{ label: "Blog", href: "/writing" }] : []),
  ];

  // Owner D8: Role & Location fade away cleanly on vertical scroll while Brand + Nav stay pinned
  useEffect(() => {
    if (typeof window === "undefined") return;

    const updateScrollFade = () => {
      const y = window.scrollY || 0;
      const opacity = Math.max(0, Math.min(1, 1 - y / 160));
      setScrolledFade(1 - opacity);
    };

    updateScrollFade();
    window.addEventListener("scroll", updateScrollFade, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollFade);
  }, [pathname]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const isIntro = document.documentElement.dataset.intro === "pending";
    if (!isIntro) {
      const rafId = window.requestAnimationFrame(() => setIntroEntered(true));
      return () => window.cancelAnimationFrame(rafId);
    }
    const onDone = () => setIntroEntered(true);
    window.addEventListener("vm:intro-done", onDone, { once: true });
    const t = window.setTimeout(onDone, 5200);
    return () => {
      window.removeEventListener("vm:intro-done", onDone);
      window.clearTimeout(t);
    };
  }, []);

  const metaOpacity = Math.max(0, 1 - scrolledFade);
  const metaTranslateY = -(scrolledFade * 18);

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
              <ul className="m-0 flex list-none items-center justify-end gap-7 p-0">
                {navItems.map((item) => {
                  const isActive =
                    pathname === item.href ||
                    pathname.startsWith(`${item.href}/`);
                  return (
                    <li key={item.href}>
                      <TransitionLink
                        href={item.href}
                        data-active={isActive ? "true" : "false"}
                        className="site-header-nav-link"
                      >
                        {item.label}
                      </TransitionLink>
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

      {/* Layer 2: Fixed zero-flow-height contextual Role & Location that fade out smoothly on scroll (D8) */}
      <div
        className="site-header-meta-layer"
        style={{
          opacity: metaOpacity,
          transform: `translate3d(0, ${metaTranslateY.toFixed(1)}px, 0)`,
        }}
      >
        <div className="editorial-container">
          <div className="editorial-grid items-start">
            <p className="site-header-role-cell site-header-meta">
              {PROFILE.headerRoleLines[0]}
              <br />
              {PROFILE.headerRoleLines[1]}
            </p>
            <p className="site-header-location-cell site-header-meta">
              {PROFILE.headerLocationLines[0]}
              <br />
              {PROFILE.headerLocationLines[1]}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
