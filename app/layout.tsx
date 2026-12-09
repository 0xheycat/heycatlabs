import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import type { ReactNode } from 'react';
import { SITE_URL } from '@/lib/seo';
import './globals.css';

const geistSans = Geist({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-geist-sans',
});

const geistMono = Geist_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-geist-mono',
});

const title = '0xheycat — MCP Servers, AI Agent Tools & Web3 Experiments';
const description =
  'Open-source MCP servers, AI agent tooling, browser and visual QA, GitHub automation, isometric game skills, and web3 experiments by 0xheycat (HeyCatLabs).';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: '/',
  },
  title,
  description,
  applicationName: 'HeyCatLabs',
  authors: [{ name: '0xheycat', url: 'https://github.com/0xheycat' }],
  creator: '0xheycat',
  publisher: '0xheycat',
  keywords: [
    'MCP server',
    'Model Context Protocol',
    'AI agent tools',
    'ProdSeal',
    'Veriflow MCP',
    'Isometric Game Skills',
    'Pursr',
    'GitHub MCP server',
    'browser automation',
    'visual QA',
    'accessibility audit',
    'web3 tools',
    '0xheycat',
    'HeyCatLabs',
  ],
  manifest: '/manifest.webmanifest',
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

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
      data-theme="dark"
      suppressHydrationWarning
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
        {children}
      </body>
    </html>
  );
}
