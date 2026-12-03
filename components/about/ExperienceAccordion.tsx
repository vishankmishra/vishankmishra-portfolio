"use client";

import { useState } from "react";
import type { EducationItem, ExperienceItem, LeadershipItem } from "@/data/experience";

type ExperienceAccordionProps = {
  experience: ExperienceItem[];
  education: EducationItem[];
  leadership: LeadershipItem[];
};

export function ExperienceAccordion({
  experience,
  education,
  leadership,
}: ExperienceAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(experience[0]?.id ?? null);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="divide-y divide-[var(--rule)] border-y border-[var(--rule)]">
      {experience.map((exp) => {
        const isOpen = openId === exp.id;
        return (
          <div key={exp.id}>
            <h3 className="m-0">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`exp-panel-${exp.id}`}
                onClick={() => toggle(exp.id)}
                className="flex w-full min-h-[72px] items-center justify-between gap-4 py-6 text-left cursor-pointer"
              >
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-6">
                  <span className="text-[clamp(22px,2.4vw,34px)] leading-[1.12] tracking-[-0.02em] text-[var(--ink)]">
                    {exp.title} — {exp.organisation}
                  </span>
                  <span className="font-mono text-[12px] tracking-[0.06em] text-[var(--muted)]">
                    {exp.period} · {exp.location}
                  </span>
                </div>

                <span
                  aria-hidden="true"
                  className="relative flex h-5 w-5 shrink-0 items-center justify-center text-[var(--ink)]"
                >
                  <span className="block h-[2px] w-4 bg-current" />
                  <span
                    className="absolute block h-4 w-[2px] bg-current transition-transform duration-400"
                    style={{
                      transform: isOpen ? "rotate(90deg) scaleY(0)" : "rotate(0deg) scaleY(1)",
                      transitionTimingFunction: "var(--primary-curve)",
                    }}
                  />
                </span>
              </button>
            </h3>

            <div
              id={`exp-panel-${exp.id}`}
              data-open={isOpen ? "true" : "false"}
              aria-hidden={!isOpen}
              className="services-accordion-panel"
            >
              <div className="pb-8">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
                  Positioning: {exp.functionalRole}
                </p>
                <p className="mt-3 max-w-2xl text-[18px] leading-[1.45] text-[var(--ink-soft)]">
                  {exp.summary}
                </p>
                <ul className="mt-4 max-w-2xl list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-[var(--ink-soft)]">
                  {exp.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        );
      })}

      {education.map((edu, idx) => {
        const eduId = `edu-${idx}`;
        const isOpen = openId === eduId;
        return (
          <div key={edu.degree}>
            <h3 className="m-0">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`exp-panel-${eduId}`}
                onClick={() => toggle(eduId)}
                className="flex w-full min-h-[72px] items-center justify-between gap-4 py-6 text-left cursor-pointer"
              >
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-6">
                  <span className="text-[clamp(22px,2.4vw,34px)] leading-[1.12] tracking-[-0.02em] text-[var(--ink)]">
                    {edu.degree}
                  </span>
                  <span className="font-mono text-[12px] tracking-[0.06em] text-[var(--muted)]">
                    {edu.period} · {edu.institution}
                  </span>
                </div>

                <span
                  aria-hidden="true"
                  className="relative flex h-5 w-5 shrink-0 items-center justify-center text-[var(--ink)]"
                >
                  <span className="block h-[2px] w-4 bg-current" />
                  <span
                    className="absolute block h-4 w-[2px] bg-current transition-transform duration-400"
                    style={{
                      transform: isOpen ? "rotate(90deg) scaleY(0)" : "rotate(0deg) scaleY(1)",
                      transitionTimingFunction: "var(--primary-curve)",
                    }}
                  />
                </span>
              </button>
            </h3>

            <div
              id={`exp-panel-${eduId}`}
              data-open={isOpen ? "true" : "false"}
              aria-hidden={!isOpen}
              className="services-accordion-panel"
            >
              <div className="space-y-6 pb-8">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
                    {edu.institution} ({edu.affiliation}) · {edu.location}
                  </p>
                  <p className="mt-3 max-w-2xl text-[18px] leading-[1.45] text-[var(--ink-soft)]">
                    {edu.focusNote}
                  </p>
                  <ul className="mt-3 max-w-2xl list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-[var(--ink-soft)]">
                    {edu.activities.map((act) => (
                      <li key={act}>{act}</li>
                    ))}
                  </ul>
                </div>

                {/* Integrated Campus Leadership (Decision D7) */}
                <div className="border-t border-[var(--rule)] pt-5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
                    Campus Leadership &amp; Student Communities
                  </p>
                  <div className="mt-3 grid gap-4 sm:grid-cols-3">
                    {leadership.map((item) => (
                      <div
                        key={item.organisation}
                        className="border-t border-[var(--rule)] pt-3"
                      >
                        <h4 className="text-[16px] text-[var(--ink)]">
                          {item.role}
                        </h4>
                        <p className="mt-1 font-mono text-[11px] text-[var(--muted)]">
                          {item.organisation}
                        </p>
                        <p className="mt-1.5 text-[14px] leading-snug text-[var(--ink-soft)]">
                          {item.context}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
