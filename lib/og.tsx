import { ImageResponse } from 'next/og';

export const OG_SIZE = { width: 1200, height: 630 };

export function createOgImage({
  eyebrow,
  title,
  subtitle,
  badge,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  badge?: string;
}) {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '68px 72px',
          background: '#0b0a08',
          color: '#f2ecd9',
          fontFamily: 'sans-serif',
          border: '1px solid rgba(242, 236, 217, 0.12)',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: 24,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ color: '#f3a51f', fontWeight: 700 }}>/</span>
            <span style={{ fontWeight: 700 }}>heycat</span>
            <span style={{ color: '#8f8778' }}>/labs</span>
          </div>
          <span
            style={{
              color: '#f3a51f',
              fontSize: 20,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
            }}
          >
            {eyebrow}
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div
            style={{
              fontSize: 66,
              fontWeight: 700,
              lineHeight: 1.06,
              letterSpacing: '-0.03em',
              maxWidth: 1020,
            }}
          >
            {title}
          </div>
          <div style={{ fontSize: 26, color: '#cec5ae', lineHeight: 1.4, maxWidth: 940 }}>
            {subtitle}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div
              style={{
                width: 96,
                height: 8,
                background: '#f3a51f',
                borderRadius: 999,
              }}
            />
            {badge ? (
              <span style={{ fontSize: 20, color: '#8f8778' }}>{badge}</span>
            ) : null}
          </div>
          <span style={{ fontSize: 22, color: '#8f8778' }}>0xheycat.web.id</span>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
