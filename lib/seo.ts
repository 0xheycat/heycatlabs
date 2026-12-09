export const SITE_URL = 'https://www.0xheycat.web.id';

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
