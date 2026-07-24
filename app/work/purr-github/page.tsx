import type { Metadata } from 'next';
import CaseStudyPage from '@/components/CaseStudyPage';
import { caseStudies } from '@/data/case-studies';
import { softwareApplicationJsonLd, jsonLdScript } from '@/lib/seo';

const title = 'Purr GitHub MCP — Repository Automation | 0xheycat';
const description = caseStudies.purrGithub.summary;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/work/purr-github' },
  openGraph: { title, description, type: 'article', url: '/work/purr-github' },
  twitter: { card: 'summary_large_image', title, description },
};

const jsonLd = softwareApplicationJsonLd({
  name: caseStudies.purrGithub.title,
  description: caseStudies.purrGithub.summary,
  path: '/work/purr-github',
  codeRepository: caseStudies.purrGithub.repository,
});

export default function PurrGithubPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }}
      />
      <CaseStudyPage project={caseStudies.purrGithub} />
    </>
  );
}
