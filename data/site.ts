import type { BrandIconId } from '@/components/BrandIcons';

export type ProjectFilterGroup = 'all' | 'mcp' | 'qa-skills' | 'web3' | 'infra';

export type ProjectItem = {
  index: string;
  name: string;
  repoNames: readonly string[];
  href: string;
  caseStudyHref: string | null;
  liveHref: string | null;
  liveLabel: string | null;
  status: 'live' | 'active' | 'building';
  statusLabel?: string;
  filterGroup: Exclude<ProjectFilterGroup, 'all'>;
  category: string;
  description: string;
  capabilities: readonly string[];
  proofBadge: string;
  npmPackage?: string;
};

export const site = {
  name: '0xheycat',
  title: 'MCP servers, agent QA, and open-source tools.',
  description:
    'Building reliable verification runtimes, production-readiness scanners, reusable agent skills, and focused web3 utilities.',
  contact: {
    availability: 'Available for select projects',
    contactHref: '/#connect',
    sponsorUrl: 'https://github.com/sponsors/0xheycat',
    timezone: 'WIB · UTC+7 (Indonesia)',
    responseWindow: 'Replies within 24–48 hours',
  },
  services: [
    {
      index: '01',
      title: 'MCP Servers & Agent Tooling',
      detail:
        'Custom Model Context Protocol servers, isolated verification runtimes, and structured GitHub or workflow automation.',
    },
    {
      index: '02',
      title: 'Production Hardening & Visual QA',
      detail:
        'Deterministic codebase preflight audits (ProdSeal), OWASP/WCAG/CWV gates, and Playwright browser QA pipelines (Pursr).',
    },
    {
      index: '03',
      title: 'Next.js & Web3 Utilities',
      detail:
        'Fast App Router interfaces, Farcaster mini apps, and focused onchain developer utilities built for reliability.',
    },
  ],
  currentFocus: [
    'Hardening AI-assisted codebases with ProdSeal & Veriflow MCP',
    'Building reusable agent skills & browser QA loops with Pursr',
    'Shipping blueprint-based Discord & onchain utility flows',
  ],
  shippedLog: [
    {
      tag: 'npm · CLI',
      title: 'ProdSeal v1.0.1',
      detail:
        'Zero-dependency preflight scanner, deterministic 0–100 scorer, headless DOM probe, and 12+ AI coding agent adapters.',
      href: '/work/prodseal',
    },
    {
      tag: 'v1 Live · Demo',
      title: 'Isometric Game Skills',
      detail:
        'Reusable SKILL.md modules for isometric art, grid math, pathfinding, and Canvas2D rendering with a live browser demo.',
      href: '/work/isometric-game-skills',
    },
    {
      tag: 'MCP · OAuth 2.1',
      title: 'Veriflow MCP v2.0.0',
      detail:
        '47 MCP tools for isolated workspace install, typecheck, test, lint, and build verification with single-env VERIFY_TOKEN setup.',
      href: '/work/veriflow-mcp',
    },
  ],
  stackFlow: [
    {
      step: '01',
      name: 'ProdSeal',
      role: 'Preflight & Hardening',
      summary: 'Static scan, SARIF receipts, WCAG & CWV gates before commit.',
      href: '/work/prodseal',
    },
    {
      step: '02',
      name: 'Veriflow MCP',
      role: 'Isolated Verification',
      summary: 'Async install, typecheck, test, lint, and build in clean workspaces.',
      href: '/work/veriflow-mcp',
    },
    {
      step: '03',
      name: 'Pursr',
      role: 'Visual QA & Browser',
      summary: 'Playwright screenshots, pixel diffs, and accessibility evidence via MCP.',
      href: '/work/pursr',
    },
  ],
  profiles: [
    {
      label: 'GitHub',
      handle: '@0xheycat',
      href: 'https://github.com/0xheycat',
      detail: 'Repositories and source code',
      group: 'primary' as const,
      icon: 'github' as BrandIconId,
    },
    {
      label: 'X',
      handle: '@0xheycat',
      href: 'https://x.com/0xheycat',
      detail: 'Short project updates',
      group: 'primary' as const,
      icon: 'x' as BrandIconId,
    },
    {
      label: 'Farcaster',
      handle: '@heycat',
      href: 'https://farcaster.xyz/heycat',
      detail: 'Onchain posts and conversations',
      group: 'primary' as const,
      icon: 'farcaster' as BrandIconId,
    },
    {
      label: 'Talent',
      handle: 'builder profile',
      href: 'https://talent.app/5877a3d8-8c10-43f3-aed5-a73e462b5bc6/',
      detail: 'Builder credentials and ecosystem activity',
      group: 'secondary' as const,
      icon: 'talent' as BrandIconId,
    },
    {
      label: 'Telegram',
      handle: 'HaycatFAM',
      href: 'https://t.me/HaycatFAM',
      detail: 'HeyCat community channel',
      group: 'secondary' as const,
      icon: 'telegram' as BrandIconId,
    },
    {
      label: 'Discord',
      handle: 'HeyCatLabs',
      href: 'https://discord.gg/kemKpYTNKp',
      detail: 'Builder community and project discussion',
      group: 'secondary' as const,
      icon: 'discord' as BrandIconId,
    },
    {
      label: 'Zora',
      handle: '@heycats',
      href: 'https://zora.co/@heycats',
      detail: 'Onchain creative profile',
      group: 'secondary' as const,
      icon: 'zora' as BrandIconId,
    },
  ],
  systems: [
    {
      index: '01',
      name: 'ProdSeal',
      repoNames: ['prodseal'],
      href: 'https://github.com/0xheycat/prodseal',
      caseStudyHref: '/work/prodseal',
      liveHref: 'https://www.npmjs.com/package/prodseal',
      liveLabel: 'npm',
      status: 'live',
      filterGroup: 'qa-skills',
      category: 'production readiness',
      description:
        'Zero-dependency codebase preflight scanner, deterministic 0–100 scorer, headless DOM probe, and universal AI agent hardening skill.',
      capabilities: ['SARIF scanner', 'WCAG & CWV', 'agent skill'],
      proofBadge: 'npm v1.0.1',
      npmPackage: 'prodseal',
    },
    {
      index: '02',
      name: 'Isometric Game Skills',
      repoNames: ['isometric-game-skills'],
      href: 'https://github.com/0xheycat/isometric-game-skills',
      caseStudyHref: '/work/isometric-game-skills',
      liveHref: 'https://0xheycat.github.io/isometric-game-skills/demo/',
      liveLabel: 'Live Demo',
      status: 'active',
      statusLabel: 'v1 Live · Roadmap Open',
      filterGroup: 'qa-skills',
      category: 'agent skills',
      description:
        'Reusable agent skills for isometric art pipelines, grid math, Canvas2D rendering, pathfinding, and asset automation with an interactive browser demo.',
      capabilities: ['agent skills', 'game tooling', 'interactive demo'],
      proofBadge: 'Interactive Demo',
    },
    {
      index: '03',
      name: 'Veriflow MCP',
      repoNames: ['Veriflow-MCP', 'Purr-Verify-MCP'],
      href: 'https://github.com/0xheycat/Veriflow-MCP',
      caseStudyHref: '/work/veriflow-mcp',
      liveHref: null,
      liveLabel: null,
      status: 'live',
      filterGroup: 'mcp',
      category: 'verification runtime',
      description:
        'Isolated verification runtime with 47 MCP tools, OAuth 2.1, and single-env setup for running install, typecheck, test, lint, and build jobs.',
      capabilities: ['47 MCP tools', 'OAuth 2.1', 'isolated runtime'],
      proofBadge: '47 MCP tools · OAuth 2.1',
    },
    {
      index: '04',
      name: 'Pursr',
      repoNames: ['pursr'],
      href: 'https://github.com/0xheycat/pursr',
      caseStudyHref: '/work/pursr',
      liveHref: 'https://pursr.xyz/',
      liveLabel: 'Live',
      status: 'live',
      filterGroup: 'qa-skills',
      category: 'visual QA',
      description:
        'Browser capture, visual regression, accessibility auditing, reports, and persistent MCP sessions for coding agents.',
      capabilities: ['visual diff', 'browser MCP', 'accessibility'],
      proofBadge: 'pursr.xyz',
    },
    {
      index: '05',
      name: 'Purr GitHub MCP',
      repoNames: ['Purr-github-MCP', 'Purr-GitHub-MCP'],
      href: 'https://github.com/0xheycat/Purr-github-MCP',
      caseStudyHref: '/work/purr-github',
      liveHref: null,
      liveLabel: null,
      status: 'live',
      filterGroup: 'mcp',
      category: 'repository operations',
      description:
        'GitHub operations layer for repository inspection, atomic batched file commits, secret scanning, and pull request workflows.',
      capabilities: ['batch commits', 'PR workflow', 'secret scan'],
      proofBadge: 'Batch & PR MCP',
    },
    {
      index: '06',
      name: 'Base Checker',
      repoNames: ['baseairdrop'],
      href: 'https://github.com/0xheycat/baseairdrop',
      caseStudyHref: '/work/base-checker',
      liveHref: 'https://baseairdrop-mu.vercel.app/',
      liveLabel: 'Live App',
      status: 'live',
      filterGroup: 'web3',
      category: 'onchain utility',
      description:
        'A Farcaster mini app for Base wallet activity scoring and transparent hypothetical allocation simulations.',
      capabilities: ['wallet scoring', 'Base data', 'Farcaster'],
      proofBadge: 'Live App',
    },
    {
      index: '07',
      name: 'X-Discord-Builder',
      repoNames: ['X-Discord-Builder'],
      href: 'https://github.com/0xheycat/X-Discord-Builder',
      caseStudyHref: null,
      liveHref: null,
      liveLabel: null,
      status: 'building',
      filterGroup: 'infra',
      category: 'Discord tooling',
      description:
        'Discord server tooling built around reusable blueprints and controlled execution.',
      capabilities: ['blueprints', 'server changes', 'Discord setup'],
      proofBadge: 'Blueprint Engine',
    },
    {
      index: '08',
      name: 'HeyCatLabs',
      repoNames: ['heycatlabs'],
      href: 'https://github.com/0xheycat/heycatlabs',
      caseStudyHref: null,
      liveHref: 'https://www.0xheycat.web.id/',
      liveLabel: 'Live',
      status: 'active',
      filterGroup: 'infra',
      category: 'public index',
      description:
        'This flagship website and public index for 0xheycat projects, AI-native /llms.txt directory, and live repository telemetry.',
      capabilities: ['Next.js 16', '/llms.txt', 'live telemetry'],
      proofBadge: '0xheycat.web.id',
    },
  ] satisfies ProjectItem[],
  capabilities: [
    {
      title: 'MCP projects',
      description: 'Tools for repository operations and runtime verification.',
      icon: 'Bot' as const,
    },
    {
      title: 'Product work',
      description: 'Interfaces and utilities built around specific user flows.',
      icon: 'Code2' as const,
    },
    {
      title: 'Web3 experiments',
      description: 'Wallet, identity, community, and onchain product research.',
      icon: 'Blocks' as const,
    },
  ],
  stack: [
    'TypeScript',
    'Next.js',
    'React',
    'Node.js',
    'Bun',
    'MCP',
    'Playwright',
    'GitHub API',
    'Discord',
    'Web3',
  ],
} as const;
