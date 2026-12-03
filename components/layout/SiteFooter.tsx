"use client";

import { usePathname } from "next/navigation";
import { AnimatedLines } from "@/components/motion/AnimatedLines";
import { Reveal } from "@/components/motion/Reveal";
import { UnderlinedLink } from "@/components/ui/ActionLinks";
import { EmailAction } from "@/components/ui/CopyEmailButton";
import { PROFILE } from "@/data/profile";

type SiteFooterProps = {
  showWriting: boolean;
};

export function SiteFooter({ showWriting }: SiteFooterProps) {
  const pathname = usePathname();
  const isContactPage = pathname === "/contact";
  const isDarkSurface = isContactPage;
  void showWriting;

  return (
    <footer
      className={
        isDarkSurface
          ? "bg-[var(--black)] text-[var(--white)]"
          : "bg-[var(--paper)] text-[var(--ink)]"
      }
    >
      {!isContactPage && (
        <section
          aria-label="Contact call to action"
          className={`border-t py-[var(--send-message-padding)] ${
            isDarkSurface ? "border-white/15" : "border-[var(--rule)]"
          }`}
        >
          <div className="editorial-container">
            <div className="editorial-grid gap-y-6">
              <div className="col-span-6 lg:col-span-2">
                <Reveal>
                  <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-[var(--muted)]">
                    04/
                  </p>
                </Reveal>
              </div>

              <div className="col-span-6 lg:col-start-3 lg:col-span-4">
                <Reveal>
                  <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-[var(--muted)]">
                    Want to work together?
                  </p>
                </Reveal>
              </div>

              <div className="col-span-6 lg:col-start-8 lg:col-span-5">
                <AnimatedLines
                  as="p"
                  text="Have a product engineering role or complex system in mind? Send me a message."
                  noTextTransform
                  className="text-[20px] leading-[1.35] text-[var(--ink-soft)]"
                />
              </div>
            </div>

            <div className="mt-12 lg:mt-16">
              <EmailAction
                email={PROFILE.email}
                variant="light"
                lines={["IAMVISHANKMISHRA@", "GMAIL.COM"]}
                className="text-[clamp(28px,6.8vw,108px)] font-medium leading-[0.94] tracking-[-0.03em] text-[var(--ink)]"
              />
            </div>
          </div>
        </section>
      )}

      {/* Owner-aligned compact single-band Footer (no Index column, no repeated email, no build credits) */}
      <div
        className={`border-t py-8 lg:py-10 ${
          isDarkSurface ? "border-white/15" : "border-[var(--rule)]"
        }`}
      >
        <div className="editorial-container">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="flex flex-wrap items-baseline gap-x-6 gap-y-1">
              <span
                className={`text-[18px] tracking-[-0.015em] ${
                  isDarkSurface ? "text-white" : "text-[var(--ink)]"
                }`}
              >
                {PROFILE.name}
              </span>
              <span
                className={`text-[16px] ${
                  isDarkSurface ? "text-white/65" : "text-[var(--muted)]"
                }`}
              >
                {PROFILE.role}
              </span>
            </div>

            <nav aria-label="Social connections">
              <ul className="m-0 flex list-none flex-wrap items-center gap-x-8 gap-y-3 p-0">
                {PROFILE.socialLinks.map((social) => (
                  <li key={social.href}>
                    <UnderlinedLink
                      href={social.href}
                      external
                      inverse={isDarkSurface}
                      className="text-[18px]"
                    >
                      {social.label}
                    </UnderlinedLink>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
