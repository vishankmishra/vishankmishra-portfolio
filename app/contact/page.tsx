import { AnimatedLines } from "@/components/motion/AnimatedLines";
import { BigText } from "@/components/motion/BigText";
import { Reveal } from "@/components/motion/Reveal";
import { UnderlinedLink } from "@/components/ui/ActionLinks";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { PROFILE } from "@/data/profile";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Contact — Vishank Mishra",
  description:
    "Direct contact details, GitHub, and LinkedIn for Vishank Mishra — Full-Stack Software Engineer in Mumbai, India.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <section
      aria-label="Contact Vishank Mishra"
      data-page-surface="black"
      className="page-hero-pad flex min-h-[calc(100vh-140px)] flex-col justify-between bg-[var(--black)] pb-16 text-[var(--white)]"
    >
      <div className="editorial-container">
        <div className="pt-8 lg:pt-4">
          <BigText
            as="h1"
            lines={["LET’S", "TALK."]}
            trigger="mount"
            className="hero-display-title text-[var(--white)]"
          />

          <div className="editorial-grid mt-10 items-start gap-y-10 lg:mt-14">
            <div className="col-span-6 lg:col-span-6">
              <AnimatedLines
                as="p"
                trigger="mount"
                text="Open to full-stack product engineering, TypeScript & Node.js architecture, and AI-enabled SaaS engineering conversations."
                noTextTransform
                className="text-[clamp(22px,2.4vw,34px)] font-normal leading-[1.2] tracking-[-0.02em] text-white/90"
              />
            </div>

            <div className="col-span-6 lg:col-start-8 lg:col-span-5">
              <Reveal delayMs={120}>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/55">
                  Location
                </p>
                <p className="mt-2 text-[17px] text-white/85">
                  {PROFILE.location} (IST / UTC+5:30)
                </p>
                <p className="mt-4 text-[14px] leading-relaxed text-white/60">
                  Direct email is fastest for engineering roles, freelance
                  product architecture, or technical inquiries.
                </p>
              </Reveal>
            </div>
          </div>

          <div className="mt-14 border-t border-white/20 pt-10 lg:mt-20">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/55">
              Direct Email
            </p>
            <div className="mt-4">
              <CopyEmailButton
                email={PROFILE.email}
                variant="dark"
                lines={[PROFILE.email]}
                className="text-[clamp(24px,4vw,54px)] font-medium tracking-[-0.03em]"
              />
            </div>
          </div>

          <div className="mt-12 flex flex-wrap gap-8 border-t border-white/15 pt-8">
            {PROFILE.socialLinks.map((social) => (
              <UnderlinedLink
                key={social.href}
                href={social.href}
                external
                inverse
                className="text-[18px] font-medium"
              >
                {social.label} ({social.handle})
              </UnderlinedLink>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
