import { AnimatedLines } from "@/components/motion/AnimatedLines";
import { BigText } from "@/components/motion/BigText";
import { Reveal } from "@/components/motion/Reveal";
import { RevealMedia } from "@/components/motion/RevealMedia";
import { UnderlinedLink } from "@/components/ui/ActionLinks";
import { PROFILE } from "@/data/profile";

/**
 * Home 03/ About Me / Beyond Engineering editorial section matching reference HomeAbout grid.
 */
export function BeyondEngineeringSection() {
  return (
    <section
      aria-label="Beyond engineering and personal curiosity"
      className="home-about-section"
    >
      <div className="editorial-container">
        <div className="home-about-grid">
          <div className="home-about-index">
            <Reveal>
              <h4>03/</h4>
            </Reveal>
          </div>

          <div className="home-about-title">
            <AnimatedLines as="h4" text="About me" />
          </div>

          <div className="home-about-hobbies">
            <BigText
              as="h2"
              lines={["TECHNOLOGY,"]}
              className="home-about-hobby-title"
            />

            <div className="home-about-cover-container">
              <RevealMedia parallax className="home-about-cover-reveal">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/events/TECH_EVENT_AUDIENCE_2026-11.jpg"
                  alt="Vishank Mishra seated in the audience at a November 2026 technology conference"
                  width={1500}
                  height={1000}
                  loading="lazy"
                  decoding="async"
                  className="home-about-cover-media"
                />
              </RevealMedia>
            </div>

            <BigText
              as="h2"
              lines={["PHILOSOPHY,", "ART."]}
              className="home-about-hobby-title"
            />
          </div>

          <div className="home-about-description">
            <Reveal>
              <p>{PROFILE.beyondHomeNote}</p>
            </Reveal>
          </div>

          <div className="home-about-about-link">
            <Reveal>
              <UnderlinedLink href="/about">More about me</UnderlinedLink>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
