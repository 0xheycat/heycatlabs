import type { Metadata } from 'next';
import CaseStudyPage from '@/components/CaseStudyPage';
import { caseStudies } from '@/data/case-studies';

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

export default function IsometricGameSkillsPage() {
  return <CaseStudyPage project={caseStudies.isometricGameSkills} />;
}
