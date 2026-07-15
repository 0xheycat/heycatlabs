import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import type { ReactNode } from 'react';
import { site } from '@/data/site';
import './globals.css';

const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

const title = '0xheycat — Projects, Tools, and Public Work';
const description =
  'A public index of 0xheycat projects, MCP tooling, repository automation, Discord tools, and web3 experiments.';
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://heycatlabs.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: 'HeyCatLabs',
  authors: [{ name: '0xheycat', url: 'https://github.com/0xheycat' }],
  creator: '0xheycat',
  publisher: '0xheycat',
  manifest: '/site.webmanifest',
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title,
    description,
    type: 'profile',
    siteName: 'HeyCatLabs',
    url: '/',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    creator: '@0xheycat',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'dark light',
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#0b0a08' },
    { media: '(prefers-color-scheme: light)', color: '#f3ecdc' },
  ],
};

const themeBootstrap = `
  try {
    const saved = localStorage.getItem('theme') || 'system';
    const resolved = saved === 'system'
      ? (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark')
      : saved;
    document.documentElement.dataset.theme = resolved;
  } catch (_) {
    document.documentElement.dataset.theme = 'dark';
  }
`;

const profileJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  name: title,
  url: siteUrl,
  mainEntity: {
    '@type': 'Person',
    name: '0xheycat',
    alternateName: 'heycat',
    url: siteUrl,
    sameAs: site.profiles.map((profile) => profile.href),
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(profileJsonLd).replace(/</g, '\\u003c'),
          }}
        />
        {children}
      </body>
    </html>
  );
}
