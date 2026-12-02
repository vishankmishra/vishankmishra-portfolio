import type { MetadataRoute } from "next";
import { PROFILE } from "@/data/profile";
import { MAGIQ_DEEP_DIVES, PROJECTS } from "@/data/projects";
import { getPublishedPosts } from "@/lib/writing";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = PROFILE.siteUrl;
  const now = new Date();

  const staticRoutes = ["", "/work", "/about", "/contact"].map((path) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const projectRoutes = PROJECTS.map((project) => ({
    url: `${base}/work/${project.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const deepDiveRoutes = MAGIQ_DEEP_DIVES.map((dive) => ({
    url: `${base}/work/magiq-ai/${dive.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const posts = getPublishedPosts();
  const writingRoutes =
    posts.length > 0
      ? [
          {
            url: `${base}/writing`,
            lastModified: now,
            changeFrequency: "weekly" as const,
            priority: 0.7,
          },
          ...posts.map((post) => ({
            url: `${base}/writing/${post.slug}`,
            lastModified: new Date(post.updatedAt ?? post.publishedAt),
            changeFrequency: "monthly" as const,
            priority: 0.7,
          })),
        ]
      : [];

  return [
    ...staticRoutes,
    ...projectRoutes,
    ...deepDiveRoutes,
    ...writingRoutes,
  ];
}
