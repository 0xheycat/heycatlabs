import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import type { ReactNode } from 'react';
import './globals.css';
import './refinements.css';
import './mobile-audit.css';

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
  'Open-source MCP servers, AI agent tooling, browser and visual QA, GitHub automation, Discord tooling, and web3 experiments by 0xheycat (HeyCatLabs).';
const siteUrl = 'https://0xheycat.xyz';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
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
    'GitHub MCP server',
    'browser automation',
    'visual QA',
    'accessibility audit',
    'Discord automation',
    'web3 tools',
    'Base airdrop checker',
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
