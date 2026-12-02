import { ArrowUpRight } from "lucide-react";
import { BigText } from "@/components/motion/BigText";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { PROFILE } from "@/data/profile";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Contact",
  description:
    "Contact Vishank Mishra for full-stack software engineering roles, product collaborations, or technical conversations.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="editorial-container py-12 md:py-20">
      <div className="border-b border-[var(--rule)]/60 pb-12">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
          Contact · {PROFILE.location}
        </p>
        <BigText
          as="h1"
          lines={["GET IN", "TOUCH."]}
          trigger="mount"
          staggerMs={20}
          className="mt-4 text-[clamp(2.85rem,7.2vw,6.25rem)] font-medium uppercase leading-[0.88] tracking-[-0.035em] text-[var(--ink)]"
        />
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--ink-soft)]">
          Available for full-stack and frontend software engineering roles, as
          well as focused web and AI-enabled product collaborations.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-12 py-14 md:grid-cols-12">
        <div className="md:col-span-7">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
            Direct Email
          </p>
          <a
            href={`mailto:${PROFILE.email}`}
            data-cursor="EMAIL"
            className="mt-4 inline-block max-w-full break-all text-[clamp(1.5rem,3.6vw,2.75rem)] font-medium leading-tight tracking-[-0.02em] text-[var(--ink)] underline decoration-2 underline-offset-[0.14em] hover:opacity-75"
          >
            {PROFILE.email}
          </a>
          <div className="mt-6">
            <CopyEmailButton email={PROFILE.email} variant="light" />
          </div>
          <p className="mt-6 max-w-lg text-sm leading-relaxed text-[var(--muted)]">
            Email is the fastest way to reach me. No third-party form backend is
            active on this static release so every message goes directly to my
            inbox without silent delivery failures.
          </p>
        </div>

        <div className="space-y-8 border-t border-[var(--rule)]/50 pt-8 md:col-span-5 md:border-t-0 md:border-l md:pl-10 md:pt-0">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
              Location
            </p>
            <p className="mt-2 text-base font-medium text-[var(--ink)]">
              {PROFILE.location}
            </p>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
              Public Profiles
            </p>
            <ul className="mt-3 divide-y divide-[var(--rule)]/45 border-y border-[var(--rule)]/45">
              {PROFILE.socialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[48px] items-center justify-between py-3 text-sm text-[var(--ink)] transition hover:opacity-70"
                  >
                    <div>
                      <span className="font-medium">{link.label}</span>
                      <span className="ml-3 font-mono text-xs text-[var(--muted)]">
                        {link.handle}
                      </span>
                    </div>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
