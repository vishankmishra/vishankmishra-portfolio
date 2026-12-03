import { AnimatedLines } from "@/components/motion/AnimatedLines";
import { Reveal } from "@/components/motion/Reveal";
import { UnderlinedLink } from "@/components/ui/ActionLinks";
import { LEADERSHIP } from "@/data/experience";
import { RECOGNITION } from "@/data/recognition";

export function BeyondEngineeringSection() {
  const highlights = RECOGNITION.slice(0, 3);

  return (
    <section
      aria-label="Beyond engineering and recognition"
      className="border-t border-[var(--rule)] py-[var(--section-vertical-padding)]"
    >
      <div className="editorial-container">
        <div className="editorial-grid gap-y-10">
          <div className="col-span-6 lg:col-span-4">
            <Reveal>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--muted)]">
                04 / Recognition &amp; Leadership
              </p>
            </Reveal>
          </div>

          <div className="col-span-6 lg:col-start-6 lg:col-span-7">
            <AnimatedLines
              as="h2"
              text="National hackathons, campus entrepreneurship, and builder communities."
              noTextTransform
              className="text-[clamp(26px,2.8vw,40px)] font-normal leading-[1.12] tracking-[-0.025em] text-[var(--ink)]"
            />

            <div className="mt-10 divide-y divide-[var(--rule)] border-y border-[var(--rule)]">
              {highlights.map((item, idx) => (
                <Reveal key={item.id} delayMs={idx * 60}>
                  <div className="grid gap-3 py-5 lg:grid-cols-12 lg:items-baseline">
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--muted)] lg:col-span-3">
                      {item.year}
                    </span>
                    <div className="lg:col-span-9">
                      <h3 className="text-[18px] font-medium tracking-[-0.015em] text-[var(--ink)]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-[14px] leading-relaxed text-[var(--ink-soft)]">
                        {item.issuer} — {item.distinction}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
                {LEADERSHIP.map((c) => c.organisation).join(" · ")}
              </p>
              <UnderlinedLink href="/about" className="text-[16px] font-medium">
                Explore full credentials
              </UnderlinedLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
