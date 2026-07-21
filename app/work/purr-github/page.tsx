import type { Metadata } from 'next';
import CaseStudyPage from '@/components/CaseStudyPage';
import { caseStudies } from '@/data/case-studies';

const title = 'Purr GitHub MCP — Repository Automation | 0xheycat';
const description = caseStudies.purrGithub.summary;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/work/purr-github' },
  openGraph: { title, description, type: 'article', url: '/work/purr-github' },
  twitter: { card: 'summary_large_image', title, description },
};

export default function PurrGithubPage() {
  return <CaseStudyPage project={caseStudies.purrGithub} />;
}
