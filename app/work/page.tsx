import { AnimatedLines } from "@/components/motion/AnimatedLines";
import { BigText } from "@/components/motion/BigText";
import { Reveal } from "@/components/motion/Reveal";
import { WorkArchiveToggle } from "@/components/work/WorkArchiveToggle";
import { MAGIQ_DEEP_DIVES, PROJECTS } from "@/data/projects";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Work",
  description:
    "Selected production SaaS work at MagiQ AI alongside academic, hackathon, and collaborative software projects by Vishank Mishra.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <section className="page-hero-pad pb-20">
      <div className="editorial-container">
        <div className="pt-4 lg:pt-2">
          <div className="flex items-baseline justify-between gap-4">
            <BigText
              as="h1"
              lines={["SELECTED", "WORK."]}
              trigger="mount"
              className="hero-display-title text-[var(--ink)]"
            />
            <Reveal>
              <span className="font-mono text-[12px] uppercase tracking-[0.14em] text-[var(--muted)]">
                ({String(PROJECTS.length).padStart(2, "0")})
              </span>
            </Reveal>
          </div>

          <div className="editorial-grid mt-10 gap-y-6 lg:mt-14">
            <div className="col-span-6 lg:col-span-2">
              <Reveal>
                <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-[var(--muted)]">
                  01/
                </p>
              </Reveal>
            </div>
            <div className="col-span-6 lg:col-start-3 lg:col-span-5">
              <AnimatedLines
                as="p"
                trigger="mount"
                text="Production product engineering at MagiQ AI paired with selected academic, hackathon, and collaborative builds."
                noTextTransform
                className="text-[length:var(--lg-description-text)] leading-[1.14] tracking-[-0.02em] text-[var(--ink)]"
              />
            </div>
            <div className="col-span-6 lg:col-start-9 lg:col-span-4">
              <Reveal delayMs={120}>
                <p className="text-[18px] leading-[1.45] text-[var(--ink-soft)]">
                  Switch between flagship case studies and modular MagiQ AI
                  engineering deep dives, or open any entry to inspect system
                  boundaries and technical artifacts.
                </p>
              </Reveal>
            </div>
          </div>
        </div>

        <WorkArchiveToggle
          projects={PROJECTS}
          deepDives={MAGIQ_DEEP_DIVES}
        />
      </div>
    </section>
  );
}
