export const PROFILE = {
  name: "Vishank Mishra",
  role: "Full-Stack Software Engineer",
  headerRoleLines: ["Founding-Stage Engineer", "at MagiQ AI"] as const,
  headerLocationLines: ["Based in Mumbai", "India"] as const,
  headline: "FULL-STACK ENGINEER.",
  subheadline:
    "I build web products across the interface, the systems behind it, and the decisions that make the product useful.",
  stackSummary: "React · TypeScript · Next.js · Node.js · Python · B2B SaaS",
  location: "Mumbai, India",
  email: "iamvishankmishra@gmail.com",
  siteUrl: "https://www.vishankmishra.com",
  portrait: {
    src: "/assets/portrait/PORTRAIT_HEADSHOT_STUDIO_2026-12.png",
    alt: "Studio portrait of Vishank Mishra in a navy blazer and white collared shirt.",
    width: 1086,
    height: 1448,
  },
  homeIntroStatement:
    "I build full-stack web products with equal care for crisp interfaces, reliable backend contracts, and the real user workflow holding them together.",
  homeIntroColumns: [
    "Over the past year in an early-stage B2B SaaS team, I have moved fluidly between frontend architecture, internal operational dashboards, data ingestion services, and product UX.",
    "Outside daily implementation, I explore technology as a wider human frontier alongside philosophy and art—looking closely at how clarity, structure, and taste shape software people actually enjoy using.",
  ] as const,
  aboutLead:
    "I'm a full-stack engineer based in Mumbai who enjoys working closely with both the product problem and the engineering systems beneath it.",
  aboutNarrativeColumns: [
    "My strongest work happens when ambiguity is high: turning an unstructured user goal—prospecting accounts, verifying lead data, navigating usage limits, or onboarding onto a complex workspace—into software that feels calm and predictable.",
    "Rather than treating frontend and backend as disconnected silos, I focus on end-to-end ownership: responsive React and Next.js interfaces, explicit TypeScript API contracts, automated Python pipelines, and empirical reproduction when edge cases appear.",
  ] as const,
  personalDimensions: [
    {
      title: "Technology",
      eyebrow: "01 / Frontier & Discovery",
      subtitle: "Expanding Toolchains & Human Possibility",
      description:
        "Beyond everyday web stacks, I follow computing as a space odyssey of human curiosity—how AI interfaces, developer tooling, and open software change what small teams can build.",
      accent: "#1e2226",
    },
    {
      title: "Philosophy",
      eyebrow: "02 / First Principles",
      subtitle: "Reasoning, Perspective & Clarity",
      description:
        "An enduring interest in how we frame problems, test assumptions against reality, and reason deliberately through trade-offs in both software systems and human judgment.",
      accent: "#464c47",
    },
    {
      title: "Art",
      eyebrow: "03 / Light & Composition",
      subtitle: "Visual Form, Cinema & Framing",
      description:
        "An appreciation for visual storytelling, typography, photography, and cinematic framing—paying attention to rhythm, negative space, contrast, and emotional tone.",
      accent: "#5c5151",
    },
  ] as const,
  technologies: [
    {
      group: "Frontend",
      items: [
        "React",
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Redux Toolkit",
        "Vite",
      ],
    },
    {
      group: "Backend & Data",
      items: [
        "Node.js",
        "Express",
        "Python",
        "Elasticsearch",
        "MongoDB",
        "Firebase / Firestore",
      ],
    },
    {
      group: "Scraping & Integrations",
      items: [
        "Playwright",
        "Scrapy",
        "BeautifulSoup",
        "HTTPX",
        "Stripe SDK",
        "Monaco Editor",
        "Yjs",
      ],
    },
    {
      group: "Workflow & Tooling",
      items: ["Git", "GitHub", "Docker", "Sanity CMS", "Postman", "Figma"],
    },
  ],
  socialLinks: [
    {
      label: "GitHub",
      href: "https://github.com/vishankmishra",
      handle: "github.com/vishankmishra",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/vishankmishra/",
      handle: "linkedin.com/in/vishankmishra",
    },
  ],
  beyondHomeNote:
    "Outside production shipping, I stay curious about how computing evolves as a broader creative frontier, how philosophy sharpens systems thinking, and how art and visual framing inform restraint on screen.",
} as const;
