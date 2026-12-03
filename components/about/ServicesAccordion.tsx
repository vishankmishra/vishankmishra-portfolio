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
      "Designing and shipping predictable B2B SaaS workflows, state-heavy multi-filter workspaces, onboarding journeys, and responsive layouts with design-system discipline.",
    deliverables: [
      "Complex table and filter views paired with asynchronous enrichment state polling.",
      "Guided user onboarding flows and explicit credit-cost transparency prior to action.",
      "Accessible DOM semantics, keyboard navigation, and cross-viewport responsive QA.",
    ],
    stack: "React · TypeScript · Next.js · Tailwind CSS · Vite · Redux Toolkit",
  },
  {
    code: "02",
    title: "Backend, APIs & Billing Systems",
    summary:
      "Building reliable Node.js and Express endpoints, MongoDB data models, and collaborative Stripe checkout & credit accounting architectures.",
    deliverables: [
      "Stripe Checkout lifecycle orchestration and server-side webhook signature verification.",
      "Idempotent event deduplication preventing duplicate credit grants across retries.",
      "Dual credit-pool ledgers separating expiring subscription allowances from add-on top-ups.",
    ],
    stack: "Node.js · TypeScript · Express · MongoDB · Mongoose · Stripe SDK",
  },
  {
    code: "03",
    title: "AI Scraping & Automation Pipelines",
    summary:
      "Engineering resilient Python pipelines for automated company website intelligence with static-vs-dynamic routing and structured LLM normalisation.",
    deliverables: [
      "Lightweight HTTP probing before selectively escalating SPAs to Playwright rendering.",
      "HTML signal distillation across high-value product, pricing, and company pages.",
      "Bounded concurrent worker pools with strict JSON schema validation and failure taxonomy.",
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
                className="flex w-full min-h-[64px] items-center justify-between gap-4 py-6 text-left transition-colors hover:text-[var(--ink-soft)] cursor-pointer"
              >
                <span className="flex items-baseline gap-6 lg:gap-10">
                  <span className="font-mono text-[var(--accordion-item-number)] text-[var(--muted)]">
                    {item.code}
                  </span>
                  <span className="text-[clamp(22px,2.4vw,34px)] font-medium leading-[1.12] tracking-[-0.025em] text-[var(--ink)]">
                    {item.title}
                  </span>
                </span>

                <span
                  aria-hidden="true"
                  className="font-mono text-[22px] leading-none text-[var(--ink)] transition-transform duration-400"
                  style={{
                    transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
                  }}
                >
                  +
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
                <p className="max-w-2xl text-[16px] leading-[1.58] text-[var(--ink-soft)]">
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
