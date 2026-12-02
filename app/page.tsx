import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { MagiQDiagram } from "@/components/project/MagiQDiagram";
import { EDUCATION, EXPERIENCE } from "@/data/experience";
import { PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import { RECOGNITION } from "@/data/recognition";

export default function HomePage() {
  const magiq = PROJECTS[0];
  const scryptsync = PROJECTS[1];
  const sih = PROJECTS[2];

  return (
    <div>
      {/* Hero */}
      <section className="editorial-container pt-10 pb-16 md:pt-16 md:pb-24">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
              {PROFILE.location} · {PROFILE.stackSummary}
            </p>
            <h1 className="mt-5 text-[clamp(2.65rem,7vw,6.25rem)] font-medium uppercase leading-[0.94] tracking-[-0.04em] text-[var(--ink)]">
              {PROFILE.headline}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--ink-soft)] md:text-xl">
              {PROFILE.subheadline}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Link
                href="/work"
                className="inline-flex min-h-[44px] items-center gap-2 bg-[var(--ink)] px-6 py-3 text-xs font-medium uppercase tracking-[0.12em] text-[var(--paper)] transition hover:bg-[var(--ink-soft)]"
              >
                <span>Explore selected work</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="editorial-link min-h-[44px] py-2.5 text-xs font-medium uppercase tracking-[0.12em] text-[var(--ink)]"
              >
                Get in touch
              </Link>
            </div>
          </div>

          <div className="min-w-0 md:col-span-4">
            <div className="ml-auto max-w-[300px] border border-[var(--rule)]/60 bg-[var(--paper-soft)] p-2">
              <Image
                src={PROFILE.portrait.src}
                alt={PROFILE.portrait.alt}
                width={PROFILE.portrait.width}
                height={PROFILE.portrait.height}
                priority
                sizes="(max-width: 768px) 280px, 300px"
                className="aspect-[3/4] w-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 01 / Introduction */}
      <section className="border-t border-[var(--rule)]/55 py-16 md:py-24">
        <div className="editorial-container">
          <Reveal>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
              <div className="md:col-span-3">
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
                  01 / Approach
                </span>
              </div>
              <div className="md:col-span-9">
                <p className="text-[clamp(1.35rem,2.6vw,2.2rem)] font-normal leading-[1.28] tracking-[-0.02em] text-[var(--ink)]">
                  {PROFILE.introLead}
                </p>
                <div className="mt-8 grid grid-cols-1 gap-8 border-t border-[var(--rule)]/45 pt-8 md:grid-cols-12">
                  <div className="min-w-0 md:col-span-4">
                    <p className="text-xs uppercase tracking-[0.12em] text-[var(--muted)]">
                      Systems &amp; Surfaces
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">
                      Interfaces, APIs, data workflows, subscription billing,
                      automated scraping, and AI-enabled product features.
                    </p>
                  </div>
                  <div className="md:col-span-8">
                    <p className="text-base leading-relaxed text-[var(--ink-soft)]">
                      {PROFILE.introSecondary}
                    </p>
                    <Link
                      href="/about"
                      className="editorial-link mt-6 text-xs font-medium uppercase tracking-[0.12em] text-[var(--ink)]"
                    >
                      More about my background
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 02 / Selected Work */}
      <section className="border-t border-[var(--rule)]/55 py-16 md:py-24">
        <div className="editorial-container">
          <div className="grid grid-cols-1 gap-6 pb-12 md:grid-cols-12 md:items-baseline">
            <div className="md:col-span-3">
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
                02 / Selected Work
              </span>
            </div>
            <div className="md:col-span-6">
              <p className="text-sm uppercase tracking-[0.1em] text-[var(--ink-soft)]">
                Production SaaS, collaborative systems, and hackathon leadership
              </p>
            </div>
            <div className="md:col-span-3 md:text-right">
              <Link
                href="/work"
                className="editorial-link text-xs font-medium uppercase tracking-[0.12em] text-[var(--ink)]"
              >
                View all work
              </Link>
            </div>
          </div>

          {/* Project 01: MagiQ AI */}
          <Reveal>
            <article className="border-t border-[var(--rule)]/60 py-12 md:py-16">
              <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
                <div className="md:col-span-5">
                  <p className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--muted)]">
                    {magiq.number} · {magiq.categoryLabel}
                  </p>
                  <h2 className="mt-4 text-[clamp(2.25rem,4.8vw,4rem)] font-medium uppercase leading-[0.98] tracking-[-0.03em] text-[var(--ink)]">
                    <Link
                      href={`/work/${magiq.slug}`}
                      className="editorial-link"
                    >
                      {magiq.title}
                    </Link>
                  </h2>
                  <p className="mt-5 max-w-md text-base leading-relaxed text-[var(--ink-soft)]">
                    {magiq.summary}
                  </p>
                  <p className="mt-4 font-mono text-xs text-[var(--muted)]">
                    {magiq.period}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {magiq.stack.slice(0, 6).map((tech) => (
                      <span
                        key={tech}
                        className="border border-[var(--rule)] px-2.5 py-1 font-mono text-[11px] text-[var(--ink-soft)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="mt-7">
                    <Link
                      href={`/work/${magiq.slug}`}
                      className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.12em] text-[var(--ink)] underline underline-offset-4"
                    >
                      <span>Read MagiQ AI overview</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                <div className="space-y-6 md:col-span-7">
                  <MagiQDiagram variant="overview" />

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    {magiq.deepDives?.map((dive) => (
                      <Link
                        key={dive.slug}
                        href={`/work/magiq-ai/${dive.slug}`}
                        className="group flex flex-col justify-between border border-[var(--rule)]/70 bg-[var(--paper-soft)] p-4 transition-colors hover:border-[var(--ink)]"
                      >
                        <div>
                          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--muted)]">
                            {dive.code}
                          </span>
                          <h3 className="mt-2 text-sm font-medium leading-snug text-[var(--ink)]">
                            {dive.title}
                          </h3>
                        </div>
                        <span className="mt-4 inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--ink-soft)] group-hover:text-[var(--ink)]">
                          <span>Deep dive</span>
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          </Reveal>

          {/* Project 02: ScryptSync / Live Code Interviewer */}
          <Reveal>
            <article className="border-t border-[var(--rule)]/60 py-12 md:py-16">
              <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center">
                <div className="md:col-span-5">
                  <p className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--muted)]">
                    {scryptsync.number} · {scryptsync.categoryLabel}
                  </p>
                  <h2 className="mt-4 text-[clamp(2rem,4.2vw,3.5rem)] font-medium uppercase leading-[1] tracking-[-0.03em] text-[var(--ink)]">
                    <Link
                      href={`/work/${scryptsync.slug}`}
                      className="editorial-link"
                    >
                      {scryptsync.shortTitle ?? scryptsync.title}
                    </Link>
                  </h2>
                  <p className="mt-5 max-w-md text-base leading-relaxed text-[var(--ink-soft)]">
                    {scryptsync.summary}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {scryptsync.stack.map((tech) => (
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
                      href={`/work/${scryptsync.slug}`}
                      className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.12em] text-[var(--ink)] underline underline-offset-4"
                    >
                      <span>Read case study</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                    <a
                      href="https://github.com/vishankmishra/pct-live-code-interviewer"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs uppercase tracking-[0.1em] text-[var(--muted)] hover:text-[var(--ink)]"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="min-w-0 md:col-span-7">
                  {scryptsync.heroAsset && (
                    <Link
                      href={`/work/${scryptsync.slug}`}
                      className="group block overflow-hidden border border-[var(--rule)]/70 bg-[var(--paper-soft)]"
                    >
                      <Image
                        src={scryptsync.heroAsset.src}
                        alt={scryptsync.heroAsset.alt}
                        width={scryptsync.heroAsset.width}
                        height={scryptsync.heroAsset.height}
                        sizes="(max-width: 768px) 100vw, 58vw"
                        className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                    </Link>
                  )}
                </div>
              </div>
            </article>
          </Reveal>

          {/* Project 03: Sansthaein & Samvidhan */}
          <Reveal>
            <article className="border-t border-[var(--rule)]/60 py-12 md:py-16">
              <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center">
                <div className="md:col-span-5">
                  <p className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--muted)]">
                    {sih.number} · {sih.categoryLabel}
                  </p>
                  <h2 className="mt-4 text-[clamp(2rem,4.2vw,3.5rem)] font-medium uppercase leading-[1] tracking-[-0.03em] text-[var(--ink)]">
                    <Link
                      href={`/work/${sih.slug}`}
                      className="editorial-link"
                    >
                      {sih.title}
                    </Link>
                  </h2>
                  <p className="mt-5 max-w-md text-base leading-relaxed text-[var(--ink-soft)]">
                    {sih.summary}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {sih.stack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-[var(--rule)] px-2.5 py-1 font-mono text-[11px] text-[var(--ink-soft)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="mt-7">
                    <Link
                      href={`/work/${sih.slug}`}
                      className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.12em] text-[var(--ink)] underline underline-offset-4"
                    >
                      <span>Read case study</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                <div className="min-w-0 md:col-span-7">
                  {sih.heroAsset && (
                    <Link
                      href={`/work/${sih.slug}`}
                      className="group block overflow-hidden border border-[var(--rule)]/70 bg-[var(--paper-soft)]"
                    >
                      <Image
                        src={sih.heroAsset.src}
                        alt={sih.heroAsset.alt}
                        width={sih.heroAsset.width}
                        height={sih.heroAsset.height}
                        sizes="(max-width: 768px) 100vw, 58vw"
                        className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                    </Link>
                  )}
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      {/* 03 / Experience & Recognition */}
      <section className="border-t border-[var(--rule)]/55 py-16 md:py-24">
        <div className="editorial-container">
          <Reveal>
            <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
              <div className="md:col-span-3">
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
                  03 / Experience &amp; Recognition
                </span>
              </div>

              <div className="space-y-12 md:col-span-9">
                {/* Experience snapshot */}
                <div>
                  <h2 className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--muted)]">
                    Experience
                  </h2>
                  {EXPERIENCE.map((item) => (
                    <div
                      key={item.id}
                      className="mt-4 border-t border-[var(--rule)]/60 pt-5"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="text-xl font-medium text-[var(--ink)]">
                          {item.title} — {item.organisation}
                        </h3>
                        <span className="font-mono text-xs text-[var(--muted)]">
                          {item.period}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[var(--muted)]">
                        {item.engagementNote}
                      </p>
                      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--ink-soft)]">
                        {item.summary}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Education snapshot */}
                <div>
                  <h2 className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--muted)]">
                    Education
                  </h2>
                  {EDUCATION.map((edu) => (
                    <div
                      key={edu.degree}
                      className="mt-4 flex flex-wrap items-baseline justify-between gap-2 border-t border-[var(--rule)]/60 pt-5"
                    >
                      <div>
                        <h3 className="text-lg font-medium text-[var(--ink)]">
                          {edu.degree}
                        </h3>
                        <p className="mt-1 text-sm text-[var(--ink-soft)]">
                          {edu.institution} ({edu.affiliation})
                        </p>
                      </div>
                      <span className="font-mono text-xs text-[var(--muted)]">
                        {edu.period}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Selected Recognition */}
                <div>
                  <h2 className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--muted)]">
                    Selected Recognition
                  </h2>
                  <div className="mt-4 divide-y divide-[var(--rule)]/60 border-y border-[var(--rule)]/60">
                    {RECOGNITION.map((rec) => (
                      <div
                        key={rec.id}
                        className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12 sm:items-baseline"
                      >
                        <p className="text-sm font-medium text-[var(--ink)] sm:col-span-5">
                          {rec.title}
                        </p>
                        <p className="text-sm text-[var(--ink-soft)] sm:col-span-5">
                          {rec.distinction} · {rec.issuer}
                        </p>
                        <p className="font-mono text-xs text-[var(--muted)] sm:col-span-2 sm:text-right">
                          {rec.year}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 04 / Beyond Engineering */}
      <section className="border-t border-[var(--rule)]/55 py-16 md:py-24">
        <div className="editorial-container">
          <Reveal>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
              <div className="md:col-span-3">
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
                  04 / Beyond Engineering
                </span>
              </div>
              <div className="md:col-span-9">
                <h2 className="text-[clamp(2.2rem,5.5vw,4.75rem)] font-medium uppercase leading-[0.98] tracking-[-0.03em] text-[var(--ink)]">
                  Technology,
                  <br />
                  Philosophy,
                  <br />
                  Photography.
                </h2>
                <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[var(--rule)]/50 pt-8 md:grid-cols-3">
                  {PROFILE.personalDimensions.map((dim) => (
                    <div key={dim.title}>
                      <h3 className="text-sm font-medium uppercase tracking-[0.08em] text-[var(--ink)]">
                        {dim.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">
                        {dim.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
