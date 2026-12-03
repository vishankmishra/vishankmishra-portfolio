import type { MagiQDeepDiveContent, ProjectContent } from "./types";

export const PROJECTS: ProjectContent[] = [
  {
    slug: "magiq-ai",
    number: "01",
    title: "MagiQ AI",
    subtitle: "B2B AI Sales-Intelligence SaaS Platform",
    summary:
      "End-to-end product engineering, Python research scraping, and subscription/credit architecture for a lean B2B sales-intelligence platform.",
    category: "professional",
    categoryLabel: "Professional · Associate Software Engineer",
    period: "July 2025 – Present",
    role: "Associate Software Engineer — Primary & shared contributions across frontend, Python scraping, billing, and product UX",
    surfaceColor: "#1e2226",
    teamContext:
      "Early-stage startup engineering team at MagiQ AI Pte. Ltd. Worked alongside founders and fellow engineers across frontend, backend services, and AI pipelines.",
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Redux Toolkit",
      "Node.js",
      "Express",
      "MongoDB",
      "Python",
      "Playwright",
      "Scrapy",
      "Stripe SDK",
    ],
    attribution: [
      {
        label: "Primary Ownership Areas",
        items: [
          "Python-based AI research scraper for domain detection, static/dynamic extraction, and LLM-assisted structuring.",
          "Onboarding and product UX improvements (guided tours, usage-cost clarity, insufficient-credit handling, responsive fixes).",
          "End-to-end product QA investigations, journey testing, and bug reproduction.",
        ],
      },
      {
        label: "Substantial Shared Contributions",
        items: [
          "Customer-facing React/TypeScript application (prospecting filters, company detail views, async enrichment polling).",
          "Billing and credit architecture (Stripe checkout, webhook verification, idempotent processing, credit pools).",
          "UI/UX design-system specification and documentation.",
        ],
      },
      {
        label: "Team-Owned / Adjacent Systems",
        items: [
          "Core multi-service backend infrastructure, company intelligence aggregation, and production cloud orchestration.",
        ],
      },
    ],
    sections: [
      {
        id: "problem-context",
        heading: "Product Problem & Workflow",
        body: [
          "Lean B2B revenue teams spend significant manual effort identifying right-fit accounts, researching company context, finding decision-makers, and tailoring outreach.",
          "MagiQ AI structures this into a single guided workflow: Ideal Customer Profile (ICP) definition → account prioritisation → company research → buying-committee discovery → personalised engagement, governed by subscription plans and credit usage.",
        ],
      },
      {
        id: "sanitized-scope",
        heading: "Public-Safe Case Study Scope",
        body: [
          "To respect company confidentiality, this case study uses freshly drawn high-level architecture diagrams and sanitized descriptions of system patterns rather than internal screenshots, proprietary code, or customer data.",
          "Three technical deep dives below examine the customer-facing product engineering, the billing and credit architecture, and the Python AI research scraper.",
        ],
      },
    ],
    deepDives: [
      {
        slug: "product-engineering",
        code: "01A",
        title: "Customer-Facing Application & Product Engineering",
        summary:
          "Multi-filter prospecting, company intelligence views, async enrichment polling, and guided onboarding UX.",
        role: "Substantial shared frontend contribution + primary ownership of onboarding & UX refinements",
        stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Redux Toolkit"],
      },
      {
        slug: "billing",
        code: "01B",
        title: "Billing, Subscriptions & Credit Architecture",
        summary:
          "Stripe checkout lifecycle, verified webhook processing, idempotent event handling, and subscription vs. add-on credit pools.",
        role: "Substantial shared contribution alongside backend team",
        stack: ["Node.js", "TypeScript", "Express", "MongoDB", "Stripe SDK"],
      },
      {
        slug: "research-scraper",
        code: "01C",
        title: "Python-Based AI Research Scraper",
        summary:
          "Domain detection, static vs. dynamic browser scraping, concurrent batching, and LLM-assisted structured extraction.",
        role: "Primary ownership",
        stack: ["Python", "Playwright", "Scrapy", "BeautifulSoup", "HTTPX"],
      },
    ],
    links: [
      {
        label: "MagiQ AI Website",
        href: "https://magiqai.io/",
        external: true,
      },
    ],
    disclosure: "sanitized",
    verification: "verified",
  },
  {
    slug: "live-code-interviewer",
    number: "02",
    title: "ScryptSync: Live Code Interviewer",
    shortTitle: "ScryptSync / Live Code Interviewer",
    subtitle: "Real-Time Collaborative Technical Interview Platform",
    summary:
      "A collaborative academic platform combining a synchronized code editor, multi-language execution, session persistence, and post-interview reporting.",
    category: "academic",
    categoryLabel: "Academic · Final-Year Project & JETIR Publication",
    period: "2024 – 2025",
    role: "Co-Creator & Lead Contributor (with Neel Doshi, Deep Jethwa, and Vedant Vankhede; guided by Dr. Jitendra Saturwar)",
    surfaceColor: "#535e5a",
    teamContext:
      "Final-year Computer Engineering project at Universal College of Engineering, published as a co-authored paper in JETIR (Vol. 12, Issue 4, April 2025). The GitHub repository uses the name pct-live-code-interviewer while the academic poster and paper title the system ScryptSync.",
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
        label: "Project Naming & Context",
        items: [
          "Academic paper and presentation poster refer to the platform as ScryptSync (JETIR Vol. 12, Issue 4, April 2025).",
          "The public source repository is hosted at github.com/vishankmishra/pct-live-code-interviewer.",
        ],
      },
      {
        label: "Observed Architecture & Features (Poster & Approved Dossier)",
        items: [
          "Synchronized collaborative code editor built around Monaco Editor and CRDT state sync (Yjs).",
          "Sandboxed multi-language code execution supporting JavaScript, Python, Java, C#, and PHP via Piston API.",
          "Session-based private rooms, live code saving / Firestore persistence, and admin room controls.",
          "Integrated virtual communication / video & screen sharing shown on the presentation poster.",
        ],
      },
    ],
    sections: [
      {
        id: "problem",
        heading: "Problem & Motivation",
        body: [
          "Standard coding assessment tools often separate the code editor from live execution, session persistence, and interviewer-candidate communication.",
          "ScryptSync was designed to bring real-time collaborative editing, multi-language execution, and structured session capture into a single browser-based interview room.",
        ],
      },
      {
        id: "implementation",
        heading: "Architecture & Key Capabilities",
        body: [
          "The frontend pairs Monaco Editor with Yjs CRDT synchronization so multiple participants can edit concurrently without manual locking.",
          "Code execution requests are dispatched to the Piston API sandbox to run user code safely across multiple languages, while Firestore handles session snapshots and room state.",
        ],
        bullets: [
          "Synchronized multi-cursor editing in Monaco Editor.",
          "Multi-language execution (JavaScript, Python, Java, C#, PHP).",
          "Live code saving and session-based private room links.",
          "Co-authored research publication in JETIR (JETIR2504985).",
        ],
      },
      {
        id: "attribution-note",
        heading: "Collaborative Authorship & Verification Note",
        body: [
          "ScryptSync was built by a four-student team (Neel Doshi, Deep Jethwa, Vedant Vankhede, and Vishank Mishra) under Dr. Jitendra Saturwar. The stack and feature summary above reflects the verified presentation poster, published JETIR record, and approved dossier.",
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
    subtitle: "Educational RPG for Constitutional Literacy — SIH 2024 Grand Finale",
    summary:
      "An educational role-playing game built for Smart India Hackathon 2024 (SIH1699, Ministry of Law & Justice) to make constitutional concepts approachable for young learners.",
    category: "academic",
    categoryLabel: "Competition · Smart India Hackathon 2024 National Finalist",
    period: "December 2024 (Grand Finale: 11–12 Dec 2024)",
    role: "Team Lead — Six-member Team Byte_Benders",
    surfaceColor: "#5c5151",
    teamContext:
      "Led Team Byte_Benders (Vishank Mishra, Lee Henriques, Yash Ganar, Priti Singh, Sudheesh Shetty, Harish Nadar) representing Universal College of Engineering at the Smart India Hackathon 2024 Software Edition Grand Finale.",
    stack: ["Godot", "GDScript", "Python", "Flask", "MongoDB", "Figma"],
    heroAsset: {
      src: "/assets/sansthaein-samvidhan/SIH2024_TEAM_PHOTO_2024-12.jpg",
      alt: "Six members of Team Byte_Benders seated at their workstation during the Smart India Hackathon 2024 Grand Finale.",
      width: 1080,
      height: 1080,
      caption:
        "Team Byte_Benders at the Smart India Hackathon 2024 Grand Finale.",
    },
    secondaryAsset: {
      src: "/assets/sansthaein-samvidhan/SIH2024_TEAM_BANNER_GRANDFINALE_2024-12.jpg",
      alt: "Smart India Hackathon 2024 Grand Finale banner for Team Byte_Benders, Problem Statement SIH1699, Ministry of Law and Justice, December 11–12, 2024.",
      width: 1536,
      height: 2048,
      caption:
        "Official Grand Finale event banner confirming PS ID SIH1699, Ministry of Law and Justice, and Team Byte_Benders.",
    },
    attribution: [
      {
        label: "Verified Event & Team Details",
        items: [
          "Competition: Smart India Hackathon 2024 — Software Edition Grand Finale (11–12 December 2024).",
          "Problem Statement: SIH1699 — Ministry of Law & Justice.",
          "Team: Byte_Benders (6 members), Universal College of Engineering; Vishank Mishra as Team Lead.",
        ],
      },
      {
        label: "Leadership & Technical Contributions",
        items: [
          "Game design and product framing to translate constitutional articles into interactive RPG scenarios.",
          "Technical implementation including backend/database integration alongside teammates.",
          "Team coordination, milestone planning, pitching, and Grand Finale presentation delivery.",
        ],
      },
    ],
    sections: [
      {
        id: "problem",
        heading: "Problem Statement (SIH1699)",
        body: [
          "Constitutional literacy is often presented through dense legal text that fails to engage school and college learners.",
          "Under Problem Statement SIH1699 for the Ministry of Law & Justice, Team Byte_Benders designed Sansthaein & Samvidhan—an interactive role-playing game where players navigate civic dilemmas and institutional mechanics.",
        ],
      },
      {
        id: "approach",
        heading: "Approach & Execution",
        body: [
          "As Team Lead of a six-person multidisciplinary team, I coordinated game design, backend persistence, and competition readiness from initial selection through the 36-hour Grand Finale.",
          "Rather than building a static quiz app, we structured narrative quests backed by a lightweight Flask/MongoDB API to track learner progression and scenario outcomes.",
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
    title: "Customer-Facing Application & Product Engineering",
    subtitle:
      "Multi-filter B2B prospecting, company intelligence views, asynchronous enrichment UX, and guided onboarding.",
    period: "2025 – 2026",
    role: "Substantial shared frontend contribution; primary ownership of onboarding & product UX improvements",
    surfaceColor: "#2e3538",
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Redux Toolkit",
      "React Router",
    ],
    diagramId: "product-engineering",
    attribution: [
      {
        label: "Implemented / Owned by Vishank",
        items: [
          "Guided onboarding flows, contextual product tours, and navigation clarity improvements.",
          "Usage-cost messaging and insufficient-credit UX states so users understand credit impact before triggering actions.",
          "Responsive layout fixes and end-to-end QA reproduction of edge-case UI bugs.",
        ],
      },
      {
        label: "Collaboratively Built",
        items: [
          "Multi-filter company prospecting and discovery views.",
          "Company detail and intelligence dashboards with asynchronous enrichment status polling.",
          "Subscription and payment UI connected to backend checkout flows.",
        ],
      },
      {
        label: "Team-Owned Adjacent Systems",
        items: [
          "Authentication provider configuration, backend enrichment workers, and analytics pipeline.",
        ],
      },
    ],
    sections: [
      {
        id: "ux-challenge",
        heading: "The Product & UX Challenge",
        body: [
          "B2B sales-intelligence tools combine dense data tables, multi-criteria filtering, and asynchronous background jobs (company enrichment and contact discovery). Without clear state feedback, users easily lose context or trigger costly actions unexpectedly.",
          "The frontend needed to make complex data workflows feel predictable—especially for first-time users moving through ICP setup, account discovery, and credit-gated enrichment.",
        ],
      },
      {
        id: "async-polling",
        heading: "Asynchronous Enrichment & State Clarity",
        body: [
          "Enriching company records and buying committees is inherently asynchronous. In the UI, records transition through queued, processing, and completed states.",
          "We surfaced explicit per-record status indicators, non-blocking polling updates, and clear fallback messaging when upstream enrichment returned partial data—preventing users from repeatedly re-triggering jobs.",
        ],
      },
      {
        id: "onboarding-credits",
        heading: "Guided Onboarding & Credit-Usage Transparency",
        body: [
          "Early QA and user-journey reviews showed friction around understanding how credits map to enrichment actions and where to start after sign-up.",
          "I designed and implemented contextual onboarding steps, clearer navigation signposts, and explicit pre-action credit-cost and insufficient-credit prompts so users could upgrade or top up without losing their current filter state.",
        ],
      },
    ],
    disclosure: "sanitized",
    verification: "verified",
  },
  {
    slug: "billing",
    code: "01B",
    title: "Billing, Subscriptions & Credit Architecture",
    subtitle:
      "Stripe checkout lifecycle, verified webhook processing, idempotency, and dual credit-pool accounting.",
    period: "2025 – 2026",
    role: "Substantial shared contribution alongside the backend engineering team",
    surfaceColor: "#3b3734",
    stack: ["Node.js", "TypeScript", "Express", "MongoDB", "Mongoose", "Stripe SDK"],
    diagramId: "billing",
    attribution: [
      {
        label: "Shared Engineering Scope",
        items: [
          "Stripe Checkout session creation and subscription lifecycle state handling.",
          "Webhook signature verification and idempotent event deduplication to prevent double-crediting.",
          "Credit pool separation between recurring subscription allowances and one-time add-on credits.",
        ],
      },
      {
        label: "Important Boundary",
        items: [
          "The billing system was built collaboratively within the backend team; this case study documents architectural patterns and trade-offs without claiming sole authorship of the entire billing engine.",
        ],
      },
    ],
    sections: [
      {
        id: "why-credits",
        heading: "Why Subscriptions + Credits",
        body: [
          "AI-assisted research and external data enrichment carry variable per-action compute and API costs. A pure flat-rate subscription risks unbounded usage, while pure pay-as-you-go creates friction for recurring teams.",
          "The platform pairs tiered recurring subscriptions (monthly/annual credit allowances) with optional add-on credit top-ups.",
        ],
      },
      {
        id: "webhooks-idempotency",
        heading: "Webhook Verification & Idempotency",
        body: [
          "Stripe webhooks can arrive out of order, be retried on transient network timeouts, or race with client redirect callbacks. Relying on the frontend success URL to grant access or credits is unsafe.",
          "All entitlement updates are anchored to server-side webhook verification using Stripe's signing secret, paired with an idempotency / processed-event record in MongoDB so duplicate deliveries are safely ignored.",
        ],
      },
      {
        id: "credit-pools",
        heading: "Credit Pool & Ledger Trade-Offs",
        body: [
          "Separating subscription credits (which reset or expire at billing-cycle boundaries) from purchased add-on credits (which persist until consumed) avoids accidental wipeouts during plan renewals.",
          "Deductions consume expiring subscription credits before persistent add-on credits, recorded as auditable ledger entries rather than opaque counter mutations.",
        ],
      },
    ],
    disclosure: "sanitized",
    verification: "verified",
  },
  {
    slug: "research-scraper",
    code: "01C",
    title: "Python-Based AI Research Scraper",
    subtitle:
      "Domain detection, static vs. dynamic scraping fallback, concurrent batching, and structured LLM extraction.",
    period: "2025 – 2026",
    role: "Primary ownership of the Python AI research scraper",
    surfaceColor: "#283630",
    stack: ["Python", "Playwright", "Scrapy", "BeautifulSoup", "HTTPX"],
    diagramId: "research-scraper",
    attribution: [
      {
        label: "Primary Ownership",
        items: [
          "Designed and implemented the Python scraping pipeline for company website intelligence.",
          "Built domain/site-type detection to route targets between lightweight HTTP extraction and headless browser rendering.",
          "Implemented structured LLM extraction prompts, output normalisation, and retry/failure handling.",
        ],
      },
    ],
    sections: [
      {
        id: "problem",
        heading: "Problem: Messy B2B Websites at Scale",
        body: [
          "Company websites vary wildly—from static marketing pages to client-rendered SPAs, heavy script bundles, and inconsistent navigation structures.",
          "Running a headless browser for every single URL is slow and memory-intensive, while plain HTTP requests miss JavaScript-rendered content.",
        ],
      },
      {
        id: "routing",
        heading: "Static vs. Dynamic Routing & Extraction",
        body: [
          "The pipeline first probes target domains with lightweight HTTP requests and inspects response signals (content density, framework markers, and status codes) before escalating to Playwright only when dynamic rendering is required.",
          "HTML is cleaned and distilled into high-signal sections (about, product, pricing, leadership/news) before passing to an LLM extraction step that normalises findings into a strict JSON schema.",
        ],
      },
      {
        id: "concurrency-resilience",
        heading: "Concurrency, Failure Handling & Quality",
        body: [
          "Batch jobs process multiple domains concurrently with bounded worker pools, per-domain timeouts, and structured error classification (DNS/TLS failures, bot-wall blocks, empty payloads) so single-site failures never stall an entire batch.",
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
