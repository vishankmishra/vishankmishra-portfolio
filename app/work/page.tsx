import Link from "next/link";
import { AnimatedLines } from "@/components/motion/AnimatedLines";
import { BigText } from "@/components/motion/BigText";
import { Reveal } from "@/components/motion/Reveal";
import { RevealMedia } from "@/components/motion/RevealMedia";
import { MagiQPlate } from "@/components/project/MagiQPlate";
import { UnderlinedLink } from "@/components/ui/ActionLinks";
import { MAGIQ_DEEP_DIVES, PROJECTS } from "@/data/projects";

export const metadata = {
  title: "Work — Vishank Mishra",
  description:
    "Selected production systems and collaborative platforms built across MagiQ AI, ScryptSync, and Smart India Hackathon 2024.",
};

export default function WorkPage() {
  const [magiq, scryptsync, sansthaein] = PROJECTS;

  return (
    <div className="page-hero-pad pb-20">
      <div className="editorial-container">
        <div className="pt-8 lg:pt-4">
          <div className="flex items-baseline justify-between gap-4">
            <BigText
              as="h1"
              lines={["SELECTED", "WORK."]}
              trigger="mount"
              className="hero-display-title text-[var(--ink)]"
            />
            <Reveal>
              <span className="font-mono text-[12px] uppercase tracking-[0.14em] text-[var(--muted)]">
                (03)
              </span>
            </Reveal>
          </div>

          <div className="editorial-grid mt-8 gap-y-6 lg:mt-12">
            <div className="col-span-6 lg:col-span-6">
              <AnimatedLines
                as="p"
                trigger="mount"
                text="Production SaaS engineering at MagiQ AI paired with collaborative academic systems in real-time code interviews and civic learning."
                noTextTransform
                className="text-[clamp(20px,1.9vw,28px)] font-normal leading-[1.24] tracking-[-0.02em] text-[var(--ink)]"
              />
            </div>
            <div className="col-span-6 lg:col-start-8 lg:col-span-5">
              <Reveal delayMs={120}>
                <p className="text-[15px] leading-relaxed text-[var(--ink-soft)]">
                  Select any case study surface to inspect the interactive
                  project drawer, role attribution boundaries, and engineering
                  decisions.
                </p>
              </Reveal>
            </div>
          </div>
        </div>

        {/* 01 / MagiQ AI */}
        <article className="mt-16 border-t border-[var(--rule)] pt-12 lg:mt-24 lg:pt-16">
          <div className="editorial-grid items-start gap-y-8">
            <div className="col-span-6 lg:col-span-5">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--muted)]">
                01 · {magiq.categoryLabel}
              </span>
              <h2 className="mt-3 text-[clamp(30px,3.4vw,52px)] font-medium leading-[1.02] tracking-[-0.03em] text-[var(--ink)]">
                <Link
                  href={`/work/${magiq.slug}`}
                  scroll={false}
                  className="project-title-link text-inherit"
                >
                  {magiq.title}
                </Link>
              </h2>
              <p className="mt-2 font-mono text-[11px] tracking-[0.08em] text-[var(--muted)]">
                {magiq.period}
              </p>
              <p className="mt-4 text-[16px] leading-[1.48] text-[var(--ink-soft)]">
                {magiq.summary}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {magiq.stack.map((tech) => (
                  <span
                    key={tech}
                    className="border border-[var(--rule)] px-2.5 py-1 font-mono text-[11px] text-[var(--ink-soft)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="mt-6">
                <UnderlinedLink
                  href={`/work/${magiq.slug}`}
                  scroll={false}
                  className="text-[16px] font-medium"
                >
                  Open full case study
                </UnderlinedLink>
              </div>
            </div>

            <div className="col-span-6 lg:col-start-7 lg:col-span-6">
              <Link
                href={`/work/${magiq.slug}`}
                scroll={false}
                data-area-cursor="See more"
                className="block text-inherit no-underline"
              >
                <div
                  style={{ backgroundColor: magiq.surfaceColor }}
                  className="aspect-[16/10] w-full overflow-hidden p-3 lg:p-5"
                >
                  <RevealMedia parallax={false} className="h-full w-full">
                    <MagiQPlate />
                  </RevealMedia>
                </div>
              </Link>
            </div>
          </div>

          {/* MagiQ AI Three Modular Deep Dives */}
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {MAGIQ_DEEP_DIVES.map((dive) => (
              <Link
                key={dive.slug}
                href={`/work/magiq-ai/${dive.slug}`}
                scroll={false}
                data-area-cursor="See more"
                className="flex flex-col justify-between border border-[var(--rule)] bg-[var(--paper-soft)] p-6 text-[var(--ink)] no-underline transition hover:border-[var(--ink)]"
              >
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
                    {dive.code} · Deep Dive
                  </span>
                  <h3 className="mt-2 text-[19px] font-medium leading-snug tracking-[-0.015em]">
                    {dive.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[var(--ink-soft)]">
                    {dive.subtitle}
                  </p>
                </div>
                <span className="mt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink)]">
                  Inspect architecture →
                </span>
              </Link>
            ))}
          </div>
        </article>

        {/* 02 / ScryptSync */}
        <article className="mt-16 border-t border-[var(--rule)] pt-12 lg:mt-24 lg:pt-16">
          <div className="editorial-grid items-start gap-y-8">
            <div className="col-span-6 lg:order-2 lg:col-start-8 lg:col-span-5">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--muted)]">
                02 · {scryptsync.categoryLabel}
              </span>
              <h2 className="mt-3 text-[clamp(30px,3.4vw,52px)] font-medium leading-[1.02] tracking-[-0.03em] text-[var(--ink)]">
                <Link
                  href={`/work/${scryptsync.slug}`}
                  scroll={false}
                  className="project-title-link text-inherit"
                >
                  {scryptsync.shortTitle ?? scryptsync.title}
                </Link>
              </h2>
              <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
                {scryptsync.period}
              </p>
              <p className="mt-4 text-[16px] leading-[1.48] text-[var(--ink-soft)]">
                {scryptsync.summary}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {scryptsync.stack.map((tech) => (
                  <span
                    key={tech}
                    className="border border-[var(--rule)] px-2.5 py-1 font-mono text-[11px] text-[var(--ink-soft)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="mt-6">
                <UnderlinedLink
                  href={`/work/${scryptsync.slug}`}
                  scroll={false}
                  className="text-[16px] font-medium"
                >
                  Open full case study
                </UnderlinedLink>
              </div>
            </div>

            <div className="col-span-6 lg:order-1 lg:col-span-6">
              <Link
                href={`/work/${scryptsync.slug}`}
                scroll={false}
                data-area-cursor="See more"
                className="block text-inherit no-underline"
              >
                <div
                  style={{ backgroundColor: scryptsync.surfaceColor }}
                  className="flex aspect-[4/3] w-full items-center justify-center p-5 sm:p-8"
                >
                  <RevealMedia parallax={false} className="aspect-[4/3] w-full">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={
                        scryptsync.heroAsset?.src ??
                        "/assets/live-code-interviewer/SCRYPTSYNC_TEAM_POSTER_PRESENTATION_2025-04.png"
                      }
                      alt={
                        scryptsync.heroAsset?.alt ??
                        "ScryptSync presentation poster"
                      }
                      width={2048}
                      height={1535}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-contain"
                    />
                  </RevealMedia>
                </div>
              </Link>
            </div>
          </div>
        </article>

        {/* 03 / Sansthaein & Samvidhan */}
        <article className="mt-16 border-t border-[var(--rule)] pt-12 lg:mt-24 lg:pt-16">
          <div className="editorial-grid items-start gap-y-8">
            <div className="col-span-6 lg:col-span-5">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--muted)]">
                03 · {sansthaein.categoryLabel}
              </span>
              <h2 className="mt-3 text-[clamp(30px,3.4vw,52px)] font-medium leading-[1.02] tracking-[-0.03em] text-[var(--ink)]">
                <Link
                  href={`/work/${sansthaein.slug}`}
                  scroll={false}
                  className="project-title-link text-inherit"
                >
                  {sansthaein.title}
                </Link>
              </h2>
              <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
                {sansthaein.period}
              </p>
              <p className="mt-4 text-[16px] leading-[1.48] text-[var(--ink-soft)]">
                {sansthaein.summary}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {sansthaein.stack.map((tech) => (
                  <span
                    key={tech}
                    className="border border-[var(--rule)] px-2.5 py-1 font-mono text-[11px] text-[var(--ink-soft)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="mt-6">
                <UnderlinedLink
                  href={`/work/${sansthaein.slug}`}
                  scroll={false}
                  className="text-[16px] font-medium"
                >
                  Open full case study
                </UnderlinedLink>
              </div>
            </div>

            <div className="col-span-6 lg:col-start-7 lg:col-span-6">
              <Link
                href={`/work/${sansthaein.slug}`}
                scroll={false}
                data-area-cursor="See more"
                className="block text-inherit no-underline"
              >
                <div
                  style={{ backgroundColor: sansthaein.surfaceColor }}
                  className="aspect-[3/4] w-full max-w-[560px] overflow-hidden"
                >
                  <RevealMedia parallax className="h-full w-full">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/assets/sansthaein-samvidhan/SIH2024_TEAM_BANNER_GRANDFINALE_2024-12.jpg"
                      alt={
                        sansthaein.secondaryAsset?.alt ??
                        "Team Byte_Benders beside their Smart India Hackathon 2024 Grand Finale banner"
                      }
                      width={1536}
                      height={2048}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-top"
                    />
                  </RevealMedia>
                </div>
              </Link>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
