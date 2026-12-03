import { MagiQDiagram } from "@/components/project/MagiQDiagram";
import type { MagiQDeepDiveContent, ProjectContent } from "@/data/types";

export type GallerySlide = {
  id: string;
  eyebrow: string;
  title: string;
  kind: "plate" | "image" | "diagram" | "narrative" | "attribution";
  caption?: string;
  image?: {
    src: string;
    alt: string;
    width: number;
    height: number;
    fit?: "contain" | "cover";
  };
  diagramId?: "overview" | "product-engineering" | "billing" | "research-scraper";
  bullets?: string[];
  body?: string[];
  blocks?: { label: string; items: string[] }[];
  workflowSteps?: { code: string; label: string; detail: string }[];
};

export function buildProjectSlides(project: ProjectContent): GallerySlide[] {
  if (project.slug === "magiq-ai") {
    return [
      {
        id: "magiq-workflow-spine",
        eyebrow: "01 / Architecture Plate",
        title: "End-to-End B2B Sales Intelligence Flow",
        kind: "diagram",
        diagramId: "overview",
        caption:
          "Sanitized platform workflow: ICP setup, multi-filter discovery, asynchronous company research, buying-committee context, and credit-metered actions.",
      },
      {
        id: "magiq-product-ux",
        eyebrow: "01A / Product & Frontend UX",
        title: "Async Enrichment State Machine & Credit Clarity",
        kind: "diagram",
        diagramId: "product-engineering",
        caption:
          "Explicit per-record status transitions (queued → processing → completed/partial) paired with guided onboarding and pre-action credit cost clarity.",
      },
      {
        id: "magiq-billing-webhooks",
        eyebrow: "01B / Billing & Credit Pools",
        title: "Verified Stripe Webhooks & Dual Credit Accounting",
        kind: "diagram",
        diagramId: "billing",
        caption:
          "Collaborative backend architecture separating recurring cycle allowances from persistent add-on credits with webhook idempotency.",
      },
      {
        id: "magiq-python-scraper",
        eyebrow: "01C / Primary Ownership",
        title: "Hybrid HTTPX → Playwright AI Research Scraper",
        kind: "diagram",
        diagramId: "research-scraper",
        caption:
          "Static probe first, Playwright fallback on JS-heavy or empty responses, HTML signal distillation, and strict JSON extraction.",
      },
      {
        id: "magiq-role-boundaries",
        eyebrow: "05 / Engineering Attribution",
        title: "Verified Ownership & Collaboration Boundaries",
        kind: "attribution",
        blocks: (project.attribution ?? []).map((group) => ({
          label: group.label,
          items: group.items,
        })),
      },
    ];
  }

  if (project.slug === "live-code-interviewer") {
    return [
      {
        id: "scryptsync-poster",
        eyebrow: "01 / Engineering Presentation",
        title: "ScryptSync — Real-Time Collaborative Technical Interview Platform",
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
        eyebrow: "02 / System Architecture Plate",
        title: "CRDT Code Synchronization, Execution & Peer Video",
        kind: "plate",
        workflowSteps: [
          {
            code: "UI / IDE",
            label: "React + Monaco Editor",
            detail: "Shared editor buffer, language selection, interview timer, and evaluator notes.",
          },
          {
            code: "SYNC",
            label: "Yjs CRDT + WebSockets",
            detail: "Conflict-free concurrent keystrokes without brittle central diff locks.",
          },
          {
            code: "A/V",
            label: "WebRTC Peer Session",
            detail: "Live candidate-interviewer voice/video synchronized inside the same workspace.",
          },
          {
            code: "RUN",
            label: "Sandboxed Multi-Language Exec",
            detail: "Isolated server-side code execution + persisted session logs for JETIR-documented evaluation.",
          },
        ],
      },
      ...project.sections.slice(0, 2).map((sec, idx) => ({
        id: `scryptsync-${sec.id}`,
        eyebrow: `0${idx + 3} / Engineering Decision`,
        title: sec.heading,
        kind: "narrative" as const,
        body: sec.body,
        bullets: sec.bullets,
      })),
      {
        id: "scryptsync-attribution",
        eyebrow: "05 / Team Context",
        title: "Collaborators & Individual Contribution",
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
      eyebrow: "03 / Learning System Design",
      title: "Scenario-Driven Constitutional Gameplay & Progress",
      kind: "plate",
      workflowSteps: [
        {
          code: "WORLD",
          label: "Interactive Civic Scenarios",
          detail: "Translates Legislature, Executive, and Judiciary duties into guided RPG encounters.",
        },
        {
          code: "LOOP",
          label: "Bite-Sized Constitutional Quizzes",
          detail: "Short scenario checkpoints designed for younger learners to earn progression.",
        },
        {
          code: "STACK",
          label: "React · Node.js · MongoDB",
          detail: "Persistent learner state and module progression built collaboratively under finale sprints.",
        },
        {
          code: "ROLE",
          label: "Team Lead — Byte_Benders",
          detail: "Coordinated architecture splits, UI integration, and jury technical demos (11–12 Dec 2024).",
        },
      ],
    },
    {
      id: "sih-attribution",
      eyebrow: "04 / Leadership & Verification",
      title: "Grand Finale Attribution & Boundaries",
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
      eyebrow: `${dive.code} / Architecture Plate`,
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
      eyebrow: `${dive.code} / Ownership`,
      title: "Verified Role & Collaboration Boundaries",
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
    : "flex h-[clamp(380px,60vh,560px)] w-[clamp(600px,60vw,860px)] shrink-0 flex-col justify-between border border-white/15 bg-black/25 p-7 lg:p-8";

  return (
    <article className={frameClass}>
      <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-white/60">
        <span>{slide.eyebrow}</span>
        <span className="truncate">{slide.title}</span>
      </div>

      <div className="my-auto flex w-full min-w-0 flex-1 items-center py-4 overflow-hidden">
        {slide.kind === "diagram" && slide.diagramId && (
          <div className="w-full">
            <MagiQDiagram variant={slide.diagramId} />
          </div>
        )}

        {slide.kind === "image" && slide.image && (
          <div className="flex h-full w-full items-center justify-center bg-black/40 p-2">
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
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/55">
                  {step.code}
                </span>
                <h4 className="mt-1.5 text-[16px] font-medium text-white">
                  {step.label}
                </h4>
                <p className="mt-1.5 text-[13px] leading-relaxed text-white/75">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        )}

        {slide.kind === "narrative" && (
          <div className="w-full space-y-4 text-left">
            <h4 className="text-[22px] font-medium leading-tight tracking-[-0.02em] text-white">
              {slide.title}
            </h4>
            {slide.body?.map((p) => (
              <p
                key={p}
                className="text-[15px] leading-[1.55] text-white/85"
              >
                {p}
              </p>
            ))}
            {slide.bullets && (
              <ul className="list-disc space-y-1.5 pl-5 text-[14px] text-white/80">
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
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/60">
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
