import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AnimatedLines } from "@/components/motion/AnimatedLines";
import { BigText } from "@/components/motion/BigText";
import { Reveal } from "@/components/motion/Reveal";
import { TransitionLink } from "@/components/navigation/TransitionLink";
import {
  GallerySlideCard,
  buildProjectSlides,
} from "@/components/project/MagiQGallerySlides";
import { getProjectBySlug, PROJECTS } from "@/data/projects";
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
      description: "Case study not found.",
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

  const slides = buildProjectSlides(project);

  return (
    <article className="pb-20">
      <header
        style={{ backgroundColor: project.surfaceColor }}
        className="page-hero-pad pb-16 text-white lg:pb-24"
      >
        <div className="editorial-container">
          <div className="pt-6 lg:pt-2">
            <TransitionLink
              href="/work"
              className="inline-flex min-h-[44px] items-center font-mono text-[11px] uppercase tracking-[0.16em] text-white/75 underline decoration-white/30 underline-offset-4 transition hover:text-white"
            >
              ← Back to Work
            </TransitionLink>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] tracking-[0.12em] text-white/70">
              <span className="uppercase">{project.categoryLabel}</span>
              <span>{project.period}</span>
            </div>

            <BigText
              as="h1"
              lines={[(project.shortTitle ?? project.title).toUpperCase()]}
              trigger="mount"
              className="mt-4 text-[clamp(44px,7.2vw,108px)] font-medium leading-[0.92] tracking-[-0.035em] text-white"
            />

            <AnimatedLines
              as="p"
              trigger="mount"
              text={project.summary}
              noTextTransform
              className="mt-6 max-w-3xl text-[clamp(20px,2vw,28px)] font-normal leading-[1.24] tracking-[-0.02em] text-white/90"
            />

            <div className="mt-8 grid gap-6 border-t border-white/20 pt-6 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/55">
                  Role &amp; Team Context
                </p>
                <p className="mt-2 text-[15px] leading-relaxed text-white/85">
                  {project.role} — {project.teamContext}
                </p>
              </div>
              <div className="lg:col-start-8 lg:col-span-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/55">
                  Technology Stack
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-white/25 px-2.5 py-1 font-mono text-[11px] text-white/85"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {project.links && project.links.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-5">
                {project.links.map((ext) => (
                  <a
                    key={ext.href}
                    href={ext.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center font-mono text-[11px] uppercase tracking-[0.14em] text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
                  >
                    {ext.label} ↗
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Architecture & Media Plates */}
      <section
        style={{ backgroundColor: project.surfaceColor }}
        className="border-t border-white/15 py-12 text-white lg:py-16"
      >
        <div className="editorial-container grid gap-6 lg:grid-cols-2">
          {slides.map((slide) => (
            <GallerySlideCard key={slide.id} slide={slide} compact />
          ))}
        </div>
      </section>

      {/* Complete Case Study Narrative */}
      <section className="py-16 lg:py-24">
        <div className="editorial-container space-y-12">
          {project.sections.map((section) => (
            <Reveal key={section.id}>
              <div className="editorial-grid gap-y-4 border-t border-[var(--rule)] pt-8">
                <div className="col-span-6 lg:col-span-4">
                  <h2 className="text-[22px] font-medium leading-tight tracking-[-0.02em] text-[var(--ink)]">
                    {section.heading}
                  </h2>
                </div>
                <div className="col-span-6 space-y-4 lg:col-start-6 lg:col-span-7">
                  {section.body.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="text-[16px] leading-[1.6] text-[var(--ink-soft)]"
                    >
                      {paragraph}
                    </p>
                  ))}
                  {section.bullets && (
                    <ul className="list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-[var(--ink-soft)]">
                      {section.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </article>
  );
}
