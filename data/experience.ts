export type ExperienceItem = {
  id: string;
  organisation: string;
  organisationUrl?: string;
  title: string;
  functionalRole: string;
  period: string;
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
  focusNote: string;
  activities: string[];
};

export type LeadershipItem = {
  role: string;
  organisation: string;
  context: string;
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "magiq-ai",
    organisation: "MagiQ AI",
    organisationUrl: "https://magiqai.io/",
    title: "Associate Software Engineer",
    functionalRole: "Founding-Stage Engineering Team",
    period: "July 2025 – Present",
    location: "Remote · Singapore",
    summary:
      "Joined the founding-stage engineering team within days of core product initialization, contributing across customer-facing B2B SaaS workflows, internal operational tooling, search/verification interfaces, and growth surfaces.",
    highlights: [
      "Engineered progressive onboarding (FirstSessionModal), driver.js interactive guided walkthroughs with isolated mock state, and the 5-stage MagiQ Journey navigation bar in frontend-service.",
      "Built the internal Next.js + Radix admin dashboard covering user/credit operations, PostHog/PropelAuth migration, and Google Analytics 4 growth funnel reporting.",
      "Delivered the standalone Next.js email-verification frontend & BFF proxy routes for single and bulk CSV verification alongside Python worker stabilization.",
      "Built Elasticsearch-backed Contacts Intelligence search endpoints (company-search-service) and HubSpot / async ICP onboarding BFF integrations (company-intel-service).",
      "Co-led public growth web architecture (magiqai-landing_page + Sanity CMS studio), customer billing UI alignment, admin credit endpoints, and pre-action credit-limit UX.",
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: "Bachelor of Engineering in Computer Engineering",
    institution: "Universal College of Engineering",
    affiliation: "University of Mumbai",
    period: "2021 – 2025",
    location: "Mumbai, India",
    focusNote:
      "Built core foundations across algorithms, database systems, computer networks, software engineering, and applied machine learning alongside collaborative studio builds.",
    activities: [
      "Smart India Hackathon 2024 National Finalist (Team Lead)",
      "JETIR peer-reviewed real-time collaborative IDE research publication",
      "Intercollegiate debates, chess, and soccer",
    ],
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
    context: "Campus developer workshops and peer engineering community",
  },
  {
    role: "Head of Public Relations",
    organisation: "Student Council, Universal College of Engineering",
    context: "Student governance, outreach, and technical festival coordination",
  },
];
