import { createOgImage, OG_SIZE } from '@/lib/og';

export const alt = '0xheycat — MCP Infrastructure, Security & AI Agent Tools';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function Image() {
  return createOgImage({
    eyebrow: '0xheycat · builder',
    title: 'Tools for AI agents, verification, and the open web.',
    subtitle: 'ProdSeal · Isometric Game Skills · Veriflow MCP · Pursr · Purr GitHub MCP',
    badge: 'MCP · Security · Visual QA · Web3',
  });
}
