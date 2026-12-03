type MagiQDiagramProps = {
  variant: "overview" | "product-engineering" | "billing" | "research-scraper";
};

type DiagramLane = {
  stage: string;
  heading: string;
  ownership: "Primary" | "Shared" | "Team Engine" | "Spec-Sourced";
  nodes: Array<{ label: string; detail: string }>;
};

const DIAGRAM_DATA: Record<
  MagiQDiagramProps["variant"],
  {
    title: string;
    subtitle: string;
    lanes: DiagramLane[];
    footnote: string;
  }
> = {
  overview: {
    title: "Sanitized MagiQ AI Multi-Surface & GTM Platform Topology",
    subtitle:
      "How Vishank's primary Next.js/React surfaces connect into Elasticsearch discovery, async enrichment, and team-owned backend services.",
    lanes: [
      {
        stage: "Surface 01 · Acquisition & Ops",
        heading: "Web & Internal Tooling",
        ownership: "Primary",
        nodes: [
          {
            label: "Landing + Sanity CMS",
            detail: "Country-slug SEO pages, LiveWorkflowCanvas & pricing UI",
          },
          {
            label: "Next.js 16 Admin Dashboard",
            detail: "Credit support, PropelAuth/PostHog & GA4 Growth Funnel",
          },
        ],
      },
      {
        stage: "Surface 02 · Customer App",
        heading: "Onboarding & Discovery UX",
        ownership: "Primary",
        nodes: [
          {
            label: "FirstSession & GuidedTour",
            detail: "driver.js mock state + 5-stage MagiqJourney shell",
          },
          {
            label: "Email Verification BFF",
            detail: "Single & bulk CSV verification UI + proxy routes",
          },
        ],
      },
      {
        stage: "Surface 03 · Data & Enrich",
        heading: "Search & Async State",
        ownership: "Shared",
        nodes: [
          {
            label: "Contacts API (ES9)",
            detail: "Domain/slug contacts matching + async enrichment polling",
          },
          {
            label: "Pre-Action Usage Limits",
            detail: "402/403 UsageLimitModal + WPS circular SVG gauges",
          },
        ],
      },
    ],
    footnote:
      "Core multi-service orchestration, billing-engine webhooks/pools, and backend enrichment workers are maintained by the CTO and backend team.",
  },
  "product-engineering": {
    title: "Prospecting, Async Enrichment & Guided Tour State Machine",
    subtitle:
      "Verified frontend-service and company-search-service flow from query filters to 10-second polling and 402/403 quota handling.",
    lanes: [
      {
        stage: "01 · Search & Tour",
        heading: "Workspace Entry",
        ownership: "Primary",
        nodes: [
          {
            label: "GuidedTour (driver.js)",
            detail: "Injects temporary dummy records on /today; purges on exit",
          },
          {
            label: "Prospector + Contacts API",
            detail: "Facet filters + Elasticsearch contacts & company lookup",
          },
        ],
      },
      {
        stage: "02 · Job Branching",
        heading: "POST /enrich-company",
        ownership: "Shared",
        nodes: [
          {
            label: "Fast 10s Timeout Gate",
            detail: "Branches: immediate_data | cached_data | existing | new_job",
          },
          {
            label: "10s Decision-Makers Poll",
            detail: "useDecisionMakersPoll tracks batch status until completed",
          },
        ],
      },
      {
        stage: "03 · Credit Guard",
        heading: "Monotonic Usage Feedback",
        ownership: "Primary",
        nodes: [
          {
            label: "UsageMenu + usageVersion",
            detail: "Translates raw credits into live per-feature remaining counts",
          },
          {
            label: "402 / 403 Modal Interceptor",
            detail: "Surfaces required credits, reset window & upgrade CTA before waste",
          },
        ],
      },
    ],
    footnote:
      "Companion standalone Next.js apps: admin-dashboard (user/credit support & GA4 funnel) and email-verification-frontend.",
  },
  billing: {
    title: "Subscription Checkout, Webhook Idempotency & Credit Waterfall",
    subtitle:
      "Architecture inspected read-only in billing-engine (built by CTO Nilesh; Vishank contributed billing UI alignment, admin support endpoints & pricing PRD).",
    lanes: [
      {
        stage: "01 · Checkout & Raw Body",
        heading: "Signed Stripe Ingress",
        ownership: "Team Engine",
        nodes: [
          {
            label: "Subscription Checkout",
            detail: "Attaches accountUserId, tier, interval & creditsPerPeriod metadata",
          },
          {
            label: "express.raw + Timing-Safe",
            detail: "Preserves req.rawBody for constructEvent & HMAC verification",
          },
        ],
      },
      {
        stage: "02 · Replay Protection",
        heading: "4-Layer Idempotency Guard",
        ownership: "Team Engine",
        nodes: [
          {
            label: "Processed Event + Atomic Upsert",
            detail: "Webhook lookup + $setOnInsert dedup + deterministic boost:<id> keys",
          },
          {
            label: "CreditHold 11000 Guard",
            detail: "Unique CreditHold.idempotencyKey prevents double-charge holds",
          },
        ],
      },
      {
        stage: "03 · Ledger & UI",
        heading: "Dual Pool Waterfall",
        ownership: "Shared",
        nodes: [
          {
            label: "$expr Atomic Deduction",
            detail: "Consumes expiring creditBalance FIRST, addonCreditBalance SECOND",
          },
          {
            label: "Billing UI + Admin Endpoints",
            detail: "Vishank: billing history/subscription UI, adminController.ts & v3 PRD",
          },
        ],
      },
    ],
    footnote:
      "Core billing-engine commits are team/CTO-owned; shown strictly to document verified system boundaries.",
  },
  "research-scraper": {
    title: "Python AI Research Scraper Pipeline (Spec-Sourced)",
    subtitle:
      "Hybrid static HTTP and Playwright rendering architecture per internal system specifications (external repo absent from local workspace).",
    lanes: [
      {
        stage: "01 · Domain Triage",
        heading: "Lightweight Signal Probe",
        ownership: "Spec-Sourced",
        nodes: [
          {
            label: "HTTPX / Status Check",
            detail: "Probes reachability, response headers & framework hydration markers",
          },
          {
            label: "Static vs. Dynamic Router",
            detail: "Routes static HTML via Scrapy; escalates SPAs to Playwright only when needed",
          },
        ],
      },
      {
        stage: "02 · Cleaning",
        heading: "HTML Signal Distillation",
        ownership: "Spec-Sourced",
        nodes: [
          {
            label: "BeautifulSoup Reduction",
            detail: "Strips nav/footer chrome; extracts product, pricing & leadership routes",
          },
          {
            label: "Payload Normalization",
            detail: "Compresses unstructured DOM slices into token-bounded inputs",
          },
        ],
      },
      {
        stage: "03 · Extraction & Faults",
        heading: "Schema JSON & Pools",
        ownership: "Spec-Sourced",
        nodes: [
          {
            label: "Structured LLM Extraction",
            detail: "Validates typed company profiles with retry on schema mismatch",
          },
          {
            label: "Bounded Worker Concurrency",
            detail: "Isolates DNS/TLS timeouts & anti-bot walls per domain without batch stall",
          },
        ],
      },
    ],
    footnote:
      "Repo company-info-scraper is outside this workspace; flow strictly reflects available owner-authored specifications.",
  },
};

