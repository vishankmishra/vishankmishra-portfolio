export function MagiQPlate() {
  return (
    <div
      role="img"
      aria-label="MagiQ AI sanitized workspace showcase highlighting prospecting filters, guided onboarding, and asynchronous company enrichment"
      className="relative flex h-full w-full min-w-0 flex-col justify-between bg-[#1e2226] p-5 text-white sm:p-7 lg:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-3 font-mono text-[11px] uppercase tracking-[0.12em] text-white/65">
        <span className="truncate">MagiQ AI Workspace</span>
        <span>B2B SaaS · 2025 – Present</span>
      </div>

      <div className="my-auto grid min-w-0 gap-4 py-4">
        <div className="min-w-0">
          <p className="text-[clamp(20px,2.1vw,30px)] leading-[1.12] tracking-[-0.02em] text-white">
            Guided ICP onboarding, Elasticsearch discovery, and credit-aware enrichment flows.
          </p>
        </div>

        <div className="grid min-w-0 grid-cols-1 gap-2.5 sm:grid-cols-3">
          <div className="min-w-0 border border-white/15 bg-white/[0.04] p-3">
            <span className="block truncate text-[14px] text-white">
              Product &amp; UX
            </span>
            <span className="mt-1 block truncate text-[12px] text-white/65">
              Tours, Journey &amp; Admin
            </span>
          </div>
          <div className="min-w-0 border border-white/15 bg-white/[0.04] p-3">
            <span className="block truncate text-[14px] text-white">
              Billing &amp; Credits
            </span>
            <span className="mt-1 block truncate text-[12px] text-white/65">
              Plan UX &amp; Ledger Flows
            </span>
          </div>
          <div className="min-w-0 border border-white/15 bg-white/[0.04] p-3">
            <span className="block truncate text-[14px] text-white">
              AI Research Scraper
            </span>
            <span className="mt-1 block truncate text-[12px] text-white/65">
              Static vs. Playwright
            </span>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-white/60">
        <span className="truncate">React · Next.js · Elasticsearch · Python</span>
        <span>Case Study</span>
      </div>
    </div>
  );
}
