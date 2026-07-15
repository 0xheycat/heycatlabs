import type { Metadata } from 'next';
import CaseStudyPage from '@/components/CaseStudyPage';
import PageShell from '@/components/PageShell';
import { caseStudies } from '@/data/caseStudies';

export const metadata: Metadata = {
  title: 'Purr GitHub MCP — 0xheycat',
  description: caseStudies.purrGithub.summary,
};

export default function PurrGithubPage() {
  return (
    <PageShell>
      <CaseStudyPage study={caseStudies.purrGithub} />
    </PageShell>
  );
}
