import { AtSign, Code2, Radio, Send } from 'lucide-react';

export const site = {
  name: '0xheycat',
  title: 'Tools, workflows, and experiments by 0xheycat.',
  description:
    'A public index of MCP projects, repository automation, Discord tooling, and web3 experiments. Updated as the work changes.',
  profiles: [
    {
      label: 'GitHub',
      handle: '@0xheycat',
      href: 'https://github.com/0xheycat',
      detail: 'Repositories and source code',
      icon: Code2,
    },
    {
      label: 'X',
      handle: '@0xheycat',
      href: 'https://x.com/0xheycat',
      detail: 'Short project updates',
      icon: AtSign,
    },
    {
      label: 'Farcaster',
      handle: '@heycat',
      href: 'https://farcaster.xyz/heycat',
      detail: 'Onchain profile and conversations',
      icon: Radio,
    },
    {
      label: 'Talent Protocol',
      handle: 'builder profile',
      href: 'https://talent.app/5877a3d8-8c10-43f3-aed5-a73e462b5bc6/',
      detail: 'Builder credentials and activity',
      icon: Code2,
    },
    {
      label: 'Telegram',
      handle: 'HaycatFAM',
      href: 'https://t.me/HaycatFAM',
      detail: 'Community chat',
      icon: Send,
    },
    {
      label: 'Zora',
      handle: '@heycats',
      href: 'https://zora.co/@heycats',
      detail: 'Onchain media and releases',
      icon: Radio,
    },
  ],
  systems: [
    {
      index: '01',
      name: 'Purr Verify MCP',
      repoNames: ['Purr-Verify-MCP'],
      href: 'https://github.com/0xheycat/Purr-Verify-MCP',
      status: 'live',
      category: 'verification runtime',
      description:
        'A verification service for running install, typecheck, test, lint, and build commands in isolated workspaces.',
      capabilities: ['async jobs', 'isolated runtime', 'build results'],
    },
    {
      index: '02',
      name: 'Purr GitHub MCP',
      repoNames: ['Purr-github-MCP', 'Purr-GitHub-MCP'],
      href: 'https://github.com/0xheycat/Purr-github-MCP',
      status: 'live',
      category: 'repository operations',
      description:
        'GitHub operations for repository inspection, file updates, commits, and pull request workflows.',
      capabilities: ['repository reads', 'file changes', 'PR workflow'],
    },
    {
      index: '03',
      name: 'X-Discord-Builder',
      repoNames: ['X-Discord-Builder'],
      href: 'https://github.com/0xheycat/X-Discord-Builder',
      status: 'building',
      category: 'Discord tooling',
      description:
        'Discord server tooling built around reusable blueprints and controlled execution.',
      capabilities: ['blueprints', 'server changes', 'Discord setup'],
    },
    {
      index: '04',
      name: 'HeyCatLabs',
      repoNames: ['heycatlabs'],
      href: 'https://github.com/0xheycat/heycatlabs',
      status: 'active',
      category: 'public index',
      description:
        'This website and public index for 0xheycat projects, profiles, and ongoing experiments.',
      capabilities: ['project index', 'public profiles', 'experiments'],
    },
  ],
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
    'GitHub API',
    'Discord',
    'Web3',
    'Automation',
  ],
} as const;
