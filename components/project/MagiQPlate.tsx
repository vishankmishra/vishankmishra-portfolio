import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { RevealMedia } from "@/components/motion/RevealMedia";

const STAGES = [
  { code: "01", title: "ICP Definition", sub: "Target segments & signals" },
  { code: "02", title: "Account Discovery", sub: "Multi-filter prospecting" },
  { code: "03", title: "Company Research", sub: "Async enrichment & scraper" },
  { code: "04", title: "Buying Committee", sub: "Decision-maker mapping" },
  { code: "05", title: "Engagement", sub: "Credit-governed outreach" },
];

export function MagiQPlate() {
  return (
    <RevealMedia parallax={false} className="w-full">
      <div
        data-cursor="EXPLORE"
        className="dark-surface flex min-h-[440px] flex-col justify-between bg-[#111110] p-7 text-[#E1DFDD] md:min-h-[560px] md:p-10"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/15 pb-5">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A9A5A0]">
            Sanitized Architecture Plate
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#E1DFDD]">
            B2B AI Sales Intelligence
          </span>
        </div>

        <div className="my-8 space-y-0 divide-y divide-white/12 border-y border-white/12">
          {STAGES.map((stage) => (
            <div
              key={stage.code}
              className="grid grid-cols-12 items-baseline gap-3 py-3.5 transition-colors hover:bg-white/[0.03]"
            >
              <span className="col-span-2 font-mono text-xs text-[#A9A5A0]">
                {stage.code}
              </span>
              <span className="col-span-5 text-base font-medium uppercase tracking-[-0.01em] text-white md:text-lg">
                {stage.title}
              </span>
              <span className="col-span-5 text-right text-xs text-[#A9A5A0]">
                {stage.sub}
              </span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          <Link
            href="/work/magiq-ai/product-engineering"
            className="group flex items-center justify-between border border-white/20 px-3.5 py-2.5 text-xs uppercase tracking-[0.08em] text-[#E1DFDD] transition hover:border-white hover:bg-white hover:text-black"
          >
            <span>01A · Product UX</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <Link
            href="/work/magiq-ai/billing"
            className="group flex items-center justify-between border border-white/20 px-3.5 py-2.5 text-xs uppercase tracking-[0.08em] text-[#E1DFDD] transition hover:border-white hover:bg-white hover:text-black"
          >
            <span>01B · Billing</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <Link
            href="/work/magiq-ai/research-scraper"
            className="group flex items-center justify-between border border-white/20 px-3.5 py-2.5 text-xs uppercase tracking-[0.08em] text-[#E1DFDD] transition hover:border-white hover:bg-white hover:text-black"
          >
            <span>01C · Scraper</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </RevealMedia>
  );
}
