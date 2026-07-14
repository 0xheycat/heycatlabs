import { AtSign, Code2, Radio } from 'lucide-react';

export const site = {
  name: '0xheycat',
  title: 'Developer tools, agent infrastructure, and onchain experiments.',
  description: 'Independent developer building MCP infrastructure, automation systems, developer tooling, and practical onchain products.',
  profiles: [
    { label: 'GitHub', handle: '@0xheycat', href: 'https://github.com/0xheycat', icon: Code2 },
    { label: 'X', handle: '@0xheycat', href: 'https://x.com/0xheycat', icon: AtSign },
    { label: 'Farcaster', handle: '@0xheycat', href: 'https://warpcast.com/0xheycat', icon: Radio },
  ],
  capabilities: [
    {
      title: 'Agent infrastructure',
      description: 'MCP servers and execution workflows that let agents inspect, build, verify, and ship real work.',
      icon: 'Bot' as const,
    },
    {
      title: 'Product engineering',
      description: 'Focused interfaces and dependable systems built around what users actually need to complete.',
      icon: 'Code2' as const,
    },
    {
      title: 'Onchain experiments',
      description: 'Wallet-native utilities, data products, and open experiments across crypto ecosystems.',
      icon: 'Blocks' as const,
    },
  ],
};
