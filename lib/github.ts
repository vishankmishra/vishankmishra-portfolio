export type GitHubRepoSnapshot = {
  name: string;
  description: string;
  language: string | null;
  htmlUrl: string;
  updatedAt: string | null;
  isLive: boolean;
};

const CURATED_REPO_FALLBACK: GitHubRepoSnapshot = {
  name: "pct-live-code-interviewer",
  description:
    "Real-time collaborative technical interview platform (ScryptSync) with shared Monaco editing, multi-language execution, and session persistence.",
  language: "TypeScript",
  htmlUrl: "https://github.com/vishankmishra/pct-live-code-interviewer",
  updatedAt: null,
  isLive: false,
};

export async function getCuratedGitHubRepo(): Promise<GitHubRepoSnapshot> {
  const token = process.env.GITHUB_TOKEN;
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  try {
    const res = await fetch(
      "https://api.github.com/repos/vishankmishra/pct-live-code-interviewer",
      {
        headers,
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(2500),
      }
    );

    if (!res.ok) {
      return CURATED_REPO_FALLBACK;
    }

    const data = (await res.json()) as {
      name?: string;
      description?: string | null;
      language?: string | null;
      html_url?: string;
      pushed_at?: string;
    };

    return {
      name: data.name ?? CURATED_REPO_FALLBACK.name,
      description: data.description ?? CURATED_REPO_FALLBACK.description,
      language: data.language ?? CURATED_REPO_FALLBACK.language,
      htmlUrl: data.html_url ?? CURATED_REPO_FALLBACK.htmlUrl,
      updatedAt: data.pushed_at ?? null,
      isLive: true,
    };
  } catch {
    return CURATED_REPO_FALLBACK;
  }
}
