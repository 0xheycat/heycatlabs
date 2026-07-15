import type { Metadata } from 'next';
import CaseStudyPage from '@/components/CaseStudyPage';
import { caseStudies } from '@/data/case-studies';

export const metadata: Metadata = {
  title: 'Purr GitHub MCP — 0xheycat',
  description: caseStudies.purrGithub.summary,
};

export default function PurrGithubPage() {
  return <CaseStudyPage project={caseStudies.purrGithub} />;
}
