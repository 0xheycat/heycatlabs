import type { Metadata } from 'next';
import CaseStudyPage from '@/components/CaseStudyPage';
import { caseStudies } from '@/data/case-studies';
import { softwareApplicationJsonLd, jsonLdScript } from '@/lib/seo';

const title = 'Pursr — Visual QA and Browser MCP | 0xheycat';
const description = caseStudies.pursr.summary;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/work/pursr' },
  openGraph: { title, description, type: 'article', url: '/work/pursr' },
  twitter: { card: 'summary_large_image', title, description },
};

const jsonLd = softwareApplicationJsonLd({
  name: caseStudies.pursr.title,
  description: caseStudies.pursr.summary,
  path: '/work/pursr',
  codeRepository: caseStudies.pursr.repository,
});

export default function PursrPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }}
      />
      <CaseStudyPage project={caseStudies.pursr} />
    </>
  );
}
