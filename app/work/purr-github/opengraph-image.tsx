import { createOgImage, OG_SIZE } from '@/lib/og';

export const size = OG_SIZE;
export const contentType = 'image/png';
export const alt = 'Purr GitHub MCP — Repository operations, batch commits, and PR workflows';

export default function Image() {
  return createOgImage({
    eyebrow: 'Case Study · Repository Operations',
    title: 'Purr GitHub MCP',
    subtitle:
      'Explicit GitHub operations layer for repository inspection, atomic batched commits, secret scanning, and PR workflows.',
    badge: 'Live · MCP Server',
  });
}
