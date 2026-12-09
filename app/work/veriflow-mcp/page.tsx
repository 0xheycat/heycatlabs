import type { Metadata } from 'next';
import CaseStudyPage from '@/components/CaseStudyPage';
import { caseStudies } from '@/data/case-studies';
import { softwareApplicationJsonLd, jsonLdScript } from '@/lib/seo';

const title = 'Veriflow MCP — Verification Runtime | 0xheycat';
const description = caseStudies.veriflowMcp.summary;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/work/veriflow-mcp' },
  openGraph: { title, description, type: 'article', url: '/work/veriflow-mcp' },
  twitter: { card: 'summary_large_image', title, description },
};

const jsonLd = softwareApplicationJsonLd({
  name: caseStudies.veriflowMcp.title,
  description: caseStudies.veriflowMcp.summary,
  path: '/work/veriflow-mcp',
  codeRepository: caseStudies.veriflowMcp.repository,
});

export default function VeriflowMcpPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }}
      />
      <CaseStudyPage project={caseStudies.veriflowMcp} />
    </>
  );
}
