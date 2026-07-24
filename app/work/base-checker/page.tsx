import type { Metadata } from 'next';
import CaseStudyPage from '@/components/CaseStudyPage';
import { caseStudies } from '@/data/case-studies';
import { softwareApplicationJsonLd, jsonLdScript } from '@/lib/seo';

const title = 'Base Checker — Onchain Wallet Utility | 0xheycat';
const description = caseStudies.baseChecker.summary;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/work/base-checker' },
  openGraph: { title, description, type: 'article', url: '/work/base-checker' },
  twitter: { card: 'summary_large_image', title, description },
};

const jsonLd = softwareApplicationJsonLd({
  name: caseStudies.baseChecker.title,
  description: caseStudies.baseChecker.summary,
  path: '/work/base-checker',
  codeRepository: caseStudies.baseChecker.repository,
  applicationCategory: 'FinanceApplication',
});

export default function BaseCheckerPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }}
      />
      <CaseStudyPage project={caseStudies.baseChecker} />
    </>
  );
}
