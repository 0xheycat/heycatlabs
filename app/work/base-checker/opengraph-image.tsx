import { createOgImage, OG_SIZE } from '@/lib/og';

export const size = OG_SIZE;
export const contentType = 'image/png';
export const alt = 'Base Checker — Farcaster mini app for Base wallet activity scoring';

export default function Image() {
  return createOgImage({
    eyebrow: 'Case Study · Onchain Utility',
    title: 'Base Checker',
    subtitle:
      'Farcaster mini app for Base wallet activity scoring and transparent hypothetical allocation simulations.',
    badge: 'Live App · Base',
  });
}
