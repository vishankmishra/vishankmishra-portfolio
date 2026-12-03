import { MagiQDiagram } from "@/components/project/MagiQDiagram";
import type { MagiQDeepDiveContent, ProjectContent } from "@/data/types";

export type GallerySlide = {
  id: string;
  eyebrow: string;
  title: string;
  kind: "diagram" | "image" | "narrative" | "attribution" | "plate";
  diagramId?: "overview" | "product-engineering" | "billing" | "research-scraper";
  image?: {
    src: string;
    alt: string;
    width: number;
    height: number;
    fit?: "contain" | "cover";
  };
  body?: string[];
  bullets?: string[];
  blocks?: Array<{ label: string; items: string[] }>;
  workflowSteps?: Array<{ code: string; label: string; detail: string }>;
  caption?: string;
};

export function buildProjectSlides(project: ProjectContent): GallerySlide[] {
  if (project.slug === "magiq-ai") {
    return [
      {
        id: "magiq-overview-architecture",
        eyebrow: "01 / Platform Topology",
        title: "Sanitized Multi-Surface & GTM Workflow",
        kind: "diagram",
        diagramId: "overview",
        caption:
          "Verified public-safe architecture spanning MagiQ AI web, onboarding, admin, search, and team backend services.",
      },
      {
        id: "magiq-product-flow",
        eyebrow: "02 / Deep Dive 01A",
        title: "Product & UX — Onboarding, Tours & Async Polling",
        kind: "diagram",
        diagramId: "product-engineering",
        caption:
          "How React prospecting, 10s enrichment polling, driver.js tours, and 402/403 quota dialogs coordinate.",
      },
      {
        id: "magiq-billing-flow",
        eyebrow: "03 / Deep Dive 01B",
        title: "Billing & Credits — Webhooks, Idempotency & Waterfall",
        kind: "diagram",
        diagramId: "billing",
        caption:
          "Dual credit pools and idempotency safeguards (core backend CTO-owned; UI/admin/PRD contributed by Vishank).",
      },
      {
        id: "magiq-scraper-flow",
        eyebrow: "04 / Deep Dive 01C",
        title: "AI Research Scraper — Static HTTP vs. Playwright",
        kind: "diagram",
        diagramId: "research-scraper",
        caption:
          "Specification-sourced extraction routing for messy company websites into structured schemas.",
      },
      {
        id: "magiq-attribution",
        eyebrow: "05 / Contribution Matrix",
        title: "Primary Ownership vs. Shared & Team Infrastructure",
        kind: "attribution",
        blocks: (project.attribution ?? []).map((g) => ({
          label: g.label,
          items: g.items,
        })),
        caption:
          "Attribution boundaries audited directly against repository history and engineering specs.",
      },
    ];
  }

  if (project.slug === "live-code-interviewer") {
    return [
      {
        id: "scryptsync-poster",
        eyebrow: "01 / Engineering Presentation",
        title: "ScryptSync — Collaborative Coding Interview Platform",
        kind: "image",
        image: {
          src: "/assets/live-code-interviewer/SCRYPTSYNC_TEAM_POSTER_PRESENTATION_2025-04.png",
          alt:
            project.heroAsset?.alt ??
            "ScryptSync project presentation poster",
          width: 2048,
          height: 1535,
          fit: "contain",
        },
        caption: project.heroAsset?.caption,
      },
      {
        id: "scryptsync-architecture",
        eyebrow: "02 / Documented System Stack",
        title: "Synchronized Editor, Piston Execution & Session State",
        kind: "plate",
        workflowSteps: [
          {
            code: "UI / IDE",
            label: "React + TypeScript + Monaco",
            detail:
              "Collaborative browser code editor with syntax highlighting and interview room state.",
          },
          {
            code: "SYNC",
            label: "Yjs CRDT Shared State",
            detail:
              "Concurrent multi-cursor editing state documented in the presentation poster and JETIR record.",
          },
          {
            code: "SANDBOX",
            label: "Piston API Multi-Language Run",
            detail:
              "Sandboxed execution across JavaScript, Python, Java, C#, and PHP.",
          },
          {
            code: "STORE",
            label: "Firebase / Firestore + JETIR",
            detail:
              "Private room persistence and co-authored publication in JETIR (Vol. 12, Issue 4, April 2025).",
          },
        ],
      },
      ...project.sections.slice(0, 2).map((sec, idx) => ({
        id: `scryptsync-${sec.id}`,
        eyebrow: `0${idx + 3} / Engineering Context`,
        title: sec.heading,
        kind: "narrative" as const,
        body: sec.body,
        bullets: sec.bullets,
      })),
      {
        id: "scryptsync-attribution",
        eyebrow: "05 / Collaboration & Scope",
        title: "Verified Co-Authors & Evidence Boundaries",
        kind: "attribution",
        blocks: (project.attribution ?? []).map((g) => ({
          label: g.label,
          items: g.items,
        })),
      },
    ];
  }

  // sansthaein-samvidhan
  return [
    {
      id: "sih-team-photo",
      eyebrow: "01 / National Grand Finale",
      title: "Team Byte_Benders — Smart India Hackathon 2024",
      kind: "image",
      image: {
        src: "/assets/sansthaein-samvidhan/SIH2024_TEAM_PHOTO_2024-12.jpg",
        alt:
          project.heroAsset?.alt ??
          "Team Byte_Benders at Smart India Hackathon 2024 Grand Finale",
        width: 1080,
        height: 1080,
        fit: "contain",
      },
      caption: project.heroAsset?.caption,
    },
    {
      id: "sih-banner-photo",
      eyebrow: "02 / Problem Statement SIH1699",
      title: "Ministry of Law & Justice — Constitutional Literacy RPG",
      kind: "image",
      image: {
        src: "/assets/sansthaein-samvidhan/SIH2024_TEAM_BANNER_GRANDFINALE_2024-12.jpg",
        alt:
          project.secondaryAsset?.alt ??
          "Team Byte_Benders with Smart India Hackathon 2024 banner",
        width: 1536,
        height: 2048,
        fit: "contain",
      },
      caption: project.secondaryAsset?.caption,
    },
    {
      id: "sih-architecture",
      eyebrow: "03 / System Design & Game Stack",
      title: "Constitutional Quests Built With Godot, Flask & MongoDB",
      kind: "plate",
      workflowSteps: [
        {
          code: "ENGINE",
          label: "Godot + GDScript",
          detail:
            "Interactive 2D/RPG exploration translating Legislature, Executive, and Judiciary duties into guided encounters.",
        },
        {
          code: "QUESTS",
          label: "Civic Decision Scenarios",
          detail:
            "Scenario checkpoints making constitutional literacy approachable for young learners.",
        },
        {
          code: "BACKEND",
          label: "Python · Flask · MongoDB",
          detail:
            "REST endpoints and MongoDB learner progression storage paired with Godot scene state.",
        },
        {
          code: "ROLE",
          label: "Team Lead — Byte_Benders",
          detail:
            "Coordinated 6-member engineering splits, Figma UI flow, and Grand Finale jury delivery (11–12 Dec 2024).",
        },
      ],
    },
    {
      id: "sih-attribution",
      eyebrow: "04 / Verification & Role",
      title: "Grand Finale Team & Event Record",
      kind: "attribution",
      blocks: (project.attribution ?? []).map((g) => ({
        label: g.label,
        items: g.items,
      })),
    },
  ];
}

