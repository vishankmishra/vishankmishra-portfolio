export const PROFILE = {
  name: "Vishank Mishra",
  role: "Full-Stack Software Engineer",
  headerRoleLines: ["Currently Founding", "Engineer at MagiQ AI"] as const,
  headerLocationLines: ["Based in Mumbai", "India"] as const,
  headline: "FULL STACK ENGINEER.",
  subheadline: "I build end-to-end web products, from interface to backend.",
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
    // "Passionate about web engineering. I love working at the intersection of sharp interfaces and reliable backend systems. I build products that feel effortless to use.",
    "Passionate about web and product engineering. I bring together thoughtful interface design, reliable backend systems, and product thinking to build experiences that feel effortless to use.",
  // homeIntroPersonal:
  //   "When I'm not building or exploring new technology, I'm probably reading philosophy, studying art, or outside touching grass.",
      homeIntroPersonal:
      "Beyond tech, I enjoy exploring philosophy, appreciating art, exchanging ideas with friends, and wandering outdoors.",
  homeIntroAdvantageTitle: "A blend of product UX and full-stack systems.",
  homeIntroColumns: [
    "Working in an early-stage B2B SaaS team, I move fluidly across React interfaces, internal operational dashboards, Node.js APIs, and data pipelines, owning features end to end from product intent to production.",
    "With a focus on both interface craft and backend reliability, I turn complex product workflows into fast, clear, and dependable web software.",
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
