import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { BeyondEngineeringSection } from "@/components/home/BeyondEngineeringSection";
import { BigText } from "@/components/motion/BigText";
import { Reveal } from "@/components/motion/Reveal";
import { RevealMedia } from "@/components/motion/RevealMedia";
import { MagiQPlate } from "@/components/project/MagiQPlate";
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
      {/* Art-Directed Full-Viewport Editorial Hero */}
      <section className="editorial-container flex min-h-[calc(100svh-96px)] flex-col justify-between pt-4 pb-10 md:pt-8 md:pb-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-9">
            <BigText
              as="h1"
              lines={["FULL-STACK", "ENGINEER."]}
              trigger="mount"
              waitForIntro
              staggerMs={20}
              className="text-[clamp(3.15rem,9.2vw,8.6rem)] font-medium uppercase leading-[0.88] tracking-[-0.035em] text-[var(--ink)]"
            />
          </div>
          <div className="hidden md:col-span-3 md:flex md:flex-col md:items-end md:justify-start md:pt-2">
            <p className="text-right font-mono text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
              {PROFILE.stackSummary}
            </p>
          </div>
        </div>

        {/* Asymmetric Mid Portrait + Bottom Diagonal Name */}
        <div className="mt-8 grid grid-cols-1 gap-8 md:mt-6 md:grid-cols-12 md:items-end">
          <div className="min-w-0 md:col-span-5">
            <RevealMedia
              waitForIntro
              parallax={false}
              delayMs={140}
              className="w-full max-w-[390px] bg-[var(--paper-soft)]"
            >
              <Image
                src={PROFILE.portrait.src}
                alt={PROFILE.portrait.alt}
                width={PROFILE.portrait.width}
                height={PROFILE.portrait.height}
                priority
                sizes="(max-width: 768px) 100vw, 390px"
                className="aspect-[4/3] w-full object-cover object-[50%_18%]"
              />
            </RevealMedia>

            <div className="mt-6 flex items-start gap-4">
              <a
                href="#approach"
                aria-label="Scroll to introduction"
                className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[var(--rule)] text-[var(--ink)] transition hover:border-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--paper)]"
              >
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
              <div>
                <p className="max-w-xs text-xs font-medium uppercase leading-[1.45] tracking-[0.06em] text-[var(--ink-soft)]">
                  I build web products across the interface, the systems behind
                  it, and the decisions that make it useful.
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-5">
                  <Link
                    href="/work"
                    className="editorial-link text-xs font-medium uppercase tracking-[0.12em] text-[var(--ink)]"
                  >
                    Explore work
                  </Link>
                  <Link
                    href="/contact"
                    className="editorial-link-hover text-xs font-medium uppercase tracking-[0.12em] text-[var(--muted)] hover:text-[var(--ink)]"
                  >
                    Get in touch
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-7 md:text-right">
            <BigText
              as="p"
              lines={["VISHANK", "MISHRA"]}
              trigger="mount"
              waitForIntro
              baseDelayMs={160}
              staggerMs={20}
              className="text-[clamp(3.15rem,9vw,8.4rem)] font-medium uppercase leading-[0.88] tracking-[-0.035em] text-[var(--ink)]"
            />
          </div>
        </div>
      </section>

      {/* 01 / Editorial Introduction */}
      <section
        id="approach"
        className="border-t border-[var(--rule)]/55 py-20 md:py-32"
      >
        <div className="editorial-container">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
            <div className="md:col-span-3">
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
                01 /
              </span>
            </div>

            <div className="md:col-span-9">
              <Reveal>
                <p className="text-[clamp(1.4rem,2.85vw,2.45rem)] font-medium uppercase leading-[1.15] tracking-[-0.02em] text-[var(--ink)]">
                  I&apos;m a full-stack software engineer based in Mumbai,
                  India. My work spans React and TypeScript interfaces, Node.js
                  services, data workflows, and AI-enabled product features.
                </p>
              </Reveal>

              <Reveal delayMs={90}>
                <p className="mt-10 text-[clamp(1.4rem,2.85vw,2.45rem)] font-medium uppercase leading-[1.15] tracking-[-0.02em] text-[var(--ink)]">
                  I&apos;ve contributed to a B2B SaaS product in an early-stage
                  startup environment—caring as much about the product problem
                  as the engineering behind it.
                </p>
              </Reveal>

              <Reveal delayMs={160}>
                <div className="mt-16 grid grid-cols-1 gap-8 border-t border-[var(--rule)]/45 pt-10 md:grid-cols-12">
                  <div className="md:col-span-4">
                    <p className="text-sm font-medium leading-relaxed text-[var(--ink)]">
                      A blend of frontend craft and full-stack systems.
                    </p>
                  </div>
                  <div className="md:col-span-7 md:col-start-6">
                    <p className="text-base leading-relaxed text-[var(--ink-soft)]">
                      From multi-filter prospecting interfaces and Stripe
                      subscription/credit models to Python-based research
                      scrapers and real-time collaborative editors, I work across
                      the stack with clear ownership boundaries.
                    </p>
                    <Link
                      href="/about"
                      className="editorial-link mt-6 text-xs font-medium uppercase tracking-[0.14em] text-[var(--ink)]"
                    >
                      More about me and experience
                    </Link>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 02 / Selected Work */}
      <section className="border-t border-[var(--rule)]/55 py-20 md:py-28">
        <div className="editorial-container">
          <div className="grid grid-cols-1 gap-4 pb-12 text-xs uppercase tracking-[0.12em] md:grid-cols-12 md:items-baseline">
            <div className="md:col-span-3">
              <span className="font-mono text-[var(--muted)]">02 /</span>
            </div>
            <div className="md:col-span-3">
              <p className="text-[var(--ink)]">Recent &amp; Selected Work</p>
            </div>
            <div className="md:col-span-3">
              <p className="text-[var(--muted)]">Full-Stack · SaaS · Systems</p>
            </div>
            <div className="md:col-span-3 md:text-right">
              <Link
                href="/work"
                className="editorial-link font-medium text-[var(--ink)]"
              >
                All case studies
              </Link>
            </div>
          </div>

          {/* 01: MagiQ AI */}
          <article className="border-t border-[var(--rule)]/55 py-14 md:py-24">
            <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
              <div className="md:col-span-5">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
                  {magiq.number} · {magiq.categoryLabel}
                </p>

                <h2 className="mt-5">
                  <Link
                    href={`/work/${magiq.slug}`}
                    data-cursor="EXPLORE"
                    className="project-title-link text-[clamp(2.75rem,5.8vw,5.25rem)] font-medium uppercase leading-[0.9] tracking-[-0.035em] text-[var(--ink)]"
                  >
                    <BigText
                      as="span"
                      lines={["MAGIQ", "AI"]}
                      staggerMs={22}
                    />
                  </Link>
                </h2>

                <Reveal>
                  <p className="mt-8 max-w-sm text-xs font-medium uppercase leading-[1.55] tracking-[0.06em] text-[var(--ink-soft)]">
                    {magiq.summary}
                  </p>
                  <p className="mt-3 font-mono text-xs text-[var(--muted)]">
                    {magiq.period}
                  </p>

                  <div className="mt-8">
                    <Link
                      href={`/work/${magiq.slug}`}
                      className="editorial-link inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[var(--ink)]"
                    >
                      <span>Read case study</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </Reveal>
              </div>

              <div className="min-w-0 md:col-span-7">
                <MagiQPlate />
              </div>
            </div>
          </article>

          {/* 02: ScryptSync / Live Code Interviewer */}
          <article className="border-t border-[var(--rule)]/55 py-14 md:py-24">
            <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-center">
              <div className="md:col-span-5">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
                  {scryptsync.number} · {scryptsync.categoryLabel}
                </p>

                <h2 className="mt-5">
                  <Link
                    href={`/work/${scryptsync.slug}`}
                    data-cursor="VIEW"
                    className="project-title-link text-[clamp(2.4rem,5vw,4.5rem)] font-medium uppercase leading-[0.9] tracking-[-0.035em] text-[var(--ink)]"
                  >
                    <BigText
                      as="span"
                      lines={["SCRYPT", "SYNC"]}
                      staggerMs={22}
                    />
                  </Link>
                </h2>

                <Reveal>
                  <p className="mt-8 max-w-sm text-xs font-medium uppercase leading-[1.55] tracking-[0.06em] text-[var(--ink-soft)]">
                    Real-time collaborative technical interview platform (Live
                    Code Interviewer) · Published in JETIR April 2025.
                  </p>
                  <div className="mt-8 flex flex-wrap items-center gap-6">
                    <Link
                      href={`/work/${scryptsync.slug}`}
                      className="editorial-link inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[var(--ink)]"
                    >
                      <span>Read case study</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                    <a
                      href="https://github.com/vishankmishra/pct-live-code-interviewer"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link-hover inline-flex items-center gap-1 text-xs uppercase tracking-[0.12em] text-[var(--muted)] hover:text-[var(--ink)]"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                </Reveal>
              </div>

              <div className="min-w-0 md:col-span-7">
                {scryptsync.heroAsset && (
                  <Link
                    href={`/work/${scryptsync.slug}`}
                    data-cursor="VIEW"
                    className="block"
                  >
                    <RevealMedia className="w-full bg-[var(--paper-soft)]">
                      <Image
                        src={scryptsync.heroAsset.src}
                        alt={scryptsync.heroAsset.alt}
                        width={scryptsync.heroAsset.width}
                        height={scryptsync.heroAsset.height}
                        loading="eager"
                        sizes="(max-width: 768px) 100vw, 58vw"
                        className="aspect-[4/3] w-full object-cover object-top"
                      />
                    </RevealMedia>
                  </Link>
                )}
              </div>
            </div>
          </article>

          {/* 03: Sansthaein & Samvidhan */}
          <article className="border-t border-[var(--rule)]/55 py-14 md:py-24">
            <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-center">
              <div className="md:col-span-5">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
                  {sih.number} · {sih.categoryLabel}
                </p>

                <h2 className="mt-5">
                  <Link
                    href={`/work/${sih.slug}`}
                    data-cursor="VIEW"
                    className="project-title-link text-[clamp(2.2rem,4.4vw,4rem)] font-medium uppercase leading-[0.9] tracking-[-0.035em] text-[var(--ink)]"
                  >
                    <BigText
                      as="span"
                      lines={["SANSTHAEIN", "& SAMVIDHAN"]}
                      staggerMs={18}
                    />
                  </Link>
                </h2>

                <Reveal>
                  <p className="mt-8 max-w-sm text-xs font-medium uppercase leading-[1.55] tracking-[0.06em] text-[var(--ink-soft)]">
                    Educational RPG for constitutional literacy · Led 6-member
                    Team Byte_Benders at Smart India Hackathon 2024 Grand Finale
                    (SIH1699).
                  </p>
                  <div className="mt-8">
                    <Link
                      href={`/work/${sih.slug}`}
                      className="editorial-link inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[var(--ink)]"
                    >
                      <span>Read case study</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </Reveal>
              </div>

              <div className="min-w-0 md:col-span-7">
                {sih.heroAsset && (
                  <Link
                    href={`/work/${sih.slug}`}
                    data-cursor="VIEW"
                    className="block"
                  >
                    <RevealMedia className="w-full bg-[var(--paper-soft)]">
                      <Image
                        src={sih.heroAsset.src}
                        alt={sih.heroAsset.alt}
                        width={sih.heroAsset.width}
                        height={sih.heroAsset.height}
                        loading="eager"
                        sizes="(max-width: 768px) 100vw, 58vw"
                        className="aspect-square max-h-[600px] w-full bg-[var(--paper-soft)] object-contain"
                      />
                    </RevealMedia>
                  </Link>
                )}
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* Experience & Verified Recognition Table */}
      <section className="border-t border-[var(--rule)]/55 py-20 md:py-28">
        <div className="editorial-container">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
            <div className="md:col-span-3">
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
                Background &amp; Recognition
              </span>
            </div>

            <div className="md:col-span-9">
              <BigText
                as="h2"
                lines={["EXPERIENCE &", "RECOGNITION."]}
                staggerMs={18}
                className="text-[clamp(2.25rem,5vw,4.5rem)] font-medium uppercase leading-[0.92] tracking-[-0.035em] text-[var(--ink)]"
              />

              <div className="mt-12 divide-y divide-[var(--rule)]/60 border-y border-[var(--rule)]/60">
                {EXPERIENCE.map((exp) => (
                  <div
                    key={exp.id}
                    className="grid grid-cols-1 gap-2 py-5 transition-colors hover:bg-[var(--paper-soft)]/70 sm:grid-cols-12 sm:items-baseline"
                  >
                    <p className="text-base font-medium text-[var(--ink)] sm:col-span-4">
                      {exp.organisation}
                    </p>
                    <p className="text-sm text-[var(--ink-soft)] sm:col-span-5">
                      {exp.title} · {exp.engagementNote}
                    </p>
                    <p className="font-mono text-xs text-[var(--muted)] sm:col-span-3 sm:text-right">
                      {exp.period}
                    </p>
                  </div>
                ))}

                {EDUCATION.map((edu) => (
                  <div
                    key={edu.degree}
                    className="grid grid-cols-1 gap-2 py-5 transition-colors hover:bg-[var(--paper-soft)]/70 sm:grid-cols-12 sm:items-baseline"
                  >
                    <p className="text-base font-medium text-[var(--ink)] sm:col-span-4">
                      {edu.institution}
                    </p>
                    <p className="text-sm text-[var(--ink-soft)] sm:col-span-5">
                      {edu.degree}
                    </p>
                    <p className="font-mono text-xs text-[var(--muted)] sm:col-span-3 sm:text-right">
                      {edu.period}
                    </p>
                  </div>
                ))}

                {RECOGNITION.map((rec) => (
                  <div
                    key={rec.id}
                    className="grid grid-cols-1 gap-2 py-5 transition-colors hover:bg-[var(--paper-soft)]/70 sm:grid-cols-12 sm:items-baseline"
                  >
                    <p className="text-base font-medium text-[var(--ink)] sm:col-span-4">
                      {rec.title}
                    </p>
                    <p className="text-sm text-[var(--ink-soft)] sm:col-span-5">
                      {rec.distinction} · {rec.issuer}
                    </p>
                    <p className="font-mono text-xs text-[var(--muted)] sm:col-span-3 sm:text-right">
                      {rec.year}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Beyond Engineering */}
      <BeyondEngineeringSection />
    </div>
  );
}
