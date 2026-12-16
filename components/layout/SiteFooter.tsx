"use client";

import { Fragment } from "react";
import { usePathname } from "next/navigation";
import { AnimatedLines } from "@/components/motion/AnimatedLines";
import { Reveal } from "@/components/motion/Reveal";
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
      className={`site-footer ${
        isDarkSurface ? "site-footer-dark" : "site-footer-light"
      }`}
    >
      {!isContactPage && (
        <section
          aria-label="Contact call to action"
          className="send-message-section"
        >
          <div className="editorial-container">
            <div className="send-message-grid">
              <div className="send-message-index">
                <Reveal>
                  <h4>04/</h4>
                </Reveal>
              </div>

              <div className="send-message-title-two">
                <AnimatedLines as="h4" text="Want to work together?" />
              </div>

              <div className="send-message-title-three">
                <AnimatedLines as="h4" text="Send me a message" />
              </div>

              <div className="send-message-email-address">
                <EmailAction
                  email={PROFILE.email}
                  variant="light"
                  lines={["IAMVISHANK", "MISHRA@GMAIL.COM"]}
                  mobileLines={["IAMVISHANK", "MISHRA@", "GMAIL", ".COM"]}
                  className="send-message-email-cta"
                />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Seamless reference 3-column Footer grid without horizontal divider */}
      <div className="editorial-container">
        <div className="site-footer-grid">
          <div className="site-footer-title">
            <p>{PROFILE.name}</p>
            <p>Full-Stack Engineer</p>
          </div>

          <nav aria-label="Social connections" className="site-footer-social">
            {PROFILE.socialLinks.map((social, idx) => (
              <Fragment key={social.href}>
                {idx > 0 ? ", " : null}
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {social.label}
                </a>
              </Fragment>
            ))}
          </nav>

          <div className="site-footer-meta">
            <p>Based in Mumbai, India</p>
            <p>Portfolio © 2026</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
