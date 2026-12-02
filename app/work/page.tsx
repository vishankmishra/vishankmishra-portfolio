import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { BigText } from "@/components/motion/BigText";
import { Reveal } from "@/components/motion/Reveal";
import { RevealMedia } from "@/components/motion/RevealMedia";
import { MagiQPlate } from "@/components/project/MagiQPlate";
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
      <div className="border-b border-[var(--rule)]/60 pb-12">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
          Selected Work
        </p>
        <BigText
          as="h1"
          lines={["CASE", "STUDIES."]}
          trigger="mount"
          staggerMs={20}
          className="mt-5 text-[clamp(2.85rem,7.2vw,6.25rem)] font-medium uppercase leading-[0.88] tracking-[-0.035em] text-[var(--ink)]"
        />
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--ink-soft)] md:text-lg">
          A curated set of professional, academic, and competition projects—each
          with explicit attribution separating individual ownership from shared
          team work.
        </p>
      </div>

      <div className="divide-y divide-[var(--rule)]/60">
        {PROJECTS.map((project) => (
          <article key={project.slug} className="py-16 md:py-24">
            <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
              <div className="md:col-span-5">
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--muted)]">
                  {project.number} · {project.categoryLabel}
                </p>
                <h2 className="mt-4">
                  <Link
                    href={`/work/${project.slug}`}
                    data-cursor="VIEW"
                    className="project-title-link text-[clamp(2.1rem,4.5vw,3.75rem)] font-medium uppercase leading-[0.94] tracking-[-0.035em] text-[var(--ink)]"
                  >
                    <BigText
                      as="span"
                      lines={
                        project.slug === "magiq-ai"
                          ? ["MAGIQ AI"]
                          : project.slug === "live-code-interviewer"
                            ? ["SCRYPTSYNC", "INTERVIEWER"]
                            : ["SANSTHAEIN", "& SAMVIDHAN"]
                      }
                      staggerMs={18}
                    />
                  </Link>
                </h2>

                <Reveal>
                  <p className="mt-6 text-sm font-medium uppercase tracking-[0.06em] text-[var(--ink)]">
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

                  <div className="mt-8 flex flex-wrap items-center gap-6">
                    <Link
                      href={`/work/${project.slug}`}
                      className="editorial-link inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.12em] text-[var(--ink)]"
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
                        className="editorial-link-hover inline-flex items-center gap-1 text-xs uppercase tracking-[0.1em] text-[var(--muted)] hover:text-[var(--ink)]"
                      >
                        <span>{ext.label}</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </Reveal>
              </div>

              <div className="min-w-0 md:col-span-7">
                {project.slug === "magiq-ai" ? (
                  <MagiQPlate />
                ) : project.heroAsset ? (
                  <Link
                    href={`/work/${project.slug}`}
                    data-cursor="VIEW"
                    className="block"
                  >
                    <RevealMedia className="w-full bg-[var(--paper-soft)]">
                      <Image
                        src={project.heroAsset.src}
                        alt={project.heroAsset.alt}
                        width={project.heroAsset.width}
                        height={project.heroAsset.height}
                        loading="eager"
                        sizes="(max-width: 768px) 100vw, 58vw"
                        className={
                          project.slug === "sansthaein-samvidhan"
                            ? "aspect-square max-h-[580px] w-full bg-[var(--paper-soft)] object-contain"
                            : "aspect-[4/3] w-full object-cover object-top"
                        }
                      />
                    </RevealMedia>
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
