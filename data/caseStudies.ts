export type CaseStudy = {
  slug: string;
  eyebrow: string;
  title: string;
  summary: string;
  status: string;
  repository: string;
  purpose: string;
  problem: string;
  approach: string;
  responsibilities: string[];
  evidence: string[];
  currentState: string;
};

export const caseStudies = {
  purrVerify: {
    slug: 'purr-verify',
    eyebrow: 'Verification runtime',
    title: 'Purr Verify MCP',
    summary:
      'A remote verification service for running repository checks in isolated workspaces and returning structured results to an agent.',
    status: 'Active',
    repository: 'https://github.com/0xheycat/Purr-Verify-MCP',
    purpose:
      'Give repository agents a separate runtime for install, typecheck, test, lint, and production build commands without mixing execution with repository editing.',
    problem:
      'Repository changes need evidence, but long-running commands are unreliable when they are executed inline or mixed into tools that also modify source code.',
    approach:
      'The service accepts bounded verification jobs, clones a requested repository ref into an isolated workspace, runs allowlisted commands asynchronously, and exposes job status for polling.',
    responsibilities: [
      'Separate runtime verification from GitHub file and pull request operations.',
      'Keep install, build, test, and typecheck work asynchronous.',
      'Return command status, exit codes, durations, and summarized logs.',
      'Use explicit timeout and retry rules for predictable agent behavior.',
    ],
    evidence: [
      'Async verification jobs with queued, running, and terminal states.',
      'Allowlisted command patterns and isolated workspaces.',
      'Structured install strategy and toolchain reporting.',
      'Post-merge verification used by HeyCatLabs repository changes.',
    ],
    currentState:
      'The service is used for live repository verification. Current work focuses on reliability, reproducible installs, and clearer failure evidence.',
  },
  purrGithub: {
    slug: 'purr-github',
    eyebrow: 'Repository operations',
    title: 'Purr GitHub MCP',
    summary:
      'A GitHub operations layer for repository inspection, controlled file updates, commits, pull requests, and review evidence.',
    status: 'Active',
    repository: 'https://github.com/0xheycat/Purr-github-MCP',
    purpose:
      'Let an agent inspect and modify repositories through explicit tools while keeping verification work in a separate runtime.',
    problem:
      'Generic repository access makes it easy to mix reads, edits, commits, and verification into one unclear workflow. That increases the chance of accidental changes and weak audit trails.',
    approach:
      'The MCP exposes focused repository tools for reading files, applying patches, committing coherent batches, opening pull requests, and attaching verification results.',
    responsibilities: [
      'Read repository metadata, files, branches, commits, and pull requests.',
      'Apply bounded text changes with secret scanning before commit.',
      'Keep branch and pull request actions explicit and reviewable.',
      'Route runtime checks to Purr Verify MCP instead of executing code directly.',
    ],
    evidence: [
      'Batch file commits and unified diff workflows.',
      'Pull request creation, comments, and merge operations as separate tools.',
      'Repository verification plans without pretending to run code.',
      'Used to build and review the HeyCatLabs website changes.',
    ],
    currentState:
      'The repository operations are active. Current work focuses on safer defaults, clearer approval boundaries, and reusable workflows across projects.',
  },
} satisfies Record<string, CaseStudy>;
