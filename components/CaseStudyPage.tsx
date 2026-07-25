import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import type { CaseStudy } from '@/data/case-studies';
import PageShell from './PageShell';
import styles from './CaseStudyPage.module.css';

export default function CaseStudyPage({ project }: { project: CaseStudy }) {
  return (
    <PageShell>
      <article className={styles.caseStudy}>
        <header className={styles.caseStudyHero}>
          <Link className={styles.caseStudyBack} href="/#systems">
            <ArrowLeft size={15} aria-hidden="true" /> Back to work
          </Link>
          <p className={styles.caseStudyLabel}>{project.status} · {project.category}</p>
          <h1>{project.title}</h1>
          <p className={styles.caseStudySummary}>{project.summary}</p>
          <a
            className="button button-secondary"
            href={project.repository}
            target="_blank"
            rel="noreferrer"
          >
            Repository <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </header>

        <div className={styles.caseStudySections}>
          {project.sections.map((section, index) => (
            <section key={section.title} className={styles.caseStudySection}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <div>
                <h2>{section.title}</h2>
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.items ? (
                  <ul>
                    {section.items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                ) : null}
              </div>
            </section>
          ))}
        </div>
      </article>
    </PageShell>
  );
}
