# heycatlabs

Personal developer hub for **0xheycat** — focused on developer tooling, MCP infrastructure, automation systems, open source, and onchain experiments.

## Stack

- Next.js App Router
- React + TypeScript
- GitHub REST API with hourly revalidation
- Vanilla CSS design system
- Dynamic Open Graph image
- Three-state system / dark / light theme

## Development

```bash
npm install
npm run dev
```

Production checks:

```bash
npm run typecheck
npm run build
```

An optional server-side `GITHUB_TOKEN` can be configured to increase GitHub API rate limits. It is never exposed to the browser.
