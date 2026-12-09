import { createOgImage, OG_SIZE } from '@/lib/og';

export const size = OG_SIZE;
export const contentType = 'image/png';
export const alt = 'Veriflow MCP — Isolated repository verification runtime with 47 MCP tools';

export default function Image() {
  return createOgImage({
    eyebrow: 'Case Study · Verification Runtime',
    title: 'Veriflow MCP',
    subtitle:
      'Isolated workspace runtime with 47 MCP tools, OAuth 2.1, and single-env VERIFY_TOKEN setup for repo checks.',
    badge: 'v2.0.0 · 47 MCP Tools',
  });
}
