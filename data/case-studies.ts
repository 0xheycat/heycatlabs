export type CaseStudy = {
  title: string;
  category: string;
  status: string;
  summary: string;
  repository: string;
  sections: {
    title: string;
    paragraphs: string[];
    items?: string[];
  }[];
};

export const caseStudies = {
  purrVerify: {
    title: 'Purr Verify MCP',
    category: 'Verification runtime',
    status: 'Active',
    summary:
      'A separate runtime for installing dependencies and running repository checks without mixing verification with repository mutation.',
    repository: 'https://github.com/0xheycat/Purr-Verify-MCP',
    sections: [
      {
        title: 'Why it exists',
        paragraphs: [
          'Agent-driven repository work still needs the same evidence as human development: a clean install, type checking, tests, lint, and a production build.',
          'The verification service keeps that runtime work separate from the tools that edit GitHub repositories.',
        ],
      },
      {
        title: 'Current scope',
        paragraphs: [
          'The server clones a requested repository reference into an isolated workspace, runs allowlisted commands, and returns structured job results.',
        ],
        items: [
          'Asynchronous verification jobs',
          'Explicit command and job timeout policies',
          'Allowlisted install, test, typecheck, lint, and build commands',
          'Structured command output and terminal job status',
          'Separate read-only verification role',
        ],
      },
      {
        title: 'How it is used',
        paragraphs: [
          'A repository change is committed first. The verification job then checks that exact branch or commit. The result can be attached to a pull request before merge and repeated on the default branch afterward.',
        ],
      },
      {
        title: 'Status',
        paragraphs: [
          'The project is active and used for verification across the current HeyCatLabs repository workflows. Work continues around reproducibility, job retention, and clearer failure evidence.',
        ],
      },
    ],
  },
  purrGithub: {
    title: 'Purr GitHub MCP',
    category: 'Repository operations',
    status: 'Active',
    summary:
      'A GitHub operations layer for repository inspection, deliberate file changes, commits, branches, and pull request workflows.',
    repository: 'https://github.com/0xheycat/Purr-github-MCP',
    sections: [
      {
        title: 'Why it exists',
        paragraphs: [
          'Repository automation becomes easier to review when read operations, file mutations, commits, and pull request actions are exposed as explicit tools instead of a general shell.',
          'The project focuses on clear boundaries around what an agent can inspect and what it can change.',
        ],
      },
      {
        title: 'Current scope',
        paragraphs: [
          'The server supports repository metadata and file reads, batched text changes, branch workflows, pull requests, comments, and merge operations.',
        ],
        items: [
          'Repository and file inspection',
          'Batch text commits and unified diff application',
          'Feature branch and pull request workflows',
          'Verification result comments',
          'Secret scanning before supported mutations',
        ],
      },
      {
        title: 'How it is used',
        paragraphs: [
          'The usual flow is inspect, prepare one coherent batch, commit to a feature branch, verify the branch with Purr Verify MCP, and merge through a pull request.',
        ],
      },
      {
        title: 'Status',
        paragraphs: [
          'The project is active. Current improvements focus on larger safe batches, clearer evidence around mutations, and dependable pull request workflows.',
        ],
      },
    ],
  },
} satisfies Record<string, CaseStudy>;
