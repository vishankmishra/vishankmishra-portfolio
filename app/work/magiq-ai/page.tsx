import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BigText } from "@/components/motion/BigText";
import { Reveal } from "@/components/motion/Reveal";
import { MagiQDiagram } from "@/components/project/MagiQDiagram";
import { getProjectBySlug } from "@/data/projects";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "MagiQ AI Case Study",
  description:
    "Product engineering, Python AI research scraping, and billing/credit architecture at MagiQ AI Pte. Ltd.",
  path: "/work/magiq-ai",
});

export default function MagiQOverviewPage() {
  const project = getProjectBySlug("magiq-ai");
  if (!project) notFound();

  return (
    <article className="editorial-container py-12 md:py-20">
      <Link
        href="/work"
        className="editorial-link-hover inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[var(--muted)] hover:text-[var(--ink)]"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Back to selected work</span>
      </Link>

      <header className="mt-8 border-b border-[var(--rule)]/60 pb-12">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
          {project.number} · {project.categoryLabel}
        </p>
        <BigText
          as="h1"
          lines={["MAGIQ AI."]}
          trigger="mount"
          staggerMs={22}
          className="mt-4 text-[clamp(2.85rem,7.2vw,6.25rem)] font-medium uppercase leading-[0.88] tracking-[-0.035em] text-[var(--ink)]"
        />
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--ink-soft)]">
          {project.summary}
        </p>

        <dl className="mt-8 grid grid-cols-1 gap-6 border-t border-[var(--rule)]/45 pt-6 text-sm md:grid-cols-3">
          <div>
            <dt className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--muted)]">
              Official Title
            </dt>
            <dd className="mt-1.5 text-[var(--ink)]">
              Associate Software Engineer
            </dd>
          </div>
          <div>
            <dt className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--muted)]">
              Period
            </dt>
            <dd className="mt-1.5 text-[var(--ink)]">{project.period}</dd>
          </div>
          <div>
            <dt className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--muted)]">
              Public Website
            </dt>
            <dd className="mt-1.5">
              <a
                href="https://magiqai.io/"
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link inline-flex items-center gap-1 text-[var(--ink)]"
              >
                <span>magiqai.io</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </dd>
          </div>
        </dl>
      </header>

      <section className="py-12">
        <Reveal>
          <MagiQDiagram variant="overview" />
        </Reveal>
      </section>

      {/* Deep Dives */}
      <section className="border-t border-[var(--rule)]/60 py-14">
        <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
          Technical Deep Dives
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {project.deepDives?.map((dive) => (
            <Link
              key={dive.slug}
              href={`/work/magiq-ai/${dive.slug}`}
              data-cursor="OPEN"
              className="group flex flex-col justify-between border border-[var(--rule)] bg-[var(--paper-soft)] p-6 transition-colors hover:border-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--paper)]"
            >
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--muted)] group-hover:text-[#A9A5A0]">
                  {dive.code}
                </span>
                <h3 className="mt-3 text-xl font-medium leading-snug">
                  {dive.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)] group-hover:text-[#D4D0CB]">
                  {dive.summary}
                </p>
                <p className="mt-4 font-mono text-[11px] text-[var(--muted)] group-hover:text-[#A9A5A0]">
                  Role: {dive.role}
                </p>
              </div>
              <div className="mt-6 flex items-center gap-2 border-t border-[var(--rule)]/50 pt-4 text-xs font-medium uppercase tracking-[0.12em] group-hover:border-white/20">
                <span>Read deep dive</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Attribution */}
      {project.attribution && (
        <section className="border-t border-[var(--rule)]/60 py-14">
          <Reveal>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
              <div className="md:col-span-4">
                <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
                  Contribution Boundaries
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">
                  {project.teamContext}
                </p>
              </div>
              <div className="space-y-8 md:col-span-8">
                {project.attribution.map((group) => (
                  <div
                    key={group.label}
                    className="border-t border-[var(--rule)]/45 pt-4"
                  >
                    <h3 className="text-sm font-medium uppercase tracking-[0.08em] text-[var(--ink)]">
                      {group.label}
                    </h3>
                    <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--ink-soft)]">
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </section>
      )}

      {/* Sections */}
      <section className="space-y-10 border-t border-[var(--rule)]/60 py-14">
        {project.sections.map((section) => (
          <Reveal key={section.id}>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
              <div className="md:col-span-4">
                <h2 className="text-lg font-medium text-[var(--ink)]">
                  {section.heading}
                </h2>
              </div>
              <div className="space-y-4 md:col-span-8">
                {section.body.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="max-w-2xl text-base leading-relaxed text-[var(--ink-soft)]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </section>
    </article>
  );
}
