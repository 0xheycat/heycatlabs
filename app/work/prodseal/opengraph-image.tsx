import { createOgImage, OG_SIZE } from '@/lib/og';

export const size = OG_SIZE;
export const contentType = 'image/png';
export const alt = 'ProdSeal — Zero-dependency codebase preflight scanner and AI agent hardening skill';

export default function Image() {
  return createOgImage({
    eyebrow: 'Case Study · Production Readiness',
    title: 'ProdSeal',
    subtitle:
      'Zero-dependency preflight scanner, deterministic 0–100 scorer, headless DOM probe, and universal AI agent hardening skill.',
    badge: 'npm v1.0.1 · MIT',
  });
}
