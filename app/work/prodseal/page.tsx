import type { Metadata } from 'next';
import CaseStudyPage from '@/components/CaseStudyPage';
import { caseStudies } from '@/data/case-studies';
import { softwareApplicationJsonLd, jsonLdScript } from '@/lib/seo';

const title = 'ProdSeal — Production Readiness & Security Scanner | 0xheycat';
const description = caseStudies.prodseal.summary;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/work/prodseal' },
  openGraph: { title, description, type: 'article', url: '/work/prodseal' },
  twitter: { card: 'summary_large_image', title, description },
};

const jsonLd = softwareApplicationJsonLd({
  name: caseStudies.prodseal.title,
  description: caseStudies.prodseal.summary,
  path: '/work/prodseal',
  codeRepository: caseStudies.prodseal.repository,
});

export default function ProdSealPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }}
      />
      <CaseStudyPage project={caseStudies.prodseal} />
    </>
  );
}
