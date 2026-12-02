import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type WritingPostMeta = {
  title: string;
  slug: string;
  summary: string;
  publishedAt: string;
  updatedAt?: string;
  tags: string[];
  status: "draft" | "published";
  coverImage?: string;
  readingTimeMinutes: number;
};

export type WritingPost = WritingPostMeta & {
  content: string;
};

const WRITING_DIR = path.join(process.cwd(), "content", "writing");

function estimateReadingTime(text: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 220));
}

export function getPublishedPosts(): WritingPostMeta[] {
  if (!fs.existsSync(WRITING_DIR)) {
    return [];
  }

  const files = fs
    .readdirSync(WRITING_DIR)
    .filter((file) => file.endsWith(".mdx") || file.endsWith(".md"));

  const posts: WritingPostMeta[] = [];

  for (const filename of files) {
    const raw = fs.readFileSync(path.join(WRITING_DIR, filename), "utf8");
    const { data, content } = matter(raw);
    if (data.status !== "published") {
      continue;
    }

    const slug =
      typeof data.slug === "string" && data.slug.trim()
        ? data.slug.trim()
        : filename.replace(/\.(mdx|md)$/, "");

    posts.push({
      title: String(data.title ?? slug),
      slug,
      summary: String(data.summary ?? ""),
      publishedAt: String(data.publishedAt ?? ""),
      updatedAt: data.updatedAt ? String(data.updatedAt) : undefined,
      tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
      status: "published",
      coverImage: data.coverImage ? String(data.coverImage) : undefined,
      readingTimeMinutes: estimateReadingTime(content),
    });
  }

  return posts.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function getPublishedPostBySlug(slug: string): WritingPost | null {
  if (!fs.existsSync(WRITING_DIR)) {
    return null;
  }

  const files = fs
    .readdirSync(WRITING_DIR)
    .filter((file) => file.endsWith(".mdx") || file.endsWith(".md"));

  for (const filename of files) {
    const raw = fs.readFileSync(path.join(WRITING_DIR, filename), "utf8");
    const { data, content } = matter(raw);
    if (data.status !== "published") {
      continue;
    }

    const fileSlug =
      typeof data.slug === "string" && data.slug.trim()
        ? data.slug.trim()
        : filename.replace(/\.(mdx|md)$/, "");

    if (fileSlug !== slug) {
      continue;
    }

    return {
      title: String(data.title ?? fileSlug),
      slug: fileSlug,
      summary: String(data.summary ?? ""),
      publishedAt: String(data.publishedAt ?? ""),
      updatedAt: data.updatedAt ? String(data.updatedAt) : undefined,
      tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
      status: "published",
      coverImage: data.coverImage ? String(data.coverImage) : undefined,
      readingTimeMinutes: estimateReadingTime(content),
      content,
    };
  }

  return null;
}
