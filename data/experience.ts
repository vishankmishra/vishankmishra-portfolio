export type ExperienceItem = {
  id: string;
  organisation: string;
  organisationUrl?: string;
  title: string;
  period: string;
  engagementNote: string;
  location: string;
  summary: string;
  highlights: string[];
};

export type EducationItem = {
  degree: string;
  institution: string;
  affiliation: string;
  period: string;
  location: string;
};

export type LeadershipItem = {
  role: string;
  organisation: string;
  context: string;
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "magiq-ai",
    organisation: "MagiQ AI Pte. Ltd.",
    organisationUrl: "https://magiqai.io/",
    title: "Associate Software Engineer",
    period: "July 2025 – Present",
    engagementNote:
      "Full-time engineering contribution from July 2025 through August 2026; intermittent association thereafter.",
    location: "Remote (Singapore-registered)",
    summary:
      "Contributed across frontend product engineering, Python AI research scraping, billing/credit workflows, and product UX in a B2B AI sales-intelligence SaaS product.",
    highlights: [
      "Built and refined customer-facing React/TypeScript workflows including prospecting filters, asynchronous enrichment status, and guided onboarding.",
      "Owned a Python-based AI research scraper covering domain detection, static/dynamic extraction, and structured LLM output normalisation.",
      "Contributed to Stripe subscription checkout, webhook handling, and credit-pool architecture alongside the backend team.",
      "Conducted end-to-end product QA, reproduced edge-case bugs, and authored UI/UX improvement specifications.",
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: "Bachelor of Engineering in Computer Engineering",
    institution: "Universal College of Engineering",
    affiliation: "Affiliated with University of Mumbai",
    period: "2021 – 2025",
    location: "Mumbai, India",
  },
];

export const LEADERSHIP: LeadershipItem[] = [
  {
    role: "Founder & Secretary",
    organisation: "E-Cell UCOE",
    context: "Student entrepreneurship cell, Universal College of Engineering",
  },
  {
    role: "Core Member / Coordinator",
    organisation: "Google Developer Student Club (GDSC), UCOE",
    context: "Campus developer community",
  },
  {
    role: "Head of Public Relations",
    organisation: "Student Council, Universal College of Engineering",
    context: "Student governance and campus outreach",
  },
];
