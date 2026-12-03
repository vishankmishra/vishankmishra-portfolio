type MagiQDiagramProps = {
  variant: "overview" | "product-engineering" | "billing" | "research-scraper";
};

const DIAGRAM_COPY: Record<
  MagiQDiagramProps["variant"],
  { title: string; summary: string; nodes: Array<{ code: string; title: string; detail: string }> }
> = {
  overview: {
    title: "Sanitized B2B Sales-Intelligence Workflow",
    summary:
      "High-level product pipeline from ICP definition through account prioritisation, company research, buying-committee discovery, and personalised engagement.",
    nodes: [
      { code: "01", title: "ICP Definition", detail: "Target criteria & segments" },
      { code: "02", title: "Account Discovery", detail: "Multi-filter prospecting" },
      { code: "03", title: "Company Research", detail: "Async enrichment & scraper" },
      { code: "04", title: "Buying Committee", detail: "Decision-maker mapping" },
      { code: "05", title: "Engagement", detail: "Credit-governed outreach" },
    ],
  },
  "product-engineering": {
    title: "Customer-Facing Prospecting & Async Enrichment Flow",
    summary:
      "UI state machine connecting multi-filter prospecting, credit-cost confirmation, background enrichment polling, and guided onboarding states.",
    nodes: [
      { code: "UI", title: "Prospecting Filters", detail: "Multi-criteria query state" },
      { code: "UX", title: "Credit Check", detail: "Pre-action cost & limit prompt" },
      { code: "API", title: "Async Job Trigger", detail: "Queued enrichment request" },
      { code: "POLL", title: "Status Polling", detail: "Queued → Processing → Ready" },
      { code: "VIEW", title: "Company Intelligence", detail: "Structured profile & contacts" },
    ],
  },
  billing: {
    title: "Subscription, Webhook Idempotency & Dual Credit-Pool Flow",
    summary:
      "Stripe checkout triggers signed webhooks verified server-side and deduplicated before updating recurring subscription or persistent add-on credit pools.",
    nodes: [
      { code: "01", title: "Stripe Checkout", detail: "Plan or top-up session" },
      { code: "02", title: "Signed Webhook", detail: "Signature verification" },
      { code: "03", title: "Idempotency Guard", detail: "Event ID deduplication" },
      { code: "04", title: "Credit Pools", detail: "Subscription vs. Add-on" },
      { code: "05", title: "Ledger Deduction", detail: "Expiring pool consumed first" },
    ],
  },
  "research-scraper": {
    title: "Python AI Research Scraper Pipeline",
    summary:
      "Domain probe routes targets between lightweight HTTP extraction and Playwright rendering before HTML cleaning and LLM-assisted schema normalisation.",
    nodes: [
      { code: "01", title: "Domain Probe", detail: "HTTP signal & framework check" },
      { code: "02", title: "Static / Dynamic", detail: "HTTPX/Scrapy or Playwright" },
      { code: "03", title: "HTML Distillation", detail: "High-signal section cleanup" },
      { code: "04", title: "LLM Extraction", detail: "Structured JSON normalisation" },
      { code: "05", title: "Batch Resilience", detail: "Timeouts & error classification" },
    ],
  },
};

export function MagiQDiagram({ variant }: MagiQDiagramProps) {
  const data = DIAGRAM_COPY[variant];

  return (
    <figure className="w-full min-w-0 border border-[var(--rule)] bg-[var(--paper-soft)] p-5 md:p-6">
      <figcaption className="mb-5 flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--rule)]/60 pb-3">
        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--muted)]">
          Architecture Diagram (Sanitized)
        </span>
        <span className="text-sm font-medium text-[var(--ink)]">
          {data.title}
        </span>
      </figcaption>

      <div
        role="img"
        aria-label={`${data.title}: ${data.summary}`}
        className="grid min-w-0 grid-cols-1 gap-2.5 md:grid-cols-5"
      >
        {data.nodes.map((node, idx) => (
          <div
            key={node.code + node.title}
            className="relative flex min-w-0 flex-col justify-between border border-[var(--ink)]/20 bg-[var(--paper)] p-3"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--muted)]">
                {node.code}
              </span>
              {idx < data.nodes.length - 1 && (
                <span
                  aria-hidden="true"
                  className="hidden font-mono text-xs text-[var(--muted)] md:inline"
                >
                  →
                </span>
              )}
            </div>
            <div className="mt-3 min-w-0">
              <p className="text-[13px] font-medium leading-snug text-[var(--ink)] break-words">
                {node.title}
              </p>
              <p className="mt-1 text-[11px] leading-relaxed text-[var(--muted)] break-words">
                {node.detail}
              </p>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-4 text-[11px] leading-relaxed text-[var(--muted)]">
        {data.summary}
      </p>
    </figure>
  );
}
