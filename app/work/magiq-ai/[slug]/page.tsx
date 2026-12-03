import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AnimatedLines } from "@/components/motion/AnimatedLines";
import { BigText } from "@/components/motion/BigText";
import { Reveal } from "@/components/motion/Reveal";
import { TransitionLink } from "@/components/navigation/TransitionLink";
import {
  GallerySlideCard,
  buildDeepDiveSlides,
} from "@/components/project/MagiQGallerySlides";
import { getMagiQDeepDiveBySlug, MAGIQ_DEEP_DIVES } from "@/data/projects";
import { buildPageMetadata } from "@/lib/metadata";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return MAGIQ_DEEP_DIVES.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const dive = getMagiQDeepDiveBySlug(slug);
  if (!dive) {
    return buildPageMetadata({
      title: "MagiQ AI Deep Dive",
      description: "MagiQ AI technical deep dive.",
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
  if (!dive) {
    notFound();
  }

  const slides = buildDeepDiveSlides(dive);

  return (
    <article className="pb-16">
      <header
        style={{ backgroundColor: dive.surfaceColor }}
        className="page-hero-pad pb-16 text-white lg:pb-24"
      >
        <div className="editorial-container">
          <div className="pt-4 lg:pt-2">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-5">
                <TransitionLink
                  href="/work/magiq-ai"
                  className="inline-flex min-h-[44px] items-center font-mono text-[12px] uppercase tracking-[0.14em] text-white/80 underline decoration-white/35 underline-offset-4 transition hover:text-white"
                >
                  ← MagiQ AI Overview
                </TransitionLink>
                <TransitionLink
                  href="/work"
                  className="inline-flex min-h-[44px] items-center font-mono text-[12px] uppercase tracking-[0.14em] text-white/60 transition hover:text-white"
                >
                  All Work
                </TransitionLink>
              </div>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/65">
                {dive.code} · {dive.period}
              </span>
            </div>

            <BigText
              as="h1"
              lines={[dive.title.toUpperCase()]}
              trigger="mount"
              className="mt-6 text-[clamp(38px,6vw,88px)] leading-[0.875] text-white"
            />

            <AnimatedLines
              as="p"
              trigger="mount"
              text={dive.subtitle}
              noTextTransform
              className="mt-6 max-w-3xl text-[clamp(20px,2vw,28px)] leading-[1.24] tracking-[-0.02em] text-white/90"
            />

            <div className="mt-8 grid gap-6 border-t border-white/20 pt-6 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/60">
                  Ownership &amp; Role Scope
                </p>
                <p className="mt-2 text-[15px] leading-relaxed text-white/90">
                  {dive.role}
                </p>
              </div>

              <div className="lg:col-start-8 lg:col-span-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/60">
                  Stack &amp; Modules
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {dive.stack.map((tech) => (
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

      <section
        style={{ backgroundColor: dive.surfaceColor }}
        className="border-t border-white/15 py-12 text-white lg:py-16"
      >
        <div className="editorial-container grid gap-6 lg:grid-cols-2">
          {slides.map((slide) => (
            <GallerySlideCard key={slide.id} slide={slide} compact />
          ))}
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="editorial-container space-y-12">
          {dive.sections.map((section) => (
            <Reveal key={section.id}>
              <div className="editorial-grid gap-y-4 border-t border-[var(--rule)] pt-8">
                <div className="col-span-6 lg:col-span-4">
                  <h2 className="text-[24px] leading-tight tracking-[-0.02em] text-[var(--ink)]">
                    {section.heading}
                  </h2>
                </div>
                <div className="col-span-6 space-y-4 lg:col-start-6 lg:col-span-7">
                  {section.body.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="text-[18px] leading-[1.55] text-[var(--ink-soft)]"
                    >
                      {paragraph}
                    </p>
                  ))}
                  {section.bullets && (
                    <ul className="list-disc space-y-2 pl-5 text-[16px] leading-relaxed text-[var(--ink-soft)]">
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
