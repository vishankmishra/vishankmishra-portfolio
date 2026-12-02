import Link from "next/link";
import { BigText } from "@/components/motion/BigText";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { PROFILE } from "@/data/profile";

type SiteFooterProps = {
  showWriting: boolean;
};

export function SiteFooter({ showWriting }: SiteFooterProps) {
  return (
    <footer className="dark-surface mt-20 bg-[var(--black)] text-[var(--white)]">
      <div className="editorial-container flex min-h-[78vh] flex-col justify-between py-16 md:py-24">
        <div className="grid grid-cols-1 gap-6 text-xs uppercase tracking-[0.12em] md:grid-cols-12">
          <div className="md:col-span-2">
            <span className="font-mono text-[#A9A5A0]">04 /</span>
          </div>
          <div className="md:col-span-6">
            <p className="text-[15px] font-medium leading-[1.3] text-[#E1DFDD]">
              Want to work
              <br />
              together?
            </p>
          </div>
          <div className="md:col-span-4 md:text-right">
            <p className="text-[15px] font-medium leading-[1.3] text-[#A9A5A0]">
              Send me a
              <br />
              message
            </p>
          </div>
        </div>

        <div className="my-14 md:my-20">
          <a
            href={`mailto:${PROFILE.email}`}
            data-cursor="EMAIL"
            aria-label={`Send email to ${PROFILE.email}`}
            className="group block max-w-full text-[clamp(1.7rem,6.8vw,6.25rem)] font-medium uppercase leading-[0.9] tracking-[-0.035em] text-[#E1DFDD] transition-opacity hover:opacity-85"
          >
            <BigText
              as="span"
              lines={["IAMVISHANKMISHRA", "@GMAIL.COM"]}
              staggerMs={14}
            />
            <span className="mt-3 block h-[2px] w-full origin-left bg-[#E1DFDD] transition-transform duration-500 ease-out group-hover:scale-x-50 md:h-[3px]" />
          </a>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <CopyEmailButton email={PROFILE.email} variant="dark" />
            <Link
              href="/contact"
              className="inline-flex min-h-[40px] items-center border border-white/30 px-4 py-2 text-xs font-medium uppercase tracking-[0.12em] text-white transition hover:border-white hover:bg-white hover:text-black"
            >
              Contact page →
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 border-t border-white/15 pt-8 text-sm text-[#D4D0CB] md:grid-cols-12 md:items-end">
          <div className="md:col-span-4">
            <p className="font-medium text-white">{PROFILE.name}</p>
            <p className="mt-0.5 text-xs text-[#A9A5A0]">{PROFILE.role}</p>
          </div>

          <div className="flex flex-wrap gap-5 md:col-span-4 md:justify-center">
            {PROFILE.socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link-hover text-sm text-white"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4 md:col-span-4 md:justify-end">
            <Link
              href="/work"
              className="text-xs uppercase tracking-[0.1em] text-[#A9A5A0] transition hover:text-white"
            >
              Work
            </Link>
            <Link
              href="/about"
              className="text-xs uppercase tracking-[0.1em] text-[#A9A5A0] transition hover:text-white"
            >
              About
            </Link>
            {showWriting && (
              <Link
                href="/writing"
                className="text-xs uppercase tracking-[0.1em] text-[#A9A5A0] transition hover:text-white"
              >
                Writing
              </Link>
            )}
            <Link
              href="/contact"
              className="text-xs uppercase tracking-[0.1em] text-[#A9A5A0] transition hover:text-white"
            >
              Contact
            </Link>
            <span className="font-mono text-xs text-[#A9A5A0]">
              Mumbai · © 2026
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
