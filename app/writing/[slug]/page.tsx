import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { buildPageMetadata } from "@/lib/metadata";
import { getPublishedPostBySlug, getPublishedPosts } from "@/lib/writing";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getPublishedPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPublishedPostBySlug(slug);
  if (!post) {
    return buildPageMetadata({
      title: "Article Not Found",
      description: "Requested article could not be found.",
      path: `/writing/${slug}`,
    });
  }
  return buildPageMetadata({
    title: post.title,
    description: post.summary,
    path: `/writing/${post.slug}`,
    type: "article",
  });
}

export default async function WritingArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPublishedPostBySlug(slug);
  if (!post) notFound();

  return (
    <article className="page-hero-pad pb-20">
      <div className="editorial-container">
        <Link
          href="/writing"
          className="inline-flex min-h-[44px] items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[var(--muted)] hover:text-[var(--ink)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to blog</span>
        </Link>

      <header className="mt-8 border-b border-[var(--rule)]/60 pb-8">
        <p className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--muted)]">
          {post.publishedAt} · {post.readingTimeMinutes} min read
        </p>
        <h1 className="mt-4 max-w-3xl text-[clamp(2rem,4.5vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.03em] text-[var(--ink)]">
          {post.title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--ink-soft)]">
          {post.summary}
        </p>
      </header>

        <div className="prose prose-neutral mt-10 max-w-2xl space-y-5 text-base leading-relaxed text-[var(--ink-soft)]">
          <MDXRemote source={post.content} />
        </div>
      </div>
    </article>
  );
}