export function buildDeepDiveSlides(dive: MagiQDeepDiveContent): GallerySlide[] {
  return [
    {
      id: `${dive.slug}-diagram`,
      eyebrow: `${dive.code} / Architecture Schematic`,
      title: dive.title,
      kind: "diagram",
      diagramId: dive.diagramId,
      caption: dive.subtitle,
    },
    ...dive.sections.map((section, idx) => ({
      id: `${dive.slug}-${section.id}`,
      eyebrow: `${dive.code}.${idx + 1} / Engineering Deep Dive`,
      title: section.heading,
      kind: "narrative" as const,
      body: section.body,
      bullets: section.bullets,
    })),
    {
      id: `${dive.slug}-attribution`,
      eyebrow: `${dive.code} / Attribution`,
      title: "Verified Ownership & Collaboration Boundaries",
      kind: "attribution",
      blocks: dive.attribution.map((g) => ({
        label: g.label,
        items: g.items,
      })),
    },
  ];
}

export function GallerySlideCard({
  slide,
  compact = false,
}: {
  slide: GallerySlide;
  compact?: boolean;
}) {
  const frameClass = compact
    ? "w-full min-w-0 border border-white/15 bg-black/25 p-5 sm:p-7"
    : "flex h-full w-full min-w-0 flex-col justify-between border border-white/15 bg-black/25 p-6 lg:p-7";

  return (
    <article className={frameClass}>
      <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-white/65">
        <span className="shrink-0">{slide.eyebrow}</span>
        <span className="truncate">{slide.title}</span>
      </div>

      <div className="my-auto flex min-h-0 w-full min-w-0 flex-1 items-center overflow-y-auto py-4">
        {slide.kind === "diagram" && slide.diagramId && (
          <div className="w-full">
            <MagiQDiagram variant={slide.diagramId} />
          </div>
        )}

        {slide.kind === "image" && slide.image && (
          <div className="flex h-full max-h-[440px] w-full items-center justify-center bg-black/40 p-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={slide.image.src}
              alt={slide.image.alt}
              width={slide.image.width}
              height={slide.image.height}
              loading="lazy"
              decoding="async"
              className={`max-h-full w-auto max-w-full ${
                slide.image.fit === "cover" ? "object-cover" : "object-contain"
              }`}
            />
          </div>
        )}

        {slide.kind === "plate" && slide.workflowSteps && (
          <div className="grid w-full gap-3 sm:grid-cols-2">
            {slide.workflowSteps.map((step) => (
              <div
                key={step.code}
                className="border border-white/15 bg-white/[0.04] p-4"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/55">
                  {step.code}
                </span>
                <h4 className="mt-1.5 text-[16px] text-white">{step.label}</h4>
                <p className="mt-1.5 text-[13px] leading-relaxed text-white/75">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        )}

        {slide.kind === "narrative" && (
          <div className="w-full space-y-4 text-left">
            <h4 className="text-[24px] leading-tight tracking-[-0.02em] text-white">
              {slide.title}
            </h4>
            {slide.body?.map((p) => (
              <p key={p} className="text-[16px] leading-[1.52] text-white/85">
                {p}
              </p>
            ))}
            {slide.bullets && (
              <ul className="list-disc space-y-1.5 pl-5 text-[15px] text-white/80">
                {slide.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}
          </div>
        )}

        {slide.kind === "attribution" && slide.blocks && (
          <div className="grid w-full gap-4 sm:grid-cols-2">
            {slide.blocks.map((block) => (
              <div
                key={block.label}
                className="border border-white/15 bg-white/[0.04] p-4"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/60">
                  {block.label}
                </p>
                <ul className="mt-2.5 list-disc space-y-1.5 pl-4 text-[13px] leading-relaxed text-white/85">
                  {block.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>

      {slide.caption && (
        <p className="border-t border-white/15 pt-3 text-[12px] leading-snug text-white/65">
          {slide.caption}
        </p>
      )}
    </article>
  );
}
