import Link from "next/link";
import { ExperienceAccordion } from "@/components/about/ExperienceAccordion";
import { InterestsCarousel } from "@/components/about/InterestsCarousel";
import { ServicesAccordion } from "@/components/about/ServicesAccordion";
import { AnimatedLines } from "@/components/motion/AnimatedLines";
import { BigText } from "@/components/motion/BigText";
import { Reveal } from "@/components/motion/Reveal";
import { RevealMedia } from "@/components/motion/RevealMedia";
import { MagiQPlate } from "@/components/project/MagiQPlate";
import { BigActionLink } from "@/components/ui/ActionLinks";
import { EDUCATION, EXPERIENCE, LEADERSHIP } from "@/data/experience";
import { PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import { AWARDS_RECOGNITION, CREDENTIALS } from "@/data/recognition";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "About",
  description:
    "Engineering capabilities, founding-stage MagiQ AI experience, Computer Engineering background, verified IIT Bombay credentials, recognition, and interests.",
  path: "/about",
});

export default function AboutPage() {
  const latestProject = PROJECTS[0];

  return (
    <div className="pb-16">
      {/* 01/ Editorial About Hero (Distinct from Home's studio headshot & personal intro) */}
      <section className="page-hero-pad pb-16 lg:pb-24">
        <div className="editorial-container">
          <div className="pt-4 lg:pt-2">
            <BigText
              as="h1"
              lines={["FULL-STACK", "ENGINEER", "IN MUMBAI."]}
              trigger="mount"
              className="hero-display-title text-[var(--ink)]"
            />
          </div>

          {/* Non-repetitive editorial architectural frame (portrait reserved exclusively for Home) */}
          <div className="editorial-grid mt-10 items-start gap-y-10 lg:mt-14">
            <div className="col-span-6 lg:col-span-5">
              <RevealMedia parallax={false} className="aspect-[16/10] w-full bg-[#242a2c]">
                <div
                  role="img"
                  aria-label="Architectural editorial composition representing full-stack engineering practice in Mumbai"
                  className="flex h-full w-full flex-col justify-between p-7 text-white sm:p-8"
                >
                  <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-white/60">
                    <span>01 / Practice</span>
                    <span>Mumbai, India</span>
                  </div>

                  <div className="my-auto space-y-2 py-4">
                    <p className="text-[clamp(22px,2.2vw,30px)] leading-[1.12] text-white">
                      Product Clarity × System Reliability
                    </p>
                    <p className="max-w-md text-[15px] leading-[1.45] text-white/75">
                      React, Next.js, TypeScript, Elasticsearch, Node.js, and Python pipelines built in an early-stage SaaS setting.
                    </p>
                  </div>

                  <div className="border-t border-white/20 pt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-white/65">
                    <span>{PROFILE.headerRoleLines.join(" · ")}</span>
                  </div>
                </div>
              </RevealMedia>
            </div>

            <div className="col-span-6 lg:col-start-7 lg:col-span-6">
              <AnimatedLines
                as="p"
                trigger="mount"
                text={PROFILE.aboutLead}
                noTextTransform
                className="text-[length:var(--lg-description-text)] leading-[1.14] tracking-[-0.02em] text-[var(--ink)]"
              />

              <div className="mt-8 grid gap-6 border-t border-[var(--rule)] pt-8 sm:grid-cols-2">
                <Reveal delayMs={100}>
                  <p className="text-[17px] leading-[1.5] text-[var(--ink-soft)]">
                    {PROFILE.aboutNarrativeColumns[0]}
                  </p>
                </Reveal>
                <Reveal delayMs={160}>
                  <p className="text-[17px] leading-[1.5] text-[var(--ink-soft)]">
                    {PROFILE.aboutNarrativeColumns[1]}
                  </p>
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02/ Capabilities Accordion (400ms max-height, + to − rotation) */}
      <section
        aria-label="Engineering capabilities"
        className="border-t border-[var(--rule)] py-[var(--section-vertical-padding)]"
      >
        <div className="editorial-container">
          <div className="editorial-grid items-baseline gap-y-6">
            <div className="col-span-6 lg:col-span-2">
              <Reveal>
                <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-[var(--muted)]">
                  02/
                </p>
              </Reveal>
            </div>
            <div className="col-span-6 lg:col-start-3 lg:col-span-10">
              <BigText
                as="h2"
                lines={["CAPABILITIES"]}
                className="section-display-title text-[var(--ink)]"
              />
            </div>
          </div>

          <div className="editorial-grid mt-10 lg:mt-14">
            <div className="col-span-6 lg:col-start-3 lg:col-span-10">
              <ServicesAccordion />
            </div>
          </div>
        </div>
      </section>

      {/* 03/ Experience & Education (Collapsible Accordions + Campus Leadership) */}
      <section
        aria-label="Experience and education"
        className="border-t border-[var(--rule)] py-[var(--section-vertical-padding)]"
      >
        <div className="editorial-container">
          <div className="editorial-grid items-baseline gap-y-6">
            <div className="col-span-6 lg:col-span-2">
              <Reveal>
                <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-[var(--muted)]">
                  03/
                </p>
              </Reveal>
            </div>
            <div className="col-span-6 lg:col-start-3 lg:col-span-10">
              <BigText
                as="h2"
                lines={["EXPERIENCE &", "EDUCATION"]}
                className="section-display-title text-[var(--ink)]"
              />
            </div>
          </div>

          <div className="editorial-grid mt-10 lg:mt-14">
            <div className="col-span-6 lg:col-start-3 lg:col-span-10">
              <ExperienceAccordion
                experience={EXPERIENCE}
                education={EDUCATION}
                leadership={LEADERSHIP}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 04/ Technical Stack */}
      <section
        aria-label="Technical stack"
        className="border-t border-[var(--rule)] py-16 lg:py-24"
      >
        <div className="editorial-container">
          <div className="editorial-grid items-baseline gap-y-6">
            <div className="col-span-6 lg:col-span-2">
              <Reveal>
                <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-[var(--muted)]">
                  04/
                </p>
              </Reveal>
            </div>
            <div className="col-span-6 lg:col-start-3 lg:col-span-10">
              <h2 className="text-[clamp(28px,3.2vw,48px)] leading-[1.05] text-[var(--ink)]">
                Technical Stack
              </h2>
              <div className="mt-8 grid gap-8 border-t border-[var(--rule)] pt-8 sm:grid-cols-2 lg:grid-cols-4">
                {PROFILE.technologies.map((group) => (
                  <div key={group.group}>
                    <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
                      {group.group}
                    </h3>
                    <p className="mt-3 text-[16px] leading-relaxed text-[var(--ink)]">
                      {group.items.join(" · ")}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 05/ Credentials (Coursework section & wording removed per owner §4.7) */}
      <section
        aria-label="Verified credentials"
        className="border-t border-[var(--rule)] py-[var(--section-vertical-padding)]"
      >
        <div className="editorial-container">
          <div className="editorial-grid items-baseline gap-y-6">
            <div className="col-span-6 lg:col-span-2">
              <Reveal>
                <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-[var(--muted)]">
                  05/
                </p>
              </Reveal>
            </div>
            <div className="col-span-6 lg:col-start-3 lg:col-span-10">
              <BigText
                as="h2"
                lines={["CREDENTIALS"]}
                className="section-display-title text-[var(--ink)]"
              />

              <div className="mt-10 grid gap-10 border-t border-[var(--rule)] pt-10 lg:grid-cols-2">
                {CREDENTIALS.map((cred) => (
                  <Reveal key={cred.id}>
                    <article>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="text-[22px] leading-snug text-[var(--ink)]">
                          {cred.title} — {cred.distinction}
                        </h3>
                        <span className="font-mono text-[12px] text-[var(--muted)]">
                          {cred.year}
                        </span>
                      </div>
                      <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--muted)]">
                        {cred.issuer}
                      </p>
                      <p className="mt-3 text-[16px] leading-relaxed text-[var(--ink-soft)]">
                        {cred.context}
                      </p>
                      <div className="mt-5 border border-[var(--rule)] bg-[var(--paper-soft)] p-2">
                        <RevealMedia parallax={false} className="aspect-[1287/994] w-full">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={cred.evidenceImage.src}
                            alt={cred.evidenceImage.alt}
                            width={1287}
                            height={994}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-contain"
                          />
                        </RevealMedia>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 06/ Awards & Recognition (Reference 3-Column Hairline Table, Separate From Credentials) */}
      <section
        aria-label="Awards and recognition"
        className="border-t border-[var(--rule)] py-[var(--section-vertical-padding)]"
      >
        <div className="editorial-container">
          <div className="editorial-grid items-baseline gap-y-6">
            <div className="col-span-6 lg:col-span-2">
              <Reveal>
                <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-[var(--muted)]">
                  06/
                </p>
              </Reveal>
            </div>
            <div className="col-span-6 lg:col-start-3 lg:col-span-10">
              <BigText
                as="h2"
                lines={["AWARDS AND", "RECOGNITION"]}
                className="section-display-title text-[var(--ink)]"
              />

              <div className="mt-12">
                <div className="hidden border-b border-[var(--ink)] pb-4 font-mono text-[12px] uppercase tracking-[0.12em] text-[var(--muted)] lg:grid lg:grid-cols-12 lg:gap-6">
                  <span className="col-span-5">Project / Recognition</span>
                  <span className="col-span-6">Institution / Event</span>
                  <span className="col-span-1 text-right">Year</span>
                </div>

                <div className="divide-y divide-[var(--ink)] border-b border-[var(--ink)]">
                  {AWARDS_RECOGNITION.map((row) => (
                    <div
                      key={row.id}
                      className="grid gap-2 py-6 lg:grid-cols-12 lg:items-baseline lg:gap-6"
                    >
                      <div className="lg:col-span-5">
                        <p className="text-[20px] leading-snug text-[var(--ink)]">
                          {row.projectOrHonor}
                        </p>
                        <p className="mt-1 text-[14px] text-[var(--ink-soft)]">
                          {row.detail}
                        </p>
                      </div>
                      <p className="text-[18px] text-[var(--ink-soft)] lg:col-span-6">
                        {row.platformOrIssuer}
                      </p>
                      <p className="font-mono text-[14px] text-[var(--muted)] lg:col-span-1 lg:text-right">
                        {row.year}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 07/ Beyond Engineering — Horizontal 12-Item Ticker (Technology, Philosophy, Art) */}
      <section
        aria-label="Personal interests"
        className="border-t border-[var(--rule)] py-[var(--section-vertical-padding)]"
      >
        <div className="editorial-container">
          <div className="mb-10 flex items-baseline justify-between gap-4">
            <Reveal>
              <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-[var(--muted)]">
                07 / Beyond Engineering
              </p>
            </Reveal>
            <Reveal>
              <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-[var(--muted)]">
                Select Topic
              </p>
            </Reveal>
          </div>

          <InterestsCarousel dimensions={PROFILE.personalDimensions} />
        </div>
      </section>

      {/* 08/ Latest Project Teaser */}
      <section
        aria-label="Latest project teaser"
        className="border-t border-[var(--rule)] py-[var(--section-vertical-padding)]"
      >
        <div className="editorial-container">
          <div className="editorial-grid items-center gap-y-8">
            <div className="col-span-6 lg:col-span-2">
              <Reveal>
                <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-[var(--muted)]">
                  08/
                </p>
              </Reveal>
            </div>

            <div className="col-span-6 lg:col-start-3 lg:col-span-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
                See Latest Project
              </p>
              <div className="mt-4">
                <BigActionLink
                  href={`/work/${latestProject.slug}`}
                  scroll={false}
                  areaCursor="See more"
                  lines={["MAGIQ AI"]}
                  className="section-display-title text-[var(--ink)]"
                />
              </div>
              <p className="mt-6 max-w-md text-[18px] leading-[1.4] text-[var(--ink-soft)]">
                {latestProject.summary}
              </p>
            </div>

            <div className="col-span-6 lg:col-start-8 lg:col-span-5">
              <Link
                href={`/work/${latestProject.slug}`}
                scroll={false}
                data-area-cursor="See more"
                aria-label="Open latest project MagiQ AI"
                className="group relative block text-inherit no-underline"
              >
                <div
                  style={{ backgroundColor: latestProject.surfaceColor }}
                  className="project-cover-surface aspect-[16/10] w-full overflow-hidden"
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
        </div>
      </section>
    </div>
  );
}
