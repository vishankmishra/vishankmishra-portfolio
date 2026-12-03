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
      {/* 1. Reference Hero Fold */}
      <section className="page-hero-pad pb-12 lg:pb-20">
        <div className="editorial-container">
          <div>
            <BigText
              as="h1"
              lines={["FULL-STACK", "SOFTWARE", "ENGINEER."]}
              trigger="mount"
              waitForIntro
              className="hero-display-title text-[var(--ink)]"
            />
          </div>

          <div className="editorial-grid mt-7 items-start gap-y-6 lg:mt-10">
            <div className="col-span-6 lg:col-span-5">
              <AnimatedLines
                as="p"
                text={PROFILE.subheadline}
                trigger="mount"
                waitForIntro
                noTextTransform
                className="text-[clamp(20px,1.9vw,28px)] font-normal leading-[1.22] tracking-[-0.02em] text-[var(--ink)]"
              />
            </div>

            <div className="col-span-6 lg:col-start-8 lg:col-span-5">
              <Reveal waitForIntro delayMs={140}>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--muted)]">
                  Current Role
                </p>
                <p className="mt-2 text-[16px] leading-[1.45] text-[var(--ink-soft)]">
                  Associate Software Engineer at{" "}
                  <span className="font-medium text-[var(--ink)]">
                    MagiQ AI
                  </span>{" "}
                  (July 2025 – Present). Shipping React/TypeScript product
                  surfaces, Node.js + Stripe billing workflows, and Python
                  research scrapers.
                </p>
              </Reveal>
            </div>
          </div>

          <div className="mt-6 lg:mt-8">
            <RevealMedia waitForIntro parallax={false}>
              <DraggableMaskCover
                portraitSrc="/assets/portrait/PORTRAIT_HEADSHOT_STUDIO_2026-12.png"
                portraitAlt="Studio portrait of Vishank Mishra"
              />
            </RevealMedia>
          </div>
        </div>
      </section>

      {/* 2. Featured Work: 1 + 2 Asymmetric Reference Cadence */}
      <section
        aria-label="Featured projects"
        className="border-t border-[var(--rule)] py-[var(--section-vertical-padding)]"
      >
        <div className="editorial-container">
          <div className="editorial-grid items-baseline gap-y-4">
            <div className="col-span-4 lg:col-span-4">
              <Reveal>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--muted)]">
                  01 / Featured Work
                </p>
              </Reveal>
            </div>
            <div className="col-span-2 flex justify-end lg:col-start-11 lg:col-span-2">
              <Reveal>
                <span className="font-mono text-[12px] uppercase tracking-[0.14em] text-[var(--muted)]">
                  (03)
                </span>
              </Reveal>
            </div>
          </div>

          {/* Lead Case Study: MagiQ AI (Full Width) */}
          <article className="mt-10 lg:mt-14">
            <Link
              href={`/work/${magiq.slug}`}
              scroll={false}
              data-area-cursor="See more"
              className="group block text-inherit no-underline"
            >
              <div
                style={{ backgroundColor: magiq.surfaceColor }}
                className="project-cover-surface aspect-[16/10] w-full p-4 lg:aspect-[16/9] lg:p-6"
              >
                <RevealMedia parallax={false} className="h-full w-full">
                  <MagiQPlate />
                </RevealMedia>
              </div>
            </Link>

            <div className="editorial-grid mt-6 items-start gap-y-4">
              <div className="col-span-6 lg:col-span-6">
                <div className="flex items-baseline justify-between gap-4">
                  <h2 className="text-[clamp(26px,2.8vw,40px)] font-medium leading-[1.08] tracking-[-0.025em] text-[var(--ink)]">
                    <Link
                      href={`/work/${magiq.slug}`}
                      scroll={false}
                      className="project-title-link text-inherit"
                    >
                      {magiq.title}
                    </Link>
                  </h2>
                  <span className="font-mono text-[11px] tracking-[0.08em] text-[var(--muted)]">
                    {magiq.period}
                  </span>
                </div>
                <p className="mt-2 text-[15px] text-[var(--muted)]">
                  {magiq.subtitle}
                </p>
              </div>

              <div className="col-span-6 lg:col-start-8 lg:col-span-5">
                <AnimatedLines
                  as="p"
                  text={magiq.summary}
                  noTextTransform
                  className="text-[16px] leading-[1.45] text-[var(--ink-soft)]"
                />
                {magiq.deepDives && (
                  <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                    {magiq.deepDives.map((dive) => (
                      <UnderlinedLink
                        key={dive.slug}
                        href={`/work/magiq-ai/${dive.slug}`}
                        scroll={false}
                        className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink)]"
                      >
                        {dive.code} {dive.title}
                      </UnderlinedLink>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </article>

          {/* Asymmetric 2-Up Staggered Row */}
          <div className="editorial-grid mt-16 items-start gap-y-16 lg:mt-28">
            {/* Left Card: ScryptSync (Non-destructive 4:3 inset inside 638/1080 portrait field) */}
            <article className="col-span-6 lg:col-span-6">
              <Link
                href={`/work/${scryptsync.slug}`}
                scroll={false}
                data-area-cursor="See more"
                className="group block text-inherit no-underline"
              >
                <div
                  style={{ backgroundColor: scryptsync.surfaceColor }}
                  className="project-cover-surface flex aspect-[4/3] w-full flex-col justify-between p-5 text-white sm:p-8 lg:aspect-[638/1080] lg:p-10"
                >
                  <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-white/75">
                    <span>02 / Real-Time IDE</span>
                    <span>{scryptsync.period}</span>
                  </div>

                  <div className="my-auto w-full py-4">
                    <RevealMedia
                      parallax={false}
                      className="aspect-[4/3] w-full bg-[#1e2220]"
                    >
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

                  <div className="hidden justify-between border-t border-white/20 pt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-white/75 lg:flex">
                    <span>Monaco · Yjs CRDT · WebRTC</span>
                    <span>JETIR 2025</span>
                  </div>
                </div>
              </Link>

              <div className="mt-5">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-[clamp(24px,2.2vw,32px)] font-medium leading-[1.1] tracking-[-0.02em] text-[var(--ink)]">
                    <Link
                      href={`/work/${scryptsync.slug}`}
                      scroll={false}
                      className="project-title-link text-inherit"
                    >
                      {scryptsync.shortTitle ?? scryptsync.title}
                    </Link>
                  </h3>
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
                    {scryptsync.period}
                  </span>
                </div>
                <p className="mt-2 text-[15px] leading-[1.45] text-[var(--ink-soft)]">
                  {scryptsync.summary}
                </p>
              </div>
            </article>

            {/* Right Card: Sansthaein & Samvidhan (Native 3:4 portrait banner, staggered down) */}
            <article className="col-span-6 lg:col-span-6 lg:mt-24">
              <Link
                href={`/work/${sansthaein.slug}`}
                scroll={false}
                data-area-cursor="See more"
                className="group block text-inherit no-underline"
              >
                <div
                  style={{ backgroundColor: sansthaein.surfaceColor }}
                  className="project-cover-surface aspect-[3/4] w-full lg:aspect-[638/1080]"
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

              <div className="mt-5">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-[clamp(24px,2.2vw,32px)] font-medium leading-[1.1] tracking-[-0.02em] text-[var(--ink)]">
                    <Link
                      href={`/work/${sansthaein.slug}`}
                      scroll={false}
                      className="project-title-link text-inherit"
                    >
                      {sansthaein.title}
                    </Link>
                  </h3>
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
                    Dec 2024
                  </span>
                </div>
                <p className="mt-2 text-[15px] leading-[1.45] text-[var(--ink-soft)]">
                  {sansthaein.summary}
                </p>
              </div>
            </article>
          </div>

          <div className="mt-16 border-t border-[var(--rule)] pt-10 lg:mt-24">
            <BigActionLink
              href="/work"
              lines={[`See all projects (${PROJECTS.length})`]}
              className="text-[clamp(26px,3.2vw,44px)] font-medium tracking-[-0.025em] text-[var(--ink)]"
            />
          </div>
        </div>
      </section>

      {/* 3. Studio Portrait & Engineering Approach Bridge */}
      <section
        aria-label="Engineering philosophy"
        className="border-t border-[var(--rule)] py-[var(--section-vertical-padding)]"
      >
        <div className="editorial-container">
          <div className="editorial-grid items-start gap-y-12">
            <div className="col-span-6 lg:col-span-4">
              <Reveal>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--muted)]">
                  03 / Practice &amp; Profile
                </p>
              </Reveal>
              <div className="mt-6 aspect-[3/4] w-full overflow-hidden bg-[#1e2226]">
                <RevealMedia parallax className="h-full w-full">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/portrait/PORTRAIT_HEADSHOT_STUDIO_2026-12.png"
                    alt="Vishank Mishra studio portrait"
                    width={1086}
                    height={1448}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-[50%_18%]"
                  />
                </RevealMedia>
              </div>
            </div>

            <div className="col-span-6 lg:col-start-6 lg:col-span-7">
              <AnimatedLines
                as="h2"
                text="Software built with clear ownership, resilient state machines, and zero inflated claims."
                noTextTransform
                className="text-[var(--lg-description-text)] font-normal leading-[1.12] tracking-[-0.025em] text-[var(--ink)]"
              />

              <div className="mt-10 grid gap-6 border-t border-[var(--rule)] pt-8 sm:grid-cols-3">
                {PROFILE.engineeringApproach.map((principle, idx) => (
                  <Reveal key={principle.title} delayMs={idx * 70}>
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
                      0{idx + 1}
                    </span>
                    <h3 className="mt-2 text-[16px] font-medium leading-snug text-[var(--ink)]">
                      {principle.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-[var(--ink-soft)]">
                      {principle.body}
                    </p>
                  </Reveal>
                ))}
              </div>

              <div className="mt-12">
                <BigActionLink
                  href="/about"
                  lines={["Read more about me"]}
                  className="text-[clamp(24px,2.6vw,36px)] font-medium tracking-[-0.02em] text-[var(--ink)]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Recognition & Community Leadership */}
      <BeyondEngineeringSection />
    </div>
  );
}
