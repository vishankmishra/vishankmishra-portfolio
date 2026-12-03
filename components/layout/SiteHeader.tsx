"use client";

import { usePathname } from "next/navigation";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { TransitionLink } from "@/components/navigation/TransitionLink";
import { PROFILE } from "@/data/profile";

type SiteHeaderProps = {
  showWriting: boolean;
};

export function SiteHeader({ showWriting }: SiteHeaderProps) {
  const pathname = usePathname();

  const navItems = [
    { label: "Work", href: "/work" },
    { label: "About", href: "/about" },
    ...(showWriting ? [{ label: "Writing", href: "/writing" }] : []),
    { label: "Contact", href: "/contact" },
  ];

  return (
    <header className="site-header-root">
      {/* Layer 1: Fixed mix-blend-difference navigation bar */}
      <div className="site-header-fixed">
        <div className="editorial-container">
          <div className="editorial-grid items-center">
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

      {/* Layer 2: Desktop flow bar housing static role & location at opacity 1 */}
      <div className="site-header-flow" aria-hidden="true">
        <div className="editorial-container h-full">
          <div className="editorial-grid h-full items-center">
            <p className="site-header-role-cell site-header-meta">
              {PROFILE.role}
            </p>
            <p className="site-header-location-cell site-header-meta">
              {PROFILE.location}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
