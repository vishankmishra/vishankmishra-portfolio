import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BigText } from "@/components/motion/BigText";
import { Reveal } from "@/components/motion/Reveal";
import { MagiQDiagram } from "@/components/project/MagiQDiagram";
import { getMagiQDeepDiveBySlug, MAGIQ_DEEP_DIVES } from "@/data/projects";
import { buildPageMetadata } from "@/lib/metadata";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return MAGIQ_DEEP_DIVES.map((dive) => ({ slug: dive.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const dive = getMagiQDeepDiveBySlug(slug);
  if (!dive) {
    return buildPageMetadata({
      title: "Case Study Not Found",
      description: "Requested MagiQ AI deep dive could not be found.",
      path: `/work/magiq-ai/${slug}`,
    });
  }
  return buildPageMetadata({
    title: `${dive.title} — MagiQ AI`,
    description: dive.subtitle,
    path: `/work/magiq-ai/${dive.slug}`,
  });
}

export default async function MagiQDeepDivePage({ params }: PageProps) {
  const { slug } = await params;
  const dive = getMagiQDeepDiveBySlug(slug);
  if (!dive) notFound();

  const siblingDives = MAGIQ_DEEP_DIVES.filter((d) => d.slug !== dive.slug);

  return (
    <article className="editorial-container py-12 md:py-20">
      <Link
        href="/work/magiq-ai"
        className="editorial-link-hover inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[var(--muted)] hover:text-[var(--ink)]"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Back to MagiQ AI overview</span>
      </Link>

      <header className="mt-8 border-b border-[var(--rule)]/60 pb-10">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
          MagiQ AI · Deep Dive {dive.code}
        </p>
        <BigText
          as="h1"
          lines={[dive.title.toUpperCase()]}
          trigger="mount"
          staggerMs={12}
          className="mt-4 max-w-4xl text-[clamp(2rem,4.8vw,3.85rem)] font-medium uppercase leading-[0.98] tracking-[-0.03em] text-[var(--ink)]"
        />
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[var(--ink-soft)]">
          {dive.subtitle}
        </p>

        <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[var(--rule)]/45 pt-6 text-sm md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--muted)]">
              My Role
            </p>
            <p className="mt-1.5 text-[var(--ink)]">{dive.role}</p>
          </div>
          <div className="md:col-span-6">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--muted)]">
              Technologies
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {dive.stack.map((tech) => (
                <span
                  key={tech}
                  className="border border-[var(--rule)] px-2.5 py-1 font-mono text-[11px] text-[var(--ink-soft)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </header>

      <section className="py-12">
        <Reveal>
          <MagiQDiagram variant={dive.diagramId} />
        </Reveal>
      </section>

      <section className="border-t border-[var(--rule)]/60 py-12">
        <Reveal>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
            <div className="md:col-span-4">
              <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
                Attribution &amp; Scope
              </h2>
            </div>
            <div className="space-y-6 md:col-span-8">
              {dive.attribution.map((group) => (
                <div
                  key={group.label}
                  className="border-t border-[var(--rule)]/45 pt-4 first:border-t-0 first:pt-0"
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

      <section className="space-y-10 border-t border-[var(--rule)]/60 py-12">
        {dive.sections.map((section) => (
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

      <section className="border-t border-[var(--rule)]/60 pt-12">
        <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
          Other MagiQ AI Deep Dives
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {siblingDives.map((other) => (
            <Link
              key={other.slug}
              href={`/work/magiq-ai/${other.slug}`}
              data-cursor="OPEN"
              className="group flex items-center justify-between border border-[var(--rule)] bg-[var(--paper-soft)] p-6 transition-colors hover:border-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--paper)]"
            >
              <div>
                <p className="font-mono text-xs text-[var(--muted)] group-hover:text-[#A9A5A0]">
                  {other.code}
                </p>
                <p className="mt-1 text-base font-medium">{other.title}</p>
              </div>
              <ArrowRight
                className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}
