import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { MagiQDiagram } from "@/components/project/MagiQDiagram";
import { PROJECTS } from "@/data/projects";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Selected Work",
  description:
    "Curated full-stack engineering case studies across B2B SaaS, real-time collaborative systems, and hackathon leadership.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <div className="editorial-container py-12 md:py-20">
      <div className="border-b border-[var(--rule)]/60 pb-10">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
          Selected Work
        </p>
        <h1 className="mt-4 text-[clamp(2.5rem,6vw,5rem)] font-medium uppercase leading-[0.95] tracking-[-0.04em] text-[var(--ink)]">
          Case Studies.
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--ink-soft)] md:text-lg">
          A curated set of professional, academic, and competition projects—each
          with explicit attribution separating individual ownership from shared
          team work.
        </p>
      </div>

      <div className="divide-y divide-[var(--rule)]/60">
        {PROJECTS.map((project) => (
          <article key={project.slug} className="py-12 md:py-16">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
              <div className="md:col-span-5">
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--muted)]">
                  {project.number} · {project.categoryLabel}
                </p>
                <h2 className="mt-3 text-[clamp(1.9rem,3.8vw,3rem)] font-medium uppercase leading-[1.02] tracking-[-0.03em] text-[var(--ink)]">
                  <Link
                    href={`/work/${project.slug}`}
                    className="editorial-link"
                  >
                    {project.shortTitle ?? project.title}
                  </Link>
                </h2>
                <p className="mt-4 text-sm font-medium text-[var(--ink)]">
                  {project.subtitle}
                </p>
                <p className="mt-3 text-base leading-relaxed text-[var(--ink-soft)]">
                  {project.summary}
                </p>
                <dl className="mt-6 space-y-2 border-t border-[var(--rule)]/45 pt-4 text-xs">
                  <div className="flex flex-wrap gap-2">
                    <dt className="font-mono uppercase tracking-[0.1em] text-[var(--muted)]">
                      Role:
                    </dt>
                    <dd className="text-[var(--ink-soft)]">{project.role}</dd>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <dt className="font-mono uppercase tracking-[0.1em] text-[var(--muted)]">
                      Period:
                    </dt>
                    <dd className="text-[var(--ink-soft)]">{project.period}</dd>
                  </div>
                </dl>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.stack.slice(0, 6).map((tech) => (
                    <span
                      key={tech}
                      className="border border-[var(--rule)] px-2.5 py-1 font-mono text-[11px] text-[var(--ink-soft)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-5">
                  <Link
                    href={`/work/${project.slug}`}
                    className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.12em] text-[var(--ink)] underline underline-offset-4"
                  >
                    <span>Open case study</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  {project.links.map((ext) => (
                    <a
                      key={ext.href}
                      href={ext.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs uppercase tracking-[0.1em] text-[var(--muted)] hover:text-[var(--ink)]"
                    >
                      <span>{ext.label}</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>

              <div className="min-w-0 md:col-span-7">
                {project.slug === "magiq-ai" ? (
                  <div className="space-y-4">
                    <MagiQDiagram variant="overview" />
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      {project.deepDives?.map((dive) => (
                        <Link
                          key={dive.slug}
                          href={`/work/magiq-ai/${dive.slug}`}
                          className="border border-[var(--rule)]/70 bg-[var(--paper-soft)] p-4 transition-colors hover:border-[var(--ink)]"
                        >
                          <p className="font-mono text-[11px] text-[var(--muted)]">
                            {dive.code}
                          </p>
                          <p className="mt-1.5 text-sm font-medium leading-snug text-[var(--ink)]">
                            {dive.title}
                          </p>
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : project.heroAsset ? (
                  <Link
                    href={`/work/${project.slug}`}
                    className="group block overflow-hidden border border-[var(--rule)]/70 bg-[var(--paper-soft)]"
                  >
                    <Image
                      src={project.heroAsset.src}
                      alt={project.heroAsset.alt}
                      width={project.heroAsset.width}
                      height={project.heroAsset.height}
                      sizes="(max-width: 768px) 100vw, 58vw"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </Link>
                ) : null}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
