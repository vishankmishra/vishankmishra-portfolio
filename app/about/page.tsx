import { InterestsCarousel } from "@/components/about/InterestsCarousel";
import { ServicesAccordion } from "@/components/about/ServicesAccordion";
import { AnimatedLines } from "@/components/motion/AnimatedLines";
import { BigText } from "@/components/motion/BigText";
import { Reveal } from "@/components/motion/Reveal";
import { RevealMedia } from "@/components/motion/RevealMedia";
import { BigActionLink } from "@/components/ui/ActionLinks";
import { EDUCATION, EXPERIENCE, LEADERSHIP } from "@/data/experience";
import { PROFILE } from "@/data/profile";
import { COURSE_COMPLETIONS, RECOGNITION } from "@/data/recognition";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "About — Vishank Mishra",
  description:
    "Background, engineering approach, experience at MagiQ AI, IIT Bombay entrepreneurial credentials, completed coursework, and creative curiosity.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="pb-16">
      {/* Hero & Profile */}
      <section className="page-hero-pad pb-16 lg:pb-24">
        <div className="editorial-container">
          <div className="pt-8 lg:pt-4">
            <BigText
              as="h1"
              lines={["ABOUT."]}
              trigger="mount"
              className="hero-display-title text-[var(--ink)]"
            />
          </div>

          <div className="editorial-grid mt-10 items-start gap-y-10 lg:mt-14">
            <div className="col-span-6 lg:col-span-4">
              <div className="aspect-[3/4] w-full overflow-hidden bg-[#1e2226]">
                <RevealMedia parallax className="h-full w-full">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={PROFILE.portrait.src}
                    alt={PROFILE.portrait.alt}
                    width={PROFILE.portrait.width}
                    height={PROFILE.portrait.height}
                    decoding="async"
                    className="h-full w-full object-cover object-[50%_18%]"
                  />
                </RevealMedia>
              </div>
              <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
                {PROFILE.name} · {PROFILE.location}
              </p>
            </div>

            <div className="col-span-6 lg:col-start-6 lg:col-span-7">
              <AnimatedLines
                as="p"
                trigger="mount"
                text={PROFILE.introLead}
                noTextTransform
                className="text-[var(--lg-description-text)] font-normal leading-[1.15] tracking-[-0.025em] text-[var(--ink)]"
              />

              <Reveal delayMs={140}>
                <p className="mt-6 max-w-2xl text-[17px] leading-[1.6] text-[var(--ink-soft)]">
                  {PROFILE.introSecondary}
                </p>
              </Reveal>

              <div className="mt-10 grid gap-6 border-t border-[var(--rule)] pt-8 sm:grid-cols-3">
                {PROFILE.engineeringApproach.map((item, idx) => (
                  <Reveal key={item.title} delayMs={idx * 70}>
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
                      0{idx + 1}
                    </span>
                    <h2 className="mt-2 text-[16px] font-medium text-[var(--ink)]">
                      {item.title}
                    </h2>
                    <p className="mt-2 text-[14px] leading-relaxed text-[var(--ink-soft)]">
                      {item.body}
                    </p>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services & Engineering Capabilities Accordion (01/02/03) */}
      <section
        aria-label="Engineering capabilities"
        className="border-t border-[var(--rule)] py-[var(--section-vertical-padding)]"
      >
        <div className="editorial-container">
          <div className="editorial-grid gap-y-8">
            <div className="col-span-6 lg:col-span-4">
              <Reveal>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--muted)]">
                  01 / Capabilities
                </p>
              </Reveal>
            </div>
            <div className="col-span-6 lg:col-start-6 lg:col-span-7">
              <ServicesAccordion />
            </div>
          </div>
        </div>
      </section>

      {/* Experience & Education */}
      <section
        aria-label="Experience and education"
        className="border-t border-[var(--rule)] py-[var(--section-vertical-padding)]"
      >
        <div className="editorial-container">
          <div className="editorial-grid gap-y-10">
            <div className="col-span-6 lg:col-span-4">
              <Reveal>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--muted)]">
                  02 / Experience &amp; Education
                </p>
              </Reveal>
            </div>

            <div className="col-span-6 space-y-10 lg:col-start-6 lg:col-span-7">
              {EXPERIENCE.map((exp) => (
                <Reveal key={exp.id}>
                  <div className="border-t border-[var(--rule)] pt-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h2 className="text-[24px] font-medium tracking-[-0.02em] text-[var(--ink)]">
                        {exp.title} — {exp.organisation}
                      </h2>
                      <span className="font-mono text-[12px] tracking-[0.06em] text-[var(--muted)]">
                        {exp.period}
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
                      {exp.location} · {exp.engagementNote}
                    </p>
                    <p className="mt-4 text-[16px] leading-[1.55] text-[var(--ink-soft)]">
                      {exp.summary}
                    </p>
                    <ul className="mt-4 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-[var(--ink-soft)]">
                      {exp.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}

              {EDUCATION.map((edu) => (
                <Reveal key={edu.degree}>
                  <div className="border-t border-[var(--rule)] pt-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-[22px] font-medium tracking-[-0.02em] text-[var(--ink)]">
                        {edu.degree}
                      </h3>
                      <span className="font-mono text-[12px] tracking-[0.06em] text-[var(--muted)]">
                        {edu.period}
                      </span>
                    </div>
                    <p className="mt-1 text-[15px] text-[var(--ink-soft)]">
                      {edu.institution} ({edu.affiliation}) · {edu.location}
                    </p>
                  </div>
                </Reveal>
              ))}

              <div className="border-t border-[var(--rule)] pt-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
                  Campus Leadership
                </p>
                <div className="mt-4 grid gap-4 sm:grid-cols-3">
                  {LEADERSHIP.map((item) => (
                    <div
                      key={item.organisation}
                      className="border border-[var(--rule)] bg-[var(--paper-soft)] p-4"
                    >
                      <h4 className="text-[15px] font-medium text-[var(--ink)]">
                        {item.role}
                      </h4>
                      <p className="mt-1 font-mono text-[11px] text-[var(--muted)]">
                        {item.organisation}
                      </p>
                      <p className="mt-2 text-[13px] leading-relaxed text-[var(--ink-soft)]">
                        {item.context}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technology Matrix */}
      <section
        aria-label="Technologies"
        className="border-t border-[var(--rule)] py-16"
      >
        <div className="editorial-container">
          <div className="editorial-grid gap-y-8">
            <div className="col-span-6 lg:col-span-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--muted)]">
                03 / Technical Stack
              </p>
            </div>
            <div className="col-span-6 grid gap-6 sm:grid-cols-2 lg:col-start-6 lg:col-span-7">
              {PROFILE.technologies.map((group) => (
                <div
                  key={group.group}
                  className="border-t border-[var(--rule)] pt-4"
                >
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
                    {group.group}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[var(--ink)]">
                    {group.items.join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Verified Recognition & Completed Coursework */}
      <section
        aria-label="Recognition and completed coursework"
        className="border-t border-[var(--rule)] py-[var(--section-vertical-padding)]"
      >
        <div className="editorial-container">
          <div className="editorial-grid gap-y-10">
            <div className="col-span-6 lg:col-span-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--muted)]">
                04 / Credentials &amp; Coursework
              </p>
            </div>

            <div className="col-span-6 space-y-10 lg:col-start-6 lg:col-span-7">
              <div className="space-y-6">
                {RECOGNITION.map((rec) => (
                  <Reveal key={rec.id}>
                    <div className="border-t border-[var(--rule)] pt-5">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="text-[20px] font-medium text-[var(--ink)]">
                          {rec.title} — {rec.distinction}
                        </h3>
                        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
                          {rec.year}
                        </span>
                      </div>
                      <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
                        {rec.issuer}
                      </p>
                      <p className="mt-2 text-[15px] leading-relaxed text-[var(--ink-soft)]">
                        {rec.context}
                      </p>

                      {rec.evidenceImage && (
                        <div className="mt-5 max-w-md border border-[var(--rule)] bg-[var(--paper-soft)] p-2">
                          <RevealMedia parallax={false} className="aspect-[1287/994] w-full">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={rec.evidenceImage.src}
                              alt={rec.evidenceImage.alt}
                              width={1287}
                              height={994}
                              loading="lazy"
                              decoding="async"
                              className="h-full w-full object-contain"
                            />
                          </RevealMedia>
                        </div>
                      )}
                    </div>
                  </Reveal>
                ))}
              </div>

              <div className="border-t border-[var(--rule)] pt-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
                  Completed Coursework (Program Certificates, Non-Exam)
                </p>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {COURSE_COMPLETIONS.map((course) => (
                    <div
                      key={course.id}
                      className="border border-[var(--rule)] bg-[var(--paper-soft)] p-4"
                    >
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--muted)]">
                        {course.category} · {course.date}
                      </span>
                      <h4 className="mt-1.5 text-[15px] font-medium text-[var(--ink)]">
                        {course.title}
                      </h4>
                      <p className="mt-1 text-[13px] text-[var(--ink-soft)]">
                        {course.issuer} — {course.note}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Personal Interests Ticker Carousel */}
      <section
        aria-label="Interests beyond code"
        className="border-t border-[var(--rule)] py-[var(--section-vertical-padding)]"
      >
        <div className="editorial-container">
          <Reveal>
            <p className="mb-8 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--muted)]">
              05 / Beyond Engineering
            </p>
          </Reveal>
          <InterestsCarousel dimensions={PROFILE.personalDimensions} />

          <div className="mt-16 border-t border-[var(--rule)] pt-10">
            <BigActionLink
              href="/contact"
              lines={["Start a conversation"]}
              className="text-[clamp(26px,3.2vw,44px)] font-medium tracking-[-0.025em] text-[var(--ink)]"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
