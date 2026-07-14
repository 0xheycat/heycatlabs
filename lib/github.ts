export type GithubProfile = {
  login: string;
  avatar_url: string;
  html_url: string;
  bio: string | null;
  public_repos: number;
  followers: number;
};

export type GithubRepository = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
  archived: boolean;
  updated_at: string;
};

const fallbackProfile: GithubProfile = {
  login: "0xheycat",
  avatar_url: "https://github.com/0xheycat.png",
  html_url: "https://github.com/0xheycat",
  bio: null,
  public_repos: 0,
  followers: 0,
};

function headers(): HeadersInit {
  const result: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };

  if (process.env.GITHUB_TOKEN) {
    result.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  return result;
}

async function githubFetch<T>(path: string, fallback: T): Promise<T> {
  try {
    const response = await fetch(`https://api.github.com${path}`, {
      headers: headers(),
      next: { revalidate: 3600 },
    });

    if (!response.ok) return fallback;
    return (await response.json()) as T;
  } catch {
    return fallback;
  }
}

export function getGithubProfile() {
  return githubFetch<GithubProfile>("/users/0xheycat", fallbackProfile);
}

export function getGithubRepositories() {
  return githubFetch<GithubRepository[]>(
    "/users/0xheycat/repos?per_page=100&sort=updated",
    [],
  );
}
