import { site } from '@/data/site';
import { SITE_URL } from '@/lib/seo';

export const dynamic = 'force-static';

export function GET() {
  const projectLines = site.systems
    .map((system) => {
      const links = [
        system.caseStudyHref ? `Case Study: ${SITE_URL}${system.caseStudyHref}` : null,
        system.liveHref ? `Live: ${system.liveHref}` : null,
        `Repo: ${system.href}`,
      ]
        .filter(Boolean)
        .join(' | ');
      return `- **${system.name}** (${system.category}, ${system.status}): ${system.description}\n  ${links}`;
    })
    .join('\n');

  const serviceLines = site.services
    .map((service) => `- **${service.title}**: ${service.detail}`)
    .join('\n');

  const profileLines = site.profiles
    .map((profile) => `- ${profile.label} (${profile.handle}): ${profile.href}`)
    .join('\n');

  const body = `# 0xheycat (HeyCatLabs)

> Independent developer building MCP infrastructure, production-readiness security scanners, visual QA tooling, reusable AI agent skills, and onchain utilities.

- Website: ${SITE_URL}
- GitHub: https://github.com/0xheycat
- Availability: ${site.contact.availability}
- Work Inquiries: ${SITE_URL}${site.contact.contactHref}
- Sponsor: ${site.contact.sponsorUrl}
- Timezone: ${site.contact.timezone}

## Services & Consulting
${serviceLines}

## Core AI Agent Engineering Stack
1. **ProdSeal** (Audit): Zero-dependency codebase preflight scanner, deterministic 0-100 scorer, and universal AI agent skill (\`npx prodseal scan .\`).
2. **Veriflow MCP** (Verify): Self-hosted MCP verification, browser QA, and VPS operator runtime with 47 tools, OAuth 2.1, and 1-env setup.
3. **Pursr** (Visual QA): Playwright-based visual regression, accessibility auditing, and persistent browser MCP sessions.

## Featured Projects
${projectLines}

## Profiles & Community
${profileLines}
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
