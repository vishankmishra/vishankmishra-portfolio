"use client";

import { usePathname } from "next/navigation";
import { AnimatedLines } from "@/components/motion/AnimatedLines";
import { Reveal } from "@/components/motion/Reveal";
import { TransitionLink } from "@/components/navigation/TransitionLink";
import { UnderlinedLink } from "@/components/ui/ActionLinks";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { PROFILE } from "@/data/profile";

type SiteFooterProps = {
  showWriting: boolean;
};

export function SiteFooter({ showWriting }: SiteFooterProps) {
  const pathname = usePathname();
  const isContactPage = pathname === "/contact";

  return (
    <footer className="bg-[var(--black)] text-[var(--white)]">
      {!isContactPage && (
        <section
          aria-label="Contact call to action"
          className="border-b border-white/15 py-[var(--section-vertical-padding)]"
        >
          <div className="editorial-container">
            <div className="editorial-grid gap-y-8">
              <div className="col-span-6 lg:col-span-4">
                <Reveal>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/55">
                    05 / Get in touch
                  </p>
                </Reveal>
              </div>

              <div className="col-span-6 lg:col-start-6 lg:col-span-7">
                <AnimatedLines
                  as="h2"
                  text="Have a complex system or product engineering role in mind?"
                  noTextTransform
                  className="text-[clamp(28px,3.2vw,46px)] font-normal leading-[1.08] tracking-[-0.03em] text-white"
                />
                <div className="mt-8">
                  <CopyEmailButton
                    email={PROFILE.email}
                    variant="dark"
                    lines={[PROFILE.email]}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      <div className="py-10 lg:py-12">
        <div className="editorial-container">
          <div className="editorial-grid items-start gap-y-8">
            <div className="col-span-6 lg:col-span-4">
              <p className="text-[16px] font-medium tracking-[-0.015em] text-white">
                {PROFILE.name}
              </p>
              <p className="mt-1 text-[14px] text-white/60">
                {PROFILE.role} · {PROFILE.location}
              </p>
            </div>

            <nav
              aria-label="Footer navigation"
              className="col-span-3 lg:col-start-6 lg:col-span-3"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/50">
                Index
              </p>
              <ul className="m-0 mt-3 flex list-none flex-col gap-2.5 p-0 text-[15px]">
                <li>
                  <TransitionLink
                    href="/work"
                    className="inline-flex min-h-[36px] items-center text-white/85 transition hover:text-white"
                  >
                    Work
                  </TransitionLink>
                </li>
                <li>
                  <TransitionLink
                    href="/about"
                    className="inline-flex min-h-[36px] items-center text-white/85 transition hover:text-white"
                  >
                    About
                  </TransitionLink>
                </li>
                {showWriting && (
                  <li>
                    <TransitionLink
                      href="/writing"
                      className="inline-flex min-h-[36px] items-center text-white/85 transition hover:text-white"
                    >
                      Writing
                    </TransitionLink>
                  </li>
                )}
                <li>
                  <TransitionLink
                    href="/contact"
                    className="inline-flex min-h-[36px] items-center text-white/85 transition hover:text-white"
                  >
                    Contact
                  </TransitionLink>
                </li>
              </ul>
            </nav>

            <div className="col-span-3 lg:col-start-10 lg:col-span-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/50">
                Connect
              </p>
              <ul className="m-0 mt-3 flex list-none flex-col gap-2.5 p-0 text-[15px]">
                {PROFILE.socialLinks.map((social) => (
                  <li key={social.href}>
                    <UnderlinedLink href={social.href} external inverse>
                      {social.label}
                    </UnderlinedLink>
                  </li>
                ))}
                <li>
                  <UnderlinedLink
                    href={`mailto:${PROFILE.email}`}
                    inverse
                  >
                    Email
                  </UnderlinedLink>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6 font-mono text-[11px] uppercase tracking-[0.14em] text-white/50">
            <span>© 2026 {PROFILE.name}</span>
            <span>Built with Next.js &amp; Lenis</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
