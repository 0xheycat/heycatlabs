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

export type GithubResult<T> = {
  data: T;
  source: 'live' | 'fallback';
};

const fallbackProfile: GithubProfile = {
  login: '0xheycat',
  avatar_url: 'https://github.com/0xheycat.png',
  html_url: 'https://github.com/0xheycat',
  bio: 'MCP projects, repository tooling, and web3 experiments.',
  public_repos: 0,
  followers: 0,
};

const fallbackRepositories: GithubRepository[] = [
  {
    id: 1,
    name: 'heycatlabs',
    description: 'Public project index and developer profile for 0xheycat.',
    html_url: 'https://github.com/0xheycat/heycatlabs',
    homepage: null,
    language: 'TypeScript',
    stargazers_count: 0,
    forks_count: 0,
    fork: false,
    archived: false,
    updated_at: '2026-07-15T00:00:00.000Z',
  },
  {
    id: 2,
    name: 'Purr-Verify-MCP',
    description: 'Runtime verification service for repository workflows.',
    html_url: 'https://github.com/0xheycat/Purr-Verify-MCP',
    homepage: null,
    language: 'TypeScript',
    stargazers_count: 0,
    forks_count: 0,
    fork: false,
    archived: false,
    updated_at: '2026-07-15T00:00:00.000Z',
  },
  {
    id: 3,
    name: 'Purr-github-MCP',
    description: 'GitHub repository operations for controlled agent execution.',
    html_url: 'https://github.com/0xheycat/Purr-github-MCP',
    homepage: null,
    language: 'TypeScript',
    stargazers_count: 0,
    forks_count: 0,
    fork: false,
    archived: false,
    updated_at: '2026-07-15T00:00:00.000Z',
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

async function githubFetchResult<T>(path: string, fallback: T): Promise<GithubResult<T>> {
  try {
    const response = await fetch(`https://api.github.com${path}`, {
      headers: githubHeaders(),
      next: { revalidate: 3600 },
    });

    if (!response.ok) return { data: fallback, source: 'fallback' };
    return { data: (await response.json()) as T, source: 'live' };
  } catch {
    return { data: fallback, source: 'fallback' };
  }
}

export function getGithubProfileResult() {
  return githubFetchResult<GithubProfile>('/users/0xheycat', fallbackProfile);
}

export function getGithubRepositoriesResult() {
  return githubFetchResult<GithubRepository[]>(
    '/users/0xheycat/repos?per_page=100&sort=updated',
    fallbackRepositories,
  );
}

export async function getGithubProfile() {
  return (await getGithubProfileResult()).data;
}

export async function getGithubRepositories() {
  return (await getGithubRepositoriesResult()).data;
}
