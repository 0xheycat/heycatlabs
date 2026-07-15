import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import type { CaseStudy } from '@/data/case-studies';
import PageShell from './PageShell';

export default function CaseStudyPage({ project }: { project: CaseStudy }) {
  return (
    <PageShell>
      <article className="case-study">
        <header className="case-study-hero">
          <Link className="case-study-back" href="/#systems">
            <ArrowLeft size={15} aria-hidden="true" /> Back to work
          </Link>
          <p className="case-study-label">{project.status} · {project.category}</p>
          <h1>{project.title}</h1>
          <p className="case-study-summary">{project.summary}</p>
          <a
            className="button button-secondary"
            href={project.repository}
            target="_blank"
            rel="noreferrer"
          >
            Repository <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </header>

        <div className="case-study-sections">
          {project.sections.map((section, index) => (
            <section key={section.title} className="case-study-section">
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
