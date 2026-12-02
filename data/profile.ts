export const PROFILE = {
  name: "Vishank Mishra",
  role: "Full-Stack Software Engineer",
  headline: "FULL-STACK SOFTWARE ENGINEER.",
  subheadline:
    "I build web products across the interface, the systems behind it, and the decisions that make the product useful.",
  stackSummary: "React · TypeScript · Next.js · Node.js · Python · B2B SaaS",
  location: "Mumbai, India",
  email: "iamvishankmishra@gmail.com",
  siteUrl: "https://vishankmishra.com",
  portrait: {
    src: "/assets/portrait/PORTRAIT_HEADSHOT_STUDIO_2026-12.png",
    alt: "Studio portrait of Vishank Mishra in a navy blazer and white collared shirt.",
    width: 1086,
    height: 1448,
  },
  introLead:
    "I'm a full-stack software engineer based in Mumbai, India. My work spans React and TypeScript interfaces, Node.js services, data workflows, and AI-enabled product features.",
  introSecondary:
    "I've contributed to a B2B SaaS product in an early-stage startup environment, and I enjoy understanding the product problem as well as the engineering behind it.",
  engineeringApproach: [
    {
      title: "Interfaces grounded in product context",
      body: "I care about how a user moves from intent to outcome—whether that means simplifying multi-filter prospecting, clarifying credit usage before an action fires, or fixing layout friction on smaller viewports.",
    },
    {
      title: "Clear boundaries between owned and shared systems",
      body: "Modern products are collaborative. I aim to write maintainable TypeScript and Python modules with explicit contracts, predictable state transitions, and honest error handling.",
    },
    {
      title: "Evidence over guesswork",
      body: "When debugging async enrichment, webhook idempotency, or scraper edge cases, I prefer reproducing the failure path end-to-end rather than patching symptoms.",
    },
  ],
  personalDimensions: [
    {
      title: "Technology",
      description:
        "Following how AI tooling, developer workflows, and web architecture evolve from prototypes into dependable software.",
    },
    {
      title: "Philosophy",
      description:
        "A quiet curiosity about existence, identity, meaning, and how people reason about complex systems and choices.",
    },
    {
      title: "Photography",
      description:
        "Film photography and visual storytelling—paying attention to light, framing, and unhurried observation.",
    },
  ],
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
        "MongoDB",
        "Firebase / Firestore",
        "REST APIs",
      ],
    },
    {
      group: "Scraping & Integrations",
      items: [
        "Playwright",
        "Scrapy",
        "BeautifulSoup",
        "Stripe SDK",
        "Monaco Editor",
        "Yjs",
      ],
    },
    {
      group: "Workflow & Tooling",
      items: ["Git", "GitHub", "Docker", "Postman", "Figma"],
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
} as const;
