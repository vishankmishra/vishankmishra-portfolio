"use client";

import { useState } from "react";

type ServiceItem = {
  code: string;
  title: string;
  summary: string;
  deliverables: string[];
  stack: string;
};

const SERVICES: ServiceItem[] = [
  {
    code: "01",
    title: "Frontend & Product Engineering",
    summary:
      "Shipping responsive SaaS workflows, internal Next.js dashboards, progressive onboarding, and high-craft interactive interfaces.",
    deliverables: [
      "First-session onboarding (FirstSessionModal), interactive driver.js walkthroughs, and route-aware MagiqJourney shells.",
      "Standalone internal & BFF Next.js tools (admin credit support, GA4 growth funnels, single & bulk email verification).",
      "Responsive layout discipline, accessible semantics, and editorial motion choreography.",
    ],
    stack: "React · Next.js · TypeScript · Tailwind CSS · Redux Toolkit · Vite",
  },
  {
    code: "02",
    title: "Search, APIs & Billing Workflows",
    summary:
      "Designing clean API contracts across Elasticsearch discovery endpoints, BFF proxies, and transparent subscription/credit UX.",
    deliverables: [
      "Elasticsearch Contacts Intelligence endpoints and multi-market normalization in company-search-service.",
      "HubSpot and async ICP onboarding proxy routes (company-intel-service) paired with 10-second polling hooks.",
      "Customer subscription/billing UI alignment, admin support endpoints, and credit-limit transparency (alongside CTO-architected billing-engine).",
    ],
    stack: "Node.js · TypeScript · Express · Elasticsearch · MongoDB · Stripe SDK",
  },
  {
    code: "03",
    title: "AI Scraping & Automation Pipelines",
    summary:
      "Structuring hybrid web extraction and multi-service verification pipelines from messy public B2B company websites into clean JSON.",
    deliverables: [
      "Domain signal probing to route static sites via HTTPX/Scrapy before escalating JS SPAs to headless Playwright.",
      "HTML signal distillation and schema-validated LLM normalization workflows.",
      "End-to-end QA reproduction across multi-service TypeScript and Python microservices.",
    ],
    stack: "Python · Playwright · Scrapy · BeautifulSoup · HTTPX",
  },
];

export function ServicesAccordion() {
  const [openCode, setOpenCode] = useState<string | null>("01");

  const toggle = (code: string) => {
    setOpenCode((prev) => (prev === code ? null : code));
  };

  return (
    <div className="divide-y divide-[var(--rule)] border-y border-[var(--rule)]">
      {SERVICES.map((item) => {
        const isOpen = openCode === item.code;
        const buttonId = `service-accordion-btn-${item.code}`;
        const panelId = `service-accordion-panel-${item.code}`;

        return (
          <div key={item.code} className="services-accordion-item">
            <h3 className="m-0">
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(item.code)}
                className="flex w-full min-h-[72px] items-center justify-between gap-4 py-6 text-left transition-colors hover:text-[var(--ink-soft)] cursor-pointer"
              >
                <span className="flex items-baseline gap-6 lg:gap-10">
                  <span className="font-mono text-[var(--accordion-item-number)] text-[var(--muted)]">
                    {item.code}
                  </span>
                  <span className="text-[clamp(22px,2.5vw,36px)] leading-[1.12] tracking-[-0.02em] text-[var(--ink)]">
                    {item.title}
                  </span>
                </span>

                {/* Reference 0° <-> 90° + to − hairline state glyph */}
                <span
                  aria-hidden="true"
                  className="relative flex h-5 w-5 shrink-0 items-center justify-center text-[var(--ink)]"
                >
                  <span className="block h-[2px] w-4 bg-current" />
                  <span
                    className="absolute block h-4 w-[2px] bg-current transition-transform duration-400"
                    style={{
                      transform: isOpen ? "rotate(90deg) scaleY(0)" : "rotate(0deg) scaleY(1)",
                      transitionTimingFunction: "var(--primary-curve)",
                    }}
                  />
                </span>
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!isOpen}
              data-open={isOpen ? "true" : "false"}
              className="services-accordion-panel"
            >
              <div className="services-accordion-inner pb-8 pl-0 lg:pl-16">
                <p className="max-w-2xl text-[18px] leading-[1.45] text-[var(--ink-soft)]">
                  {item.summary}
                </p>

                <ul className="mt-4 max-w-2xl list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-[var(--ink-soft)]">
                  {item.deliverables.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>

                <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
                  {item.stack}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
