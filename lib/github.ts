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
  available: boolean;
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
    id: 0,
    name: 'prodseal',
    description: 'Zero-dependency codebase preflight scanner, DOM probe, and universal AI agent hardening skill.',
    html_url: 'https://github.com/0xheycat/prodseal',
    homepage: 'https://www.npmjs.com/package/prodseal',
    language: 'JavaScript',
    stargazers_count: 0,
    forks_count: 0,
    fork: false,
    archived: false,
    updated_at: '1970-01-01T00:00:00.000Z',
  },
  {
    id: 1,
    name: 'heycatlabs',
    description: 'Public index for projects, experiments, and profiles.',
    html_url: 'https://github.com/0xheycat/heycatlabs',
    homepage: null,
    language: 'TypeScript',
    stargazers_count: 0,
    forks_count: 0,
    fork: false,
    archived: false,
    updated_at: '1970-01-01T00:00:00.000Z',
  },
  {
    id: 2,
    name: 'Veriflow-MCP',
    description: 'Runtime verification server for agent-driven development workflows.',
    html_url: 'https://github.com/0xheycat/Veriflow-MCP',
    homepage: null,
    language: 'TypeScript',
    stargazers_count: 0,
    forks_count: 0,
    fork: false,
    archived: false,
    updated_at: '1970-01-01T00:00:00.000Z',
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
    updated_at: '1970-01-01T00:00:00.000Z',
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

async function githubFetch<T>(path: string, fallback: T): Promise<GithubResult<T>> {
  try {
    const response = await fetch(`https://api.github.com${path}`, {
      headers: githubHeaders(),
      signal: AbortSignal.timeout(8000),
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      return { data: fallback, available: false };
    }

    return { data: (await response.json()) as T, available: true };
  } catch {
    return { data: fallback, available: false };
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
