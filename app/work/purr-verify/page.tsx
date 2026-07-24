import type { Metadata } from 'next';
import CaseStudyPage from '@/components/CaseStudyPage';
import { caseStudies } from '@/data/case-studies';
import { softwareApplicationJsonLd, jsonLdScript } from '@/lib/seo';

const title = 'Purr Verify MCP — Verification Runtime | 0xheycat';
const description = caseStudies.purrVerify.summary;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/work/purr-verify' },
  openGraph: { title, description, type: 'article', url: '/work/purr-verify' },
  twitter: { card: 'summary_large_image', title, description },
};

const jsonLd = softwareApplicationJsonLd({
  name: caseStudies.purrVerify.title,
  description: caseStudies.purrVerify.summary,
  path: '/work/purr-verify',
  codeRepository: caseStudies.purrVerify.repository,
});

export default function PurrVerifyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }}
      />
      <CaseStudyPage project={caseStudies.purrVerify} />
    </>
  );
}
