import type { CSSProperties } from 'react';
import { brandIcons, type BrandIconId } from '@/components/BrandIcons';
import styles from './SocialHighlightCards.module.css';

export type SocialProfileItem = {
  label: string;
  handle: string;
  href: string;
  icon: BrandIconId;
};

const highlightByIcon: Record<BrandIconId, string> = {
  github: 'var(--accent)',
  x: 'var(--text)',
  farcaster: '#8a63d2',
  talent: 'var(--cyan)',
  telegram: '#0284c7',
  discord: '#5865f2',
  zora: '#2563eb',
};

export function SocialHighlightCards({
  profiles,
}: {
  profiles: readonly SocialProfileItem[];
}) {
  return (
    <ul className={styles.socialHighlightGrid}>
      {profiles.map(({ label, href, handle, icon }) => {
        const Icon = brandIcons[icon];
        const highlight = highlightByIcon[icon] ?? 'var(--accent)';

        return (
          <li key={label}>
            <a
              href={href}
              target="_blank"
              rel="me noreferrer"
              className={styles.socialHighlightCard}
              aria-label={`${label} (${handle})`}
              title={`${label} · ${handle}`}
              style={{ '--social-highlight': highlight } as CSSProperties}
            >
              <span className={styles.socialHighlightGlow} aria-hidden="true" />
              <span className={styles.socialHighlightBeam} aria-hidden="true" />
              <span className={styles.socialHighlightIcon}>
                <Icon size={20} />
              </span>
              <span className={styles.socialHighlightLabel}>{label}</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
