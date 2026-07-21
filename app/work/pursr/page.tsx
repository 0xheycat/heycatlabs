import type { Metadata } from 'next';
import CaseStudyPage from '@/components/CaseStudyPage';
import { caseStudies } from '@/data/case-studies';

const title = 'Pursr — Visual QA and Browser MCP | 0xheycat';
const description = caseStudies.pursr.summary;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/work/pursr' },
  openGraph: { title, description, type: 'article', url: '/work/pursr' },
  twitter: { card: 'summary_large_image', title, description },
};

export default function PursrPage() {
  return <CaseStudyPage project={caseStudies.pursr} />;
}
