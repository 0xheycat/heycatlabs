import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, Heart, Send } from 'lucide-react';
import { ArrowRevealLink, CursorEdgeGlowLink } from '@/components/microkit';
import type { CaseStudy } from '@/data/case-studies';
import { site } from '@/data/site';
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
          <p className={styles.caseStudyLabel}>
            {project.status} · {project.category}
          </p>
          <h1>{project.title}</h1>
          <p className={styles.caseStudySummary}>{project.summary}</p>
          <div className={styles.heroButtons}>
            <a
              className="button button-primary"
              href={project.repository}
              target="_blank"
              rel="noreferrer"
            >
              Repository <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <ArrowRevealLink
              href={site.contact.contactHref}
              icon={<Send size={14} aria-hidden="true" />}
            >
              Contact for work
            </ArrowRevealLink>
          </div>
        </header>

        <div className={styles.caseStudySections}>
          {project.sections.map((section, index) => (
            <section key={section.title} className={styles.caseStudySection}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <div>
                <h2>{section.title}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {section.items ? (
                  <ul>
                    {section.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </section>
          ))}
        </div>

        <aside className={styles.caseStudyCta} aria-label="Collaborate or sponsor">
          <div>
            <span>{site.contact.availability}</span>
            <p>Need similar MCP tooling, hardening audits, or custom agent workflows?</p>
          </div>
          <div className={styles.ctaLinks}>
            <CursorEdgeGlowLink
              href={site.contact.contactHref}
              icon={<Send size={14} aria-hidden="true" />}
            >
              Request a project
            </CursorEdgeGlowLink>
            <a
              className="button button-secondary"
              href={site.contact.sponsorUrl}
              target="_blank"
              rel="noreferrer"
            >
              <Heart size={14} aria-hidden="true" /> Sponsor on GitHub
            </a>
          </div>
        </aside>
      </article>
    </PageShell>
  );
}
