import type { Metadata } from "next";
import Link from "next/link";
import { AnimatedLines } from "@/components/motion/AnimatedLines";
import { BigText } from "@/components/motion/BigText";
import { Reveal } from "@/components/motion/Reveal";
import { UnderlinedLink } from "@/components/ui/ActionLinks";
import { PROFILE } from "@/data/profile";
import { buildPageMetadata } from "@/lib/metadata";
import { getPublishedPosts } from "@/lib/writing";

export async function generateMetadata(): Promise<Metadata> {
  const posts = getPublishedPosts();
  const base = buildPageMetadata({
    title: "Blog",
    description:
      "Engineering notes, product reflections, and technical write-ups by Vishank Mishra — coming soon.",
    path: "/writing",
  });

  if (posts.length === 0) {
    return {
      ...base,
      robots: { index: false, follow: false },
    };
  }
  return base;
}

export default function WritingIndexPage() {
  const posts = getPublishedPosts();

  return (
    <section className="page-hero-pad pb-24">
      <div className="editorial-container">
        <div className="pt-8 lg:pt-4">
          <BigText
            as="h1"
            lines={["BLOG."]}
            trigger="mount"
            className="hero-display-title text-[var(--ink)]"
          />

          <div className="editorial-grid mt-10 gap-y-6 lg:mt-14">
            <div className="col-span-6 lg:col-span-2">
              <Reveal>
                <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-[var(--muted)]">
                  01/
                </p>
              </Reveal>
            </div>
            <div className="col-span-6 lg:col-start-3 lg:col-span-9">
              <AnimatedLines
                as="p"
                trigger="mount"
                text="Long-form engineering essays and notes on full-stack SaaS architecture, interactive UI motion, and AI pipelines."
                noTextTransform
                className="text-[length:var(--lg-description-text)] leading-[1.14] tracking-[-0.025em] text-[var(--ink)]"
              />
            </div>
          </div>
        </div>

        {posts.length === 0 ? (
          <div className="mt-14 border-t border-[var(--rule)] pt-10 lg:mt-20">
            <div className="editorial-grid gap-y-6">
              <div className="col-span-6 lg:col-start-3 lg:col-span-6">
                <p className="text-[20px] leading-[1.45] text-[var(--ink-soft)]">
                  The writing archive is being prepared and has no published
                  articles yet. Rather than populating placeholder notes, real
                  essays will appear here as they are finished.
                </p>
                <div className="mt-8 flex flex-wrap gap-8">
                  {PROFILE.socialLinks.map((link) => (
                    <UnderlinedLink
                      key={link.href}
                      href={link.href}
                      external
                      className="text-[20px]"
                    >
                      {link.label}
                    </UnderlinedLink>
                  ))}
                  <UnderlinedLink href="/work" className="text-[20px]">
                    Explore Case Studies
                  </UnderlinedLink>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-14 divide-y divide-[var(--rule)] border-y border-[var(--rule)]">
            {posts.map((post) => (
              <article key={post.slug} className="py-8">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="text-[28px] text-[var(--ink)]">
                    <Link
                      href={`/writing/${post.slug}`}
                      className="editorial-link text-inherit"
                    >
                      {post.title}
                    </Link>
                  </h2>
                  <span className="font-mono text-[12px] text-[var(--muted)]">
                    {post.publishedAt} · {post.readingTimeMinutes} min read
                  </span>
                </div>
                <p className="mt-3 max-w-2xl text-[18px] leading-relaxed text-[var(--ink-soft)]">
                  {post.summary}
                </p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
