import { AtSign, Code2, Radio } from 'lucide-react';

export const site = {
  name: '0xheycat',
  title: 'Developer systems for agents, teams, and onchain products.',
  description:
    'I build MCP infrastructure, automation workflows, and focused product tools that move technical work from inspection to verified execution.',
  profiles: [
    {
      label: 'GitHub',
      handle: '@0xheycat',
      href: 'https://github.com/0xheycat',
      detail: 'Source, systems, and active builds',
      icon: Code2,
    },
    {
      label: 'X',
      handle: '@0xheycat',
      href: 'https://x.com/0xheycat',
      detail: 'Build notes and product direction',
      icon: AtSign,
    },
    {
      label: 'Farcaster',
      handle: '@0xheycat',
      href: 'https://warpcast.com/0xheycat',
      detail: 'Onchain identity and conversations',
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
        'Runs install, typecheck, test, lint, and build gates in isolated workspaces with structured evidence for agent-driven development.',
      capabilities: ['async jobs', 'isolated runtime', 'build evidence'],
    },
    {
      index: '02',
      name: 'Purr GitHub MCP',
      repoNames: ['Purr-github-MCP', 'Purr-GitHub-MCP'],
      href: 'https://github.com/0xheycat/Purr-github-MCP',
      status: 'live',
      category: 'repository execution',
      description:
        'A controlled GitHub operations layer for inspecting repositories, applying patches, committing changes, and managing pull requests.',
      capabilities: ['repository audit', 'safe commits', 'PR workflow'],
    },
    {
      index: '03',
      name: 'X-Discord-Builder',
      repoNames: ['X-Discord-Builder'],
      href: 'https://github.com/0xheycat/X-Discord-Builder',
      status: 'building',
      category: 'community automation',
      description:
        'Blueprint-driven Discord server construction designed for reusable, auditable, and live agent execution workflows.',
      capabilities: ['blueprints', 'live execution', 'Discord systems'],
    },
    {
      index: '04',
      name: 'HeyCatLabs',
      repoNames: ['heycatlabs'],
      href: 'https://github.com/0xheycat/heycatlabs',
      status: 'active',
      category: 'developer lab',
      description:
        'The public home for 0xheycat projects, experiments, identity, and the systems being developed across MCP and web3.',
      capabilities: ['product direction', 'public identity', 'experiments'],
    },
  ],
  capabilities: [
    {
      title: 'Agent infrastructure',
      description:
        'MCP servers and execution workflows for inspecting, building, verifying, and shipping technical work.',
      icon: 'Bot' as const,
    },
    {
      title: 'Product engineering',
      description:
        'Focused interfaces and dependable systems built around practical user flows.',
      icon: 'Code2' as const,
    },
    {
      title: 'Onchain experiments',
      description:
        'Wallet-native utilities, data products, and open experiments across crypto ecosystems.',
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
