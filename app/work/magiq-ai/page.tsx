import { AnimatedLines } from "@/components/motion/AnimatedLines";
import { BigText } from "@/components/motion/BigText";
import { Reveal } from "@/components/motion/Reveal";
import { TransitionLink } from "@/components/navigation/TransitionLink";
import {
  GallerySlideCard,
  buildProjectSlides,
} from "@/components/project/MagiQGallerySlides";
import { UnderlinedLink } from "@/components/ui/ActionLinks";
import { MAGIQ_DEEP_DIVES, getProjectBySlug } from "@/data/projects";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "MagiQ AI — Engineering Case Study",
  description:
    "Product engineering, Python AI research scraping, and Stripe billing & credit architecture at MagiQ AI (sanitized client architecture overview).",
  path: "/work/magiq-ai",
});

export default function MagiQOverviewPage() {
  const project = getProjectBySlug("magiq-ai")!;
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
              lines={["MAGIQ AI"]}
              trigger="mount"
              className="mt-4 hero-display-title text-white"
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
                  Stack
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
          </div>
        </div>
      </header>

      {/* Modular Deep Dives Directory */}
      <section className="border-b border-[var(--rule)] bg-[var(--paper-soft)] py-12">
        <div className="editorial-container">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--muted)]">
            Modular Engineering Deep Dives
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {MAGIQ_DEEP_DIVES.map((dive) => (
              <div
                key={dive.slug}
                className="flex flex-col justify-between border border-[var(--rule)] bg-[var(--paper)] p-6"
              >
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
                    {dive.code} · {dive.period}
                  </span>
                  <h2 className="mt-2 text-[20px] font-medium leading-snug tracking-[-0.015em] text-[var(--ink)]">
                    {dive.title}
                  </h2>
                  <p className="mt-2 text-[14px] leading-relaxed text-[var(--ink-soft)]">
                    {dive.subtitle}
                  </p>
                </div>
                <div className="mt-5">
                  <UnderlinedLink
                    href={`/work/magiq-ai/${dive.slug}`}
                    className="font-mono text-[11px] uppercase tracking-[0.14em]"
                  >
                    Read {dive.code} Deep Dive →
                  </UnderlinedLink>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture Plates */}
      <section
        style={{ backgroundColor: project.surfaceColor }}
        className="py-12 text-white lg:py-16"
      >
        <div className="editorial-container grid gap-6 lg:grid-cols-2">
          {slides.map((slide) => (
            <GallerySlideCard key={slide.id} slide={slide} compact />
          ))}
        </div>
      </section>

      {/* Narrative Sections */}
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
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </article>
  );
}
