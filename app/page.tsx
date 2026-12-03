import Link from "next/link";
import { BeyondEngineeringSection } from "@/components/home/BeyondEngineeringSection";
import { DraggableMaskCover } from "@/components/home/DraggableMaskCover";
import { AnimatedLines } from "@/components/motion/AnimatedLines";
import { BigText } from "@/components/motion/BigText";
import { Reveal } from "@/components/motion/Reveal";
import { RevealMedia } from "@/components/motion/RevealMedia";
import { MagiQPlate } from "@/components/project/MagiQPlate";
import { BigActionLink, UnderlinedLink } from "@/components/ui/ActionLinks";
import { PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";

export default function HomePage() {
  const [magiq, scryptsync, sansthaein] = PROJECTS;

  return (
    <div className="pb-4">
      {/* Reference-Aligned Hero: 2-line Role Title + Color Visual Aperture + Arrow + Prominent Creator Name */}
      <section className="page-hero-pad pb-12 lg:pb-16">
        <div className="editorial-container">
          <BigText
            as="h1"
            lines={["FULL-STACK", "ENGINEER."]}
            trigger="mount"
            waitForIntro
            className="hero-display-title text-[var(--ink)]"
          />

          <div className="mt-5 lg:mt-6">
            <RevealMedia waitForIntro parallax={false}>
              <DraggableMaskCover
                portraitSrc={PROFILE.portrait.src}
                portraitAlt={PROFILE.portrait.alt}
              />
            </RevealMedia>
          </div>

          <div className="editorial-grid mt-6 items-end gap-y-6 lg:mt-8">
            <div className="col-span-6 flex items-end gap-5 lg:col-span-6">
              <Reveal waitForIntro className="shrink-0">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 44 44"
                  className="h-10 w-10 text-[var(--ink)] lg:h-12 lg:w-12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <path d="M22 4v34M9 26l13 13 13-13" />
                </svg>
              </Reveal>

              <AnimatedLines
                as="p"
                text={PROFILE.subheadline}
                trigger="mount"
                waitForIntro
                className="max-w-[34ch] text-[15px] leading-[1.22] tracking-[0.02em] text-[var(--ink)] lg:text-[16px]"
              />
            </div>

            <div className="col-span-6 lg:col-start-7 lg:col-span-6 lg:text-right">
              <BigText
                as="p"
                lines={["VISHANK", "MISHRA"]}
                trigger="mount"
                waitForIntro
                className="text-[clamp(44px,6.4vw,96px)] leading-[0.875] uppercase text-[var(--ink)]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 01/ Personal Introduction (Immediately After Hero) */}
      <section
        aria-label="Introduction"
        className="border-t border-[var(--rule)] py-[var(--section-vertical-padding)]"
      >
        <div className="editorial-container">
          <div className="editorial-grid gap-y-8">
            <div className="col-span-6 lg:col-span-2">
              <Reveal>
                <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-[var(--muted)]">
                  01/
                </p>
              </Reveal>
            </div>

            <div className="col-span-6 lg:col-start-3 lg:col-span-10">
              <AnimatedLines
                as="h2"
                text={PROFILE.homeIntroStatement}
                noTextTransform
                className="text-[length:var(--lg-description-text)] leading-[1.12] tracking-[-0.02em] text-[var(--ink)]"
              />

              <div className="editorial-grid mt-12 gap-y-8 lg:mt-16">
                <div className="col-span-6 lg:col-span-5">
                  <Reveal>
                    <p className="text-[length:var(--paragraph-text)] leading-[1.35] text-[var(--ink-soft)]">
                      {PROFILE.homeIntroColumns[0]}
                    </p>
                  </Reveal>
                </div>

                <div className="col-span-6 lg:col-start-7 lg:col-span-5">
                  <Reveal delayMs={90}>
                    <p className="text-[length:var(--paragraph-text)] leading-[1.35] text-[var(--ink-soft)]">
                      {PROFILE.homeIntroColumns[1]}
                    </p>
                  </Reveal>

                  <div className="mt-8">
                    <UnderlinedLink href="/about" className="text-[20px]">
                      More about me and capabilities
                    </UnderlinedLink>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02/ Recent Projects — Vertical Alternating Editorial Sequence */}
      <section
        aria-label="Recent projects"
        className="border-t border-[var(--rule)] py-[var(--section-vertical-padding)]"
      >
        <div className="editorial-container">
          <div className="editorial-grid items-baseline gap-y-4">
            <div className="col-span-4 lg:col-span-2">
              <Reveal>
                <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-[var(--muted)]">
                  02/
                </p>
              </Reveal>
            </div>
            <div className="col-span-6 lg:col-start-3 lg:col-span-8">
              <Reveal>
                <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-[var(--muted)]">
                  Recent Projects ({String(PROJECTS.length).padStart(2, "0")})
                </p>
              </Reveal>
            </div>
          </div>

          <div className="mt-10 divide-y divide-[var(--rule)] border-t border-[var(--rule)] lg:mt-14">
            {/* Project 1: MagiQ AI */}
            <article className="py-12 lg:py-20">
              <div className="editorial-grid items-center gap-y-8">
                <div className="col-span-6 flex flex-col justify-between lg:col-span-6 lg:pr-8">
                  <BigActionLink
                    href={`/work/${magiq.slug}`}
                    scroll={false}
                    areaCursor="See more"
                    lines={["MAGIQ AI"]}
                    className="section-display-title text-[var(--ink)]"
                  />

                  <AnimatedLines
                    as="p"
                    text={magiq.summary}
                    noTextTransform
                    className="mt-8 max-w-lg text-[length:var(--paragraph-text)] leading-[1.35] text-[var(--ink-soft)] lg:mt-12"
                  />
                </div>

                <div className="col-span-6 lg:col-start-7 lg:col-span-6">
                  <Link
                    href={`/work/${magiq.slug}`}
                    scroll={false}
                    data-area-cursor="See more"
                    aria-label="Open MagiQ AI interactive case study"
                    className="group relative block text-inherit no-underline"
                  >
                    <div
                      style={{ backgroundColor: magiq.surfaceColor }}
                      className="project-cover-surface aspect-[16/10] w-full"
                    >
                      <RevealMedia parallax={false} className="h-full w-full">
                        <MagiQPlate />
                      </RevealMedia>
                    </div>
                    <span className="mobile-see-more-badge" aria-hidden="true">
                      See more
                    </span>
                  </Link>
                </div>
              </div>
            </article>

            {/* Project 2: ScryptSync */}
            <article className="py-12 lg:py-20">
              <div className="editorial-grid items-center gap-y-8">
                <div className="col-span-6 flex flex-col justify-between lg:col-span-6 lg:pr-8">
                  <BigActionLink
                    href={`/work/${scryptsync.slug}`}
                    scroll={false}
                    areaCursor="See more"
                    lines={["SCRYPTSYNC"]}
                    className="section-display-title text-[var(--ink)]"
                  />

                  <AnimatedLines
                    as="p"
                    text={scryptsync.summary}
                    noTextTransform
                    className="mt-8 max-w-lg text-[length:var(--paragraph-text)] leading-[1.35] text-[var(--ink-soft)] lg:mt-12"
                  />
                </div>

                <div className="col-span-6 lg:col-start-7 lg:col-span-6">
                  <Link
                    href={`/work/${scryptsync.slug}`}
                    scroll={false}
                    data-area-cursor="See more"
                    aria-label="Open ScryptSync case study"
                    className="group relative block text-inherit no-underline"
                  >
                    <div
                      style={{ backgroundColor: scryptsync.surfaceColor }}
                      className="project-cover-surface flex aspect-[4/3] w-full items-center justify-center p-4 sm:p-6 lg:p-8"
                    >
                      <RevealMedia parallax={false} className="h-full w-full">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={
                            scryptsync.heroAsset?.src ??
                            "/assets/live-code-interviewer/SCRYPTSYNC_TEAM_POSTER_PRESENTATION_2025-04.png"
                          }
                          alt={
                            scryptsync.heroAsset?.alt ??
                            "ScryptSync engineering presentation poster"
                          }
                          width={2048}
                          height={1535}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-contain"
                        />
                      </RevealMedia>
                    </div>
                    <span className="mobile-see-more-badge" aria-hidden="true">
                      See more
                    </span>
                  </Link>
                </div>
              </div>
            </article>

            {/* Project 3: Sansthaein & Samvidhan */}
            <article className="py-12 lg:py-20">
              <div className="editorial-grid items-center gap-y-8">
                <div className="col-span-6 flex flex-col justify-between lg:col-span-6 lg:pr-8">
                  <BigActionLink
                    href={`/work/${sansthaein.slug}`}
                    scroll={false}
                    areaCursor="See more"
                    lines={["SANSTHAEIN", "& SAMVIDHAN"]}
                    className="section-display-title text-[var(--ink)]"
                  />

                  <AnimatedLines
                    as="p"
                    text={sansthaein.summary}
                    noTextTransform
                    className="mt-8 max-w-lg text-[length:var(--paragraph-text)] leading-[1.35] text-[var(--ink-soft)] lg:mt-12"
                  />
                </div>

                <div className="col-span-6 lg:col-start-7 lg:col-span-6">
                  <Link
                    href={`/work/${sansthaein.slug}`}
                    scroll={false}
                    data-area-cursor="See more"
                    aria-label="Open Sansthaein and Samvidhan case study"
                    className="group relative block text-inherit no-underline"
                  >
                    <div
                      style={{ backgroundColor: sansthaein.surfaceColor }}
                      className="project-cover-surface aspect-[3/4] w-full max-h-[680px]"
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
                    <span className="mobile-see-more-badge" aria-hidden="true">
                      See more
                    </span>
                  </Link>
                </div>
              </div>
            </article>
          </div>

          <div className="border-t border-[var(--rule)] pt-10 lg:pt-14">
            <BigActionLink
              href="/work"
              lines={[`See all projects (${PROJECTS.length})`]}
              className="text-[clamp(28px,3.2vw,48px)] tracking-[-0.02em] text-[var(--ink)]"
            />
          </div>
        </div>
      </section>

      {/* 03/ Beyond Engineering: Technology, Philosophy, Art */}
      <BeyondEngineeringSection />
    </div>
  );
}
