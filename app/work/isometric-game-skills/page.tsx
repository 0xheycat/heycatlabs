import type { Metadata } from 'next';
import CaseStudyPage from '@/components/CaseStudyPage';
import { caseStudies } from '@/data/case-studies';
import { softwareApplicationJsonLd, jsonLdScript } from '@/lib/seo';

const title = 'Isometric Game Agent Skills | 0xheycat';
const description = caseStudies.isometricGameSkills.summary;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/work/isometric-game-skills' },
  openGraph: {
    title,
    description,
    type: 'article',
    url: '/work/isometric-game-skills',
  },
  twitter: { card: 'summary_large_image', title, description },
};

const jsonLd = softwareApplicationJsonLd({
  name: caseStudies.isometricGameSkills.title,
  description: caseStudies.isometricGameSkills.summary,
  path: '/work/isometric-game-skills',
  codeRepository: caseStudies.isometricGameSkills.repository,
  applicationCategory: 'GameApplication',
});

export default function IsometricGameSkillsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }}
      />
      <CaseStudyPage project={caseStudies.isometricGameSkills} />
    </>
  );
}
