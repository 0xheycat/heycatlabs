import { AtSign, Code2, Radio } from 'lucide-react';

export const site = {
  name: '0xheycat',
  title: 'Developer tools and agent infrastructure.',
  description: '0xheycat builds MCP systems, automation workflows, developer tooling, and practical onchain products.',
  profiles: [
    { label: 'GitHub', handle: '@0xheycat', href: 'https://github.com/0xheycat', icon: Code2 },
    { label: 'X', handle: '@0xheycat', href: 'https://x.com/0xheycat', icon: AtSign },
    { label: 'Farcaster', handle: '@0xheycat', href: 'https://warpcast.com/0xheycat', icon: Radio },
  ],
  capabilities: [
    {
      title: 'Agent infrastructure',
      description: 'MCP servers and execution workflows that help agents inspect, build, verify, and ship real work.',
      icon: 'Bot' as const,
    },
    {
      title: 'Product engineering',
      description: 'Focused interfaces and dependable systems built around practical user flows.',
      icon: 'Code2' as const,
    },
    {
      title: 'Onchain experiments',
      description: 'Wallet-native utilities, data products, and open experiments across crypto ecosystems.',
      icon: 'Blocks' as const,
    },
  ],
};
