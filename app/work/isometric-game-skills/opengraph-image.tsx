import { createOgImage, OG_SIZE } from '@/lib/og';

export const size = OG_SIZE;
export const contentType = 'image/png';
export const alt = 'Isometric Game Agent Skills — Reusable AI skills and live interactive demo';

export default function Image() {
  return createOgImage({
    eyebrow: 'Case Study · Agent Skills',
    title: 'Isometric Game Skills',
    subtitle:
      'Reusable SKILL.md workflows for isometric art pipelines, grid math, Canvas2D rendering, and pathfinding.',
    badge: 'v1 Live · Interactive Demo',
  });
}
