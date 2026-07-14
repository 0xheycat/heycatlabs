import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

const title = '0xheycat — Developer Tools, Agent Infrastructure, Onchain Experiments';
const description = 'Personal developer hub for 0xheycat: MCP infrastructure, automation systems, developer tooling, and practical Web3 experiments.';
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
    type: 'website',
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
    { media: '(prefers-color-scheme: dark)', color: '#07090f' },
    { media: '(prefers-color-scheme: light)', color: '#f7f8fb' },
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

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
        {children}
      </body>
    </html>
  );
}
