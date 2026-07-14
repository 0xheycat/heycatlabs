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
  login: '0xheycat',
  avatar_url: 'https://github.com/0xheycat.png',
  html_url: 'https://github.com/0xheycat',
  bio: 'Developer building practical tools, experiments, and open-source systems.',
  public_repos: 0,
  followers: 0,
};

const fallbackRepositories: GithubRepository[] = [
  {
    id: 1,
    name: 'heycatlabs',
    description: 'Personal developer hub for projects, experiments, and public identity.',
    html_url: 'https://github.com/0xheycat/heycatlabs',
    homepage: null,
    language: 'TypeScript',
    stargazers_count: 0,
    forks_count: 0,
    fork: false,
    archived: false,
    updated_at: new Date().toISOString(),
  },
  {
    id: 2,
    name: 'Purr-Verify-MCP',
    description: 'Runtime verification server for agent-driven development workflows.',
    html_url: 'https://github.com/0xheycat/Purr-Verify-MCP',
    homepage: null,
    language: 'TypeScript',
    stargazers_count: 0,
    forks_count: 0,
    fork: false,
    archived: false,
    updated_at: new Date().toISOString(),
  },
  {
    id: 3,
    name: 'Purr-github-MCP',
    description: 'GitHub repository operations for safe agent execution.',
    html_url: 'https://github.com/0xheycat/Purr-github-MCP',
    homepage: null,
    language: 'TypeScript',
    stargazers_count: 0,
    forks_count: 0,
    fork: false,
    archived: false,
    updated_at: new Date().toISOString(),
  },
];

function githubHeaders(): HeadersInit {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  return headers;
}

async function githubFetch<T>(path: string, fallback: T): Promise<T> {
  try {
    const response = await fetch(`https://api.github.com${path}`, {
      headers: githubHeaders(),
      next: { revalidate: 3600 },
    });

    if (!response.ok) return fallback;
    return (await response.json()) as T;
  } catch {
    return fallback;
  }
}

export function getGithubProfile() {
  return githubFetch<GithubProfile>('/users/0xheycat', fallbackProfile);
}

export function getGithubRepositories() {
  return githubFetch<GithubRepository[]>(
    '/users/0xheycat/repos?per_page=100&sort=updated',
    fallbackRepositories,
  );
}
