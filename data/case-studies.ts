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
  prodseal: {
    title: 'ProdSeal',
    category: 'Production readiness and security',
    status: 'Live',
    summary:
      'A zero-dependency codebase preflight scanner, deterministic 5-pillar scorer, headless DOM probe, and universal hardening skill for AI coding agents.',
    repository: 'https://github.com/0xheycat/prodseal',
    sections: [
      {
        title: 'Why it exists',
        paragraphs: [
          'Shipping AI-assisted codebases safely requires deterministic evidence instead of subjective checklists. ProdSeal pairs static preflight scanning with domain playbooks mapped to OWASP Top 10, WCAG 2.2 AA, and Core Web Vitals.',
          'Every run produces reproducible severity receipts and a 0–100 score that blocks releases when critical security, build, or layout defects remain.',
        ],
      },
      {
        title: 'Current scope',
        paragraphs: [
          'Published as a zero-dependency npm CLI (`npx prodseal scan .`) alongside native adapters for 12+ AI coding agents.',
        ],
        items: [
          'Deterministic preflight scanner with SARIF, JSON, and Markdown outputs',
          '5-pillar 0–100 production-readiness scoring calculator',
          'Headless DOM metrology probe for overflow, contrast, and touch targets',
          'Redacted secret detection, gate-bypass checks, and CSS trap rules',
          'Universal agent skill adapters for Claude Code, Cursor, Codex, and Gemini CLI',
        ],
      },
      {
        title: 'How it is used',
        paragraphs: [
          'Run `npx prodseal scan .` locally or in GitHub Actions to generate a preflight receipt, review findings by P0–P3 wave, and re-run until every active gate passes.',
        ],
      },
      {
        title: 'Status',
        paragraphs: [
          'ProdSeal is live on npm (`prodseal`) and GitHub under an MIT license, actively used across HeyCatLabs web, MCP, and infrastructure repositories.',
        ],
      },
    ],
  },
  veriflowMcp: {
    title: 'Veriflow MCP',
    category: 'Verification runtime',
    status: 'Active',
    summary:
      'A separate runtime for installing dependencies and running repository checks without mixing verification with repository mutation.',
    repository: 'https://github.com/0xheycat/Veriflow-MCP',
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
          'The usual flow is inspect, prepare one coherent batch, commit to a feature branch, verify the branch with Veriflow MCP, and merge through a pull request.',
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
  pursr: {
    title: 'Pursr',
    category: 'Visual QA and browser tooling',
    status: 'Live',
    summary:
      'A visual QA toolkit for browser capture, accessibility audits, screenshot diffing, persistent browser sessions, and agent-driven inspection through MCP.',
    repository: 'https://github.com/0xheycat/pursr',
    sections: [
      {
        title: 'Why it exists',
        paragraphs: [
          'Browser review often requires separate tools for screenshots, visual regression, accessibility checks, interaction diagnostics, and reports.',
          'Pursr brings those workflows into one CLI, library, and MCP server so developers and coding agents can inspect the same rendered evidence.',
        ],
      },
      {
        title: 'Current scope',
        paragraphs: [
          'The project drives a locally installed Chromium-family browser through Playwright and keeps browser installation under the operator’s control.',
        ],
        items: [
          'Multi-viewport screenshots and visual baselines',
          'Pixel diffs and batched visual sweeps',
          'Accessibility audits with highlighted evidence',
          'Persistent MCP browser sessions and direct image responses',
          'HTML, CI, and PDF reporting',
        ],
      },
      {
        title: 'How it is used',
        paragraphs: [
          'A developer can use the CLI for repeatable capture plans or attach an agent through MCP for inspect, act, screenshot, diagnose, and verify loops.',
        ],
      },
      {
        title: 'Status',
        paragraphs: [
          'Pursr is published as a public Node.js package and remains under active development around visual operator workflows, browser diagnostics, and reusable QA evidence.',
        ],
      },
    ],
  },
  isometricGameSkills: {
    title: 'Isometric Game Agent Skills',
    category: 'Agent skills and game development',
    status: 'Active',
    summary:
      'An open toolkit of agent-ready skills covering isometric art pipelines, grid math, rendering, pathfinding, sprites, terrain, and asset automation.',
    repository: 'https://github.com/0xheycat/isometric-game-skills',
    sections: [
      {
        title: 'Why it exists',
        paragraphs: [
          'General coding agents frequently miss the visual and mathematical constraints that make isometric worlds align, render, and perform correctly.',
          'The repository records those workflows as reusable SKILL.md modules instead of relying on one-off prompts.',
        ],
      },
      {
        title: 'Current scope',
        paragraphs: [
          'The collection connects asset generation, asset processing, rendering, gameplay systems, and shipping checks into one documented pipeline.',
        ],
        items: [
          'ComfyUI art direction and asset generation workflows',
          'Seamless terrain, sprite, atlas, and autotiling guidance',
          'Tested isometric grid math and Canvas2D rendering references',
          'Pathfinding, picking, camera, and depth-sorting skills',
          'A dependency-free interactive browser demo',
        ],
      },
      {
        title: 'How it is used',
        paragraphs: [
          'Developers copy the relevant skill into Claude Code, Cursor, Codex, or another compatible agent environment and load only the workflow needed for the current task.',
        ],
      },
      {
        title: 'Status',
        paragraphs: [
          'The public repository includes validated skills, examples, tests, a live GitHub Pages demo, and an MIT license.',
        ],
      },
    ],
  },
  baseChecker: {
    title: 'Base Checker',
    category: 'Onchain wallet utility',
    status: 'Live',
    summary:
      'An unofficial Farcaster mini app that scores Base wallet activity and lets users explore transparent hypothetical airdrop-allocation models.',
    repository: 'https://github.com/0xheycat/baseairdrop',
    sections: [
      {
        title: 'Why it exists',
        paragraphs: [
          'Wallet activity is difficult to interpret from raw transaction history alone. Base Checker turns several onchain metrics into a readable activity score.',
          'The allocation model is explicitly hypothetical and is presented as a configurable simulation rather than an official eligibility claim.',
        ],
      },
      {
        title: 'Current scope',
        paragraphs: [
          'The application reads Base network activity and combines transaction count, active days, contract interactions, and balance into a weighted score.',
        ],
        items: [
          'Base wallet activity scoring',
          'Blockscout-powered onchain data',
          'Configurable allocation assumptions',
          'Farcaster mini app integration',
          'Mobile-first results and sharing flow',
        ],
      },
      {
        title: 'How it is used',
        paragraphs: [
          'A user supplies or connects a Base address, reviews the measured activity, and adjusts the simulation assumptions to understand how the illustrative estimate changes.',
        ],
      },
      {
        title: 'Status',
        paragraphs: [
          'The application is live on Vercel. It is not affiliated with Base or Coinbase and does not claim that a token or official airdrop exists.',
        ],
      },
    ],
  },
} satisfies Record<string, CaseStudy>;
