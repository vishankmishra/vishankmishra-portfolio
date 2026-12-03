"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { useSmoothScroll } from "@/components/motion/SmoothScrollProvider";
import { TransitionLink } from "@/components/navigation/TransitionLink";
import { PROFILE } from "@/data/profile";

type MobileMenuProps = {
  showWriting: boolean;
};

export function MobileMenu({ showWriting }: MobileMenuProps) {
  const pathname = usePathname();
  const { stop, start } = useSmoothScroll();
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  const navItems = [
    { label: "Home", href: "/" },
    { label: "Work", href: "/work" },
    { label: "About", href: "/about" },
    ...(showWriting ? [{ label: "Writing", href: "/writing" }] : []),
    { label: "Contact", href: "/contact" },
  ];

  const closeMenu = useCallback(
    (restoreFocus = true) => {
      setOpen(false);
      start();
      if (restoreFocus) {
        window.requestAnimationFrame(() => {
          triggerRef.current?.focus();
        });
      }
    },
    [start]
  );

  const openMenu = useCallback(() => {
    setOpen(true);
    stop();
    window.requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });
  }, [stop]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu(true);
        return;
      }

      if (event.key === "Tab" && drawerRef.current) {
        const focusables = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };

    const onPopState = () => {
      setOpen(false);
      start();
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("popstate", onPopState);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("popstate", onPopState);
    };
  }, [closeMenu, open, start]);

  useEffect(() => {
    return () => {
      start();
    };
  }, [start]);

  return (
    <div className="mobile-menu-root">
      <button
        ref={triggerRef}
        type="button"
        onClick={open ? () => closeMenu(true) : openMenu}
        aria-expanded={open}
        aria-controls="mobile-menu-drawer"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        className="mobile-menu-trigger"
      >
        <span>{open ? "Close" : "Menu"}</span>
      </button>

      <div
        ref={drawerRef}
        id="mobile-menu-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        aria-hidden={!open}
        data-open={open ? "true" : "false"}
        className="mobile-menu"
      >
        <div className="editorial-container flex h-full flex-col justify-between py-6">
          <div className="flex items-center justify-between">
            <span className="text-[16px] font-medium tracking-[-0.01em] text-white/90">
              {PROFILE.name}
            </span>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={() => closeMenu(true)}
              tabIndex={open ? 0 : -1}
              aria-label="Close navigation menu"
              className="mobile-menu-close"
            >
              Close
            </button>
          </div>

          <nav aria-label="Mobile navigation" className="my-auto py-8">
            <ul className="m-0 flex list-none flex-col gap-5 p-0">
              {navItems.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname === item.href ||
                      pathname.startsWith(`${item.href}/`);
                return (
                  <li key={item.href}>
                    <TransitionLink
                      href={item.href}
                      tabIndex={open ? 0 : -1}
                      data-active={isActive ? "true" : "false"}
                      onClick={() => closeMenu(false)}
                      className="mobile-menu-link"
                    >
                      {item.label}
                    </TransitionLink>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="border-t border-white/20 pt-5 text-[14px] leading-relaxed text-white/80">
            <p className="font-medium text-white">{PROFILE.role}</p>
            <p>{PROFILE.location}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
