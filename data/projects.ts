import type { MagiQDeepDiveContent, ProjectContent } from "./types";

export const PROJECTS: ProjectContent[] = [
  {
    slug: "magiq-ai",
    number: "01",
    title: "MagiQ AI",
    homeDisplayLines: ["MAGIQ", "AI"],
    homeSummary:
      "B2B sales-intelligence workspace spanning React workflows and Elasticsearch.",
    subtitle: "B2B AI Sales-Intelligence SaaS Platform",
    summary:
      "Founding-stage engineering across customer-facing React workflows, internal admin and growth dashboards, email verification tooling, and Elasticsearch contacts discovery.",
    category: "professional",
    categoryLabel: "Professional · Founding-Stage Team",
    period: "July 2025 – Present",
    role: "Associate Software Engineer (Founding-Stage Engineering Team · Remote, Singapore)",
    surfaceColor: "#1e2226",
    teamContext:
      "Joined the early-stage engineering team at MagiQ AI days after core service initialization, working alongside the CTO and fellow engineers across web surfaces, product UX, search APIs, and billing workflows.",
    stack: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Redux Toolkit",
      "Node.js",
      "Elasticsearch",
      "MongoDB",
      "Python",
      "Playwright",
      "Sanity CMS",
      "Stripe SDK",
    ],
    attribution: [
      {
        label: "Primary Ownership",
        items: [
          "Internal Next.js + Radix admin dashboard (`admin-dashboard`): user/credit operations, PropelAuth/PostHog migration, and GA4 growth funnel analytics.",
          "Standalone Next.js email-verification frontend & BFF proxy (`email-verification-frontend`) paired with Python worker stabilization.",
          "Progressive onboarding (`FirstSessionModal`), interactive `driver.js` walkthroughs (`GuidedTour` with isolated mock state), and 5-stage `MagiqJourney` bar.",
          "Public marketing platform (`magiqai-landing_page` + Sanity `cms-studio`) and Elasticsearch Contacts Intelligence endpoints (`company-search-service`).",
          "Python AI research scraper architecture (`01C`) documented in owner-authored system specifications (external/confidential repo not present in this workspace).",
        ],
      },
      {
        label: "Substantial Shared Contributions",
        items: [
          "Customer-facing React/TypeScript prospecting workspace, Finder enrichment column drawer UI, My Pipeline, PDF export, and pre-action credit-limit UX (`UsageLimitModal`).",
          "Company intelligence BFF proxy routes (`company-intel-service`: HubSpot proxy, async ICP onboarding, tour persistence) and multi-service Jest unit-test suites.",
          "Customer billing/subscription UI alignment, admin support credit endpoints (`billing-engine`), and `PRD-Pricing-and-Billing-Plan_v3.md`.",
        ],
      },
      {
        label: "Team-Owned Infrastructure",
        items: [
          "Core Stripe webhook/idempotency/dual-pool `billing-engine` backend, multi-provider enrichment waterfall, FastAPI SMTP engine, and FastMCP server architected and maintained by the CTO and backend teammates.",
        ],
      },
    ],
    sections: [
      {
        id: "problem-context",
        heading: "Product Problem & Workflow",
        body: [
          "Lean B2B revenue teams spend substantial manual effort identifying target accounts, researching company context, finding decision-makers, and orchestrating personalized outreach.",
          "MagiQ AI connects these stages in a guided workspace—Ideal Customer Profile (ICP) setup, Elasticsearch account & contact filtering, async enrichment polling, guided first-session onboarding, and subscription credit controls.",
        ],
      },
      {
        id: "sanitized-scope",
        heading: "Public-Safe Scope & Architecture",
        body: [
          "To respect customer privacy and confidentiality, this case study presents sanitized architectural diagrams and verified contribution boundaries rather than internal production credentials, customer records, or private Cloud Run endpoints.",
          "Explore the three deep dives below: Customer-Facing Product & UX (01A), Billing & Credit Architecture (01B), and AI Research Scraper (01C).",
        ],
      },
    ],
    links: [
      {
        label: "MagiQ AI Website",
        href: "https://magiqai.io/",
        external: true,
      },
    ],
    deepDives: [
      {
        slug: "product-engineering",
        code: "01A",
        title: "Product & UX",
        summary:
          "Progressive onboarding, driver.js guided tours, 5-stage journey navigation, async enrichment polling, and usage-limit transparency.",
        role: "Primary ownership of onboarding, tours, admin/growth apps, and shared prospecting frontend",
        stack: [
          "React",
          "Next.js",
          "TypeScript",
          "Redux Toolkit",
          "Tailwind CSS",
          "Elasticsearch",
        ],
      },
      {
        slug: "billing",
        code: "01B",
        title: "Billing & Credits",
        summary:
          "Frontend billing alignment, admin support endpoints, and architectural documentation alongside the team-owned Stripe & dual-pool credit engine.",
        role: "Shared UI/admin/pricing-PRD contribution alongside CTO-owned core billing-engine",
        stack: ["Node.js", "TypeScript", "Express", "MongoDB", "Stripe SDK"],
      },
      {
        slug: "research-scraper",
        code: "01C",
        title: "AI Research Scraper",
        summary:
          "Domain probing, static HTTP vs. Playwright rendering escalation, HTML distillation, and structured LLM normalization per system specifications.",
        role: "Primary ownership per owner-authored system specs (source repo outside local workspace)",
        stack: ["Python", "Playwright", "Scrapy", "BeautifulSoup", "HTTPX"],
      },
    ],
    disclosure: "sanitized",
    verification: "verified",
  },
  {
    slug: "live-code-interviewer",
    number: "02",
    title: "ScryptSync",
    shortTitle: "ScryptSync",
    homeDisplayLines: ["SCRYPT", "SYNC"],
    homeSummary:
      "Collaborative coding interviews with synced editing and live execution.",
    subtitle: "Real-Time Collaborative Technical Interview Platform",
    summary:
      "Academic final-year collaborative platform pairing synchronized browser editing, sandboxed multi-language execution, and session persistence.",
    category: "academic",
    categoryLabel: "Academic · Final-Year Project & JETIR Publication",
    period: "2024 – 2025",
    role: "Co-Creator & Contributor (with Neel Doshi, Deep Jethwa, and Vedant Vankhede; guided by Dr. Jitendra Saturwar)",
    surfaceColor: "#535e5a",
    teamContext:
      "Final-year Computer Engineering project at Universal College of Engineering, published as a co-authored paper in JETIR (Vol. 12, Issue 4, April 2025). The GitHub repository uses the name pct-live-code-interviewer while the presentation poster and publication title the platform ScryptSync.",
    stack: [
      "React",
      "TypeScript",
      "Monaco Editor",
      "Yjs",
      "Firebase / Firestore",
      "Piston API",
    ],
    heroAsset: {
      src: "/assets/live-code-interviewer/SCRYPTSYNC_TEAM_POSTER_PRESENTATION_2025-04.png",
      alt: "Project team standing beside the ScryptSync real-time collaborative coding poster and holding bound project reports.",
      width: 2048,
      height: 1535,
      caption:
        "Project presentation poster for ScryptSync: Real time collaborative coding (April 2025).",
    },
    attribution: [
      {
        label: "Project Naming & Verification",
        items: [
          "Published academic paper (JETIR Vol. 12, Issue 4, April 2025) and presentation poster use the name ScryptSync.",
          "Source repository hosted at github.com/vishankmishra/pct-live-code-interviewer (only poster- and JETIR-verified stack items are listed).",
        ],
      },
      {
        label: "Documented Architecture & Features",
        items: [
          "Shared collaborative coding workspace anchored around Monaco Editor and Yjs CRDT state synchronization.",
          "Sandboxed multi-language code execution (JavaScript, Python, Java, C#, PHP) via Piston API.",
          "Private room links, saved interview snapshots, and session persistence backed by Firebase / Firestore.",
        ],
      },
    ],
    sections: [
      {
        id: "problem",
        heading: "Problem & Motivation",
        body: [
          "Conventional coding interviews often fragment the editor, execution environment, and interviewer notes across disconnected browser tabs.",
          "ScryptSync brings collaborative editing, multi-language code evaluation, and saved session records into one browser workflow.",
        ],
      },
      {
        id: "implementation",
        heading: "Documented Architecture & Capabilities",
        body: [
          "The browser workspace combines Monaco Editor with Yjs CRDT synchronization so candidates and reviewers can inspect edits concurrently.",
          "Code submissions execute through the Piston API sandbox across five supported languages while Firebase Firestore maintains room snapshots.",
        ],
        bullets: [
          "Synchronized collaborative editing powered by Monaco Editor + Yjs.",
          "Sandboxed multi-language execution (JavaScript, Python, Java, C#, PHP) via Piston API.",
          "Session-based room links and persisted interview state in Firestore.",
          "Published co-authored paper in JETIR (JETIR2504985).",
        ],
      },
      {
        id: "attribution-note",
        heading: "Collaborative Authorship",
        body: [
          "ScryptSync was built collaboratively by Neel Doshi, Deep Jethwa, Vedant Vankhede, and Vishank Mishra under Dr. Jitendra Saturwar. Only features verifiable from the presentation poster, published JETIR record, and approved project dossier are presented here.",
        ],
      },
    ],
    links: [
      {
        label: "GitHub Repository",
        href: "https://github.com/vishankmishra/pct-live-code-interviewer",
        external: true,
      },
      {
        label: "JETIR Paper (PDF)",
        href: "https://www.jetir.org/papers/JETIR2504985.pdf",
        external: true,
      },
      {
        label: "JETIR Official Record",
        href: "https://www.jetir.org/view?paper=JETIR2504985",
        external: true,
      },
    ],
    disclosure: "public",
    verification: "verified",
  },
  {
    slug: "sansthaein-samvidhan",
    number: "03",
    title: "Sansthaein & Samvidhan",
    homeDisplayLines: ["SANSTH", "AEIN"],
    homeSummary:
      "Constitutional literacy RPG led for the SIH 2024 national finale.",
    subtitle: "Educational RPG for Constitutional Literacy — SIH 2024 Grand Finale",
    summary:
      "Educational role-playing game built as Team Lead of Team Byte_Benders for Smart India Hackathon 2024 (SIH1699, Ministry of Law & Justice).",
    category: "academic",
    categoryLabel: "Hackathon · SIH 2024 National Finalist",
    period: "December 2024",
    role: "Team Lead — Six-member Team Byte_Benders (11–12 Dec 2024 Grand Finale)",
    surfaceColor: "#5c5151",
    teamContext:
      "Led Team Byte_Benders (Vishank Mishra, Lee Henriques, Yash Ganar, Priti Singh, Sudheesh Shetty, Harish Nadar) representing Universal College of Engineering at the Smart India Hackathon 2024 Software Edition Grand Finale.",
    stack: ["Godot", "GDScript", "Python", "Flask", "MongoDB", "Figma"],
    heroAsset: {
      src: "/assets/sansthaein-samvidhan/SIH2024_TEAM_PHOTO_2024-12.jpg",
      alt: "Six members of Team Byte_Benders seated at their workstation during the Smart India Hackathon 2024 Grand Finale.",
      width: 1080,
      height: 1080,
      caption: "Team Byte_Benders during the Smart India Hackathon 2024 Grand Finale.",
    },
    secondaryAsset: {
      src: "/assets/sansthaein-samvidhan/SIH2024_TEAM_BANNER_GRANDFINALE_2024-12.jpg",
      alt: "Smart India Hackathon 2024 Grand Finale banner for Team Byte_Benders, Problem Statement SIH1699, Ministry of Law and Justice, December 11–12, 2024.",
      width: 1536,
      height: 2048,
      caption:
        "Official Grand Finale event banner confirming Problem Statement SIH1699, Ministry of Law & Justice, and Team Byte_Benders.",
    },
    attribution: [
      {
        label: "Verified Competition Details",
        items: [
          "Smart India Hackathon 2024 — Software Edition Grand Finale (11–12 December 2024).",
          "Problem Statement SIH1699 — Ministry of Law & Justice.",
          "Team Byte_Benders (6 members), Universal College of Engineering; Vishank Mishra as Team Lead.",
        ],
      },
      {
        label: "Leadership & System Stack",
        items: [
          "Interactive RPG mechanics built with Godot and GDScript paired with a Python / Flask + MongoDB persistence layer.",
          "Led game scenario structure, backend integration alongside teammates, and jury pitch delivery.",
        ],
      },
    ],
    sections: [
      {
        id: "problem",
        heading: "Problem Statement (SIH1699)",
        body: [
          "Constitutional principles are frequently introduced through dense statutory prose that fails to engage school and college learners.",
          "Under Problem Statement SIH1699 for the Ministry of Law & Justice, Team Byte_Benders designed an RPG where learners navigate constitutional duties and institutional trade-offs.",
        ],
      },
      {
        id: "approach",
        heading: "Game Architecture & Execution",
        body: [
          "Built around Godot + GDScript story quests connected to a Python Flask and MongoDB progression API so learner milestones persist across modules.",
          "Coordinated the six-person build split across narrative design, Godot scenes, Flask persistence, and live finale evaluation.",
        ],
      },
    ],
    links: [],
    disclosure: "public",
    verification: "verified",
  },
];

