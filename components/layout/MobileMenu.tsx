"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { useSmoothScroll } from "@/components/motion/SmoothScrollProvider";
import { TransitionLink } from "@/components/navigation/TransitionLink";
import { PROFILE } from "@/data/profile";

type MobileMenuProps = {
  showWriting: boolean;
};

const subscribeEmpty = () => () => {};

export function MobileMenu({ showWriting }: MobileMenuProps) {
  const pathname = usePathname();
  const { stop, start } = useSmoothScroll();
  const [open, setOpen] = useState(false);
  const mounted = useSyncExternalStore(
    subscribeEmpty,
    () => true,
    () => false
  );
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  const navItems = [
    { label: "Home", href: "/" },
    { label: "Work", href: "/work" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
    ...(showWriting ? [{ label: "Blog", href: "/writing" }] : []),
  ];

  const closeMenu = useCallback(
    (restoreFocus = true) => {
      setOpen(false);
      start();
      if (restoreFocus) {
        triggerRef.current?.focus();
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
  }, [stop]);

  useEffect(() => {
    if (!open) return;
    closeBtnRef.current?.focus();

    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";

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
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("popstate", onPopState);
    };
  }, [closeMenu, open, start]);

  useEffect(() => {
    return () => {
      start();
    };
  }, [start]);

  // Portal strictly outside .site-header-fixed (mix-blend-mode: difference) so #464c47 overlay is 100% opaque
  const drawer =
    mounted && open
      ? createPortal(
          <div
            ref={drawerRef}
            id="mobile-menu-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            data-open="true"
            className="mobile-menu"
          >
            <div className="editorial-container flex h-full flex-col justify-between py-5">
              <div className="flex items-center justify-between">
                <TransitionLink
                  href="/"
                  onClick={() => closeMenu(false)}
                  className="inline-flex min-h-[44px] items-center text-[20px] font-medium tracking-[-0.015em] text-white no-underline"
                >
                  {PROFILE.name}
                </TransitionLink>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={() => closeMenu(true)}
                  aria-label="Close navigation menu"
                  className="mobile-menu-close"
                >
                  Close
                </button>
              </div>

              <nav aria-label="Mobile navigation" className="mt-auto pb-8">
                <ul className="m-0 flex list-none flex-col gap-2 p-0">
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

              <div className="space-y-4 pb-2 text-[20px] leading-[1.22] text-white">
                <p className="m-0">
                  {PROFILE.headerRoleLines[0]}{" "}
                  <br />
                  {PROFILE.headerRoleLines[1]}
                </p>
                <p className="m-0">
                  {PROFILE.headerLocationLines[0]}{" "}
                  <br />
                  {PROFILE.headerLocationLines[1]}
                </p>
              </div>
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <div className="mobile-menu-root">
      <button
        ref={triggerRef}
        type="button"
        onClick={openMenu}
        aria-expanded={open}
        aria-controls="mobile-menu-drawer"
        aria-label="Open navigation menu"
        className="mobile-menu-trigger"
      >
        <span>Menu</span>
      </button>
      {drawer}
    </div>
  );
}