export function MagiQDiagram({ variant }: MagiQDiagramProps) {
  const data = DIAGRAM_DATA[variant];

  return (
    <figure className="w-full min-w-0 border border-white/20 bg-black/30 p-4 text-white sm:p-5">
      <figcaption className="border-b border-white/15 pb-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/60">
            Architecture Schematic (Sanitized)
          </span>
          <span className="text-[14px] text-white">{data.title}</span>
        </div>
        <p className="mt-1 text-[12px] leading-snug text-white/70">
          {data.subtitle}
        </p>
      </figcaption>

      <div
        role="img"
        aria-label={`${data.title}: ${data.subtitle}`}
        className="mt-4 grid min-w-0 grid-cols-1 gap-3 md:grid-cols-3"
      >
        {data.lanes.map((lane) => (
          <div
            key={lane.stage}
            className="flex min-w-0 flex-col justify-between border border-white/15 bg-white/[0.03] p-3"
          >
            <div>
              <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-white/55">
                <span className="truncate">{lane.stage}</span>
                <span className="shrink-0 border border-white/25 px-1.5 py-0.5 text-[9px] text-white/80">
                  {lane.ownership}
                </span>
              </div>
              <p className="mt-1.5 text-[14px] text-white">{lane.heading}</p>
            </div>

            <div className="mt-3 space-y-2">
              {lane.nodes.map((node) => (
                <div
                  key={node.label}
                  className="border-l-2 border-white/35 bg-black/30 px-2.5 py-2"
                >
                  <p className="text-[12px] leading-snug text-white">
                    {node.label}
                  </p>
                  <p className="mt-0.5 text-[11px] leading-snug text-white/70">
                    {node.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <p className="mt-3 border-t border-white/15 pt-2.5 font-mono text-[10px] leading-relaxed text-white/60">
        {data.footnote}
      </p>
    </figure>
  );
}