export const MAGIQ_DEEP_DIVES: MagiQDeepDiveContent[] = [
  {
    slug: "product-engineering",
    code: "01A",
    title: "Product & UX",
    subtitle:
      "Customer-facing SaaS workflows, progressive onboarding, interactive guided tours, admin/verification tooling, and async enrichment UX.",
    period: "July 2025 – Present",
    role: "Primary ownership of onboarding, tours, admin-dashboard, email-verification-frontend, landing/CMS & Contacts API + substantial shared frontend-service work",
    surfaceColor: "#2e3538",
    stack: [
      "React",
      "Next.js",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Redux Toolkit",
      "Elasticsearch",
    ],
    diagramId: "product-engineering",
    attribution: [
      {
        label: "Primary Ownership",
        items: [
          "First-session progressive onboarding (`FirstSessionModal` + `OnboardingChecklistWidget`), `driver.js` `GuidedTour` injecting isolated mock data via `tourSlice`, and 5-stage `MagiqJourney` bar.",
          "Internal Next.js 16 + Radix `admin-dashboard` (credit admin, PropelAuth/PostHog, GA4 funnel) and `email-verification-frontend` Next.js BFF.",
          "Public `magiqai-landing_page` + Sanity `cms-studio` growth stack and `company-search-service` Elasticsearch Contacts endpoints.",
        ],
      },
      {
        label: "Shared Frontend & UX Collaboration",
        items: [
          "ProspectorFinder multi-filter UI, dynamic Finder enrichment drawer (`EnrichmentDrawer`), `ResearchPreviewPage` design-system overhaul, pre-action credit cost copy, WPS circular gauges, and PDF export.",
          "Pre-action `402/403` `UsageLimitModal` interceptor wired to monotonic `usageVersion` state.",
        ],
      },
    ],
    sections: [
      {
        id: "onboarding-tours",
        heading: "Eliminating Cold-Start Drop-Off on Complex B2B Data",
        body: [
          "First-time users opening a B2B intelligence platform encounter dense filters, empty tables, and unclear credit costs. I built progressive onboarding (`FirstSessionModal` routing criteria into async ICP generation) alongside a `driver.js` `GuidedTour` backed by a temporary Redux mock-state slice that cleans up automatically on exit.",
          "To orient ongoing sessions across the full GTM funnel, `MagiqJourney` maps routes prefix-first across five workflow stages and auto-collapses secondary sidebar navigation.",
        ],
      },
      {
        id: "async-polling",
        heading: "Elasticsearch Search & Asynchronous Enrichment Polling",
        body: [
          "`ProspectorFinder` combines multi-select facets synced to Elasticsearch 9 (`FinderService` + my `ContactsService` decision-maker APIs). Enriching an account calls `POST /enrich-company`, branching cleanly across immediate, cached, existing, or newly queued backend jobs.",
          "Frontend polling hooks (`useDecisionMakersPoll`) track 10-second job updates until decision-makers resolve—surfacing explicit status states and `UsageLimitModal` credit feedback prior to costly triggers.",
        ],
      },
      {
        id: "adjacent-apps",
        heading: "Adjacent Next.js Product Surfaces",
        body: [
          "Beyond the main SPA, I initialized and built the Next.js 16 `admin-dashboard` (users/credits admin & GA4 growth funnel analytics), the `email-verification-frontend` BFF for single and bulk CSV verification, and co-led SEO/conversion architecture in `magiqai-landing_page` with Sanity CMS.",
        ],
      },
    ],
    disclosure: "sanitized",
    verification: "verified",
  },
  {
    slug: "billing",
    code: "01B",
    title: "Billing & Credits",
    subtitle:
      "Frontend subscription & credit UX, admin support endpoints, and architecture study of Stripe webhooks, idempotency guards & dual pools.",
    period: "July 2025 – Present",
    role: "Shared UI/admin/pricing-PRD contribution alongside CTO-owned core billing-engine infrastructure",
    surfaceColor: "#3b3734",
    stack: ["Node.js", "TypeScript", "Express", "MongoDB", "Stripe SDK", "React"],
    diagramId: "billing",
    attribution: [
      {
        label: "Vishank's Contributions",
        items: [
          "Frontend subscription, plan comparison, billing history, and `UsageLimitModal` / pre-action credit cost clarity UI updates (`frontend-service`).",
          "Admin support credit endpoints commit (`billing-engine` `adminController.ts`, `creditsController.ts`) and authoring `PRD-Pricing-and-Billing-Plan_v3.md`.",
        ],
      },
      {
        label: "Team-Owned Core Engine (Nilesh Kanawade)",
        items: [
          "Core `billing-engine` architecture—Stripe Checkout session orchestration, raw-body webhook signature verification, multi-layer idempotency guards, atomic `$expr` dual-pool ledgering, and v3 feature quotas—was built by the CTO; documented here from read-only repository inspection without overclaiming authorship.",
        ],
      },
    ],
    sections: [
      {
        id: "why-credits",
        heading: "Subscription Allowances Paired With Persistent Add-On Credits",
        body: [
          "AI company research and enrichment carry variable per-call compute costs. MagiQ AI separates expiring monthly/annual subscription credits (`creditBalance`) from purchased top-up packs (`addonCreditBalance`), while tracking reserved credits on active in-flight holds (`reservedCredits`).",
        ],
      },
      {
        id: "webhooks-idempotency",
        heading: "Webhook Verification & Multi-Layer Idempotency Guard",
        body: [
          "To prevent duplicate credit grants during webhook retries, `/webhooks/stripe` mounts raw JSON buffering before body parsing for byte-exact `stripe.webhooks.constructEvent` validation, while payment webhooks verify HMAC-SHA256 signatures with `crypto.timingSafeEqual`.",
          "Processed webhook records, deterministic `boost:<sessionId>` keys, atomic `$setOnInsert` upserts, and unique `CreditHold.idempotencyKey` constraints enforce safe replay handling across retries.",
        ],
      },
      {
        id: "credit-pools",
        heading: "Waterfall Deduction Order & Pre-Action UX Clarity",
        body: [
          "Inside MongoDB transactions guarded by an `$expr` available-credit constraint (`reservedCredits + credits <= creditBalance + addonCreditBalance`), deductions consume expiring subscription `creditBalance` first and persistent `addonCreditBalance` second—backed on the frontend by pre-action credit labels and contextual HTTP `402/403` limit modals.",
        ],
      },
    ],
    disclosure: "sanitized",
    verification: "verified",
  },
  {
    slug: "research-scraper",
    code: "01C",
    title: "AI Research Scraper",
    subtitle:
      "Hybrid static-HTTP and Playwright web extraction pipeline normalizing messy B2B company sites into structured JSON.",
    period: "July 2025 – Present",
    role: "Primary ownership per owner-authored system specifications (external/confidential repo not present in this local workspace)",
    surfaceColor: "#283630",
    stack: ["Python", "Playwright", "Scrapy", "BeautifulSoup", "HTTPX"],
    diagramId: "research-scraper",
    attribution: [
      {
        label: "Specification-Sourced Scope (01C)",
        items: [
          "Designed and owned the standalone Python AI research scraper (`company-info-scraper`) documented in internal system specs: domain signal checks, lightweight `HTTPX`/`Scrapy` extraction with `Playwright` escalation for JS-heavy SPAs, HTML distillation, and structured LLM schema normalization.",
          "Boundary Note: Because `company-info-scraper` resides outside this local workspace, module-level details below follow owner-authored architectural specs rather than local line-by-line inspection (separately from `company-intel-service`'s team-owned Node research services).",
        ],
      },
    ],
    sections: [
      {
        id: "problem",
        heading: "Handling Heterogeneous B2B Websites Efficiently",
        body: [
          "Prospected company domains span lightweight static HTML sites and script-heavy client-rendered SPAs. Booting a headless browser unconditionally wastes memory and latency, while HTTP-only requests miss hydrated product copy.",
        ],
      },
      {
        id: "routing",
        heading: "Static vs. Dynamic Routing & HTML Distillation",
        body: [
          "Domains are probed first using lightweight HTTP requests (`HTTPX` / `Scrapy`) to evaluate content density, framework markers, and status health—escalating to headless `Playwright` rendering only when client execution is required.",
          "Captured markup is cleaned via BeautifulSoup/HTML distillation across high-signal routes (company overview, products, pricing) before passing concise payloads into strict JSON schema LLM normalization.",
        ],
      },
      {
        id: "concurrency-resilience",
        heading: "Bounded Concurrency & Failure Classification",
        body: [
          "Batch jobs coordinate worker pools with explicit timeouts and structured error taxonomies (DNS/TLS issues, anti-bot challenges, empty payloads) so an unreachable company domain isolates cleanly without stalling batch throughput.",
        ],
      },
    ],
    disclosure: "sanitized",
    verification: "verified",
  },
];

export function getProjectBySlug(slug: string): ProjectContent | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getMagiQDeepDiveBySlug(
  slug: string
): MagiQDeepDiveContent | undefined {
  return MAGIQ_DEEP_DIVES.find((d) => d.slug === slug);
}
