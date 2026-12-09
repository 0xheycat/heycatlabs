import { createOgImage, OG_SIZE } from '@/lib/og';

export const size = OG_SIZE;
export const contentType = 'image/png';
export const alt = 'Pursr — Visual QA, browser capture, and accessibility MCP server';

export default function Image() {
  return createOgImage({
    eyebrow: 'Case Study · Visual QA',
    title: 'Pursr',
    subtitle:
      'Playwright browser capture, visual regression diffs, accessibility audits, and persistent MCP sessions for coding agents.',
    badge: 'Live · pursr.xyz',
  });
}
