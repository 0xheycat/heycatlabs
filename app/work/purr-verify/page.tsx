import type { Metadata } from 'next';
import CaseStudyPage from '@/components/CaseStudyPage';
import { caseStudies } from '@/data/case-studies';

const title = 'Purr Verify MCP — Verification Runtime | 0xheycat';
const description = caseStudies.purrVerify.summary;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/work/purr-verify' },
  openGraph: { title, description, type: 'article', url: '/work/purr-verify' },
  twitter: { card: 'summary_large_image', title, description },
};

export default function PurrVerifyPage() {
  return <CaseStudyPage project={caseStudies.purrVerify} />;
}
