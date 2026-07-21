import type { Metadata } from 'next';
import CaseStudyPage from '@/components/CaseStudyPage';
import { caseStudies } from '@/data/case-studies';

const title = 'Base Checker — Onchain Wallet Utility | 0xheycat';
const description = caseStudies.baseChecker.summary;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/work/base-checker' },
  openGraph: { title, description, type: 'article', url: '/work/base-checker' },
  twitter: { card: 'summary_large_image', title, description },
};

export default function BaseCheckerPage() {
  return <CaseStudyPage project={caseStudies.baseChecker} />;
}
