import type { Metadata } from 'next';
import CaseStudyPage from '@/components/CaseStudyPage';
import PageShell from '@/components/PageShell';
import { caseStudies } from '@/data/caseStudies';

export const metadata: Metadata = {
  title: 'Purr Verify MCP — 0xheycat',
  description: caseStudies.purrVerify.summary,
};

export default function PurrVerifyPage() {
  return (
    <PageShell>
      <CaseStudyPage study={caseStudies.purrVerify} />
    </PageShell>
  );
}
