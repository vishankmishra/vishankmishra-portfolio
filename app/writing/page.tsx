import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { PROFILE } from "@/data/profile";
import { buildPageMetadata } from "@/lib/metadata";
import { getPublishedPosts } from "@/lib/writing";

export async function generateMetadata(): Promise<Metadata> {
  const posts = getPublishedPosts();
  const base = buildPageMetadata({
    title: "Writing",
    description:
      "Engineering notes, product reflections, and technical write-ups by Vishank Mishra.",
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
    <div className="editorial-container py-12 md:py-20">
      <div className="border-b border-[var(--rule)]/60 pb-10">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
          Writing
        </p>
        <h1 className="mt-4 text-[clamp(2.5rem,6vw,5rem)] font-medium uppercase leading-[0.95] tracking-[-0.04em] text-[var(--ink)]">
          Notes &amp; Essays.
        </h1>
      </div>

      {posts.length === 0 ? (
        <div className="py-16">
          <p className="max-w-xl text-base leading-relaxed text-[var(--ink-soft)]">
            No articles are published here yet. In the meantime, you can explore
            my public code on GitHub or connect on LinkedIn.
          </p>
          <div className="mt-6 flex flex-wrap gap-6">
            {PROFILE.socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.12em] text-[var(--ink)] underline underline-offset-4"
              >
                <span>{link.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      ) : (
        <div className="divide-y divide-[var(--rule)]/60">
          {posts.map((post) => (
            <article key={post.slug} className="py-8">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="text-2xl font-medium text-[var(--ink)]">
                  <Link
                    href={`/writing/${post.slug}`}
                    className="editorial-link"
                  >
                    {post.title}
                  </Link>
                </h2>
                <span className="font-mono text-xs text-[var(--muted)]">
                  {post.publishedAt} · {post.readingTimeMinutes} min read
                </span>
              </div>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--ink-soft)]">
                {post.summary}
              </p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
