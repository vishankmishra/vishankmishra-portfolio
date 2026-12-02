import Link from "next/link";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { PROFILE } from "@/data/profile";

type SiteFooterProps = {
  showWriting: boolean;
};

export function SiteFooter({ showWriting }: SiteFooterProps) {
  return (
    <footer className="dark-surface mt-24 bg-[var(--black)] text-[var(--white)]">
      <div className="editorial-container py-16 md:py-24">
        <div className="grid grid-cols-1 gap-8 border-b border-white/15 pb-14 md:grid-cols-12 md:pb-20">
          <div className="md:col-span-2">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#A9A5A0]">
              05 / Contact
            </span>
          </div>
          <div className="md:col-span-5">
            <p className="text-xs uppercase tracking-[0.12em] text-[#D4D0CB]">
              Open to full-stack engineering roles &amp; select product collaborations
            </p>
          </div>
          <div className="md:col-span-5 md:text-right">
            <p className="text-xs uppercase tracking-[0.12em] text-[#A9A5A0]">
              Direct Email
            </p>
          </div>

          <div className="pt-4 md:col-span-12">
            <a
              href={`mailto:${PROFILE.email}`}
              className="group inline-block max-w-full break-all text-[clamp(1.75rem,5.4vw,4.5rem)] font-medium uppercase leading-[1.02] tracking-[-0.03em] text-white underline decoration-white/60 decoration-2 underline-offset-[0.14em] transition hover:decoration-white"
            >
              {PROFILE.email}
            </a>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <CopyEmailButton email={PROFILE.email} variant="dark" />
              <Link
                href="/contact"
                className="inline-flex items-center border border-white/30 px-4 py-2.5 text-xs font-medium uppercase tracking-[0.1em] text-white transition hover:border-white hover:bg-white hover:text-black"
              >
                Contact page →
              </Link>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 pt-10 text-sm text-[#D4D0CB] md:grid-cols-12 md:items-end">
          <div className="md:col-span-4">
            <p className="font-medium text-white">{PROFILE.name}</p>
            <p className="mt-1 text-xs text-[#A9A5A0]">
              {PROFILE.role} · {PROFILE.location}
            </p>
          </div>

          <div className="flex flex-wrap gap-6 md:col-span-4 md:justify-center">
            {PROFILE.socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link-hover text-xs uppercase tracking-[0.12em] text-white"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-5 md:col-span-4 md:justify-end">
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
            <span className="font-mono text-xs text-[#A9A5A0]">© 2026</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
