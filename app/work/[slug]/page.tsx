import { ArrowLeft, ArrowUpRight, GitBranch } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BigText } from "@/components/motion/BigText";
import { Reveal } from "@/components/motion/Reveal";
import { RevealMedia } from "@/components/motion/RevealMedia";
import { getProjectBySlug, PROJECTS } from "@/data/projects";
import { getCuratedGitHubRepo } from "@/lib/github";
import { buildPageMetadata } from "@/lib/metadata";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return PROJECTS.filter((p) => p.slug !== "magiq-ai").map((p) => ({
    slug: p.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return buildPageMetadata({
      title: "Project Not Found",
      description: "Requested case study could not be found.",
      path: `/work/${slug}`,
    });
  }
  return buildPageMetadata({
    title: project.title,
    description: project.summary,
    path: `/work/${project.slug}`,
  });
}

export default async function ProjectCaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project || project.slug === "magiq-ai") {
    notFound();
  }

  const githubSnapshot =
    project.slug === "live-code-interviewer"
      ? await getCuratedGitHubRepo()
      : null;

  const titleLines =
    project.slug === "live-code-interviewer"
      ? ["SCRYPTSYNC:", "LIVE CODE INTERVIEWER"]
      : ["SANSTHAEIN", "& SAMVIDHAN"];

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
          lines={titleLines}
          trigger="mount"
          staggerMs={16}
          className="mt-4 max-w-5xl text-[clamp(2.25rem,5.8vw,5rem)] font-medium uppercase leading-[0.92] tracking-[-0.035em] text-[var(--ink)]"
        />
        <p className="mt-5 text-lg font-medium text-[var(--ink-soft)]">
          {project.subtitle}
        </p>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--ink-soft)]">
          {project.summary}
        </p>

        <dl className="mt-8 grid grid-cols-1 gap-6 border-t border-[var(--rule)]/45 pt-6 text-sm md:grid-cols-12">
          <div className="md:col-span-5">
            <dt className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--muted)]">
              Role
            </dt>
            <dd className="mt-1.5 text-[var(--ink)]">{project.role}</dd>
          </div>
          <div className="md:col-span-3">
            <dt className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--muted)]">
              Period
            </dt>
            <dd className="mt-1.5 text-[var(--ink)]">{project.period}</dd>
          </div>
          <div className="md:col-span-4">
            <dt className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--muted)]">
              Stack
            </dt>
            <dd className="mt-2 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="border border-[var(--rule)] px-2 py-0.5 font-mono text-[11px] text-[var(--ink-soft)]"
                >
                  {tech}
                </span>
              ))}
            </dd>
          </div>
        </dl>

        {project.links.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-4">
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 border border-[var(--ink)] px-4 py-2 text-xs font-medium uppercase tracking-[0.12em] text-[var(--ink)] transition hover:bg-[var(--ink)] hover:text-[var(--paper)]"
              >
                <span>{link.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ))}
          </div>
        )}
      </header>

      {/* Hero Visual */}
      {project.heroAsset && (
        <figure className="py-12">
          <RevealMedia className="w-full bg-[var(--paper-soft)]">
            <Image
              src={project.heroAsset.src}
              alt={project.heroAsset.alt}
              width={project.heroAsset.width}
              height={project.heroAsset.height}
              priority
              sizes="(max-width: 768px) 100vw, 90vw"
              className="max-h-[640px] w-full bg-[var(--paper-soft)] object-contain"
            />
          </RevealMedia>
          {project.heroAsset.caption && (
            <figcaption className="mt-3 text-xs text-[var(--muted)]">
              {project.heroAsset.caption}
            </figcaption>
          )}
        </figure>
      )}

      {/* Curated GitHub Snapshot */}
      {githubSnapshot && (
        <section className="border-t border-[var(--rule)]/60 py-12">
          <Reveal>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
              <div className="md:col-span-4">
                <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
                  Public Repository Reference
                </h2>
              </div>
              <div className="md:col-span-8">
                <div className="border border-[var(--rule)] bg-[var(--paper-soft)] p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <GitBranch
                        className="h-4 w-4 text-[var(--ink)]"
                        aria-hidden="true"
                      />
                      <span className="font-mono text-sm font-medium text-[var(--ink)]">
                        vishankmishra/{githubSnapshot.name}
                      </span>
                    </div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--muted)]">
                      {githubSnapshot.isLive
                        ? "Live GitHub Metadata"
                        : "Curated Reference"}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">
                    {githubSnapshot.description}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--rule)]/45 pt-4 text-xs">
                    <span className="font-mono text-[var(--muted)]">
                      Primary language: {githubSnapshot.language ?? "TypeScript"}
                    </span>
                    <a
                      href={githubSnapshot.htmlUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link inline-flex items-center gap-1 font-medium uppercase tracking-[0.1em] text-[var(--ink)]"
                    >
                      <span>Inspect on GitHub</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      )}

      {/* Attribution */}
      {project.attribution && (
        <section className="border-t border-[var(--rule)]/60 py-12">
          <Reveal>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
              <div className="md:col-span-4">
                <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
                  Team &amp; Attribution
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">
                  {project.teamContext}
                </p>
              </div>
              <div className="space-y-6 md:col-span-8">
                {project.attribution.map((group) => (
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
      )}

      {/* Narrative Sections */}
      <section className="space-y-10 border-t border-[var(--rule)]/60 py-12">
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
                {section.bullets && (
                  <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--ink-soft)]">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </section>

      {/* Secondary Evidence Asset */}
      {project.secondaryAsset && (
        <figure className="border-t border-[var(--rule)]/60 pt-12">
          <div className="mx-auto max-w-xl">
            <RevealMedia parallax={false} className="bg-[var(--paper-soft)]">
              <Image
                src={project.secondaryAsset.src}
                alt={project.secondaryAsset.alt}
                width={project.secondaryAsset.width}
                height={project.secondaryAsset.height}
                sizes="(max-width: 768px) 100vw, 576px"
                className="w-full object-contain"
              />
            </RevealMedia>
          </div>
          {project.secondaryAsset.caption && (
            <figcaption className="mt-3 text-center text-xs text-[var(--muted)]">
              {project.secondaryAsset.caption}
            </figcaption>
          )}
        </figure>
      )}
    </article>
  );
}
