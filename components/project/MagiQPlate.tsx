export function MagiQPlate() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#1e2226] p-6 text-white sm:p-8 lg:p-10">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-4 font-mono text-[11px] uppercase tracking-[0.14em] text-white/60">
        <span>01 / MagiQ AI — Sales Intelligence Platform</span>
        <span>SaaS · Production Architecture</span>
      </div>

      <div className="my-auto grid gap-4 py-6 lg:grid-cols-12 lg:items-end lg:gap-6">
        <div className="lg:col-span-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/55">
            Workspace Surface
          </p>
          <p className="mt-2 text-[clamp(22px,2.2vw,30px)] font-medium leading-[1.1] tracking-[-0.025em] text-white">
            ICP discovery, async company enrichment & credit-metered workflows.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2 border-t border-white/15 pt-4 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
          <div className="border border-white/15 bg-white/[0.03] p-3 lg:p-4">
            <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-white/50">
              01A
            </span>
            <span className="mt-2 block text-[14px] font-medium leading-tight text-white">
              Product & UX
            </span>
            <span className="mt-1 block text-[12px] leading-snug text-white/60">
              React + Polling UI
            </span>
          </div>
          <div className="border border-white/15 bg-white/[0.03] p-3 lg:p-4">
            <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-white/50">
              01B
            </span>
            <span className="mt-2 block text-[14px] font-medium leading-tight text-white">
              Stripe Credits
            </span>
            <span className="mt-1 block text-[12px] leading-snug text-white/60">
              Webhook Ledger
            </span>
          </div>
          <div className="border border-white/15 bg-white/[0.03] p-3 lg:p-4">
            <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-white/50">
              01C
            </span>
            <span className="mt-2 block text-[14px] font-medium leading-tight text-white">
              AI Scraper
            </span>
            <span className="mt-1 block text-[12px] leading-snug text-white/60">
              Python + Playwright
            </span>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-white/55">
        <span>React · Node.js · MongoDB · Python · Stripe</span>
        <span>July 2025 – Present</span>
      </div>
    </div>
  );
}
