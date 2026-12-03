import { AnimatedLines } from "@/components/motion/AnimatedLines";
import { BigText } from "@/components/motion/BigText";
import { Reveal } from "@/components/motion/Reveal";
import { UnderlinedLink } from "@/components/ui/ActionLinks";
import { PROFILE } from "@/data/profile";

/**
 * Home 03/ Beyond Work teaser showcasing Technology, Philosophy, and Art without repeating studio headshot or About credentials.
 */
export function BeyondEngineeringSection() {
  return (
    <section
      aria-label="Beyond engineering and personal curiosity"
      className="border-t border-[var(--rule)] py-[var(--section-vertical-padding)]"
    >
      <div className="editorial-container">
        <div className="editorial-grid items-start gap-y-10">
          <div className="col-span-6 lg:col-span-2">
            <Reveal>
              <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-[var(--muted)]">
                03/
              </p>
            </Reveal>
          </div>

          <div className="col-span-6 lg:col-start-3 lg:col-span-10">
            <div className="editorial-grid items-center gap-y-10">
              <div className="col-span-6 lg:col-span-7">
                <BigText
                  as="h2"
                  lines={["TECHNOLOGY,", "PHILOSOPHY,", "ART."]}
                  className="section-display-title text-[var(--ink)]"
                />

                <AnimatedLines
                  as="p"
                  text={PROFILE.beyondHomeNote}
                  noTextTransform
                  className="mt-8 max-w-xl text-[length:var(--paragraph-text)] leading-[1.35] text-[var(--ink-soft)]"
                />

                <div className="mt-8">
                  <UnderlinedLink href="/about" className="text-[20px]">
                    More about me
                  </UnderlinedLink>
                </div>
              </div>

              <div className="col-span-6 lg:col-start-9 lg:col-span-4">
                <Reveal>
                  <div
                    role="img"
                    aria-label="Editorial visual composition representing Technology, Philosophy, and Art"
                    className="relative flex aspect-[4/5] w-full flex-col justify-between overflow-hidden bg-[#2b312f] p-7 text-white"
                  >
                    <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-white/60">
                      <span>Three Lenses</span>
                      <span>Beyond Code</span>
                    </div>

                    <div className="relative my-auto py-8">
                      <div className="h-[1px] w-full bg-white/20" />
                      <div className="grid grid-cols-3 gap-4 py-6">
                        <div className="aspect-square border border-white/25 bg-white/[0.04]" />
                        <div className="aspect-square rounded-full border border-white/40 bg-white/[0.08]" />
                        <div className="aspect-square bg-[#464c47]" />
                      </div>
                      <div className="h-[1px] w-full bg-white/20" />
                    </div>

                    <div className="space-y-1 font-mono text-[11px] uppercase tracking-[0.14em] text-white/70">
                      <p className="m-0">Discovery · Reasoning · Composition</p>
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
