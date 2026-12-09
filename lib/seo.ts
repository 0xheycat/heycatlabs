export const SITE_URL = 'https://www.0xheycat.web.id';

export const seo = {
  title: '0xheycat — MCP Servers, AI Agent Tools & Web3 Experiments',
  description:
    'Open-source MCP servers, AI agent tooling, browser and visual QA, GitHub automation, and web3 experiments by 0xheycat (HeyCatLabs).',
};

type SoftwareApplicationInput = {
  name: string;
  description: string;
  path: string;
  codeRepository: string;
  applicationCategory?: string;
};

/** Build a schema.org SoftwareApplication JSON-LD object for a project page. */
export function softwareApplicationJsonLd(input: SoftwareApplicationInput) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: input.name,
    description: input.description,
    url: `${SITE_URL}${input.path}`,
    applicationCategory: input.applicationCategory ?? 'DeveloperApplication',
    operatingSystem: 'Web, macOS, Linux, Windows',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    author: {
      '@type': 'Person',
      name: '0xheycat',
      url: 'https://github.com/0xheycat',
    },
    codeRepository: input.codeRepository,
  };
}

/** Serialize JSON-LD safely for embedding in a <script> tag. */
export function jsonLdScript(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
