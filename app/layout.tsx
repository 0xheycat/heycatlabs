import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "0xheycat — Developer & Builder",
    template: "%s · 0xheycat",
  },
  description: "Developer tools, MCP infrastructure, automation systems, and onchain experiments by 0xheycat.",
  applicationName: "0xheycat",
  authors: [{ name: "0xheycat", url: "https://github.com/0xheycat" }],
  creator: "0xheycat",
  keywords: ["0xheycat", "developer", "MCP", "open source", "web3", "onchain", "automation"],
  openGraph: {
    type: "website",
    title: "0xheycat — Developer & Builder",
    description: "Developer tools, agent infrastructure, and onchain experiments.",
    siteName: "0xheycat",
  },
  twitter: {
    card: "summary_large_image",
    title: "0xheycat — Developer & Builder",
    description: "Developer tools, agent infrastructure, and onchain experiments.",
    creator: "@0xheycat",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  colorScheme: "dark light",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#090909" },
    { media: "(prefers-color-scheme: light)", color: "#f4f2ec" },
  ],
};

const themeScript = `
  try {
    const preference = localStorage.getItem('theme') || 'system';
    const resolved = preference === 'system'
      ? (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark')
      : preference;
    document.documentElement.dataset.theme = resolved;
  } catch (_) {}
`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>{children}</body>
    </html>
  );
}
