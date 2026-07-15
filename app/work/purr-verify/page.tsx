import type { Metadata } from 'next';
import CaseStudyPage from '@/components/CaseStudyPage';
import { caseStudies } from '@/data/case-studies';

export const metadata: Metadata = {
  title: 'Purr Verify MCP — 0xheycat',
  description: caseStudies.purrVerify.summary,
};

export default function PurrVerifyPage() {
  return <CaseStudyPage project={caseStudies.purrVerify} />;
}
