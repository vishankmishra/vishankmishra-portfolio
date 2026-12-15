import { BeyondEngineeringSection } from "@/components/home/BeyondEngineeringSection";
import { DraggableMaskCover } from "@/components/home/DraggableMaskCover";
import { AnimatedLines } from "@/components/motion/AnimatedLines";
import { BigText } from "@/components/motion/BigText";
import { Reveal } from "@/components/motion/Reveal";
import { RevealMedia } from "@/components/motion/RevealMedia";
import { BigActionLink, UnderlinedLink } from "@/components/ui/ActionLinks";
import { PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import Link from "next/link";

export default function HomePage() {

  return (
    <div className="pb-4">
      {/* Reference-Aligned Hero: Unified 3-Row Grid (Title -> Portrait -> Arrow + Statement + Same-Scale Name) */}
      <section className="hero-section-pad pb-16 lg:pb-[150px] xl:pb-[170px]">
        <div className="editorial-container">
          <div className="home-hero-grid">
            <div className="home-hero-title">
              <BigText
                as="h1"
                lines={["FULL STACK", "ENGINEER"]}
                trigger="mount"
                waitForIntro
                className="hero-display-title text-[var(--ink)]"
              />
            </div>

            <div className="home-hero-cover">
              <RevealMedia waitForIntro parallax={false}>
                <DraggableMaskCover
                  portraitSrc={PROFILE.portrait.src}
                  portraitAlt={PROFILE.portrait.alt}
                />
              </RevealMedia>
            </div>

            <div className="home-hero-arrow">
              <Reveal className="hero-arrow">
                <span aria-hidden="true">↓</span>
              </Reveal>
            </div>

            <div className="home-hero-description">
              <AnimatedLines
                as="p"
                text={PROFILE.subheadline}
                trigger="scroll"
                className="max-w-[280px] text-[length:var(--paragraph-text)] leading-[1.18] tracking-[-0.01em] text-[var(--ink)]"
              />
            </div>

            <div className="home-hero-name">
              <BigText
                as="p"
                lines={["VISHANK", "MISHRA"]}
                trigger="mount"
                waitForIntro
                className="hero-display-title text-[var(--ink)]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 01/ Personal Introduction (HomeProfile Reference Grid) */}
      <section aria-label="Introduction">
        <div className="editorial-container">
          <div className="home-profile-grid">
            <div className="home-profile-index">
              <Reveal>
                <h4>01/</h4>
              </Reveal>
            </div>

            <div className="home-profile-bio">
              <AnimatedLines
                as="p"
                text={PROFILE.homeIntroStatement}
                className="home-profile-bio-text"
              />
              <AnimatedLines
                as="p"
                text={PROFILE.homeIntroPersonal}
                className="home-profile-bio-text home-profile-bio-personal"
              />
            </div>

            <div className="home-profile-advantage-title">
              <Reveal>
                <h4>{PROFILE.homeIntroAdvantageTitle}</h4>
              </Reveal>
            </div>

            <div className="home-profile-advantage">
              <Reveal>
                <p>{PROFILE.homeIntroColumns[0]}</p>
                <p>{PROFILE.homeIntroColumns[1]}</p>
              </Reveal>
            </div>

            <div className="home-profile-about-link">
              <Reveal>
                <UnderlinedLink href="/about">
                  More about me and capabilities
                </UnderlinedLink>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 02/ Recent Projects (HomeProjects & Projects reference grid) */}
      <section aria-label="Recent projects" className="home-projects-section">
        <div className="editorial-container">
          <div className="home-projects-grid">
            <div className="home-projects-index">
              <Reveal>
                <h4>02/</h4>
              </Reveal>
            </div>
            <div className="home-projects-title-two">
              <AnimatedLines as="h4" text="Recent projects" />
            </div>
            <div className="home-projects-title-three">
              <AnimatedLines as="h4" text="Product engineering" />
            </div>

            {PROJECTS.map((project) => {
              const displayLines = project.homeDisplayLines ?? [
                project.title.toUpperCase(),
              ];
              const isMagiq = project.slug === "magiq-ai";
              const isScrypt = project.slug === "live-code-interviewer";
              const coverSrc = isScrypt
                ? project.heroAsset?.src ??
                  "/assets/live-code-interviewer/SCRYPTSYNC_TEAM_POSTER_PRESENTATION_2025-04.png"
                : "/assets/sansthaein-samvidhan/SIH2024_TEAM_BANNER_GRANDFINALE_2024-12.jpg";
              const coverAlt = isScrypt
                ? project.heroAsset?.alt ??
                  "ScryptSync engineering presentation poster"
                : project.secondaryAsset?.alt ??
                  "Team Byte_Benders beside their Smart India Hackathon 2024 Grand Finale banner";

              return (
                <article key={project.slug} className="home-projects-row">
                  <div className="home-project-details">
                    <h2 className="home-project-heading">
                      <BigActionLink
                        href={`/work/${project.slug}`}
                        scroll={false}
                        areaCursor="See more"
                        srTitle={project.title}
                        lines={displayLines}
                        className="home-project-title"
                      />
                    </h2>

                    <div className="home-project-short-description">
                      <AnimatedLines
                        as="p"
                        text={project.homeSummary ?? project.summary}
                      />
                    </div>
                  </div>

                  <div className="home-project-cover">
                    <Link
                      href={`/work/${project.slug}`}
                      scroll={false}
                      data-area-cursor="See more"
                      aria-label={`Open ${project.title} case study`}
                      className="home-project-cover-link"
                    >
                      <div className="home-project-cover-container">
                        <RevealMedia parallax className="home-project-cover-reveal">
                          {isMagiq ? (
                            <div
                              role="img"
                              aria-label="MagiQ AI minimalist editorial architectural frame"
                              className="home-project-cover-media home-project-magiq-frame"
                            />
                          ) : (
                            /* eslint-disable-next-line @next/next/no-img-element */
                            <img
                              src={coverSrc}
                              alt={coverAlt}
                              width={isScrypt ? 2048 : 1536}
                              height={isScrypt ? 1535 : 2048}
                              loading="lazy"
                              decoding="async"
                              className={`home-project-cover-media object-cover ${
                                isScrypt
                                  ? "object-[48%_28%]"
                                  : "object-[50%_20%]"
                              }`}
                            />
                          )}
                        </RevealMedia>
                      </div>
                      <span
                        className="mobile-see-more-badge"
                        aria-hidden="true"
                      >
                        <span>See more</span>
                      </span>
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 03/ Beyond Engineering: Technology, Philosophy, Art */}
      <BeyondEngineeringSection />
    </div>
  );
}
