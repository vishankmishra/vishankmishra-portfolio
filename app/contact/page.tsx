import { Reveal } from "@/components/motion/Reveal";
import { BigActionLink } from "@/components/ui/ActionLinks";
import { EmailAction } from "@/components/ui/CopyEmailButton";
import { PROFILE } from "@/data/profile";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Contact",
  description:
    "Send a direct email or connect via GitHub and LinkedIn with Vishank Mishra — Full-Stack Software Engineer in Mumbai, India.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <section
      aria-label="Contact Vishank Mishra"
      data-page-surface="black"
      className="page-hero-pad flex min-h-[calc(100vh-110px)] flex-col justify-center bg-[var(--black)] pb-16 text-[var(--white)]"
    >
      <div className="editorial-container text-center">
        <Reveal>
          <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-white/60">
            Send me a message
          </p>
        </Reveal>

        <div className="mt-8 flex justify-center lg:mt-10">
          <EmailAction
            email={PROFILE.email}
            variant="dark"
            lines={["IAMVISHANKMISHRA@", "GMAIL.COM"]}
            className="items-center text-center text-[clamp(26px,6.4vw,96px)] leading-[0.9] text-white"
          />
        </div>

        <div className="mt-16 lg:mt-20">
          <Reveal delayMs={100}>
            <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-white/60">
              Or connect with me on socials
            </p>
          </Reveal>

          <div className="mt-8 flex flex-col items-center gap-6">
            {PROFILE.socialLinks.map((social) => (
              <BigActionLink
                key={social.href}
                href={social.href}
                external
                inverse
                lines={[social.label.toUpperCase()]}
                className="items-center text-center text-[clamp(36px,5.2vw,76px)] leading-[0.9] text-white"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
