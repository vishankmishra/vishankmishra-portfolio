"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatedLines } from "@/components/motion/AnimatedLines";
import { RevealMedia } from "@/components/motion/RevealMedia";
import { MagiQPlate } from "@/components/project/MagiQPlate";
import { BigActionLink, UnderlinedLink } from "@/components/ui/ActionLinks";
import type { MagiQDeepDiveContent, ProjectContent } from "@/data/types";

type WorkArchiveToggleProps = {
  projects: ProjectContent[];
  deepDives: MagiQDeepDiveContent[];
};

export function WorkArchiveToggle({
  projects,
  deepDives,
}: WorkArchiveToggleProps) {
  const [activeTab, setActiveTab] = useState<"projects" | "deep-dives">(
    "projects"
  );

  const projectCount = String(projects.length).padStart(2, "0");
  const deepDiveCount = String(deepDives.length).padStart(2, "0");

  return (
    <div>
      {/* Reference Projects / Deep Dives Category Switcher */}
      <div
        role="tablist"
        aria-label="Work archive filter"
        className="mt-10 flex flex-wrap items-baseline gap-x-10 gap-y-4 border-b border-[var(--rule)] pb-6 lg:mt-14"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "projects"}
          onClick={() => setActiveTab("projects")}
          className={`flex min-h-[44px] items-baseline gap-2 border-0 bg-transparent p-0 text-left transition-opacity duration-500 cursor-pointer ${
            activeTab === "projects"
              ? "text-[var(--ink)] opacity-100"
              : "text-[var(--ink)] opacity-25 hover:opacity-65"
          }`}
        >
          <span className="text-[clamp(28px,4vw,56px)] leading-[0.95] uppercase">
            Projects
          </span>
          <span className="font-mono text-[13px] tracking-[0.08em]">
            ({projectCount})
          </span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "deep-dives"}
          onClick={() => setActiveTab("deep-dives")}
          className={`flex min-h-[44px] items-baseline gap-2 border-0 bg-transparent p-0 text-left transition-opacity duration-500 cursor-pointer ${
            activeTab === "deep-dives"
              ? "text-[var(--ink)] opacity-100"
              : "text-[var(--ink)] opacity-25 hover:opacity-65"
          }`}
        >
          <span className="text-[clamp(28px,4vw,56px)] leading-[0.95] uppercase">
            Deep Dives
          </span>
          <span className="font-mono text-[13px] tracking-[0.08em]">
            ({deepDiveCount})
          </span>
        </button>
      </div>

      {activeTab === "projects" ? (
        <div className="divide-y divide-[var(--rule)]">
          {projects.map((project, idx) => {
            const isOdd = idx % 2 === 1;
            return (
              <article key={project.slug} className="py-12 lg:py-20">
                <div className="editorial-grid items-center gap-y-8">
                  <div
                    className={`col-span-6 flex flex-col justify-between ${
                      isOdd
                        ? "lg:order-2 lg:col-start-8 lg:col-span-5"
                        : "lg:col-span-6 lg:pr-8"
                    }`}
                  >
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
                      {project.number} · {project.period}
                    </p>

                    <div className="mt-4">
                      <BigActionLink
                        href={`/work/${project.slug}`}
                        scroll={false}
                        areaCursor="See more"
                        lines={
                          project.slug === "sansthaein-samvidhan"
                            ? ["SANSTHAEIN", "& SAMVIDHAN"]
                            : [(project.shortTitle ?? project.title).toUpperCase()]
                        }
                        className="section-display-title text-[var(--ink)]"
                      />
                    </div>

                    <AnimatedLines
                      as="p"
                      text={project.summary}
                      noTextTransform
                      className="mt-6 max-w-lg text-[length:var(--paragraph-text)] leading-[1.35] text-[var(--ink-soft)]"
                    />

                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.stack.slice(0, 6).map((tech) => (
                        <span
                          key={tech}
                          className="border border-[var(--rule)] px-2.5 py-1 font-mono text-[11px] text-[var(--ink-soft)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 flex flex-wrap gap-6">
                      <UnderlinedLink
                        href={`/work/${project.slug}`}
                        scroll={false}
                        className="text-[18px]"
                      >
                        Open case study
                      </UnderlinedLink>
                      {project.links.map((ext) => (
                        <UnderlinedLink
                          key={ext.href}
                          href={ext.href}
                          external
                          className="text-[18px]"
                        >
                          {ext.label} ↗
                        </UnderlinedLink>
                      ))}
                    </div>
                  </div>

                  <div
                    className={`col-span-6 min-w-0 ${
                      isOdd
                        ? "lg:order-1 lg:col-span-6"
                        : "lg:col-start-7 lg:col-span-6"
                    }`}
                  >
                    <Link
                      href={`/work/${project.slug}`}
                      scroll={false}
                      data-area-cursor="See more"
                      aria-label={`Inspect ${project.title} interactive case study`}
                      className="group relative block text-inherit no-underline"
                    >
                      {project.slug === "magiq-ai" && (
                        <div
                          style={{ backgroundColor: project.surfaceColor }}
                          className="project-cover-surface aspect-[16/10] w-full overflow-hidden"
                        >
                          <RevealMedia parallax={false} className="h-full w-full">
                            <MagiQPlate />
                          </RevealMedia>
                        </div>
                      )}

                      {project.slug === "live-code-interviewer" && (
                        <div
                          style={{ backgroundColor: project.surfaceColor }}
                          className="project-cover-surface flex aspect-[4/3] w-full items-center justify-center p-4 sm:p-6 lg:p-8"
                        >
                          <RevealMedia parallax={false} className="h-full w-full">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src="/assets/live-code-interviewer/SCRYPTSYNC_TEAM_POSTER_PRESENTATION_2025-04.png"
                              alt={
                                project.heroAsset?.alt ??
                                "ScryptSync project presentation poster"
                              }
                              width={2048}
                              height={1535}
                              loading="lazy"
                              decoding="async"
                              className="h-full w-full object-contain"
                            />
                          </RevealMedia>
                        </div>
                      )}

                      {project.slug === "sansthaein-samvidhan" && (
                        <div
                          style={{ backgroundColor: project.surfaceColor }}
                          className="project-cover-surface aspect-[3/4] w-full max-w-[540px]"
                        >
                          <RevealMedia parallax className="h-full w-full">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src="/assets/sansthaein-samvidhan/SIH2024_TEAM_BANNER_GRANDFINALE_2024-12.jpg"
                              alt={
                                project.secondaryAsset?.alt ??
                                "Team Byte_Benders beside SIH 2024 banner"
                              }
                              width={1536}
                              height={2048}
                              loading="lazy"
                              decoding="async"
                              className="h-full w-full object-cover object-top"
                            />
                          </RevealMedia>
                        </div>
                      )}

                      <span className="mobile-see-more-badge" aria-hidden="true">
                        See more
                      </span>
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="divide-y divide-[var(--rule)]">
          {deepDives.map((dive) => (
            <article key={dive.slug} className="py-12 lg:py-16">
              <div className="editorial-grid items-center gap-y-8">
                <div className="col-span-6 lg:col-span-6 lg:pr-8">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
                    MagiQ AI · {dive.code} · {dive.period}
                  </p>

                  <div className="mt-4">
                    <BigActionLink
                      href={`/work/magiq-ai/${dive.slug}`}
                      scroll={false}
                      areaCursor="See more"
                      lines={[dive.title.toUpperCase()]}
                      className="text-[clamp(32px,4.2vw,60px)] leading-[0.95] text-[var(--ink)]"
                    />
                  </div>

                  <AnimatedLines
                    as="p"
                    text={dive.subtitle}
                    noTextTransform
                    className="mt-6 max-w-lg text-[length:var(--paragraph-text)] leading-[1.35] text-[var(--ink-soft)]"
                  />

                  <p className="mt-4 text-[14px] leading-relaxed text-[var(--muted)]">
                    {dive.role}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {dive.stack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-[var(--rule)] px-2.5 py-1 font-mono text-[11px] text-[var(--ink-soft)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="col-span-6 lg:col-start-7 lg:col-span-6">
                  <Link
                    href={`/work/magiq-ai/${dive.slug}`}
                    scroll={false}
                    data-area-cursor="See more"
                    aria-label={`Inspect ${dive.title} engineering deep dive`}
                    style={{ backgroundColor: dive.surfaceColor }}
                    className="group relative flex min-h-[260px] flex-col justify-between p-7 text-white no-underline transition sm:p-9"
                  >
                    <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-white/65">
                      <span>{dive.code}</span>
                      <span>Sanitized Architecture</span>
                    </div>

                    <div className="my-auto space-y-2 py-6">
                      <p className="text-[clamp(22px,2vw,30px)] leading-[1.15] text-white">
                        {dive.title}
                      </p>
                      <p className="max-w-md text-[15px] leading-[1.4] text-white/75">
                        {dive.sections[0]?.heading}
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-white/20 pt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-white/70">
                      <span>Interactive Drawer</span>
                      <span>Full Case Study Available</span>
                    </div>

                    <span className="mobile-see-more-badge" aria-hidden="true">
                      See more
                    </span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
