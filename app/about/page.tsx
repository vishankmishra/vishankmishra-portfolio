import Image from "next/image";
import Link from "next/link";
import { BigText } from "@/components/motion/BigText";
import { Reveal } from "@/components/motion/Reveal";
import { RevealMedia } from "@/components/motion/RevealMedia";
import { EDUCATION, EXPERIENCE, LEADERSHIP } from "@/data/experience";
import { PROFILE } from "@/data/profile";
import { COURSE_COMPLETIONS, RECOGNITION } from "@/data/recognition";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "About",
  description:
    "Background, engineering approach, experience, education, leadership, and verified recognition of Vishank Mishra.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="editorial-container py-12 md:py-20">
      {/* Intro */}
      <section className="grid grid-cols-1 gap-10 border-b border-[var(--rule)]/60 pb-16 md:grid-cols-12 md:items-start">
        <div className="md:col-span-8">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
            About · {PROFILE.location}
          </p>
          <BigText
            as="h1"
            lines={["VISHANK", "MISHRA."]}
            trigger="mount"
            staggerMs={20}
            className="mt-4 text-[clamp(2.85rem,7.2vw,6.25rem)] font-medium uppercase leading-[0.88] tracking-[-0.035em] text-[var(--ink)]"
          />
          <p className="mt-8 max-w-2xl text-xl leading-relaxed text-[var(--ink)]">
            {PROFILE.introLead}
          </p>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--ink-soft)]">
            {PROFILE.introSecondary}
          </p>
          <div className="mt-8 flex flex-wrap gap-6">
            <Link
              href="/work"
              className="editorial-link text-xs font-medium uppercase tracking-[0.12em] text-[var(--ink)]"
            >
              Explore case studies
            </Link>
            <Link
              href="/contact"
              className="editorial-link text-xs font-medium uppercase tracking-[0.12em] text-[var(--ink)]"
            >
              Get in touch
            </Link>
          </div>
        </div>

        <div className="min-w-0 md:col-span-4">
          <RevealMedia
            parallax={false}
            className="ml-auto max-w-[320px] bg-[var(--paper-soft)]"
          >
            <Image
              src={PROFILE.portrait.src}
              alt={PROFILE.portrait.alt}
              width={PROFILE.portrait.width}
              height={PROFILE.portrait.height}
              sizes="(max-width: 768px) 280px, 320px"
              className="aspect-[3/4] w-full object-cover object-[50%_18%]"
            />
          </RevealMedia>
        </div>
      </section>

      {/* Engineering Approach */}
      <section className="border-b border-[var(--rule)]/60 py-16">
        <Reveal>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
            <div className="md:col-span-3">
              <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
                01 / Engineering Approach
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-8 md:col-span-9 md:grid-cols-3">
              {PROFILE.engineeringApproach.map((item) => (
                <div key={item.title}>
                  <h3 className="text-base font-medium leading-snug text-[var(--ink)]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* Experience */}
      <section className="border-b border-[var(--rule)]/60 py-16">
        <Reveal>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
            <div className="md:col-span-3">
              <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
                02 / Experience
              </h2>
            </div>
            <div className="space-y-8 md:col-span-9">
              {EXPERIENCE.map((exp) => (
                <div key={exp.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-2xl font-medium text-[var(--ink)]">
                      {exp.title} — {exp.organisation}
                    </h3>
                    <span className="font-mono text-xs text-[var(--muted)]">
                      {exp.period}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[var(--muted)]">
                    {exp.location} · {exp.engagementNote}
                  </p>
                  <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--ink-soft)]">
                    {exp.summary}
                  </p>
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--ink-soft)]">
                    {exp.highlights.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* Selected Technologies */}
      <section className="border-b border-[var(--rule)]/60 py-16">
        <Reveal>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
            <div className="md:col-span-3">
              <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
                03 / Selected Technologies
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:col-span-9">
              {PROFILE.technologies.map((group) => (
                <div key={group.group}>
                  <h3 className="text-xs font-medium uppercase tracking-[0.12em] text-[var(--muted)]">
                    {group.group}
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {group.items.map((tech) => (
                      <span
                        key={tech}
                        className="border border-[var(--rule)] px-3 py-1 font-mono text-xs text-[var(--ink)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* Education & Leadership */}
      <section className="border-b border-[var(--rule)]/60 py-16">
        <Reveal>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
            <div className="md:col-span-3">
              <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
                04 / Education &amp; Leadership
              </h2>
            </div>
            <div className="space-y-10 md:col-span-9">
              {EDUCATION.map((edu) => (
                <div
                  key={edu.degree}
                  className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--rule)]/45 pb-6"
                >
                  <div>
                    <h3 className="text-xl font-medium text-[var(--ink)]">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-sm text-[var(--ink-soft)]">
                      {edu.institution} · {edu.affiliation}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-[var(--muted)]">
                    {edu.period}
                  </span>
                </div>
              ))}

              <div>
                <h3 className="text-xs font-medium uppercase tracking-[0.12em] text-[var(--muted)]">
                  Student &amp; Community Leadership
                </h3>
                <ul className="mt-4 divide-y divide-[var(--rule)]/45">
                  {LEADERSHIP.map((item) => (
                    <li
                      key={item.role + item.organisation}
                      className="flex flex-wrap items-baseline justify-between gap-2 py-3"
                    >
                      <span className="text-sm font-medium text-[var(--ink)]">
                        {item.role}, {item.organisation}
                      </span>
                      <span className="text-xs text-[var(--muted)]">
                        {item.context}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Recognition & Course Completions */}
      <section className="border-b border-[var(--rule)]/60 py-16">
        <Reveal>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
            <div className="md:col-span-3">
              <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
                05 / Recognition &amp; Learning
              </h2>
            </div>
            <div className="space-y-12 md:col-span-9">
              <div>
                <h3 className="text-xs font-medium uppercase tracking-[0.12em] text-[var(--muted)]">
                  Verified Awards &amp; Competition Distinctions
                </h3>
                <div className="mt-4 space-y-6">
                  {RECOGNITION.map((rec) => (
                    <div
                      key={rec.id}
                      className="border border-[var(--rule)]/70 bg-[var(--paper-soft)] p-6"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="text-base font-medium text-[var(--ink)]">
                          {rec.title} — {rec.distinction}
                        </h4>
                        <span className="font-mono text-xs text-[var(--muted)]">
                          {rec.year}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[var(--muted)]">
                        Issued by {rec.issuer}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">
                        {rec.context}
                      </p>
                      {rec.evidenceImage && (
                        <div className="mt-4 max-w-sm overflow-hidden border border-[var(--rule)]/60 bg-white">
                          <Image
                            src={rec.evidenceImage.src}
                            alt={rec.evidenceImage.alt}
                            width={rec.evidenceImage.width}
                            height={rec.evidenceImage.height}
                            sizes="(max-width: 768px) 100vw, 384px"
                            className="w-full object-contain"
                          />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-medium uppercase tracking-[0.12em] text-[var(--muted)]">
                  Course &amp; Learning-Track Completions
                </h3>
                <div className="mt-4 divide-y divide-[var(--rule)]/55 border-y border-[var(--rule)]/55">
                  {COURSE_COMPLETIONS.map((course) => (
                    <div key={course.id} className="py-4">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="text-sm font-medium text-[var(--ink)]">
                          {course.title}
                        </p>
                        <span className="font-mono text-xs text-[var(--muted)]">
                          {course.date}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[var(--muted)]">
                        {course.issuer} · {course.category}
                      </p>
                      <p className="mt-1 text-xs text-[var(--ink-soft)]">
                        {course.note}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Personal Dimensions */}
      <section className="pt-16">
        <Reveal>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
            <div className="md:col-span-3">
              <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
                06 / Beyond Engineering
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-8 md:col-span-9 md:grid-cols-3">
              {PROFILE.personalDimensions.map((dim) => (
                <div key={dim.title}>
                  <h3 className="text-base font-medium text-[var(--ink)]">
                    {dim.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">
                    {dim.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
